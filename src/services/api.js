const BASE = import.meta.env.VITE_API_URL || "http://localhost:3000/api";

async function request(path, options = {}) {
  const res = await fetch(`${BASE}${path}`, {
    headers: { "Content-Type": "application/json", ...(options.headers || {}) },
    ...options,
  });

  const data = await res.json().catch(() => null);

  if (!res.ok) {
    throw new Error(data?.error || "Terjadi kesalahan saat menghubungi server");
  }

  return data;
}

export const api = {
  getTugas: () => request("/tugas"),
  tambahTugas: (body) => request("/tugas", { method: "POST", body: JSON.stringify(body) }),
  ubahTugas: (id, body) => request(`/tugas/${id}`, { method: "PUT", body: JSON.stringify(body) }),
  hapusTugas: (id) => request(`/tugas/${id}`, { method: "DELETE" }),

  getMatkul: () => request("/matkul"),
  tambahMatkul: (body) => request("/matkul", { method: "POST", body: JSON.stringify(body) }),
  ubahMatkul: (id, body) => request(`/matkul/${id}`, { method: "PUT", body: JSON.stringify(body) }),
  hapusMatkul: (id) => request(`/matkul/${id}`, { method: "DELETE" }),
};
