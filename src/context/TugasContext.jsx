import { createContext, useContext, useState, useEffect, useCallback } from "react";
import toast from "react-hot-toast";
import { api } from "../services/api";

const prioritas = { berjalan: 0, selesai: 1, terlewat: 2 };

function urutkan(list) {
  return [...list].sort((a, b) => {
    const selisih = prioritas[a.status] - prioritas[b.status];
    if (selisih !== 0) return selisih;
    return a.id - b.id;
  });
}

const TugasContext = createContext(null);

export function TugasProvider({ children }) {
  const [tugas, setTugas] = useState([]);
  const [loading, setLoading] = useState(true);

  const reloadTugas = useCallback(async () => {
    try {
      const data = await api.getTugas();
      setTugas(urutkan(data));
    } catch (err) {
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    reloadTugas();
  }, [reloadTugas]);

  async function tambahTugas(bar) {
    try {
      const baru = await api.tambahTugas(bar);
      setTugas(prev => urutkan([baru, ...prev]));
      toast.success("Tugas ditambahkan");
    } catch (err) {
      toast.error(err.message);
    }
  }

  async function ubahStatus(id, status) {
    try {
      const updated = await api.ubahTugas(id, { status });
      setTugas(prev => urutkan(prev.map(t => (t.id === id ? updated : t))));
      toast.success("Status diperbarui");
    } catch (err) {
      toast.error(err.message);
    }
  }

  async function ubahDeadline(id, deadline) {
    try {
      const updated = await api.ubahTugas(id, { deadline });
      setTugas(prev => urutkan(prev.map(t => (t.id === id ? updated : t))));
      toast.success("Deadline diperbarui");
    } catch (err) {
      toast.error(err.message);
    }
  }

  async function hapusTugas(id) {
    try {
      await api.hapusTugas(id);
      setTugas(prev => prev.filter(t => t.id !== id));
      toast.success("Tugas dihapus");
    } catch (err) {
      toast.error(err.message);
    }
  }

  return (
    <TugasContext.Provider value={{ tugas, loading, tambahTugas, ubahStatus, ubahDeadline, hapusTugas, reloadTugas }}>
      {children}
    </TugasContext.Provider>
  );
}

export function useTugas() {
  const ctx = useContext(TugasContext);
  if (!ctx) throw new Error("useTugas harus di dalam TugasProvider");
  return ctx;
}
