import { useState } from "react";
import { useNavigate } from "react-router";
import { useTugas } from "../context/TugasContext.jsx";

export default function TambahTugas() {
  const [form, setForm] = useState({ judul: "", matkul: "", hari: "", bulan: "", tahun: "" });
  const navigate = useNavigate();
  const { tambahTugas } = useTugas();

  function kapital(str) {
    if (!str) return str;
    return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
  }

  function submit(e) {
    e.preventDefault();
    if (!form.judul.trim() || !form.hari.trim() || !form.bulan.trim() || !form.tahun.trim()) return;
    const deadline = `${form.hari.trim()} ${kapital(form.bulan.trim())} ${form.tahun.trim()}`;
    tambahTugas({ judul: form.judul, matkul: form.matkul, deadline });
    navigate("/deadline");
  }

  return (
    <section className="p-8">
      <h2 className="text-2xl font-bold text-slate-800">Tambah Tugas</h2>
      <form onSubmit={submit} className="mt-6 max-w-md space-y-3">
        <input value={form.judul} onChange={e => setForm({ ...form, judul: e.target.value })} placeholder="Judul tugas" required className="w-full rounded-lg border px-3 py-2 text-sm" />
        <input value={form.matkul} onChange={e => setForm({ ...form, matkul: e.target.value })} placeholder="Mata kuliah" className="w-full rounded-lg border px-3 py-2 text-sm" />
        <div className="flex gap-2">
          <input value={form.hari} onChange={e => setForm({ ...form, hari: e.target.value })} placeholder="Hari" required className="w-20 rounded-lg border px-3 py-2 text-sm" />
          <input value={form.bulan} onChange={e => setForm({ ...form, bulan: kapital(e.target.value) })} placeholder="Bulan" required className="flex-1 rounded-lg border px-3 py-2 text-sm" />
          <input type="number" value={form.tahun} onChange={e => setForm({ ...form, tahun: e.target.value })} placeholder="Tahun" required min="2020" max="2100" className="w-24 rounded-lg border px-3 py-2 text-sm" />
        </div>
        <button type="submit" className="rounded-lg bg-indigo-600 text-white px-4 py-2 text-sm hover:bg-indigo-700">Simpan</button>
      </form>
    </section>
  );
}