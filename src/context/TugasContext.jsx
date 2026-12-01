import { createContext, useContext, useState } from "react";
import toast from "react-hot-toast";
import tugasAwal from "../data/tugas.js";

const TugasContext = createContext(null);

export function TugasProvider({ children }) {
  const [tugas, setTugas] = useState(tugasAwal);

  function tambahTugas(bar) {
    setTugas(prev => [...prev, { id: Date.now(), status: "berjalan", ...bar }]);
    toast.success("Tugas ditambahkan");
  }
  function ubahStatus(id, status) {
    setTugas(prev => prev.map(t => (t.id === id ? { ...t, status } : t)));
    toast.success("Status diperbarui");
  }
  function hapusTugas(id) {
    setTugas(prev => prev.filter(t => t.id !== id));
    toast.success("Tugas dihapus");
  }
   function urutkanTugas(urutanBaru) {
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