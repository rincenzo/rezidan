"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";

export default function EditFacilityPage() {
  const { id } = useParams();
  const router = useRouter();
  const [form, setForm] = useState(null);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetch(`/api/facilities/${id}`)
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

    const res = await fetch(`/api/facilities/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...form, capacity: Number(form.capacity) }),
    });

    setSaving(false);

    if (!res.ok) {
      const data = await res.json();
      setError(data.error || "Gagal memperbarui fasilitas.");
      return;
    }
    router.push("/facilities");
    router.refresh();
  }

  if (!form) return <p>Memuat data...</p>;

  return (
    <div>
      <a href="/facilities" className="back-link">← Kembali ke daftar fasilitas</a>
      <p className="page-eyebrow">Panel Admin</p>
      <h1 className="page-title">Edit Fasilitas</h1>

      <form className="form-card" onSubmit={handleSubmit}>
        {error && <div className="alert alert-error">{error}</div>}

        <div className="field">
          <label htmlFor="name">Nama fasilitas</label>
          <input id="name" value={form.name} onChange={(e) => update("name", e.target.value)} required />
        </div>

        <div className="field-row">
          <div className="field">
            <label htmlFor="location">Lokasi</label>
            <input id="location" value={form.location} onChange={(e) => update("location", e.target.value)} required />
          </div>
          <div className="field">
            <label htmlFor="capacity">Kapasitas (orang)</label>
            <input
              id="capacity"
              type="number"
              min="1"
              value={form.capacity}
              onChange={(e) => update("capacity", e.target.value)}
              required
            />
          </div>
        </div>

        <div className="field">
          <label htmlFor="description">Deskripsi</label>
          <textarea
            id="description"
            rows={3}
            value={form.description || ""}
            onChange={(e) => update("description", e.target.value)}
          />
        </div>

        <div className="field">
          <label htmlFor="image_url">URL gambar (opsional)</label>
          <input
            id="image_url"
            value={form.image_url || ""}
            onChange={(e) => update("image_url", e.target.value)}
          />
        </div>

        <div className="form-actions">
          <button type="submit" className="btn" disabled={saving}>
            {saving ? "Menyimpan..." : "Simpan Perubahan"}
          </button>
          <a href="/facilities" className="btn btn-secondary">Batal</a>
        </div>
      </form>
    </div>
  );
}
