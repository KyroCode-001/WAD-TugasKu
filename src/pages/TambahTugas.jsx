import { useState } from "react";
import { useNavigate, Link } from "react-router";
import { useTugas } from "../context/TugasContext.jsx";
import { useMatkul } from "../context/MatkulContext.jsx";
import DropdownWaktu from "../components/DropdownWaktu.jsx";

const bulanList = ["Jan","Feb","Mar","Apr","Mei","Jun","Jul","Ags","Sep","Okt","Nov","Des"];
const tahunSekarang = new Date().getFullYear();
const tahunList = Array.from({ length: 5 }, (_, i) => tahunSekarang + i);
const bulanIndex = { Jan:0, Feb:1, Mar:2, Apr:3, Mei:4, Jun:5, Jul:6, Ags:7, Sep:8, Okt:9, Nov:10, Des:11 };

function hariIni() {
  const d = new Date();
  return {
    hari: String(d.getDate()),
    bulan: bulanList[d.getMonth()],
    tahun: String(d.getFullYear()),
  };
}

export default function TambahTugas() {
  const init = hariIni();
  const [form, setForm] = useState({ judul: "", matkul_id: "", hari: init.hari, bulan: init.bulan, tahun: init.tahun });
  const navigate = useNavigate();
  const { tambahTugas } = useTugas();
  const { matkul } = useMatkul();

  function kapital(str) {
    if (!str) return str;
    return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
  }

  const sekarang = new Date();
  const hariIniObj = new Date(sekarang.getFullYear(), sekarang.getMonth(), sekarang.getDate());
  const pilihan = new Date(Number(form.tahun), bulanIndex[form.bulan], Number(form.hari));
  const deadlineLewat = pilihan < hariIniObj;

  function submit(e) {
    e.preventDefault();
    if (!form.judul.trim() || !form.matkul_id || !form.hari || !form.bulan || !form.tahun || deadlineLewat) return;
    const deadline = `${form.hari} ${kapital(form.bulan)} ${form.tahun}`;
    tambahTugas({ judul: form.judul, matkul_id: Number(form.matkul_id), deadline });
    navigate("/deadline");
  }

  return (
    <section className="p-8">
      <div className="max-w-2xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-3xl font-bold text-slate-800">Tambah Tugas Baru</h2>
            <p className="mt-1 text-slate-600">Isi detail tugas dan tentukan deadline-nya.</p>
          </div>
          <Link to="/deadline" className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-4 py-2 text-[15px] font-semibold text-slate-600 shadow-sm hover:bg-slate-50 hover:text-cyan-700 no-underline">
            ← Kembali
          </Link>
        </div>

        <form onSubmit={submit} className="bg-white rounded-2xl border-2 border-slate-100 shadow-md p-6 space-y-5">
          <div>
            <label className="block text-[15px] font-semibold text-slate-700 mb-1">Judul Tugas</label>
            <input value={form.judul} onChange={e => setForm({ ...form, judul: e.target.value })}
              className="w-full rounded-xl border-2 border-slate-200 px-4 py-2.5 text-[15px] shadow-sm focus:border-cyan-600 focus:ring-2 focus:ring-cyan-200 outline-none" />
          </div>

          <div>
            <label className="block text-[15px] font-semibold text-slate-700 mb-1">Mata Kuliah</label>
            <DropdownWaktu
              value={form.matkul_id}
              onChange={v => setForm({ ...form, matkul_id: v })}
              opsi={matkul.map(m => ({ value: String(m.id), label: m.nama }))}
              placeholder="Pilih Mata Kuliah"
            />
          </div>

          <div>
            <label className="block text-[15px] font-semibold text-slate-700 mb-2">Deadline</label>
            <div className="grid grid-cols-3 gap-3">
              <div className="rounded-xl border-2 border-slate-200 bg-slate-50 p-2">
                <p className="text-[13px] font-semibold text-slate-600 mb-1 text-center">Tanggal</p>
                <DropdownWaktu
                  value={form.hari}
                  onChange={v => setForm({ ...form, hari: v })}
                  opsi={Array.from({ length: 31 }, (_, i) => ({ value: String(i + 1), label: String(i + 1) }))}
                  placeholder="Tanggal"
                />
              </div>
              <div className="rounded-xl border-2 border-slate-200 bg-slate-50 p-2">
                <p className="text-[13px] font-semibold text-slate-600 mb-1 text-center">Bulan</p>
                <DropdownWaktu
                  value={form.bulan}
                  onChange={v => setForm({ ...form, bulan: v })}
                  opsi={bulanList.map(b => ({ value: b, label: b }))}
                  placeholder="Bulan"
                />
              </div>
              <div className="rounded-xl border-2 border-slate-200 bg-slate-50 p-2">
                <p className="text-[13px] font-semibold text-slate-600 mb-1 text-center">Tahun</p>
                <DropdownWaktu
                  value={form.tahun}
                  onChange={v => setForm({ ...form, tahun: v })}
                  opsi={tahunList.map(y => ({ value: String(y), label: String(y) }))}
                  placeholder="Tahun"
                />
              </div>
            </div>
            {deadlineLewat && (
              <p className="mt-2 text-[13px] font-semibold text-rose-600">
                Tugas tidak bisa disimpan karena deadline sudah lewat dari hari ini. Pilih tanggal hari ini atau setelahnya.
              </p>
            )}
            {!deadlineLewat && (
              <p className="mt-2 text-[13px] text-slate-600">Default: tanggal hari ini. Ubah lewat daftar di atas.</p>
            )}
          </div>

          <button type="submit" disabled={deadlineLewat}
            className={`w-full rounded-xl py-3 text-[15px] font-semibold shadow-sm ${
              deadlineLewat
                ? "bg-slate-200 text-slate-400 cursor-not-allowed"
                : "bg-cyan-700 text-white hover:bg-cyan-800"
            }`}>
            Simpan Tugas
          </button>
        </form>
      </div>
    </section>
  );
}
