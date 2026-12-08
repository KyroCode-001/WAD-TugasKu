const warnaGradient = {
  selesai: "from-emerald-50 to-teal-50 border-emerald-200",
  berjalan: "from-amber-50 to-orange-50 border-amber-200",
  terlewat: "from-rose-50 to-red-50 border-rose-200",
};
const warnaStrip = { selesai: "bg-emerald-500", berjalan: "bg-amber-500", terlewat: "bg-rose-500" };
const warnaBadge = { selesai: "bg-emerald-100 text-emerald-700", berjalan: "bg-amber-100 text-amber-700", terlewat: "bg-rose-100 text-rose-700" };
const labelBadge = { selesai: "Selesai", berjalan: "Berjalan", terlewat: "Terlewat" };

const bulan = { jan:0,feb:1,mar:2,apr:3,may:4,jun:5,jul:6,aug:7,sep:8,oct:9,nov:10,dec:11,
  januari:0,februari:1,maret:2,april:3,mei:4,juni:5,juli:6,agustus:7,september:8,oktober:9,november:10,desember:11,
  okt:9, ags:7, des:11 };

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
  const parts = (deadline || "").trim().split(/\s+/);
  if (parts.length < 2) return null;
  const d = parseInt(parts[0]);
  const mon = (parts[1] || "").toLowerCase();
  const y = parts[2] ? parseInt(parts[2]) : new Date().getFullYear();
  if (isNaN(d) || bulan[mon] === undefined || isNaN(y)) return null;
  const target = new Date(y, bulan[mon], d);
  return Math.ceil((target - new Date()) / (1000 * 60 * 60 * 24));
}

function tampilDeadline(deadline) {
  const parts = (deadline || "").trim().split(/\s+/);
  if (parts.length < 2) return deadline;
  parts[1] = parts[1].charAt(0).toUpperCase() + parts[1].slice(1).toLowerCase();
  return parts.join(" ");
}

export default function KartuTugas({ tugas, lift = false }) {
  const sisa = hariMenuju(tugas.deadline);
  const mendesak = sisa !== null && sisa <= 1 && sisa >= 0;
  const terlewat = sisa !== null && sisa < 0;
  return (
    <article className={`relative overflow-hidden rounded-xl border p-5 bg-gradient-to-br ${warnaGradient[tugas.status]} ${lift ? "efek-angkat hover:shadow-lg" : ""} transition`}>
      <div className={`absolute left-0 top-0 h-full w-1.5 ${warnaStrip[tugas.status]}`} />
      <div className="flex items-start justify-between">
        <span className="text-2xl">{ikonMatkul(tugas.matkul)}</span>
        <span className={`rounded-full px-3 py-1 text-xs font-semibold ${warnaBadge[tugas.status]}`}>{labelBadge[tugas.status]}</span>
      </div>
      <h3 className="mt-3 font-bold text-slate-800">{tugas.judul}</h3>
      <p className="mt-1 text-sm text-slate-600">{tugas.matkul} · deadline {tampilDeadline(tugas.deadline)}</p>
      {!terlewat && sisa !== null && (
        <p className={`mt-2 text-xs font-semibold ${mendesak ? "text-amber-600" : "text-slate-500"}`}>
          {sisa === 0 ? "Hari ini!" : `H-${sisa}`}
        </p>
      )}
    </article>
  );
}