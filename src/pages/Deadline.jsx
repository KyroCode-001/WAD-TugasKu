import { Link } from "react-router";
import { useTugas } from "../context/TugasContext.jsx";
import KartuTugas from "../components/KartuTugas.jsx";
import FetchTugas from "../components/FetchTugas.jsx";
import ToDoList from "../components/ToDoList.jsx";

export default function Deadline() {
  const { tugas } = useTugas();
  return (
    <section className="bg-white p-8">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Papan Tugas</h2>
          <p className="mt-1 text-slate-500">Semua tugas mata kuliah.</p>
        </div>
        <Link to="/tugas/baru" className="rounded-lg bg-cyan-600 text-white px-5 py-2 text-base font-semibold hover:bg-cyan-700 no-underline">+ Tambah Tugas</Link>
      </div>
      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
        <FetchTugas />
        <ToDoList />
      </div>

      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {tugas.map(t => (
          <Link key={t.id} to={`/tugas/${t.id}`} className="no-underline" onClick={(e) => { if (e.target.closest("select")) e.preventDefault(); }}>
            <KartuTugas tugas={t} lift />
          </Link>
        ))}
      </div>
    </section>
  );
}