import { useState } from "react";

export default function Counter() {
  const [hitungan, setHitungan] = useState(8);

  return (
    <div className="rounded-xl bg-white border p-5 text-center">
      <p className="text-[15px] text-slate-600">Contoh useState — bukan total tugas</p>
      <p className="text-3xl font-bold text-slate-800">{hitungan}</p>
      <div className="mt-3 flex gap-2 justify-center">
        <button
          onClick={() => setHitungan(hitungan + 1)}
          className="rounded-lg bg-cyan-700 text-white px-4 py-1 text-[15px] hover:bg-cyan-800"
        >
          + Tambah
        </button>
        <button
          onClick={() => setHitungan(Math.max(0, hitungan - 1))}
          disabled={hitungan === 0}
          className="rounded-lg bg-slate-200 text-slate-700 px-4 py-1 text-[15px] hover:bg-slate-300"
        >
          − Kurangi
        </button>
        <button
          onClick={() => setHitungan(8)}
          className="rounded-lg bg-slate-100 text-slate-600 px-4 py-1 text-[15px] hover:bg-slate-200"
        >
          Reset
        </button>
      </div>
    </div>
  );
}