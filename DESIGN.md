# Arah desain: Rumah Teduh

Dokumen ini mencatat arah visual yang dipakai saat membangun. Sumber arahan: konsep Rumah Teduh dan prinsip blueprint bagian 3.

## Design Read

Reading this as: public safe-space companion for anyone in Indonesia, warm editorial visual language, dial ENERGY 1 / RHYTHM 2 / MOTION 1.

- **Domain:** ruang aman digital untuk bertanya, bercerita, dan mencari pertolongan. Terbuka untuk semua kalangan, bukan hanya perempuan dan anak.
- **Audiens dan nada:** pengguna umum, banyak yang pertama kali memakai layanan seperti ini, mungkin sedang rapuh. Tenang, tidak klinis, tidak meriah.
- **Mood yang harus didapat:** "teduh". Bukan "fun", bukan "premium".
- **Kedalaman gerak:** umpan balik halus dan auto-scroll ke pesan baru.
- **Keluarga layout:** hero asimetris 7/5 untuk onboarding, lalu tiga pintu asimetris, lalu daftar indeks bertipe editorial, lalu blok batas dan keselamatan. Halaman chat memakai satu kolom terukur dengan composer tetap di bawah.
- **Anchor referensi:** situs layanan publik yang tenang, bukan produk SaaS gelap.

## Keputusan dan alasannya (satu baris)

- **Warna primer hijau daun `#2f6b46`:** menenangkan dan tidak dipakai sebagai gradasi biru ke ungu yang generik; rasio 6.07:1 untuk label tombol utama.
- **Latar hangat `#f1f7f2`, bukan putih murni:** mengurangi kesan dingin dan klinis pada layar yang dibaca lama.
- **Lavender `#6d5c88` hanya sebagai aksen:** muncul di garis motif, fokus, dan tab aktif, tidak di seluruh permukaan.
- **Fraunces untuk display, Plus Jakarta Sans untuk UI:** suara manusia untuk kalimat pembuka, huruf UI yang dirancang untuk bahasa Indonesia untuk teks kerja.
- **Judul display minimal 2.5x ukuran body:** hierarki terlihat, bukan sekadar body yang ditebalkan.
- **Garis napas (satu garis panjang dan satu pendek):** motif identitas yang tenang, muncul hanya di atas judul bagian.
- **Radius 14px kartu dan 10px kontrol:** konsisten, tidak membuat semua elemen berbentuk pil.
- **Tiga pintu asimetris:** Ruang Bercerita lebih besar karena merupakan jalur interaktif utama; Ruang Bertanya dan Ruang Pertolongan tetap terlihat setara secara fungsi, tanpa tiga kartu identik.
- **Wordmark berupa teks "Rumah Teduh":** tidak ada logo, avatar, atau ilustrasi yang dikarang tanpa arahan.
- **Tanpa bayangan di setiap kotak:** bayangan hanya pada panel onboarding dan dialog, untuk elevasi nyata.
- **Dua tema penuh:** terang dan gelap, keduanya diukur lewat `scripts/check-contrast.mjs`.

## Yang sengaja tidak dipakai

Gradasi penuh halaman, glow, glassmorphism, grid latar, kartu fitur identik, badge kapsul di atas judul, ikon sparkle, emoji, dan em dash.

## Gerbang

- `node scripts/check-contrast.mjs` mengukur seluruh pasangan teks dan kontrol di kedua tema.
- `npm run test:scenarios` memeriksa lapis krisis, validasi payload, prompt ringkasan, dan output guard.
- `npm run build` memastikan aplikasi benar-benar dapat dibangun.
