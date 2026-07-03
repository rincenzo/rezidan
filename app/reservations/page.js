"use client";

import { useEffect, useState } from "react";

const STATUS_LABEL = {
  pending: "Menunggu",
  approved: "Disetujui",
  rejected: "Ditolak",
};

export default function ReservationsAdminPage() {
  const [reservations, setReservations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");

  async function load() {
    setLoading(true);
    const res = await fetch("/api/reservations");
    const data = await res.json();
    setReservations(Array.isArray(data) ? data : []);
    setLoading(false);
  }

  useEffect(() => {
    load();
  }, []);

  async function updateStatus(res_, status) {
    const response = await fetch(`/api/reservations/${res_.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...res_, status }),
    });
    if (response.ok) {
      setReservations((prev) =>
        prev.map((r) => (r.id === res_.id ? { ...r, status } : r))
      );
    } else {
      alert("Gagal memperbarui status.");
    }
  }

  async function handleDelete(id, name) {
    if (!confirm(`Hapus reservasi atas nama "${name}"?`)) return;
    const res = await fetch(`/api/reservations/${id}`, { method: "DELETE" });
    if (res.ok) {
      setReservations((prev) => prev.filter((r) => r.id !== id));
    } else {
      alert("Gagal menghapus reservasi.");
    }
  }

  const visible =
    filter === "all" ? reservations : reservations.filter((r) => r.status === filter);

  return (
    <div>
      <p className="page-eyebrow">Panel Admin</p>
      <h1 className="page-title">Buku Reservasi</h1>
      <p className="page-sub">
        Tinjau seluruh pengajuan reservasi, setujui atau tolak, dan kelola datanya.
      </p>

      <div className="toolbar">
        <div style={{ display: "flex", gap: 8 }}>
          {["all", "pending", "approved", "rejected"].map((s) => (
            <button
              key={s}
              onClick={() => setFilter(s)}
              className={`btn btn-small ${filter === s ? "" : "btn-secondary"}`}
            >
              {s === "all" ? "Semua" : STATUS_LABEL[s]}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <p>Memuat data...</p>
      ) : visible.length === 0 ? (
        <div className="empty-state">Tidak ada reservasi pada kategori ini.</div>
      ) : (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Fasilitas</th>
                <th>Tanggal</th>
                <th>Jam</th>
                <th>Pemesan</th>
                <th>Status</th>
                <th>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {visible.map((r) => (
                <tr key={r.id}>
                  <td>{r.facilities?.name || "-"}</td>
                  <td>{r.reservation_date}</td>
                  <td>{r.start_time?.slice(0, 5)} - {r.end_time?.slice(0, 5)}</td>
                  <td>{r.user_name}</td>
                  <td>
                    <span className={`stamp stamp-${r.status}`}>{STATUS_LABEL[r.status]}</span>
                  </td>
                  <td>
                    <div className="row-actions">
                      {r.status !== "approved" && (
                        <button className="btn btn-secondary btn-small" onClick={() => updateStatus(r, "approved")}>
                          Setujui
                        </button>
                      )}
                      {r.status !== "rejected" && (
                        <button className="btn btn-secondary btn-small" onClick={() => updateStatus(r, "rejected")}>
                          Tolak
                        </button>
                      )}
                      <a href={`/reservations/${r.id}/edit`} className="btn btn-secondary btn-small">
                        Edit
                      </a>
                      <button className="btn btn-danger btn-small" onClick={() => handleDelete(r.id, r.user_name)}>
                        Hapus
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
