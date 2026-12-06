import { Link } from "react-router";
import { useTugas } from "../context/TugasContext.jsx";
import { useMatkul } from "../context/MatkulContext.jsx";
import AnimatedNumber from "../components/AnimatedNumber.jsx";

export default function Beranda() {
  const { tugas } = useTugas();
  const { matkul } = useMatkul();
  function sapaan() {
    const h = new Date().getHours();
    if (h < 11) return "Selamat pagi";
    if (h < 15) return "Selamat siang";
    if (h < 19) return "Selamat sore";
    return "Selamat malam";
  }
  const selesai = tugas.filter(t => t.status === "selesai").length;
  const berjalan = tugas.filter(t => t.status === "berjalan").length;
  const terlewat = tugas.filter(t => t.status === "terlewat").length;
  const totalMatkul = matkul.length;


  return (
    <section className="p-8 animasi-muncul">
      <p className="text-lg font-semibold text-slate-700">{sapaan()}, Irsyad 👋</p>
      <h1 className="text-4xl font-bold text-cyan-600">Semua tugas, di satu layar.</h1>
      <p className="mt-2 text-slate-500">Tabel pemantau tugas dan deadline mata kuliah prodi Computer Science — biar tidak ada lagi yang diingat 2 jam sebelum dikumpulkan.</p>
      <div className="mt-8 flex flex-wrap gap-4">
        <div className="w-44 rounded-xl bg-white border p-4 efek-angkat">
          <p className="text-sm text-slate-500">Total Tugas</p>
          <p className="text-3xl font-bold text-slate-800"><AnimatedNumber value={tugas.length} /></p>
        </div>

        <div className="w-44 rounded-xl bg-white border p-4 efek-angkat">
          <p className="text-sm text-slate-500">Total Mata Kuliah</p>
          <p className="text-3xl font-bold text-indigo-600"><AnimatedNumber value={totalMatkul} /></p>
        </div>

        <div className="w-44 rounded-xl bg-white border p-4 efek-angkat">
          <p className="text-sm text-slate-500">Selesai</p>
          <p className="text-3xl font-bold text-emerald-600"><AnimatedNumber value={selesai} /></p>
        </div>

        <div className="w-44 rounded-xl bg-white border p-4 efek-angkat">
          <p className="text-sm text-slate-500">Berjalan</p>
          <p className="text-3xl font-bold text-amber-500"><AnimatedNumber value={berjalan} /></p>
        </div>

        <div className="w-44 rounded-xl bg-white border p-4 efek-angkat">
          <p className="text-sm text-slate-500">Terlewat</p>
          <p className="text-3xl font-bold text-rose-600"><AnimatedNumber value={terlewat} /></p>
        </div>
      </div>
      <div className="mt-6">
        <Link to="/deadline" className="rounded-lg bg-indigo-600 text-white px-4 py-2 text-sm hover:bg-indigo-700 no-underline">Lihat Papan Tugas</Link>
      </div>
    </section>
  );
}