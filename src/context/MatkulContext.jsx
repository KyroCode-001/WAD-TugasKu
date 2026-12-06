import { createContext, useContext, useState, useEffect } from "react";
import toast from "react-hot-toast";
import tugasAwal from "../data/tugas.js";

const STORAGE_KEY = "tugasku_matkul_v1";

function seed() {
  const names = [...new Set(tugasAwal.map(t => t.matkul))];
  return names.map((nama, i) => ({ id: i + 1, nama, blok: "A" }));
}

const MatkulContext = createContext(null);

export function MatkulProvider({ children }) {
  const [matkul, setMatkul] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch (e) {}
    return seed();
  });

  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(matkul)); } catch (e) {}
  }, [matkul]);

  function tambahMatkul(nama, blok) {
    const bersih = (nama || "").trim();
    if (!bersih) return;
    if (matkul.some(m => m.nama.toLowerCase() === bersih.toLowerCase())) {
      toast.error("Mata kuliah ini sudah ada");
      return;
    }
    setMatkul(prev => [...prev, { id: Date.now(), nama: bersih, blok }]);
    toast.success("Mata kuliah ditambahkan");
  }
  function ubahNama(id, namaBaru) {
    const bersih = (namaBaru || "").trim();
    if (!bersih) return;
    setMatkul(prev => prev.map(m => (m.id === id ? { ...m, nama: bersih } : m)));
    toast.success("Nama mata kuliah diperbarui");
  }
  function ubahBlok(id, blok) {
    setMatkul(prev => prev.map(m => (m.id === id ? { ...m, blok } : m)));
  }
  function hapusMatkul(id) {
    setMatkul(prev => prev.filter(m => m.id !== id));
    toast.success("Mata kuliah dihapus");
  }

  return (
    <MatkulContext.Provider value={{ matkul, tambahMatkul, ubahNama, ubahBlok, hapusMatkul }}>
      {children}
    </MatkulContext.Provider>
  );
}

export function useMatkul() {
  const ctx = useContext(MatkulContext);
  if (!ctx) throw new Error("useMatkul harus di dalam MatkulProvider");
  return ctx;
}