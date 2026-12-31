const router = require("express").Router();
const pool = require("../db");
const { parseDeadline, deadlineValid, deadlineLewat, normalisasiStatus } = require("../lib/tanggal");

const STATUS_VALID = ["berjalan", "selesai", "terlewat"];

const SELECT_TUGAS = `
  SELECT t.id, t.judul, t.matkul_id, m.nama AS matkul,
         t.status, t.deadline, t.manual
  FROM tugas t
  LEFT JOIN matkul m ON m.id = t.matkul_id
`;

function urutkan(rows) {
  const prioritas = { berjalan: 0, selesai: 1, terlewat: 2 };
  return rows.slice().sort((a, b) => {
    const selisih = prioritas[a.status] - prioritas[b.status];
    if (selisih !== 0) return selisih;
    return b.id - a.id;
  });
}

function normalisasiBaris(rows) {
  return rows.map(t => ({
    ...t,
    status: normalisasiStatus(t.status, t.deadline, t.manual),
  }));
}

function idValid(id) {
  return /^\d+$/.test(String(id));
}

// Aturan isi tugas, dipakai POST dan PUT supaya tidak ada pintu belakang.
function cekIsiTugas({ judul, matkul_id, deadline, status }) {
  if (!judul || !matkul_id || !deadline) {
    return "judul, matkul_id, dan deadline wajib diisi";
  }
  if (String(judul).length > 200) {
    return "Judul tugas maksimal 200 karakter";
  }
  if (!String(judul).trim()) {
    return "Judul tugas tidak boleh kosong";
  }
  if (!idValid(matkul_id)) {
    return "matkul_id harus berupa angka";
  }
  if (status !== undefined && !STATUS_VALID.includes(status)) {
    return "Status harus berjalan, selesai, atau terlewat";
  }
  if (!deadlineValid(deadline)) {
    return "Format deadline tidak valid (contoh: 17 Nov 2026)";
  }
  return null;
}

// GET semua tugas
router.get("/", async (req, res) => {
  try {
    const hasil = await pool.query(SELECT_TUGAS);
    res.json(urutkan(normalisasiBaris(hasil.rows)));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET satu tugas
router.get("/:id", async (req, res) => {
  try {
    if (!idValid(req.params.id)) return res.status(400).json({ error: "id tugas harus berupa angka" });
    const hasil = await pool.query(`${SELECT_TUGAS} WHERE t.id = $1`, [req.params.id]);
    if (hasil.rowCount === 0) return res.status(404).json({ error: "Tugas tidak ditemukan" });
    res.json(normalisasiBaris(hasil.rows)[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST tambah tugas
router.post("/", async (req, res) => {
  try {
    const { judul, matkul_id, deadline, status } = req.body;
    const pesan = cekIsiTugas({ judul, matkul_id, deadline, status });
    if (pesan) return res.status(400).json({ error: pesan });

    if (deadlineLewat(deadline)) {
      return res.status(400).json({ error: "Deadline tidak boleh lewat dari hari ini" });
    }

    const matkulAda = await pool.query("SELECT 1 FROM matkul WHERE id = $1", [matkul_id]);
    if (matkulAda.rowCount === 0) {
      return res.status(400).json({ error: "Mata kuliah tidak ditemukan" });
    }

    const statusAwal = status || "berjalan";
    const manualAwal = status !== undefined;
    const hasil = await pool.query(
      `INSERT INTO tugas (judul, matkul_id, deadline, status, manual)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING id`,
      [judul, matkul_id, deadline, statusAwal, manualAwal]
    );

    const lengkap = await pool.query(`${SELECT_TUGAS} WHERE t.id = $1`, [hasil.rows[0].id]);
    res.status(201).json(lengkap.rows[0]);
  } catch (err) {
    if (err.code === "23503") {
      return res.status(400).json({ error: "Mata kuliah tidak ditemukan" });
    }
    if (err.code === "23514") {
      return res.status(400).json({ error: "Data tugas tidak memenuhi aturan database" });
    }
    res.status(500).json({ error: err.message });
  }
});

// PUT ubah tugas (judul, matkul, deadline, status)
router.put("/:id", async (req, res) => {
  try {
    if (!idValid(req.params.id)) return res.status(400).json({ error: "id tugas harus berupa angka" });

    const lama = await pool.query("SELECT * FROM tugas WHERE id = $1", [req.params.id]);
    if (lama.rowCount === 0) return res.status(404).json({ error: "Tugas tidak ditemukan" });

    const item = lama.rows[0];
    const judul = req.body.judul !== undefined ? req.body.judul : item.judul;
    const matkul_id = req.body.matkul_id !== undefined ? req.body.matkul_id : item.matkul_id;
    const deadline = req.body.deadline !== undefined ? req.body.deadline : item.deadline;

    const pesan = cekIsiTugas({ judul, matkul_id, deadline, status: req.body.status });
    if (pesan) return res.status(400).json({ error: pesan });

    if (req.body.deadline !== undefined) {
      const matkulAda = await pool.query("SELECT 1 FROM matkul WHERE id = $1", [matkul_id]);
      if (matkulAda.rowCount === 0) return res.status(400).json({ error: "Mata kuliah tidak ditemukan" });
    }

    let status = req.body.status !== undefined ? req.body.status : item.status;
    let manual = item.manual;
    const statusTampil = normalisasiStatus(item.status, item.deadline, item.manual);
    if (req.body.status !== undefined && req.body.status !== statusTampil) {
      manual = true;
    }
    status = normalisasiStatus(status, deadline, manual);

    await pool.query(
      `UPDATE tugas
       SET judul = $1, matkul_id = $2, deadline = $3, status = $4, manual = $5
       WHERE id = $6`,
      [judul, matkul_id, deadline, status, manual, req.params.id]
    );

    const lengkap = await pool.query(`${SELECT_TUGAS} WHERE t.id = $1`, [req.params.id]);
    res.json(normalisasiBaris(lengkap.rows)[0]);
  } catch (err) {
    if (err.code === "23503") return res.status(400).json({ error: "Mata kuliah tidak ditemukan" });
    if (err.code === "23514") return res.status(400).json({ error: "Data tugas tidak memenuhi aturan database" });
    res.status(500).json({ error: err.message });
  }
});

// DELETE hapus tugas
router.delete("/:id", async (req, res) => {
  try {
    if (!idValid(req.params.id)) return res.status(400).json({ error: "id tugas harus berupa angka" });
    const hasil = await pool.query("DELETE FROM tugas WHERE id = $1 RETURNING id", [req.params.id]);
    if (hasil.rowCount === 0) return res.status(404).json({ error: "Tugas tidak ditemukan" });
    res.json({ pesan: "Tugas dihapus", id: hasil.rows[0].id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
