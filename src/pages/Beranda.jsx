import { Link } from "react-router";
import { useTugas } from "../context/TugasContext.jsx";
import { useMatkul } from "../context/MatkulContext.jsx";
import AnimatedNumber from "../components/AnimatedNumber.jsx";

export default function Beranda() {
  const { tugas, loading } = useTugas();
  const { matkul, loading: loadingMatkul } = useMatkul();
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
  const memuat = loading || loadingMatkul;


  return (
    <section className="p-8 animasi-muncul">
      <p className="text-lg font-semibold text-slate-700">{sapaan()}, Irsyad 👋</p>
      <h1 className="text-4xl font-bold text-cyan-500">Semua tugas, di satu layar.</h1>
      <p className="mt-2 text-slate-600">Tabel pemantau tugas dan deadline mata kuliah prodi Computer Science — biar tidak ada lagi yang diingat 2 jam sebelum dikumpulkan.</p>
      <div className="mt-8 flex flex-wrap gap-4">
        <div className="w-44 rounded-xl bg-white border p-4">
          <p className="text-[15px] text-slate-600">Total Tugas</p>
          <p className="text-3xl font-bold text-slate-800">{memuat ? "—" : <AnimatedNumber value={tugas.length} />}</p>
        </div>

        <div className="w-44 rounded-xl bg-white border p-4">
          <p className="text-[15px] text-slate-600">Total Mata Kuliah</p>
          <p className="text-3xl font-bold text-blue-400">{memuat ? "—" : <AnimatedNumber value={totalMatkul} />}</p>
        </div>

        <div className="w-44 rounded-xl bg-white border p-4">
          <p className="text-[15px] text-slate-600">Selesai</p>
          <p className="text-3xl font-bold text-emerald-600">{memuat ? "—" : <AnimatedNumber value={selesai} />}</p>
        </div>

        <div className="w-44 rounded-xl bg-white border p-4">
          <p className="text-[15px] text-slate-600">Berjalan</p>
          <p className="text-3xl font-bold text-amber-500">{memuat ? "—" : <AnimatedNumber value={berjalan} />}</p>
        </div>

        <div className="w-44 rounded-xl bg-white border p-4">
          <p className="text-[15px] text-slate-600">Terlewat</p>
          <p className="text-3xl font-bold text-rose-600">{memuat ? "—" : <AnimatedNumber value={terlewat} />}</p>
        </div>
      </div>
      <div className="mt-6">
        <Link to="/deadline" className="rounded-lg bg-cyan-700 text-white px-4 py-2 text-[15px] hover:bg-cyan-800 no-underline">Lihat Papan Tugas</Link>
      </div>
    </section>
  );
}