DROP TABLE IF EXISTS tugas;
DROP TABLE IF EXISTS matkul;

CREATE TABLE matkul (
  id SERIAL PRIMARY KEY,
  nama TEXT NOT NULL UNIQUE,
  blok CHAR(1) NOT NULL CHECK (blok IN ('A', 'B'))
);

CREATE TABLE tugas (
  id SERIAL PRIMARY KEY,
  judul TEXT NOT NULL,
  matkul_id INTEGER REFERENCES matkul(id) ON DELETE RESTRICT,
  status TEXT NOT NULL DEFAULT 'berjalan'
    CHECK (status IN ('berjalan', 'selesai', 'terlewat')),
  deadline TEXT NOT NULL,
  manual BOOLEAN NOT NULL DEFAULT FALSE
);
