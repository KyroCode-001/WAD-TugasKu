import { createContext, useContext, useState, useEffect, useCallback } from "react";
import toast from "react-hot-toast";
import { api } from "../services/api";

const MatkulContext = createContext(null);

export function MatkulProvider({ children }) {
  const [matkul, setMatkul] = useState([]);
  const [loading, setLoading] = useState(true);

  const reloadMatkul = useCallback(async () => {
    try {
      const data = await api.getMatkul();
      setMatkul(data);
    } catch (err) {
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    reloadMatkul();
  }, [reloadMatkul]);

  async function tambahMatkul(nama, blok) {
    try {
      const baru = await api.tambahMatkul({ nama, blok });
      setMatkul(prev => [...prev, baru]);
      toast.success("Mata kuliah ditambahkan");
    } catch (err) {
      toast.error(err.message);
    }
  }

  async function ubahMatkul(id, data) {
    try {
      const updated = await api.ubahMatkul(id, data);
      setMatkul(prev => prev.map(m => (m.id === id ? updated : m)));
      toast.success("Mata kuliah diperbarui");
    } catch (err) {
      toast.error(err.message);
    }
  }

  async function hapusMatkul(id) {
    try {
      await api.hapusMatkul(id);
      setMatkul(prev => prev.filter(m => m.id !== id));
      toast.success("Mata kuliah dihapus");
    } catch (err) {
      toast.error(err.message);
    }
  }

  return (
    <MatkulContext.Provider value={{ matkul, loading, tambahMatkul, ubahMatkul, hapusMatkul, reloadMatkul }}>
      {children}
    </MatkulContext.Provider>
  );
}

export function useMatkul() {
  const ctx = useContext(MatkulContext);
  if (!ctx) throw new Error("useMatkul harus di dalam MatkulProvider");
  return ctx;
}
