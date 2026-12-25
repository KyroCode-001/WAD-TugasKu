import { useParams, Link } from "react-router";
import { useTugas } from "../context/TugasContext.jsx";

const BULAN = {
  jan: 0, feb: 1, mar: 2, apr: 3, may: 4, jun: 5, jul: 6, aug: 7, sep: 8, oct: 9, nov: 10, dec: 11,
  januari: 0, februari: 1, maret: 2, april: 3, mei: 4, juni: 5, juli: 6,
  agustus: 7, september: 8, oktober: 9, november: 10, desember: 11,
  okt: 9, ags: 7, des: 11,
};

const WARNA_BADGE = {
  selesai: "bg-emerald-100 text-emerald-700",
  berjalan: "bg-amber-100 text-amber-700",
  terlewat: "bg-rose-100 text-rose-700",
};

const LABEL_BADGE = {
  selesai: "Selesai",
  berjalan: "Berjalan",
  terlewat: "Terlewat",
};

function keTanggal(deadline) {
  const parts = (deadline || "").trim().split(/\s+/);
  const hari = parseInt(parts[0], 10);
  const bulan = BULAN[(parts[1] || "").toLowerCase()];
  const tahun = parseInt(parts[2] || "0", 10);
  if (Number.isNaN(hari) || bulan === undefined || Number.isNaN(tahun)) {
    return new Date(8640000000000000);
  }
  return new Date(tahun, bulan, hari);
}

function selisihHari(deadline) {
  const target = keTanggal(deadline);
  const sekarang = new Date();
  const hariIni = new Date(sekarang.getFullYear(), sekarang.getMonth(), sekarang.getDate());
  return Math.round((target - hariIni) / (1000 * 60 * 60 * 24));
}

export default function Kalender() {
  const { tanggal } = useParams();
  const { tugas } = useTugas();
  const hariUnik = [...new Set(tugas.map(t => t.deadline))]
    .sort((a, b) => keTanggal(a) - keTanggal(b));

  const kelompokBulan = hariUnik.reduce((acc, d) => {
    const parts = d.trim().split(/\s+/);
    const key = `${parts[1] || "-"} ${parts[2] || ""}`.trim();
    if (!acc[key]) acc[key] = [];
    acc[key].push(d);
    return acc;
  }, {});

  const adaTugasBerjalan = (d) => tugas.some(t => t.deadline === d && t.status === "berjalan");

  const deadlineTerdekat = hariUnik.find(d => {
    const sisa = selisihHari(d);
    return sisa >= 0 && adaTugasBerjalan(d);
  }) || null;

  const jumlahMingguIni = hariUnik.filter(d => {
    const sisa = selisihHari(d);
    return sisa >= 0 && sisa <= 7 && adaTugasBerjalan(d);
  }).length;

  const byDate = tanggal ? tugas.filter(t => t.deadline === decodeURIComponent(tanggal)) : [];

  const ringkasanTanggal = {
    selesai: byDate.filter(t => t.status === "selesai").length,
    berjalan: byDate.filter(t => t.status === "berjalan").length,
    terlewat: byDate.filter(t => t.status === "terlewat").length,
  };

  const sisaDetail = tanggal ? selisihHari(decodeURIComponent(tanggal)) : null;
  const labelJarak = sisaDetail === null
    ? ""
    : sisaDetail === 0
      ? "Hari ini"
      : sisaDetail === 1
        ? "Besok"
        : sisaDetail > 1
          ? `${sisaDetail} hari lagi`
          : `Sudah lewat ${Math.abs(sisaDetail)} hari`;

  const warnaJarak = sisaDetail === 0
    ? "bg-cyan-50 text-cyan-700"
    : sisaDetail > 0
      ? "bg-amber-50 text-amber-700"
      : "bg-rose-50 text-rose-700";

  if (!tanggal && hariUnik.length === 0) {
    return (
      <section className="p-8">
        <h2 className="text-2xl font-bold text-slate-800">Kalender Deadline</h2>
        <div className="mt-6 rounded-xl bg-white border p-8 text-center">
          <p className="text-4xl">🗓️</p>
          <h3 className="mt-3 text-lg font-bold text-slate-800">Belum ada deadline</h3>
          <p className="mt-1 text-[15px] text-slate-600">
            Tambahkan tugas pertamamu supaya tanggal deadline muncul di sini.
          </p>
          <Link to="/tugas/baru" className="mt-4 inline-block rounded-lg bg-cyan-700 px-4 py-2 text-[15px] font-semibold text-white no-underline hover:bg-cyan-800">
            + Tambah Tugas
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="p-8">
      <h2 className="text-2xl font-bold text-slate-800">Kalender Deadline</h2>
      {!tanggal ? (
        <>
          <p className="mt-2 text-slate-600">Pilih tanggal untuk melihat tugas.</p>

          <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="rounded-xl bg-white border p-4">
              <p className="text-[15px] text-slate-600">Tanggal Deadline</p>
              <p className="mt-1 text-2xl font-bold text-slate-800">{hariUnik.length}</p>
            </div>
            <div className="rounded-xl bg-white border p-4">
              <p className="text-[15px] text-slate-600">Total Tugas</p>
              <p className="mt-1 text-2xl font-bold text-cyan-700">{tugas.length}</p>
            </div>
            <div className="rounded-xl bg-white border p-4">
              <p className="text-[15px] text-slate-600">Deadline Terdekat</p>
              <p className={`mt-1 text-lg font-bold ${deadlineTerdekat ? "text-amber-600" : "text-slate-600"}`}>
                {deadlineTerdekat || "tidak ada"}
              </p>
            </div>
          </div>

          {jumlahMingguIni > 0 && (
            <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-4 text-[15px] text-amber-800">
              Ada <span className="font-bold">{jumlahMingguIni}</span> tanggal deadline dalam 7 hari ke depan.
            </div>
          )}

          <div className="mt-6 space-y-6">
            {Object.entries(kelompokBulan).map(([bulan, daftar]) => (
              <div key={bulan}>
                <div className="flex items-end justify-between border-b border-slate-200 pb-2">
                  <h3 className="text-lg font-bold text-slate-800">{bulan}</h3>
                  <span className="text-[13px] text-slate-600">{daftar.length} tanggal</span>
                </div>
                <ul className="mt-3 space-y-2">
                  {daftar.map(d => {
                    const sisa = selisihHari(d);
                    const hariIni = sisa === 0;
                    const mingguIni = sisa > 0 && sisa <= 7;
                    return (
                      <li key={d} className={`flex items-center justify-between rounded-lg border px-4 py-3 ${
                        hariIni ? "border-cyan-300 bg-cyan-50" : mingguIni ? "border-amber-200 bg-amber-50" : "bg-white"
                      }`}>
                        <div className="flex items-center gap-2">
                          <Link to={`/kalender/${encodeURIComponent(d)}`} className="text-cyan-700 font-semibold">
                            {d}
                          </Link>
                          {hariIni && (
                            <span className="rounded-full bg-cyan-700 px-2 py-0.5 text-[13px] font-semibold text-white">
                              Hari ini
                            </span>
                          )}
                          {mingguIni && (
                            <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[13px] font-semibold text-amber-700">
                              {sisa === 1 ? "Besok" : `${sisa} hari lagi`}
                            </span>
                          )}
                        </div>
                        <span className="text-[13px] text-slate-600">
                          {tugas.filter(t => t.deadline === d).length} tugas
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        </>
      ) : (
        <>
          <Link to="/kalender" className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-4 py-2 text-[15px] font-semibold text-slate-600 shadow-sm hover:bg-slate-50 hover:text-cyan-700 no-underline">
            ← Kembali ke Kalender
          </Link>

          <div className="mt-4">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-2xl font-bold text-slate-800">{decodeURIComponent(tanggal)}</h3>
              {labelJarak && (
                <span className={`rounded-full px-2.5 py-0.5 text-[13px] font-semibold ${warnaJarak}`}>
                  {labelJarak}
                </span>
              )}
            </div>
            <p className="mt-1 text-[15px] text-slate-600">
              {byDate.length} tugas pada tanggal ini
            </p>
          </div>

          <div className="mt-4 grid grid-cols-3 gap-3">
            <div className="rounded-xl bg-white border p-4">
              <p className="text-[13px] text-slate-600">Selesai</p>
              <p className="mt-1 text-2xl font-bold text-emerald-600">{ringkasanTanggal.selesai}</p>
            </div>
            <div className="rounded-xl bg-white border p-4">
              <p className="text-[13px] text-slate-600">Berjalan</p>
              <p className="mt-1 text-2xl font-bold text-amber-600">{ringkasanTanggal.berjalan}</p>
            </div>
            <div className="rounded-xl bg-white border p-4">
              <p className="text-[13px] text-slate-600">Terlewat</p>
              <p className="mt-1 text-2xl font-bold text-rose-600">{ringkasanTanggal.terlewat}</p>
            </div>
          </div>
          {byDate.length === 0 ? (
            <div className="mt-4 rounded-xl bg-white border p-6 text-center">
              <p className="text-2xl">🔎</p>
              <p className="mt-2 text-[15px] text-slate-600">Tidak ada tugas pada tanggal ini.</p>
            </div>
          ) : (
            <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
              {byDate.map(t => (
                <article key={t.id} className="rounded-xl bg-white border p-5">
                  <span className={`rounded-full px-3 py-1 text-xs font-semibold ${WARNA_BADGE[t.status]}`}>
                    {LABEL_BADGE[t.status]}
                  </span>
                  <Link to={`/tugas/${t.id}`} className="mt-3 block no-underline">
                    <h4 className="text-lg font-bold text-slate-800 hover:text-cyan-700">{t.judul}</h4>
                  </Link>
                  <p className="mt-1 text-[15px] text-slate-600">{t.matkul}</p>
                </article>
              ))}
            </div>
          )}
        </>
      )}
    </section>
  );
}