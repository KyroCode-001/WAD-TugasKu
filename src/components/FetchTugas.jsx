import { useState, useEffect } from "react";

export default function FetchTugas() {
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    let ignore = false;


    fetch("/tugas-dummy.json")
      .then(res => {
        if (!res.ok) throw new Error("Gagal mengambil data");
        return res.json();
      })
      .then(hasil => {
        if (!ignore) setData(hasil.tugas);
      })
      .catch(err => {
        if (!ignore) setError(err.message);
      });

    return () => { ignore = true; };
  }, []);

  if (error) return <p className="text-rose-600">Error: {error}</p>;
  if (data === null) return (
  <div className="rounded-xl bg-white border p-5 efek-angkat animate-pulse space-y-3">
    <div className="h-4 bg-slate-200 rounded w-1/2" />
    <div className="h-3 bg-slate-200 rounded w-full" />
    <div className="h-3 bg-slate-200 rounded w-5/6" />
    <div className="h-3 bg-slate-200 rounded w-2/3" />
  </div>
);

  return (
    <div className="rounded-xl bg-white border p-5 efek-angkat">
      <h3 className="font-bold text-slate-800 mb-3">Data Tugas</h3>
      <ul className="space-y-2">
        {data.map(t => (
          <li key={t.id} className="text-sm">
            <span className="font-semibold">{t.judul}</span> — {t.matkul} ({t.status})
          </li>
        ))}
      </ul>
    </div>
  );
}