const caraPakai = [
  {
    nomor: "1",
    judul: "Catat saat diumumkan",
    desc: "Buka Tambah Tugas, pilih mata kuliah, lalu isi deadline. Jangan menunggu sampai ingat lagi.",
  },
  {
    nomor: "2",
    judul: "Cek papan dan kalender",
    desc: "Luangkan dua menit setiap pagi atau malam untuk melihat deadline terdekat.",
  },
  {
    nomor: "3",
    judul: "Tandai setelah selesai",
    desc: "Tandai selesai setelah tugas benar-benar dikumpulkan, supaya statistik dan arsip tetap jujur.",
  },
];

const bagianTips = [
  {
    icon: "🗓️",
    judul: "Atur Deadline",
    pengantar: "Deadline yang rapi lebih menolong daripada semangat semalam.",
    tips: [
      "Isi deadline internal lebih awal satu atau dua hari dari deadline dosen.",
      "Beri jarak minimal satu hari antara dua tugas besar.",
      "Jangan menumpuk semua deadline di akhir minggu.",
      "Pecah tugas besar menjadi beberapa item di ToDoList.",
      "Untuk tugas kelompok, catat juga bagian yang harus kamu selesaikan sendiri.",
    ],
  },
  {
    icon: "🎯",
    judul: "Saat Mengerjakan",
    pengantar: "Mulai dari langkah kecil yang jelas, bukan dari rasa panik.",
    tips: [
      "Satu tugas cukup punya satu langkah berikutnya yang jelas.",
      "Kerjakan bagian yang paling tidak nyaman lebih dulu.",
      "Gunakan ToDoList untuk rencana hari ini, bukan seluruh semester.",
      "Saat sesi fokus, jauhkan HP dan tutup tab yang tidak perlu.",
      "Kerjakan dalam potongan 25 sampai 30 menit, lalu beri jeda sebentar.",
    ],
  },
  {
    icon: "📊",
    judul: "Evaluasi Mingguan",
    pengantar: "Melihat pola lebih berguna daripada hanya mengejar daftar.",
    tips: [
      "Akhir pekan, buka tugas terlewat dan cari tahu penyebabnya.",
      "Cek Statistik Blok A dan B untuk melihat beban yang tidak seimbang.",
      "Bandingkan deadline dengan waktu pengerjaan yang benar-benar kamu butuhkan.",
      "Gunakan Arsip untuk melihat matkul mana yang sering selesai lebih awal.",
    ],
  },
  {
    icon: "🧹",
    judul: "Jaga Data Tetap Rapi",
    pengantar: "Data yang rapi membuat papan, kalender, dan statistik tetap akurat.",
    tips: [
      "Gunakan satu nama resmi untuk setiap mata kuliah.",
      "Isi mata kuliah dari daftar, jangan membuat nama baru yang mirip.",
      "Kalau deadline berubah, segera edit lewat halaman Detail Tugas.",
      "Perbarui status saat berpindah konteks, misalnya setelah kelas selesai.",
      "Jangan menghapus tugas terlewat hanya supaya papan terlihat bersih.",
    ],
  },
];

export default function Tips() {
  return (
    <section className="p-8 animasi-muncul">
      <h2 className="text-2xl font-bold text-slate-800">Tips Anti Kebut Semalam</h2>
      <p className="mt-1 text-slate-600">Kebiasaan kecil penjaga deadline, dari mencatat sampai mengevaluasi.</p>

      {/* Cara pakai */}
      <div className="mt-6 rounded-xl bg-white border p-5">
        <div className="flex items-start gap-3">
          <span className="text-2xl">🚀</span>
          <div>
            <h3 className="font-bold text-slate-800">Cara Pakai TugasKu</h3>
            <p className="mt-1 text-[15px] text-slate-600">Tiga kebiasaan singkat agar aplikasi ini benar-benar membantu.</p>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-1 md:grid-cols-3 gap-4">
          {caraPakai.map(langkah => (
            <div key={langkah.nomor} className="rounded-lg bg-slate-50 border border-slate-200 p-4">
              <p className="text-[15px] font-bold text-cyan-700">Langkah {langkah.nomor}</p>
              <h4 className="mt-1 font-semibold text-slate-800">{langkah.judul}</h4>
              <p className="mt-1 text-[15px] text-slate-600">{langkah.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Panel per bagian */}
      <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
        {bagianTips.map(bagian => (
          <article key={bagian.judul} className="rounded-xl bg-white border p-5">
            <div className="flex items-start gap-3">
              <span className="text-2xl">{bagian.icon}</span>
              <div>
                <h3 className="font-bold text-slate-800">{bagian.judul}</h3>
                <p className="mt-1 text-[15px] text-slate-600">{bagian.pengantar}</p>
              </div>
            </div>

            <ul className="mt-4 space-y-3">
              {bagian.tips.map((tip, index) => (
                <li key={tip} className="flex gap-3 text-[15px] text-slate-700">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-cyan-50 text-[13px] font-bold text-cyan-700">
                    {index + 1}
                  </span>
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>

      <p className="mt-6 text-[15px] text-slate-600">
        Mulai dari satu langkah kecil hari ini. Deadline lebih mudah dijaga kalau tidak diingat sendirian.
      </p>
    </section>
  );
}
