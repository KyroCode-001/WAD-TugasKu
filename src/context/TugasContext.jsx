import { createContext, useContext, useState } from "react";
import toast from "react-hot-toast";
import tugasAwal from "../data/tugas.js";

const prioritas = { berjalan: 0, selesai: 1, terlewat: 2 };

const bulan = { Jan:0,Feb:1,Mar:2,Apr:3,May:4,Jun:5,Jul:6,Aug:7,Sep:8,Oct:9,Nov:10,Dec:11 };

function hariMenuju(deadline) {
  const [d, mon] = (deadline || "").split(" ");
  if (!d || bulan[mon] === undefined) return null;
  const target = new Date(2026, bulan[mon], parseInt(d));
  return Math.ceil((target - new Date()) / (1000 * 60 * 60 * 24));
}

// Normalisasi: berjalan yang deadlinenya sudah lewat -> terlewat
function normalisasi(t) {
  if (t.status === "berjalan") {
    const sisa = hariMenuju(t.deadline);
    if (sisa !== null && sisa < 0) return { ...t, status: "terlewat" };
  }
  return t;
}

const TugasContext = createContext(null);

export function TugasProvider({ children }) {
  const [tugas, setTugas] = useState(
    [...tugasAwal.map(normalisasi)].sort((a, b) => prioritas[a.status] - prioritas[b.status])
  );

  function tambahTugas(bar) {
    const baru = normalisasi({ id: Date.now(), status: "berjalan", ...bar });
    setTugas(prev => {
      const next = [...prev];
      next.splice(0, 0, baru);
      return next;
    });
    toast.success("Tugas ditambahkan");
  }
  function ubahStatus(id, status) {
    setTugas(prev => {
      const item = prev.find(t => t.id === id);
      if (!item) return prev;
      const without = prev.filter(t => t.id !== id);
      const updated = normalisasi({ ...item, status });
      let idx;
      if (updated.status === "berjalan") {
        idx = 0;
      } else {
        idx = without.findIndex(t => prioritas[t.status] > prioritas[updated.status]);
        if (idx === -1) idx = without.length;
      }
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

  return (
    <TugasContext.Provider value={{ tugas, tambahTugas, ubahStatus, hapusTugas }}>
      {children}
    </TugasContext.Provider>
  );
}

export function useTugas() {
  const ctx = useContext(TugasContext);
  if (!ctx) throw new Error("useTugas harus di dalam TugasProvider");
  return ctx;
}