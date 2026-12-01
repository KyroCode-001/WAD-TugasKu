import { Link } from "react-router";
import { useTugas } from "../context/TugasContext.jsx";
import { DndContext, closestCenter, PointerSensor, useSensor, useSensors } from "@dnd-kit/core";
import { SortableContext, verticalListSortingStrategy, useSortable, arrayMove } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import KartuTugas from "../components/KartuTugas.jsx";
import FetchTugas from "../components/FetchTugas.jsx";
import ToDoList from "../components/ToDoList.jsx";

function SortableCard({ t }) {
  const { attributes, listeners, setNodeRef, transform, transition } = useSortable({ id: t.id });
  const style = { transform: CSS.Transform.toString(transform), transition };
  return (
    <div ref={setNodeRef} style={style} {...attributes} {...listeners}>
      <Link to={`/tugas/${t.id}`} className="no-underline block">
        <KartuTugas tugas={t} />
      </Link>
    </div>
  );
}

export default function Deadline() {
  const { tugas, urutkanTugas } = useTugas();
  const sensors = useSensors(useSensor(PointerSensor));
   function handleDragEnd(e) {
    const { active, over } = e;
    if (!over || active.id === over.id) return;
    const activeItem = tugas.find(t => t.id === active.id);
    const overItem = tugas.find(t => t.id === over.id);
    if (!activeItem || !overItem) return;
    // Tolak jika beda kategori (warna) status
    if (activeItem.status !== overItem.status) return;
    const oldIndex = tugas.findIndex(t => t.id === active.id);
    const newIndex = tugas.findIndex(t => t.id === over.id);
    urutkanTugas(arrayMove(tugas, oldIndex, newIndex));
  }
  return (
    <section className="bg-white p-8">
      <h2 className="text-2xl font-bold text-slate-800">Papan Tugas</h2>
      <p className="mt-1 text-slate-500">Drag kartu untuk mengubah urutan prioritas.</p>
      <div className="mt-4">
        <Link to="/tugas/baru" className="rounded-lg bg-indigo-600 text-white px-4 py-1 text-sm hover:bg-indigo-700 no-underline">+ Tambah Tugas</Link>
      </div>
      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <FetchTugas />
        <ToDoList />
        <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
          <SortableContext items={tugas.map(t => t.id)} strategy={verticalListSortingStrategy}>
            {tugas.map(t => <SortableCard key={t.id} t={t} />)}
          </SortableContext>
        </DndContext>
      </div>
    </section>
  );
}