import { useState } from "react";

export default function TodoList() {
  const [daftar, setDaftar] = useState([
    { id: 1, teks: "Siapkan catatan dan file tugas", selesai: false },
    { id: 2, teks: "Matikan notifikasi 25 menit", selesai: false },
  ]);
  const [input, setInput] = useState("");

  function tambah() {
    if (input.trim() === "") return;
    setDaftar([...daftar, { id: Date.now(), teks: input, selesai: false }]);
    setInput("");
  }

  function centang(id) {
    setDaftar(daftar.map(t => t.id === id ? { ...t, selesai: !t.selesai } : t));
  }

  function hapus(id) {
    setDaftar(daftar.filter(t => t.id !== id));
  }

  return (
    <div className="rounded-xl bg-white border p-5">
      <h3 className="font-bold text-slate-800 mb-3">Checklist Pribadi</h3>
      <p className="text-[13px] text-slate-600 mb-3">Catatan pribadi, tidak masuk ke daftar tugas resmi.</p>
      <div className="flex gap-2 mb-4">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && tambah()}
          placeholder="Tulis checklist pribadi..."
          className="flex-1 rounded-lg border px-3 py-1 text-[15px]"
        />
        <button onClick={tambah} className="rounded-lg bg-cyan-700 text-white px-4 py-1 text-[15px] hover:bg-cyan-800">
          Tambah
        </button>
      </div>
      <ul className="space-y-2">
        {daftar.map(t => (
          <li key={t.id} className="flex items-center gap-2">
            <input type="checkbox" checked={t.selesai} onChange={() => centang(t.id)} />
            <span className={t.selesai ? "line-through text-slate-500" : "text-slate-700"}>
              {t.teks}
            </span>
            <button onClick={() => hapus(t.id)} className="ml-auto text-rose-500 text-[15px] hover:text-rose-700">✕</button>
          </li>
        ))}
      </ul>
    </div>
  );
}