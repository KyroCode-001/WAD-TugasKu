import { useEffect, useRef, useState } from "react";

export default function DropdownPilihan({ value, onChange, opsi, placeholder = "Pilih" }) {
  const [buka, setBuka] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    function klikLuar(e) {
      if (ref.current && !ref.current.contains(e.target)) setBuka(false);
    }
    document.addEventListener("mousedown", klikLuar);
    return () => document.removeEventListener("mousedown", klikLuar);
  }, []);

  const label = opsi.find(o => String(o.value) === String(value))?.label || "";

  return (
    <div ref={ref} className="relative">
      <button type="button" onClick={() => setBuka(!buka)}
        className="w-full flex items-center justify-between rounded-xl border-2 border-slate-200 bg-white px-4 py-2.5 text-left text-sm shadow-sm focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none">
        <span className={label ? "text-slate-800" : "text-slate-400"}>{label || placeholder}</span>
        <svg className="w-4 h-4 text-slate-500 mr-3" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {buka && (
        <ul className="absolute z-20 mt-1 w-full max-h-60 overflow-y-auto rounded-xl border-2 border-slate-200 bg-white shadow-lg">
          {opsi.map(o => (
            <li key={o.value}>
              <button type="button"
                onClick={() => { onChange(String(o.value)); setBuka(false); }}
                className={`w-full text-left px-4 py-2 text-sm hover:bg-indigo-50 ${
                  String(value) === String(o.value) ? "bg-indigo-100 font-semibold text-indigo-700" : "text-slate-700"
                }`}>
                {o.label}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}