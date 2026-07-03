"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function NewFacilityPage() {
  const router = useRouter();
  const [form, setForm] = useState({
    name: "",
    location: "",
    capacity: "",
    description: "",
    image_url: "",
  });
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  function update(key, value) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setSaving(true);

    const res = await fetch("/api/facilities", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...form, capacity: Number(form.capacity) }),
    });

    setSaving(false);

    if (!res.ok) {
      const data = await res.json();
      setError(data.error || "Gagal menyimpan fasilitas.");
      return;
    }
    router.push("/facilities");
    router.refresh();
  }

  return (
    <div>
      <a href="/facilities" className="back-link">← Kembali ke daftar fasilitas</a>
      <p className="page-eyebrow">Panel Admin</p>
      <h1 className="page-title">Tambah Fasilitas</h1>

      <form className="form-card" onSubmit={handleSubmit}>
        {error && <div className="alert alert-error">{error}</div>}

        <div className="field">
          <label htmlFor="name">Nama fasilitas</label>
          <input
            id="name"
            value={form.name}
            onChange={(e) => update("name", e.target.value)}
            placeholder="Contoh: Ruang Rapat B"
            required
          />
        </div>

        <div className="field-row">
          <div className="field">
            <label htmlFor="location">Lokasi</label>
            <input
              id="location"
              value={form.location}
              onChange={(e) => update("location", e.target.value)}
              placeholder="Contoh: Gedung A Lt. 3"
              required
            />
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
            value={form.description}
            onChange={(e) => update("description", e.target.value)}
            placeholder="Fasilitas apa saja yang tersedia di ruang ini?"
          />
        </div>

        <div className="field">
          <label htmlFor="image_url">URL gambar (opsional)</label>
          <input
            id="image_url"
            value={form.image_url}
            onChange={(e) => update("image_url", e.target.value)}
            placeholder="https://..."
          />
        </div>

        <div className="form-actions">
          <button type="submit" className="btn" disabled={saving}>
            {saving ? "Menyimpan..." : "Simpan Fasilitas"}
          </button>
          <a href="/facilities" className="btn btn-secondary">Batal</a>
        </div>
      </form>
    </div>
  );
}
