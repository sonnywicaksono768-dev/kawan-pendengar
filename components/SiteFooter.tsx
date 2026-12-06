import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-inner">
        <p>
          Rumah Teduh adalah ruang aman digital untuk bertanya, bercerita, dan mencari pertolongan.
          Terbuka untuk semua kalangan. Bukan psikolog, bukan dokter, dan bukan layanan darurat.
          Pesanmu diproses penyedia AI pihak ketiga dan tidak disimpan di server kami.
        </p>
        <nav className="footer-links" aria-label="Tautan kaki halaman">
          <Link href="/#bertanya">Ruang Bertanya</Link>
          <Link href="/chat">Ruang Bercerita</Link>
          <Link href="/bantuan">Ruang Pertolongan</Link>
          <Link href="/privasi">Privasi</Link>
        </nav>
      </div>
    </footer>
  );
}
