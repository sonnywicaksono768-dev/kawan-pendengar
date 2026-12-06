import Link from "next/link";
import { OnboardingForm } from "@/components/OnboardingForm";
import { SosButton } from "@/components/SosButton";

const MODES = [
  {
    title: "Bercerita bebas",
    body: "Curhat tanpa arah tertentu. Kawan Teduh mendengarkan, memvalidasi, dan membantu kamu melihat apa yang sedang terjadi.",
    href: "/chat?mode=free_chat",
    action: "Mulai bercerita",
  },
  {
    title: "Check-in suasana hati",
    body: "Menamai emosi, menelusuri pemicunya, dan menilai seberapa kuat rasanya saat ini.",
    href: "/chat?mode=mood_checkin",
    action: "Mulai check-in",
  },
  {
    title: "Catatan pikiran",
    body: "Menulis situasi, pikiran otomatis, dan bukti di sekitarnya, lalu menyusun pikiran yang lebih seimbang.",
    href: "/chat?mode=thought_record",
    action: "Mulai catatan pikiran",
  },
  {
    title: "Nilai dan arah",
    body: "Mencari hal yang membuatmu merasa hidup, lalu satu langkah kecil yang sejalan dengan itu.",
    href: "/chat?mode=values_explore",
    action: "Mulai eksplorasi nilai",
  },
  {
    title: "Latihan menenangkan",
    body: "Panduan 5-4-3-2-1 dan pernapasan kotak. Berjalan di perangkatmu, tanpa AI dan tanpa kuota.",
    href: "/chat?mode=grounding",
    action: "Buka latihan",
  },
  {
    title: "Ringkasan sesi",
    body: "Merangkum emosi, pola, dan langkah kecil dari obrolanmu, untuk kamu simpan sendiri.",
    href: "/chat?mode=summary",
    action: "Lihat ringkasan",
  },
];

const QUESTIONS = [
  {
    question: "Apakah aku harus bercerita untuk mendapatkan bantuan?",
    answer:
      "Tidak. Kamu bisa mulai dari informasi di halaman ini. Kalau butuh bantuan nyata, Ruang Pertolongan berisi nomor dan langkah awal tanpa perlu menjelaskan panjang.",
  },
  {
    question: "Siapa yang bisa memakai Rumah Teduh?",
    answer:
      "Semua kalangan. Perempuan, laki-laki, remaja, anak, keluarga, dan siapa saja yang merasa perlu ruang aman. Anak dan remaja sebaiknya juga didampingi orang dewasa yang dipercaya.",
  },
  {
    question: "Apakah percakapanku disimpan?",
    answer:
      "Riwayat obrolan hanya ada di tab browser dan hilang saat tab ditutup. Pesan tetap diproses penyedia AI pihak ketiga, jadi jangan menulis nama lengkap, alamat, atau nomor telepon.",
  },
  {
    question: "Apakah ini terapi atau diagnosis?",
    answer:
      "Bukan. Kawan Teduh adalah pendamping refleksi berbasis AI. Diagnosis dan pengobatan hanya bisa dilakukan psikolog, psikiater, atau dokter.",
  },
];

const LIMITS = [
  {
    term: "Tidak mendiagnosis",
    detail:
      "Hanya psikolog atau psikiater yang bisa menegakkan diagnosis. Kawan Teduh bisa menjelaskan istilah umum, bukan menilai kondisimu.",
  },
  {
    term: "Tidak menyarankan obat",
    detail:
      "Pertanyaan soal obat, dosis, atau terapi medis akan diarahkan ke dokter atau psikiater.",
  },
  {
    term: "Bukan layanan darurat",
    detail:
      "Kalau kamu dalam bahaya, hubungi 112, 119 ext. 8, atau IGD terdekat. Jangan menunggu balasan dari AI.",
  },
  {
    term: "Pesan diproses pihak ketiga",
    detail:
      "Percakapan tidak disimpan di server kami, tetapi diproses penyedia AI. Hindari nama lengkap, alamat, dan nomor telepon.",
  },
  {
    term: "Bisa keliru",
    detail:
      "AI bisa salah menangkap ceritamu. Kalau ada yang terasa tidak pas, percayai penilaianmu dan bicara dengan profesional.",
  },
];

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="wrap hero-grid">
          <div>
            <span className="breath" aria-hidden="true">
              <span />
              <span />
            </span>
            <h1>Tempat aman untuk didengar, ruang nyaman untuk dilindungi.</h1>
            <p className="lede">
              Rumah Teduh membuka tiga pintu untuk siapa saja: bertanya tanpa bercerita, bercerita
              dengan ditemani, dan mencari pertolongan nyata. Terbuka untuk semua kalangan.
            </p>
            <p className="hero-message">
              Kamu tidak harus menceritakan semuanya untuk berhak mendapatkan pertolongan.
            </p>

            <a className="btn btn-primary hero-cta" href="#mulai">
              Masuk Ruang Bercerita
            </a>

            <ul className="hero-points">
              <li>
                <strong>Mulai dari bertanya</strong>
                <span>
                  Kamu bisa membaca informasi dulu, tanpa menceritakan pengalaman pribadi.
                </span>
              </li>
              <li>
                <strong>Kamu yang memegang ceritamu</strong>
                <span>
                  Riwayat hanya ada di tab ini dan hilang saat tab ditutup. Pesan diproses penyedia
                  AI, jadi hindari data pribadi.
                </span>
              </li>
              <li>
                <strong>Pertolongan tetap satu ketukan</strong>
                <span>
                  Tombol Bantuan Darurat berisi nomor layanan yang bisa dihubungi kapan saja.
                </span>
              </li>
            </ul>
          </div>

          <aside className="hero-aside" id="mulai" aria-labelledby="mulai-judul">
            <h2 id="mulai-judul">Masuk Ruang Bercerita</h2>
            <p>Cukup nama samaran. Tanpa email, tanpa kata sandi. Kamu bisa berhenti kapan saja.</p>
            <OnboardingForm />
          </aside>
        </div>
      </section>

      <section className="section" aria-labelledby="pintu-judul">
        <div className="wrap">
          <span className="breath" aria-hidden="true">
            <span />
            <span />
          </span>
          <h2 id="pintu-judul">Tiga pintu, satu tempat aman</h2>
          <p className="section-lede">
            Tidak semua orang datang untuk bercerita. Pilih pintu yang paling nyaman hari ini.
          </p>

          <div className="door-grid">
            <article className="door-main">
              <span className="door-label">Ruang Bercerita</span>
              <h3>Ditemani untuk menamai apa yang terasa berat.</h3>
              <p>
                Ruang refleksi bersama Kawan Teduh, AI yang mendengarkan tanpa menghakimi. Bukan
                terapi, bukan diagnosis, dan bukan pengganti profesional.
              </p>
              <Link className="btn btn-primary" href="/chat">
                Masuk Ruang Bercerita
              </Link>
            </article>

            <div className="door-side">
              <article className="door">
                <span className="door-label">Ruang Bertanya</span>
                <h3>Informasi dulu, tanpa perlu bercerita.</h3>
                <p>
                  Baca jawaban tentang cara kerja ruang ini, privasi, dan langkah awal sebelum
                  memutuskan.
                </p>
                <a className="door-link" href="#bertanya">
                  Baca tanpa bercerita
                </a>
              </article>

              <article className="door">
                <span className="door-label">Ruang Pertolongan</span>
                <h3>Bantuan nyata saat kamu butuh.</h3>
                <p>
                  Nomor layanan, langkah awal, dan rujukan profesional untuk situasi yang tidak bisa
                  ditangani AI.
                </p>
                <Link className="door-link" href="/bantuan">
                  Buka kontak pertolongan
                </Link>
              </article>
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="bertanya" aria-labelledby="tanya-judul">
        <div className="wrap">
          <span className="breath" aria-hidden="true">
            <span />
            <span />
          </span>
          <h2 id="tanya-judul">Ruang Bertanya</h2>
          <p className="section-lede">
            Tempat mencari informasi tanpa harus menceritakan pengalaman pribadi. Kamu bisa membaca
            dulu, lalu memutuskan apakah ingin masuk ke Ruang Bercerita atau Ruang Pertolongan.
          </p>

          <div className="question-list">
            {QUESTIONS.map((item) => (
              <div className="question-item" key={item.question}>
                <h3>{item.question}</h3>
                <p>{item.answer}</p>
              </div>
            ))}
          </div>

          <p className="question-foot">
            Ingin tahu lebih banyak? <Link href="/privasi">Baca kebijakan privasi</Link> atau{" "}
            <Link href="/bantuan">lihat kontak pertolongan</Link>.
          </p>
        </div>
      </section>

      <section className="section" aria-labelledby="cara-judul">
        <div className="wrap">
          <span className="breath" aria-hidden="true">
            <span />
            <span />
          </span>
          <h2 id="cara-judul">Di dalam Ruang Bercerita</h2>
          <p className="section-lede">
            Enam cara menemani, dari bercerita bebas sampai latihan menenangkan. Semua mengikuti
            aturan keselamatan yang sama.
          </p>

          <ul className="index-list">
            {MODES.map((mode) => (
              <li className="index-item" key={mode.title}>
                <h3>{mode.title}</h3>
                <p>{mode.body}</p>
                <Link className="btn btn-secondary btn-sm" href={mode.href}>
                  {mode.action}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section" aria-labelledby="batas-judul">
        <div className="wrap">
          <span className="breath" aria-hidden="true">
            <span />
            <span />
          </span>
          <h2 id="batas-judul">Batas yang perlu kamu tahu sebelum mulai</h2>

          <div className="limits-grid">
            <dl className="limits-list">
              {LIMITS.map((limit) => (
                <div key={limit.term}>
                  <dt>{limit.term}</dt>
                  <dd>{limit.detail}</dd>
                </div>
              ))}
            </dl>

            <div className="safety-panel">
              <h3>Kalau kamu sedang dalam bahaya</h3>
              <p>
                Hubungi bantuan sekarang, jangan menunggu balasan dari AI. Kamu tidak perlu
                menjelaskan panjang di telepon. Ruang Pertolongan terbuka untuk siapa saja.
              </p>
              <SosButton />
              <Link className="btn btn-secondary btn-block" href="/bantuan">
                Buka Ruang Pertolongan
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
