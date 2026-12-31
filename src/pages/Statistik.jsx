import { useState } from "react";
import { useTugas } from "../context/TugasContext.jsx";
import { useMatkul } from "../context/MatkulContext.jsx";
import DropdownWaktu from "../components/DropdownWaktu.jsx";

export default function Statistik() {
  const { tugas, reloadTugas, loading } = useTugas();
  const { matkul, loading: loadingMatkul, tambahMatkul, ubahMatkul, hapusMatkul } = useMatkul();

  const [namaBaru, setNamaBaru] = useState("");
  const [blokBaru, setBlokBaru] = useState("A");
  const [editId, setEditId] = useState(null);
  const [editNama, setEditNama] = useState("");
  const [editBlok, setEditBlok] = useState("A");

  const perMatkul = tugas.reduce((acc, t) => {
    const nama = t.matkul || "Tanpa mata kuliah";
    acc[nama] = (acc[nama] || 0) + 1;
    return acc;
  }, {});
  const selesai = tugas.filter(t => t.status === "selesai").length;
  const persen = tugas.length ? Math.round((selesai / tugas.length) * 1000) / 10 : 0;
  const blokA = matkul.filter(m => m.blok === "A").length;
  const blokB = matkul.filter(m => m.blok === "B").length;
  const memuat = loading || loadingMatkul;

  async function tambah(e) {
    e.preventDefault();
    if (!namaBaru.trim()) return;
    await tambahMatkul(namaBaru, blokBaru);
    setNamaBaru("");
  }
  function mulaiEdit(m) {
    setEditId(m.id);
    setEditNama(m.nama);
    setEditBlok(m.blok);
  }
  async function simpanEdit(m) {
    if (!editNama.trim()) return;
    await ubahMatkul(m.id, { nama: editNama.trim(), blok: editBlok });
    await reloadTugas();
    setEditId(null);
  }

  return (
    <section className="p-8">
      <h2 className="text-2xl font-bold text-slate-800">Statistik & Progress</h2>

      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-xl bg-white border p-5">
          <p className="text-[15px] text-slate-600">Selesai / Total</p>
          <p className="text-3xl font-bold text-slate-800">{memuat ? "—" : `${selesai} / ${tugas.length}`}</p>
          <div className="mt-3 h-2 w-full rounded-full bg-slate-200">
            <div className="h-2 rounded-full bg-emerald-500 transition-all duration-500" style={{ width: `${memuat ? 0 : persen}%` }} />
          </div>
          <p className="mt-1 text-[13px] text-slate-600">{memuat ? "Memuat..." : `${persen}% selesai`}</p>
        </div>
        <div className="rounded-xl bg-white border p-5">
          <p className="text-[15px] text-slate-600">Total Mata Kuliah</p>
          <p className="text-3xl font-bold text-cyan-700">{memuat ? "—" : matkul.length}</p>
        </div>
        <div className="rounded-xl bg-white border p-5">
          <p className="text-[15px] text-slate-600">Blok A</p>
          <p className="text-3xl font-bold text-cyan-700">{memuat ? "—" : blokA}</p>
        </div>
        <div className="rounded-xl bg-white border p-5">
          <p className="text-[15px] text-slate-600">Blok B</p>
          <p className="text-3xl font-bold text-violet-600">{memuat ? "—" : blokB}</p>
        </div>
      </div>

      <form onSubmit={tambah} className="mt-6 flex flex-wrap gap-2">
        <input value={namaBaru} onChange={e => setNamaBaru(e.target.value)} placeholder="Nama mata kuliah baru" className="flex-1 min-w-56 rounded-lg border px-3 py-2 text-[15px]" />
        <div className="w-32">
          <DropdownWaktu
            value={blokBaru}
            onChange={v => setBlokBaru(v)}
            opsi={[
              { value: "A", label: "Blok A" },
              { value: "B", label: "Blok B" },
            ]}
            placeholder="Blok"
          />
        </div>
        <button type="submit" className="rounded-lg bg-cyan-700 text-white px-4 py-2 text-[15px] font-semibold hover:bg-cyan-800">+ Tambah Mata Kuliah</button>
      </form>

      <div className="mt-6 rounded-xl bg-white border p-5">
        <h3 className="font-bold text-slate-800 mb-3">Daftar Mata Kuliah</h3>
        <ul className="space-y-2">
          {matkul.map(m => {
            const dipakai = tugas.some(t => t.matkul_id === m.id);
            return (
              <li key={m.id} className="flex flex-wrap items-center gap-2 rounded-lg border p-3 text-[15px]">
                {editId === m.id ? (
                  <>
                    <input value={editNama} onChange={e => setEditNama(e.target.value)} className="flex-1 min-w-40 rounded-lg border px-3 py-1" />
                    <div className="w-20">
                      <DropdownWaktu
                        value={editBlok}
                        onChange={v => setEditBlok(v)}
                        opsi={[
                          { value: "A", label: "A" },
                          { value: "B", label: "B" },
                        ]}
                        placeholder="Blok"
                        padat
                      />
                    </div>
                    <button onClick={() => simpanEdit(m)} className="rounded-lg bg-emerald-600 text-white px-3 py-1 text-[13px]">Simpan</button>
                    <button onClick={() => setEditId(null)} className="rounded-lg bg-slate-100 px-3 py-1 text-[13px]">Batal</button>
                  </>
                ) : (
                  <>
                    <span className="font-semibold flex-1">{m.nama}</span>
                    <span className="text-[13px] text-slate-600">Blok {m.blok}</span>
                    <button onClick={() => mulaiEdit(m)} className="text-cyan-700 text-[13px] font-semibold">Ubah</button>
                    {!dipakai && (
                      <button onClick={() => { if (window.confirm(`Hapus mata kuliah "${m.nama}"?`)) hapusMatkul(m.id); }} className="text-rose-500 text-[13px] font-semibold">Hapus</button>
                    )}
                  </>
                )}
              </li>
            );
          })}
        </ul>
        <p className="mt-3 text-[13px] text-slate-600">Tombol Hapus hanya muncul jika matkul belum dipakai tugas.</p>
      </div>

      <div className="mt-6 rounded-xl bg-white border p-5">
        <h3 className="font-bold mb-2">Tugas per Matkul</h3>
        <ul className="space-y-1 text-[15px]">
          {Object.entries(perMatkul).map(([m, n]) => (
            <li key={m} className="flex justify-between"><span>{m}</span><span className="font-semibold">{n}</span></li>
          ))}
        </ul>
      </div>
    </section>
  );
}
