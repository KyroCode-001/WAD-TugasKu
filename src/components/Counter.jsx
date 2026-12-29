import { useState } from "react";

const AWAL = 3;
const MAKS = 10;

export default function Counter() {
  const [target, setTarget] = useState(AWAL);

  return (
    <div className="rounded-xl bg-white border p-5">
      <h3 className="font-bold text-slate-800 mb-2">Target Harian</h3>
      <p className="text-[15px] text-slate-600">Atur jumlah sesi belajar yang ingin kamu capai hari ini.</p>
      <p className="mt-3 text-3xl font-bold text-cyan-700">{target}</p>
      <p className="text-[13px] text-slate-600">sesi belajar</p>
      <div className="mt-3 flex gap-2">
        <button
          onClick={() => setTarget(t => Math.min(MAKS, t + 1))}
          disabled={target >= MAKS}
          className="rounded-lg bg-cyan-700 text-white px-4 py-1 text-[15px] hover:bg-cyan-800 disabled:bg-slate-200 disabled:text-slate-500 disabled:cursor-not-allowed"
        >
          + Tambah
        </button>
        <button
          onClick={() => setTarget(t => Math.max(0, t - 1))}
          disabled={target === 0}
          className="rounded-lg bg-slate-200 text-slate-700 px-4 py-1 text-[15px] hover:bg-slate-300 disabled:text-slate-400 disabled:cursor-not-allowed"
        >
          − Kurangi
        </button>
        <button
          onClick={() => setTarget(AWAL)}
          className="rounded-lg bg-slate-100 text-slate-600 px-4 py-1 text-[15px] hover:bg-slate-200"
        >
          Reset
        </button>
      </div>
    </div>
  );
}
