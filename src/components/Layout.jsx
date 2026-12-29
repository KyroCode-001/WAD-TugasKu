import { NavLink, Outlet, useLocation } from "react-router";
import { useLayoutEffect } from "react";
import { Toaster } from "react-hot-toast";

export default function Layout() {
  const link = "no-underline text-cyan-700 hover:text-cyan-700";
  const aktif = "text-cyan-700 font-semibold";
  const location = useLocation();
  useLayoutEffect(() => { window.scrollTo(0, 0); }, [location.pathname]);

  return (
    <>
      <header className="flex items-center justify-between px-8 py-4 bg-white border-b shadow-sm">
        <NavLink to="/" className="text-2xl font-bold no-underline text-slate-800">
          TugasKu<span className="text-cyan-400">.</span>
        </NavLink>
        <nav>
          <ul className="flex gap-6 list-none">
            <li><NavLink to="/" end className={({ isActive }) => (isActive ? aktif : link)}>Beranda</NavLink></li>
            <li><NavLink to="/deadline" className={({ isActive }) => (isActive ? aktif : link)}>Deadline</NavLink></li>
            <li><NavLink to="/kalender" className={({ isActive }) => (isActive ? aktif : link)}>Kalender</NavLink></li>
            <li><NavLink to="/statistik" className={({ isActive }) => (isActive ? aktif : link)}>Statistik</NavLink></li>
            <li><NavLink to="/arsip" className={({ isActive }) => (isActive ? aktif : link)}>Arsip</NavLink></li>
            <li><NavLink to="/tips" className={({ isActive }) => (isActive ? aktif : link)}>Tips</NavLink></li>
            <li><NavLink to="/latihan" className={({ isActive }) => (isActive ? aktif : link)}>Aktivitas</NavLink></li>
          </ul>
        </nav>
      </header>

      <main className="min-h-screen p-8 md:p-10 bg-slate-50">
        <Outlet />
      </main>
      <Toaster position="top-right" />

      <footer id="kontak" className="bg-slate-900 text-slate-300 p-8 md:p-10">
        <div className="flex flex-col md:flex-row gap-8">
          <div className="flex-1">
            <p className="text-2xl font-bold text-white">TugasKu<span className="text-cyan-400">.</span></p>
          </div>
          <p className="flex-1 text-[15px] leading-relaxed">Papan pemantau tugas dan deadline mata kuliah Computer Science — satu page untuk semua.</p>
          <div className="flex-1 text-[15px] md:text-right">
            <p>Muhammad Irsyad Syafei</p>
            <p className="mt-1">mirsyadsyafei@gmail.com</p>
            <p className="mt-1">Depok, Indonesia</p>
          </div>
        </div>
        <p className="mt-8 border-t border-slate-700 pt-4 text-[13px] text-slate-400">© 2026 TugasKu by KyroCode.inc — dikelola dengan Git, disimpan di GitHub.</p>
      </footer>
    </>
  );
}