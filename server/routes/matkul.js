const router = require("express").Router();
const pool = require("../db");

// GET semua matkul
router.get("/", async (req, res) => {
  try {
    const hasil = await pool.query("SELECT id, nama, blok FROM matkul ORDER BY id");
    res.json(hasil.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST tambah matkul
router.post("/", async (req, res) => {
  try {
    const { nama, blok } = req.body;
    if (!nama || !blok) return res.status(400).json({ error: "nama dan blok wajib diisi" });
    if (!String(nama).trim()) return res.status(400).json({ error: "Nama mata kuliah tidak boleh kosong" });
    if (String(nama).trim().length > 100) return res.status(400).json({ error: "Nama mata kuliah maksimal 100 karakter" });
    if (!["A", "B"].includes(blok)) return res.status(400).json({ error: "blok harus A atau B" });

    const kembar = await pool.query("SELECT 1 FROM matkul WHERE LOWER(nama) = LOWER($1)", [nama.trim()]);
    if (kembar.rowCount > 0) {
      return res.status(409).json({ error: "Mata kuliah dengan nama itu sudah ada" });
    }

    const hasil = await pool.query(
      "INSERT INTO matkul (nama, blok) VALUES ($1, $2) RETURNING id, nama, blok",
      [nama.trim(), blok]
    );
    res.status(201).json(hasil.rows[0]);
  } catch (err) {
    if (err.code === "23505") return res.status(409).json({ error: "Mata kuliah dengan nama itu sudah ada" });
    res.status(500).json({ error: err.message });
  }
});

// PUT ubah matkul
router.put("/:id", async (req, res) => {
  try {
    if (!/^\d+$/.test(String(req.params.id))) return res.status(400).json({ error: "id mata kuliah harus berupa angka" });
    const lama = await pool.query("SELECT * FROM matkul WHERE id = $1", [req.params.id]);
    if (lama.rowCount === 0) return res.status(404).json({ error: "Mata kuliah tidak ditemukan" });

    const item = lama.rows[0];
    const nama = req.body.nama !== undefined ? req.body.nama : item.nama;
    const blok = req.body.blok !== undefined ? req.body.blok : item.blok;
    if (!String(nama).trim()) return res.status(400).json({ error: "Nama mata kuliah tidak boleh kosong" });
    if (String(nama).trim().length > 100) return res.status(400).json({ error: "Nama mata kuliah maksimal 100 karakter" });
    if (!["A", "B"].includes(blok)) return res.status(400).json({ error: "blok harus A atau B" });

    const kembar = await pool.query(
      "SELECT 1 FROM matkul WHERE LOWER(nama) = LOWER($1) AND id <> $2",
      [nama.trim(), req.params.id]
    );
    if (kembar.rowCount > 0) {
      return res.status(409).json({ error: "Mata kuliah dengan nama itu sudah ada" });
    }

    const hasil = await pool.query(
      "UPDATE matkul SET nama = $1, blok = $2 WHERE id = $3 RETURNING id, nama, blok",
      [nama.trim(), blok, req.params.id]
    );
    res.json(hasil.rows[0]);
  } catch (err) {
    if (err.code === "23505") return res.status(409).json({ error: "Mata kuliah dengan nama itu sudah ada" });
    res.status(500).json({ error: err.message });
  }
});

// DELETE hapus matkul (ditolak jika masih dipakai tugas)
router.delete("/:id", async (req, res) => {
  try {
    if (!/^\d+$/.test(String(req.params.id))) return res.status(400).json({ error: "id mata kuliah harus berupa angka" });
    const dipakai = await pool.query("SELECT 1 FROM tugas WHERE matkul_id = $1 LIMIT 1", [req.params.id]);
    if (dipakai.rowCount > 0) {
      return res.status(409).json({ error: "Mata kuliah masih dipakai tugas, tidak bisa dihapus" });
    }

    const hasil = await pool.query("DELETE FROM matkul WHERE id = $1 RETURNING id", [req.params.id]);
    if (hasil.rowCount === 0) return res.status(404).json({ error: "Mata kuliah tidak ditemukan" });
    res.json({ pesan: "Mata kuliah dihapus", id: hasil.rows[0].id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
