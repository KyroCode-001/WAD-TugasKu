import FetchTugas from "../components/FetchTugas.jsx";
import ToDoList from "../components/ToDoList.jsx";
import Counter from "../components/Counter.jsx";

export default function Latihan() {
  return (
    <section className="p-8">
      <h2 className="text-2xl font-bold text-slate-800">Aktivitas</h2>
      <p className="mt-2 text-slate-600">
        Alat bantu produktivitas dan pengecekan data. Terpisah dari daftar tugas resmi.
      </p>

      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
        <FetchTugas />
        <Counter />
      </div>

      <div className="mt-4">
        <ToDoList />
      </div>
    </section>
  );
}
