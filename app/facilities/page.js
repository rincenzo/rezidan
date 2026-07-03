"use client";

import { useEffect, useState } from "react";

export default function FacilitiesAdminPage() {
  const [facilities, setFacilities] = useState([]);
  const [loading, setLoading] = useState(true);

  async function load() {
    setLoading(true);
    const res = await fetch("/api/facilities");
    const data = await res.json();
    setFacilities(Array.isArray(data) ? data : []);
    setLoading(false);
  }

  useEffect(() => {
    load();
  }, []);

  async function handleDelete(id, name) {
    if (!confirm(`Hapus fasilitas "${name}"? Reservasi terkait juga akan terhapus.`)) return;
    const res = await fetch(`/api/facilities/${id}`, { method: "DELETE" });
    if (res.ok) {
      setFacilities((prev) => prev.filter((f) => f.id !== id));
    } else {
      alert("Gagal menghapus fasilitas.");
    }
  }

  return (
    <div>
      <p className="page-eyebrow">Panel Admin</p>
      <h1 className="page-title">Kelola Fasilitas</h1>
      <p className="page-sub">
        Tambah, ubah, atau hapus data ruang dan fasilitas yang bisa direservasi.
      </p>

      <div className="toolbar">
        <span style={{ color: "var(--ink-soft)", fontSize: "0.88rem" }}>
          {facilities.length} fasilitas terdaftar
        </span>
        <a href="/facilities/new" className="btn">
          + Tambah Fasilitas
        </a>
      </div>

      {loading ? (
        <p>Memuat data...</p>
      ) : facilities.length === 0 ? (
        <div className="empty-state">Belum ada fasilitas. Klik "Tambah Fasilitas" untuk mulai.</div>
      ) : (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Nama</th>
                <th>Lokasi</th>
                <th>Kapasitas</th>
                <th>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {facilities.map((f) => (
                <tr key={f.id}>
                  <td>{f.name}</td>
                  <td>{f.location}</td>
                  <td>{f.capacity} orang</td>
                  <td>
                    <div className="row-actions">
                      <a href={`/facilities/${f.id}`} className="btn btn-secondary btn-small">
                        Lihat
                      </a>
                      <a href={`/facilities/${f.id}/edit`} className="btn btn-secondary btn-small">
                        Edit
                      </a>
                      <button
                        onClick={() => handleDelete(f.id, f.name)}
                        className="btn btn-danger btn-small"
                      >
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
