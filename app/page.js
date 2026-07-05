import { supabase } from "@/lib/supabaseClient";

export const dynamic = "force-dynamic";
export const revalidate = 0;

async function getFacilities() {
  const { data, error } = await supabase
    .from("facilities")
    .select("*")
    .order("created_at", { ascending: false });
  if (error) return [];
  return data;
}

export default async function HomePage() {
  const facilities = await getFacilities();

  return (
    <div>
      <p className="page-eyebrow">Buku Reservasi Digital</p>
      <h1 className="page-title">Jelajahi Ruang & Fasilitas</h1>
      <p className="page-sub">
        Pilih fasilitas yang tersedia, lihat detailnya, lalu ajukan reservasi
        sesuai tanggal dan jam yang kamu butuhkan.
      </p>

      {facilities.length === 0 ? (
        <div className="empty-state">
          Belum ada fasilitas terdaftar. Tambahkan lewat menu{" "}
          <a href="/facilities" style={{ color: "var(--brass-deep)" }}>
            Kelola Fasilitas
          </a>
          .
        </div>
      ) : (
        <div className="facility-grid">
          {facilities.map((f) => (
            <a key={f.id} href={`/facilities/${f.id}`} className="ticket-card">
              <div className="ticket-band" />
              <div className="ticket-body">
                <h3 className="ticket-name">{f.name}</h3>
                <p className="ticket-loc">{f.location}</p>
                <p className="ticket-desc">{f.description || "Tidak ada deskripsi."}</p>
                <div className="ticket-meta">
                  <span className="capacity-pill">Kapasitas {f.capacity} orang</span>
                  <span style={{ fontSize: "0.82rem", color: "var(--brass-deep)" }}>
                    Lihat &amp; pesan →
                  </span>
                </div>
              </div>
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
