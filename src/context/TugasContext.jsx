import { createContext, useContext, useState, useEffect } from "react";
import toast from "react-hot-toast";
import tugasAwal from "../data/tugas.js";

const prioritas = { berjalan: 0, selesai: 1, terlewat: 2 };
const STORAGE_KEY = "tugasku_tugas_v1";

const bulan = { jan:0,feb:1,mar:2,apr:3,may:4,jun:5,jul:6,aug:7,sep:8,oct:9,nov:10,dec:11,
  januari:0,februari:1,maret:2,april:3,mei:4,juni:5,juli:6,agustus:7,september:8,oktober:9,november:10,desember:11,
  okt:9, ags:7, des:11 };

function hariMenuju(deadline) {
  const parts = (deadline || "").trim().split(/\s+/);
  if (parts.length < 2) return null;
  const d = parseInt(parts[0]);
  const mon = (parts[1] || "").toLowerCase();
  const y = parts[2] ? parseInt(parts[2]) : new Date().getFullYear();
  if (isNaN(d) || bulan[mon] === undefined || isNaN(y)) return null;
  const target = new Date(y, bulan[mon], d);
  return Math.ceil((target - new Date()) / (1000 * 60 * 60 * 24));
}

function normalisasi(t) {
  if (t.manual) return t;
  const sisa = hariMenuju(t.deadline);
  if (sisa === null) return t;
  if (t.status === "berjalan" && sisa < 0) return { ...t, status: "terlewat" };
  if (t.status === "terlewat" && sisa >= 0) return { ...t, status: "berjalan" };
  return t;
}

function loadTugas() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        return [...parsed.map(normalisasi)].sort((a, b) => prioritas[a.status] - prioritas[b.status]);
      }
    }
  } catch (e) {}
  return [...tugasAwal.map(normalisasi)].sort((a, b) => prioritas[a.status] - prioritas[b.status]);
}

const TugasContext = createContext(null);

export function TugasProvider({ children }) {
  const [tugas, setTugas] = useState(loadTugas);

  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(tugas)); } catch (e) {}
  }, [tugas]);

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
      const updated = normalisasi({ ...item, status, manual: true });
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
  function ubahDeadline(id, deadline) {
    setTugas(prev => {
      const item = prev.find(t => t.id === id);
      if (!item) return prev;
      const without = prev.filter(t => t.id !== id);
      const updated = normalisasi({ ...item, deadline });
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
    toast.success("Deadline diperbarui");
  }
  function hapusTugas(id) {
    setTugas(prev => prev.filter(t => t.id !== id));
    toast.success("Tugas dihapus");
  }

function gantiNamaMatkul(lama, baru) {
    setTugas(prev => prev.map(t => (t.matkul === lama ? { ...t, matkul: baru } : t)));
  }

  return (
    <TugasContext.Provider value={{ tugas, tambahTugas, ubahStatus, ubahDeadline, hapusTugas, gantiNamaMatkul}}>
      {children}
    </TugasContext.Provider>
  );
}

export function useTugas() {
  const ctx = useContext(TugasContext);
  if (!ctx) throw new Error("useTugas harus di dalam TugasProvider");
  return ctx;
}