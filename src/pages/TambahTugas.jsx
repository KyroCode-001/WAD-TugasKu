import { useState } from "react";
import { useNavigate, Link } from "react-router";
import { useTugas } from "../context/TugasContext.jsx";

const bulanList = ["Jan","Feb","Mar","Apr","Mei","Jun","Jul","Ags","Sep","Okt","Nov","Des"];
const tahunList = [2026, 2027, 2028, 2029, 2030];

function hariIni() {
  const d = new Date();
  return {
    hari: String(d.getDate()),
    bulan: bulanList[d.getMonth()],
    tahun: String(d.getFullYear()),
  };
}

export default function TambahTugas() {
  const init = hariIni();
  const [form, setForm] = useState({ judul: "", matkul: "", hari: init.hari, bulan: init.bulan, tahun: init.tahun });
  const navigate = useNavigate();
  const { tambahTugas } = useTugas();

  function kapital(str) {
    if (!str) return str;
    return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
  }

  function submit(e) {
    e.preventDefault();
    if (!form.judul.trim() || !form.hari || !form.bulan || !form.tahun) return;
    const deadline = `${form.hari} ${kapital(form.bulan)} ${form.tahun}`;
    tambahTugas({ judul: form.judul, matkul: form.matkul, deadline });
    navigate("/deadline");
  }

  const selectCls = "w-full rounded-xl border-2 border-slate-200 bg-slate-50 px-3 py-2 text-sm font-medium shadow-inner focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-200 outline-none";

  return (
    <section className="p-8">
      <div className="max-w-2xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-3xl font-bold text-slate-800">Tambah Tugas Baru</h2>
            <p className="mt-1 text-slate-500">Isi detail tugas dan tentukan deadline-nya.</p>
          </div>
          <Link to="/deadline" className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-600 shadow-sm hover:bg-slate-50 hover:text-indigo-600 no-underline">
            ← Kembali
          </Link>
        </div>

        <form onSubmit={submit} className="bg-white rounded-2xl border-2 border-slate-100 shadow-md p-6 space-y-5">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">Judul Tugas</label>
            <input value={form.judul} onChange={e => setForm({ ...form, judul: e.target.value })} placeholder="Contoh: Implementasi CSS & Tailwind" required
              className="w-full rounded-xl border-2 border-slate-200 px-4 py-2.5 text-sm shadow-sm focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none" />
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">Mata Kuliah</label>
            <input value={form.matkul} onChange={e => setForm({ ...form, matkul: e.target.value })} placeholder="Contoh: Web Application Development"
              className="w-full rounded-xl border-2 border-slate-200 px-4 py-2.5 text-sm shadow-sm focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none" />
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Deadline</label>
            <div className="grid grid-cols-3 gap-3">
              <div className="rounded-xl border-2 border-slate-200 bg-slate-50 p-2">
                <p className="text-xs font-semibold text-slate-500 mb-1 text-center">Tanggal</p>
                <select size="5" value={form.hari} onChange={e => setForm({ ...form, hari: e.target.value })} className={selectCls}>
                  {Array.from({ length: 31 }, (_, i) => i + 1).map(d => (
                    <option key={d} value={d}>{d}</option>
                  ))}
                </select>
              </div>
              <div className="rounded-xl border-2 border-slate-200 bg-slate-50 p-2">
                <p className="text-xs font-semibold text-slate-500 mb-1 text-center">Bulan</p>
                <select size="5" value={form.bulan} onChange={e => setForm({ ...form, bulan: e.target.value })} className={selectCls}>
                  {bulanList.map(b => (
                    <option key={b} value={b}>{b}</option>
                  ))}
                </select>
              </div>
              <div className="rounded-xl border-2 border-slate-200 bg-slate-50 p-2">
                <p className="text-xs font-semibold text-slate-500 mb-1 text-center">Tahun</p>
                <select size="5" value={form.tahun} onChange={e => setForm({ ...form, tahun: e.target.value })} className={selectCls}>
                  {tahunList.map(y => (
                    <option key={y} value={y}>{y}</option>
                  ))}
                </select>
              </div>
            </div>
            <p className="mt-2 text-xs text-slate-400">Default: tanggal hari ini. Ubah lewat daftar di atas.</p>
          </div>

          <button type="submit" className="w-full rounded-xl bg-indigo-600 text-white py-3 text-sm font-semibold hover:bg-indigo-700 shadow-sm">
            Simpan Tugas
          </button>
        </form>
      </div>
    </section>
  );
}