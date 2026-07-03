import "./globals.css";

export const metadata = {
  title: "Reservasi Fasilitas",
  description: "Sistem reservasi ruang dan fasilitas kampus",
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,700&family=Inter:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <header className="site-header">
          <a href="/" className="brand">
            <span className="brand-mark">RF</span>
            <span className="brand-text">Reservasi Fasilitas</span>
          </a>
          <nav className="site-nav">
            <a href="/">Jelajahi</a>
            <a href="/facilities">Kelola Fasilitas</a>
            <a href="/reservations">Buku Reservasi</a>
          </nav>
        </header>
        <main className="site-main">{children}</main>
        <footer className="site-footer">
          <p>Sistem Reservasi Ruang & Fasilitas — Tugas UAS Pemrograman Web</p>
        </footer>
      </body>
    </html>
  );
}
