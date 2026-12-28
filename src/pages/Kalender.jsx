import { useState, useEffect } from "react";
import { Link } from "react-router";
import { useTugas } from "../context/TugasContext.jsx";

const BULAN = {
  jan: 0, feb: 1, mar: 2, apr: 3, may: 4, jun: 5, jul: 6, aug: 7, sep: 8, oct: 9, nov: 10, dec: 11,
  januari: 0, februari: 1, maret: 2, april: 3, mei: 4, juni: 5, juli: 6,
  agustus: 7, september: 8, oktober: 9, november: 10, desember: 11,
  okt: 9, ags: 7, des: 11,
};

const NAMA_BULAN = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Ags", "Sep", "Okt", "Nov", "Des"];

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

function bagianDeadline(deadline) {
  const parts = (deadline || "").trim().split(/\s+/);
  const indeks = BULAN[(parts[1] || "").toLowerCase()];
  return {
    bulan: indeks === undefined ? "" : NAMA_BULAN[indeks],
    tahun: parts[2] || "",
  };
}

export default function Kalender() {
  const { tugas } = useTugas();
  const [tahunBuka, setTahunBuka] = useState(null);
  const [bulanBuka, setBulanBuka] = useState(null);

  const tugasValid = tugas.filter(t => {
    const { bulan, tahun } = bagianDeadline(t.deadline);
    const nomorTahun = parseInt(tahun, 10);
    return Boolean(bulan) && !Number.isNaN(nomorTahun) && nomorTahun >= 2026;
  });

  const hariUnik = [...new Set(tugasValid.map(t => t.deadline))]
    .sort((a, b) => keTanggal(a) - keTanggal(b));

  const adaTugasBerjalan = (d) => tugasValid.some(t => t.deadline === d && t.status === "berjalan");

  const deadlineTerdekat = hariUnik.find(d => {
    const sisa = selisihHari(d);
    return sisa >= 0 && adaTugasBerjalan(d);
  }) || null;

  const jumlahMingguIni = hariUnik.filter(d => {
    const sisa = selisihHari(d);
    return sisa >= 0 && sisa <= 7 && adaTugasBerjalan(d);
  }).length;

  const kelompok = {};
  tugasValid.forEach(t => {
    const { bulan, tahun } = bagianDeadline(t.deadline);
    const nomorTahun = parseInt(tahun, 10);
    if (!bulan || Number.isNaN(nomorTahun) || nomorTahun < 2026) return;

    if (!kelompok[tahun]) kelompok[tahun] = {};
    if (!kelompok[tahun][bulan]) kelompok[tahun][bulan] = [];
    kelompok[tahun][bulan].push(t);
  });

  const tahunUrut = Object.keys(kelompok).sort((a, b) => Number(b) - Number(a));

  const bulanUrut = {};
  tahunUrut.forEach(tahun => {
    bulanUrut[tahun] = Object.keys(kelompok[tahun]).sort((a, b) => {
      const indeksA = BULAN[a.toLowerCase()] ?? 0;
      const indeksB = BULAN[b.toLowerCase()] ?? 0;
      return indeksB - indeksA;
    });

    bulanUrut[tahun].forEach(bulan => {
      kelompok[tahun][bulan].sort((a, b) => {
        const selisih = keTanggal(b.deadline) - keTanggal(a.deadline);
        if (selisih !== 0) return selisih;
        return a.judul.localeCompare(b.judul, "id");
      });
    });
  });

  const tahunAktif = tahunUrut.includes(tahunBuka) ? tahunBuka : tahunUrut[0];
  const bulanAktif = tahunAktif && bulanUrut[tahunAktif]?.includes(bulanBuka)
    ? bulanBuka
    : (tahunAktif ? bulanUrut[tahunAktif]?.[0] : null);

  useEffect(() => {
    if (tugasValid.length === 0) {
      setTahunBuka(null);
      setBulanBuka(null);
      return;
    }

    const tahunSekarang = String(new Date().getFullYear());
    const tahunAwal = kelompok[tahunSekarang] ? tahunSekarang : tahunUrut[0];
    setTahunBuka(tahunAwal || null);
    setBulanBuka(tahunAwal ? (bulanUrut[tahunAwal]?.[0] || null) : null);
  }, [tugasValid.length]);

  function toggleTahun(tahun) {
    setTahunBuka(sebelumnya => (sebelumnya === tahun ? null : tahun));
    setBulanBuka(null);
  }

  function toggleBulan(bulan) {
    setBulanBuka(sebelumnya => (sebelumnya === bulan ? null : bulan));
  }

  if (tugasValid.length === 0) {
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
      <p className="mt-2 text-slate-600">Buka tahun, lalu bulan, untuk melihat tugas.</p>

      <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="rounded-xl bg-white border p-4">
          <p className="text-[15px] text-slate-600">Tugas Terlewat</p>
          <p className="mt-1 text-2xl font-bold text-rose-600">{tugasValid.filter(t => t.status === "terlewat").length}</p>
        </div>
        <div className="rounded-xl bg-white border p-4">
          <p className="text-[15px] text-slate-600">Total Tugas</p>
          <p className="mt-1 text-2xl font-bold text-cyan-700">{tugasValid.length}</p>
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

      <div className="mt-6 space-y-3">
        {tahunUrut.map(tahun => {
          const tahunTerbuka = tahunAktif === tahun;
          const totalTahun = Object.values(kelompok[tahun])
            .reduce((total, daftar) => total + daftar.length, 0);

          return (
            <div key={tahun} className="rounded-xl bg-white border overflow-hidden">
              <button
                type="button"
                onClick={() => toggleTahun(tahun)}
                className="w-full flex items-center justify-between gap-3 px-5 py-4 text-left hover:bg-slate-50"
              >
                <div>
                  <h3 className="text-lg font-bold text-slate-800">{tahun}</h3>
                  <p className="text-[13px] text-slate-600">{totalTahun} tugas</p>
                </div>
                <span className="text-xl font-bold text-cyan-700">{tahunTerbuka ? "−" : "+"}</span>
              </button>

              {tahunTerbuka && (
                <div className="border-t border-slate-200 p-4 space-y-3">
                  {bulanUrut[tahun].map(bulan => {
                    const bulanTerbuka = bulanAktif === bulan;
                    const daftarTugas = kelompok[tahun][bulan];

                    return (
                      <div key={bulan} className="rounded-lg border border-slate-200 overflow-hidden">
                        <button
                          type="button"
                          onClick={() => toggleBulan(bulan)}
                          className="w-full flex items-center justify-between gap-3 px-4 py-3 text-left hover:bg-slate-50"
                        >
                          <div>
                            <h4 className="font-semibold text-slate-800">{bulan} {tahun}</h4>
                            <p className="text-[13px] text-slate-600">{daftarTugas.length} tugas</p>
                          </div>
                          <span className="text-lg font-bold text-cyan-700">{bulanTerbuka ? "−" : "+"}</span>
                        </button>

                        {bulanTerbuka && (
                          <div className="border-t border-slate-200 p-4 space-y-3">
                            {daftarTugas.map(t => (
                              <article key={t.id} className="rounded-lg bg-slate-50 border border-slate-200 p-4">
                                <div className="flex flex-wrap items-center justify-between gap-2">
                                  <span className={`rounded-full px-3 py-1 text-xs font-semibold ${WARNA_BADGE[t.status]}`}>
                                    {LABEL_BADGE[t.status]}
                                  </span>
                                  <span className="text-[13px] text-slate-600">{t.deadline}</span>
                                </div>
                                <Link to={`/tugas/${t.id}`} className="mt-3 block no-underline">
                                  <h5 className="text-lg font-bold text-slate-800 hover:text-cyan-700">{t.judul}</h5>
                                </Link>
                                <p className="mt-1 text-[15px] text-slate-600">{t.matkul}</p>
                              </article>
                            ))}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
