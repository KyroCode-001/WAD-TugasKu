-- Nama mata kuliah tidak boleh sama walau beda huruf besar/kecil.
-- Contoh: "Database" dan "database" dianggap sama.
CREATE UNIQUE INDEX IF NOT EXISTS matkul_nama_lower_unique ON matkul (LOWER(nama));
