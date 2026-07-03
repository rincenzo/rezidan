"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";

const STATUS_LABEL = {
  pending: "Menunggu",
  approved: "Disetujui",
  rejected: "Ditolak",
};

export default function FacilityDetailPage() {
  const { id } = useParams();
  const [facility, setFacility] = useState(null);
  const [reservations, setReservations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({
    user_name: "",
    purpose: "",
    reservation_date: "",
    start_time: "",
    end_time: "",
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [saving, setSaving] = useState(false);

  async function loadAll() {
    setLoading(true);
    const [fRes, rRes] = await Promise.all([
      fetch(`/api/facilities/${id}`),
      fetch(`/api/reservations?facility_id=${id}`),
    ]);
    const fData = await fRes.json();
    const rData = await rRes.json();
    setFacility(fData);
    setReservations(Array.isArray(rData) ? rData : []);
    setLoading(false);
  }

  useEffect(() => {
    if (id) loadAll();
  }, [id]);

  function update(key, value) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setSuccess("");
    setSaving(true);

    const res = await fetch("/api/reservations", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...form, facility_id: id }),
    });

    const data = await res.json();
    setSaving(false);

    if (!res.ok) {
      setError(data.error || "Gagal membuat reservasi.");
      return;
    }
    setSuccess("Reservasi berhasil diajukan. Menunggu persetujuan admin.");
    setForm({ user_name: "", purpose: "", reservation_date: "", start_time: "", end_time: "" });
    loadAll();
  }

  if (loading) return <p>Memuat data...</p>;
  if (!facility || facility.error) return <div className="empty-state">Fasilitas tidak ditemukan.</div>;

  return (
    <div>
      <a href="/" className="back-link">← Kembali ke daftar fasilitas</a>

      <div className="detail-header">
        <div>
          <p className="page-eyebrow">{facility.location}</p>
          <h1 className="page-title" style={{ marginBottom: 4 }}>{facility.name}</h1>
          <span className="capacity-pill">Kapasitas {facility.capacity} orang</span>
        </div>
      </div>

      <p style={{ color: "var(--ink-soft)", lineHeight: 1.6, maxWidth: "60ch" }}>
        {facility.description || "Tidak ada deskripsi tambahan."}
      </p>

      <h2 className="section-title">Ajukan Reservasi</h2>
      <form className="form-card" onSubmit={handleSubmit}>
        {error && <div className="alert alert-error">{error}</div>}
        {success && <div className="alert alert-success">{success}</div>}

        <div className="field">
          <label htmlFor="user_name">Nama pemesan</label>
          <input
            id="user_name"
            value={form.user_name}
            onChange={(e) => update("user_name", e.target.value)}
            required
          />
        </div>

        <div className="field">
          <label htmlFor="purpose">Keperluan</label>
          <input
            id="purpose"
            value={form.purpose}
            onChange={(e) => update("purpose", e.target.value)}
            placeholder="Contoh: Rapat koordinasi organisasi"
            required
          />
        </div>

        <div className="field">
          <label htmlFor="reservation_date">Tanggal</label>
          <input
            id="reservation_date"
            type="date"
            value={form.reservation_date}
            onChange={(e) => update("reservation_date", e.target.value)}
            required
          />
        </div>

        <div className="field-row">
          <div className="field">
            <label htmlFor="start_time">Jam mulai</label>
            <input
              id="start_time"
              type="time"
              value={form.start_time}
              onChange={(e) => update("start_time", e.target.value)}
              required
            />
          </div>
          <div className="field">
            <label htmlFor="end_time">Jam selesai</label>
            <input
              id="end_time"
              type="time"
              value={form.end_time}
              onChange={(e) => update("end_time", e.target.value)}
              required
            />
          </div>
        </div>

        <div className="form-actions">
          <button type="submit" className="btn" disabled={saving}>
            {saving ? "Mengirim..." : "Ajukan Reservasi"}
          </button>
        </div>
      </form>

      <h2 className="section-title">Jadwal Reservasi Fasilitas Ini</h2>
      {reservations.length === 0 ? (
        <div className="empty-state">Belum ada reservasi untuk fasilitas ini.</div>
      ) : (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Tanggal</th>
                <th>Jam</th>
                <th>Pemesan</th>
                <th>Keperluan</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {reservations.map((r) => (
                <tr key={r.id}>
                  <td>{r.reservation_date}</td>
                  <td>{r.start_time?.slice(0, 5)} - {r.end_time?.slice(0, 5)}</td>
                  <td>{r.user_name}</td>
                  <td>{r.purpose}</td>
                  <td>
                    <span className={`stamp stamp-${r.status}`}>{STATUS_LABEL[r.status]}</span>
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
