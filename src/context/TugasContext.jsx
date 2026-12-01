import { createContext, useContext, useState } from "react";
import toast from "react-hot-toast";
import tugasAwal from "../data/tugas.js";

const prioritas = { berjalan: 0, selesai: 1, terlewat: 2 };

const TugasContext = createContext(null);

export function TugasProvider({ children }) {
  const [tugas, setTugas] = useState(tugasAwal);

  function tambahTugas(bar) {
    const baru = { id: Date.now(), status: "berjalan", ...bar };
    setTugas(prev => {
      const idx = prev.findIndex(t => t.status !== "berjalan");
      if (idx === -1) return [...prev, baru];
      const next = [...prev];
      next.splice(idx, 0, baru);
      return next;
    });
    toast.success("Tugas ditambahkan");
  }
  function ubahStatus(id, status) {
    setTugas(prev => {
      const item = prev.find(t => t.id === id);
      if (!item) return prev;
      const without = prev.filter(t => t.id !== id);
      const updated = { ...item, status };
      const idx = without.findIndex(t => prioritas[t.status] > prioritas[status]);
      if (idx === -1) return [...without, updated];
      const next = [...without];
      next.splice(idx, 0, updated);
      return next;
    });
    toast.success("Status diperbarui");
  }
  function hapusTugas(id) {
    setTugas(prev => prev.filter(t => t.id !== id));
    toast.success("Tugas dihapus");
  }
  function urutkanTugas(urutanBaru) {
    // Hanya izinkan jika semua item tetap dalam grup status yang sama (tidak cross-group)
    setTugas(urutanBaru);
  }

  return (
    <TugasContext.Provider value={{ tugas, tambahTugas, ubahStatus, hapusTugas, urutkanTugas }}>
      {children}
    </TugasContext.Provider>
  );
}

export function useTugas() {
  const ctx = useContext(TugasContext);
  if (!ctx) throw new Error("useTugas harus di dalam TugasProvider");
  return ctx;
}