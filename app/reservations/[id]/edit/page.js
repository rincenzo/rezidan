"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";

export default function EditReservationPage() {
  const { id } = useParams();
  const router = useRouter();
  const [form, setForm] = useState(null);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetch(`/api/reservations/${id}`)
      .then((res) => res.json())
      .then((data) => setForm(data));
  }, [id]);

  function update(key, value) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setSaving(true);

    const res = await fetch(`/api/reservations/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    setSaving(false);

    if (!res.ok) {
      const data = await res.json();
      setError(data.error || "Gagal memperbarui reservasi.");
      return;
    }
    router.push("/reservations");
    router.refresh();
  }

  if (!form) return <p>Memuat data...</p>;

  return (
    <div>
      <a href="/reservations" className="back-link">← Kembali ke buku reservasi</a>
      <p className="page-eyebrow">Panel Admin</p>
      <h1 className="page-title">Edit Reservasi</h1>

      <form className="form-card" onSubmit={handleSubmit}>
        {error && <div className="alert alert-error">{error}</div>}

        <div className="field">
          <label htmlFor="user_name">Nama pemesan</label>
          <input id="user_name" value={form.user_name} onChange={(e) => update("user_name", e.target.value)} required />
        </div>

        <div className="field">
          <label htmlFor="purpose">Keperluan</label>
          <input id="purpose" value={form.purpose} onChange={(e) => update("purpose", e.target.value)} required />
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
              value={form.start_time?.slice(0, 5)}
              onChange={(e) => update("start_time", e.target.value)}
              required
            />
          </div>
          <div className="field">
            <label htmlFor="end_time">Jam selesai</label>
            <input
              id="end_time"
              type="time"
              value={form.end_time?.slice(0, 5)}
              onChange={(e) => update("end_time", e.target.value)}
              required
            />
          </div>
        </div>

        <div className="field">
          <label htmlFor="status">Status</label>
          <select id="status" value={form.status} onChange={(e) => update("status", e.target.value)}>
            <option value="pending">Menunggu</option>
            <option value="approved">Disetujui</option>
            <option value="rejected">Ditolak</option>
          </select>
        </div>

        <div className="form-actions">
          <button type="submit" className="btn" disabled={saving}>
            {saving ? "Menyimpan..." : "Simpan Perubahan"}
          </button>
          <a href="/reservations" className="btn btn-secondary">Batal</a>
        </div>
      </form>
    </div>
  );
}
