import { useParams, useNavigate, Link } from "react-router";
import { useState, useEffect } from "react";
import { useTugas } from "../context/TugasContext.jsx";

const warnaBadge = {
  selesai: "bg-emerald-100 text-emerald-700",
  berjalan: "bg-amber-100 text-amber-700",
  terlewat: "bg-rose-100 text-rose-700",
};
const labelBadge = { selesai: "Selesai", berjalan: "Berjalan", terlewat: "Terlewat" };
const bulanList = ["Jan","Feb","Mar","Apr","Mei","Jun","Jul","Ags","Sep","Okt","Nov","Des"];

function parseDeadline(dl) {
  const parts = (dl || "").trim().split(/\s+/);
  const hari = parts[0] || "1";
  const bulan = parts[1] ? parts[1].charAt(0).toUpperCase() + parts[1].slice(1).toLowerCase() : "Jan";
  const tahun = parts[2] || String(new Date().getFullYear());
  return { hari, bulan, tahun };
}

function kapital(str) {
  if (!str) return str;
  return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
}

export default function DetailTugas() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { tugas, ubahStatus, ubahDeadline, hapusTugas } = useTugas();
  const t = tugas.find(x => String(x.id) === String(id));

  const parsed = t ? parseDeadline(t.deadline) : { hari: "1", bulan: "Jan", tahun: "2026" };
  const [edit, setEdit] = useState(false);
  const [dl, setDl] = useState(parsed);

   useEffect(() => {
    if (!t) return;
    setEdit(false);
    setDl(parseDeadline(t.deadline));
  }, [id]);

  if (!t) {
    return (
      <section className="p-8">
        <div className="max-w-xl mx-auto text-center">
          <h2 className="text-2xl font-bold text-rose-600">Tugas tidak ditemukan</h2>
          <Link to="/deadline" className="mt-4 inline-block text-cyan-700 font-semibold">← Kembali ke Papan Tugas</Link>
        </div>
      </section>
    );
  }

  function simpanDeadline() {
    const deadline = `${dl.hari} ${kapital(dl.bulan)} ${dl.tahun}`;
    ubahDeadline(t.id, deadline);
    setEdit(false);
  }

  return (
    <section className="p-8">
      <div className="max-w-2xl mx-auto">
        <button onClick={() => navigate(-1)} className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-4 py-2 text-[15px] font-semibold text-slate-600 shadow-sm hover:bg-slate-50 hover:text-cyan-700 mb-6">
          ← Kembali
        </button>

        <article className="rounded-2xl bg-white border-2 border-slate-100 shadow-md p-6">
          <div className="flex items-start justify-between">
            <span className={`rounded-full px-3 py-1 text-xs font-semibold ${warnaBadge[t.status]}`}>{labelBadge[t.status]}</span>
          </div>
          <h2 className="mt-4 text-2xl font-bold text-slate-800">{t.judul}</h2>
          <p className="mt-2 text-slate-600">{t.matkul}</p>

          {/* Deadline (editable) */}
          <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-4">
            <div className="flex items-center justify-between mb-2">
              <p className="text-[15px] font-semibold text-slate-700">Deadline</p>
              {!edit && (
                <button onClick={() => { setDl(parseDeadline(t.deadline)); setEdit(true); }} className="text-[13px] font-semibold text-cyan-700 hover:text-cyan-800">
                  ✏️ Edit
                </button>
              )}
            </div>
            {!edit ? (
              <p className="text-slate-700 font-semibold">{t.deadline}</p>
            ) : (
              <div className="flex gap-2">
                <select value={dl.hari} onChange={e => setDl({ ...dl, hari: e.target.value })} className="rounded-lg border border-slate-200 px-2 py-1 text-[15px]">
                  {Array.from({ length: 31 }, (_, i) => i + 1).map(d => <option key={d} value={d}>{d}</option>)}
                </select>
                <select value={dl.bulan} onChange={e => setDl({ ...dl, bulan: e.target.value })} className="rounded-lg border border-slate-200 px-2 py-1 text-[15px]">
                  {bulanList.map(b => <option key={b} value={b}>{b}</option>)}
                </select>
                <select value={dl.tahun} onChange={e => setDl({ ...dl, tahun: e.target.value })} className="rounded-lg border border-slate-200 px-2 py-1 text-[15px]">
                  {[2026,2027,2028,2029,2030].map(y => <option key={y} value={y}>{y}</option>)}
                </select>
                <button onClick={simpanDeadline} className="rounded-lg bg-cyan-700 text-white px-3 py-1 text-[15px] font-semibold hover:bg-cyan-800">Simpan</button>
                <button onClick={() => setEdit(false)} className="rounded-lg bg-slate-100 text-slate-600 px-3 py-1 text-[15px] font-semibold hover:bg-slate-200">Batal</button>
              </div>
            )}
          </div>

          <div className="mt-6 flex flex-wrap gap-2">
            <button onClick={() => ubahStatus(t.id, "berjalan")} className="rounded-lg bg-amber-500 text-white px-4 py-2 text-[15px] font-semibold hover:bg-amber-600 shadow-sm">
              Berjalan
            </button>
            <button onClick={() => ubahStatus(t.id, "selesai")} className="rounded-lg bg-emerald-600 text-white px-4 py-2 text-[15px] font-semibold hover:bg-emerald-700 shadow-sm">
              Tandai Selesai
            </button>
            <button onClick={() => ubahStatus(t.id, "terlewat")} className="rounded-lg bg-rose-500 text-white px-4 py-2 text-[15px] font-semibold hover:bg-rose-600 shadow-sm">
              Tandai Terlewat
            </button>
            <button onClick={() => { if (window.confirm("Hapus tugas ini? Tindakan tidak bisa dibatalkan.")) { hapusTugas(t.id); navigate("/deadline"); } }} className="rounded-lg bg-slate-100 text-rose-600 px-4 py-2 text-[15px] font-semibold hover:bg-rose-50 border border-rose-200">
              Hapus
            </button>
          </div>
          <p className="mt-3 text-[13px] text-slate-600">Status dapat diubah ke Berjalan / Selesai / Terlewat kapan saja. Deadline dapat diedit kapan saja.</p>
        </article>
      </div>
    </section>
  );
}