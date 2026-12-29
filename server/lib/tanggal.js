const BULAN = {
  jan: 0, feb: 1, mar: 2, apr: 3, may: 4, jun: 5, jul: 6, aug: 7, sep: 8, oct: 9, nov: 10, dec: 11,
  januari: 0, februari: 1, maret: 2, april: 3, mei: 4, juni: 5, juli: 6,
  agustus: 7, september: 8, oktober: 9, november: 10, desember: 11,
  okt: 9, ags: 7, des: 11,
};

function parseDeadline(deadline) {
  if (!deadline) return null;
  const parts = String(deadline).trim().split(/\s+/);
  if (parts.length < 2) return null;
  const d = parseInt(parts[0], 10);
  const mon = (parts[1] || "").toLowerCase();
  const y = parts[2] ? parseInt(parts[2], 10) : new Date().getFullYear();
  if (Number.isNaN(d) || BULAN[mon] === undefined || Number.isNaN(y)) return null;
  return new Date(y, BULAN[mon], d);
}

// Tanggal seperti "31 Feb 2027" akan digeser JS ke bulan berikutnya.
// Jadi selain bisa dibaca, hasilnya harus sama dengan angka yang diketik.
function deadlineValid(deadline) {
  const target = parseDeadline(deadline);
  if (!target) return false;
  const parts = String(deadline).trim().split(/\s+/);
  const d = parseInt(parts[0], 10);
  const mon = (parts[1] || "").toLowerCase();
  const y = parts[2] ? parseInt(parts[2], 10) : new Date().getFullYear();
  return target.getDate() === d && target.getMonth() === BULAN[mon] && target.getFullYear() === y;
}

function deadlineLewat(deadline) {
  const target = parseDeadline(deadline);
  if (!target) return false;
  const now = new Date();
  const hariIni = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  return target < hariIni;
}

function normalisasiStatus(status, deadline, manual) {
  if (manual) return status;
  const target = parseDeadline(deadline);
  if (!target) return status;
  const now = new Date();
  const hariIni = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  if (status === "berjalan" && target < hariIni) return "terlewat";
  if (status === "terlewat" && target >= hariIni) return "berjalan";
  return status;
}

module.exports = { parseDeadline, deadlineValid, deadlineLewat, normalisasiStatus };
