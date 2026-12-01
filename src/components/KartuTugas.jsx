const warnaGradient = {
  selesai: "from-emerald-50 to-teal-50 border-emerald-200",
  berjalan: "from-amber-50 to-orange-50 border-amber-200",
  terlewat: "from-rose-50 to-red-50 border-rose-200",
};
const warnaStrip = { selesai: "bg-emerald-500", berjalan: "bg-amber-500", terlewat: "bg-rose-500" };
const warnaBadge = { selesai: "bg-emerald-100 text-emerald-700", berjalan: "bg-amber-100 text-amber-700", terlewat: "bg-rose-100 text-rose-700" };
const labelBadge = { selesai: "Selesai", berjalan: "Berjalan", terlewat: "Terlewat" };

function ikonMatkul(matkul) {
  const m = (matkul || "").toLowerCase();
  if (m.includes("database")) return "🗄️";
  if (m.includes("web")) return "🌐";
  if (m.includes("ai") || m.includes("artificial")) return "🤖";
  if (m.includes("prog") || m.includes("python")) return "🐍";
  if (m.includes("career")) return "💼";
  if (m.includes("software")) return "🛠️";
  return "📘";
}

function hariMenuju(deadline) {
  const bulan = { Jan:0,Feb:1,Mar:2,Apr:3,May:4,Jun:5,Jul:6,Aug:7,Sep:8,Oct:9,Nov:10,Dec:11 };
  const [d, mon] = (deadline || "").split(" ");
  if (!d || bulan[mon] === undefined) return null;
  const target = new Date(2026, bulan[mon], parseInt(d));
  return Math.ceil((target - new Date()) / (1000 * 60 * 60 * 24));
}

export default function KartuTugas({ tugas }) {
  const sisa = hariMenuju(tugas.deadline);
  const mendesak = sisa !== null && sisa <= 1 && sisa >= 0;
  const terlewat = sisa !== null && sisa < 0;
  return (
    <article className={`relative overflow-hidden rounded-xl border p-5 efek-angkat bg-gradient-to-br ${warnaGradient[tugas.status]} hover:shadow-lg transition`}>
      <div className={`absolute left-0 top-0 h-full w-1.5 ${warnaStrip[tugas.status]}`} />
      <div className="flex items-start justify-between">
        <span className="text-2xl">{ikonMatkul(tugas.matkul)}</span>
        <div className="flex items-center gap-2">
          {mendesak && <span className="rounded-full bg-rose-500 text-white text-xs px-2 py-0.5 animate-pulse">Mendesak</span>}
          <span className={`rounded-full px-3 py-1 text-xs font-semibold ${warnaBadge[tugas.status]}`}>{labelBadge[tugas.status]}</span>
        </div>
      </div>
      <h3 className="mt-3 font-bold text-slate-800">{tugas.judul}</h3>
      <p className="mt-1 text-sm text-slate-600">{tugas.matkul} · deadline {tugas.deadline}</p>
      {sisa !== null && (
        <p className={`mt-2 text-xs font-semibold ${terlewat ? "text-rose-600" : mendesak ? "text-amber-600" : "text-slate-500"}`}>
          {terlewat ? `Terlewat ${Math.abs(sisa)} hari` : sisa === 0 ? "Hari ini!" : `H-${sisa}`}
        </p>
      )}
    </article>
  );
}