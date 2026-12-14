TRUNCATE TABLE tugas, matkul RESTART IDENTITY CASCADE;

INSERT INTO matkul (nama, blok) VALUES
('Web Application Development', 'B'),
('Career Development Center', 'B'),
('Database', 'B'),
('Artificial Intelligence', 'B'),
('Software Development Lifecycle', 'A'),
('Software Development Fundamentals', 'A'),
('Web Client Development', 'A'),
('ProgFund (Python)', 'A');

INSERT INTO tugas (judul, matkul_id, status, deadline, manual) VALUES
('Implementasi CSS & Tailwind', 1, 'selesai', '17 Nov 2026', FALSE),
('Search your personality', 2, 'terlewat', '15 Nov 2026', FALSE),
('Entity Relationship Diagram (ERD)', 3, 'selesai', '19 Nov 2026', FALSE),
('Implementasi AI dalam Aplikasi Web', 4, 'selesai', '26 Nov 2026', FALSE),
('Minute of Meeting 1 & 2', 5, 'selesai', '20 Okt 2026', FALSE),
('10 Common Case & 5 Edge Case', 6, 'selesai', '26 Okt 2026', FALSE),
('Wayfinding system Landmark Sudirman', 7, 'selesai', '20 Okt 2026', FALSE),
('Latihan nested loop', 8, 'selesai', '14 Okt 2026', FALSE);
