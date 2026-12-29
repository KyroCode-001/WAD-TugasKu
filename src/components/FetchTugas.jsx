import { useState, useEffect } from "react";
import { api } from "../services/api";

export default function FetchTugas() {
  const [jumlah, setJumlah] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    let ignore = false;

    api.getTugas()
      .then(hasil => {
        if (!ignore) setJumlah(hasil.length);
      })
      .catch(err => {
        if (!ignore) setError(err.message);
      });

    return () => { ignore = true; };
  }, []);

  if (error) {
    return (
      <div className="rounded-xl bg-white border p-5">
        <h3 className="font-bold text-slate-800 mb-2">Status Data API</h3>
        <p className="text-[15px] text-rose-600">Gagal memuat data: {error}</p>
      </div>
    );
  }

  if (jumlah === null) {
    return (
      <div className="rounded-xl bg-white border p-5 animate-pulse space-y-3">
        <div className="h-4 bg-slate-200 rounded w-1/2" />
        <div className="h-3 bg-slate-200 rounded w-full" />
      </div>
    );
  }

  return (
    <div className="rounded-xl bg-white border p-5">
      <h3 className="font-bold text-slate-800 mb-2">Status Data API</h3>
      <p className="text-[15px] text-slate-600">Data berhasil dimuat dari server.</p>
      <p className="mt-3 text-3xl font-bold text-cyan-700">{jumlah}</p>
      <p className="text-[13px] text-slate-600">tugas tersimpan di database</p>
    </div>
  );
}
