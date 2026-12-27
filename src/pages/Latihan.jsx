import FetchTugas from "../components/FetchTugas.jsx";
import ToDoList from "../components/ToDoList.jsx";
import Counter from "../components/Counter.jsx";

export default function Latihan() {
  return (
    <section className="p-8">
      <h2 className="text-2xl font-bold text-slate-800">Latihan Materi</h2>
      <p className="mt-2 text-slate-600">
        Kumpulan komponen latihan untuk fetch API, useEffect, dan useState. Bukan bagian dari daftar tugas resmi.
      </p>

      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
        <FetchTugas />
        <ToDoList />
      </div>

      <div className="mt-4">
        <Counter />
      </div>
    </section>
  );
}
