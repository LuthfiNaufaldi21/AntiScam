# AntiScam

Platform web edukasi dan pemeriksaan awal penipuan digital di Indonesia. Proyek sosial mata kuliah Etika Profesi, Program Studi Ilmu Komputer, Universitas Sumatera Utara.

> Hasil AI Assistant dan Cek File adalah **indikasi awal**, bukan pemeriksaan resmi dan bukan jaminan keamanan.

## Fitur

| Halaman | Rute | Fungsi |
|---|---|---|
| Beranda | `/` | Ringkasan fitur dan tiga berita terbaru |
| Berita | `/berita`, `/berita/:slug` | Cari, filter kategori, urutkan, dan baca kasus lengkap dengan tautan artikel asli |
| Cek File | `/cek-file` | Pindai `.pdf`, `.docx`, `.xlsx`, `.apk`, `.zip` (maks. 32 MB) lewat VirusTotal setelah persetujuan pengguna |
| AI Assistant | `/ai-assistant` | Konsultasi pesan mencurigakan (Google Gemini), terbatas pada topik penipuan online |
| Panduan | `/panduan` | Langkah darurat dan pelaporan ke [IASC OJK](https://iasc.ojk.go.id) |
| Tentang | `/tentang` | Tujuan, batasan layanan, dan kebijakan privasi |

## Cara kerja singkat

- **Cek File:** SHA-256 file dihitung di perangkat dan dicari di VirusTotal. File hanya diunggah jika hash belum dikenal dan pengguna menyetujui. File tidak pernah dijalankan. Frontend juga menandai ekstensi ganda (mis. `undangan.pdf.apk`) dan karakter tersembunyi pada nama file.
  - **Ancaman Terdeteksi:** ≥ 3 mesin menandai berbahaya.
  - **Mencurigakan:** 1–2 mesin menandai berbahaya, atau ada penanda *suspicious*.
  - **Tidak Terdeteksi:** selain itu (bukan jaminan aman).
- **AI Assistant:** nomor HP, kode setelah kata kunci (OTP, PIN, CVV, kata sandi), dan angka panjang disamarkan di browser sebelum dikirim. Penyamaran tidak dijamin lengkap. Percakapan tidak disimpan permanen.
- **Berita:** data statis di `src/data/berita.json`. Setiap berita menautkan ke artikel atau siaran pers asli (instansi resmi atau media nasional) dan ditulis ulang secara ringkas.

## Teknologi

- Frontend: React 19, Vite, Tailwind CSS 4, React Router 7
- Backend: Supabase Edge Functions (Deno/TypeScript): `scan-file` (VirusTotal API v3) dan `ai-chat` (Gemini API)
- Kunci API hanya ada di sisi server

## Struktur

```
src/
  components/   Layout, Navbar, Footer, NewsCard
  pages/        Beranda, Berita, DetailBerita, CekFile, AiAssistant, Panduan, Tentang
  lib/          fileCheck.js, scanApi.js, aiApi.js, redact.js, format.js, supabase.js
  data/         berita.json
supabase/functions/
  scan-file/    proxy VirusTotal
  ai-chat/      proxy Gemini
```

## Menjalankan

Prasyarat: Node.js 20+ dan proyek [Supabase](https://supabase.com).

```bash
npm install
```

Buat `.env` di root:

```
VITE_SUPABASE_URL=https://<project-ref>.supabase.co
VITE_SUPABASE_ANON_KEY=<publishable/anon key>
```

```bash
npm run dev      # pengembangan
npm run build    # build produksi
npm run lint
```

## Deploy Edge Functions

```bash
supabase link --project-ref <project-ref>
supabase secrets set VT_API_KEY=<kunci VirusTotal> GEMINI_API_KEY=<kunci Gemini> GEMINI_MODEL=<nama model>
supabase functions deploy scan-file
supabase functions deploy ai-chat
```

`SUPABASE_PUBLISHABLE_KEYS` (opsional) dipakai fungsi untuk membatasi pemanggil pada header `apikey` yang sah.

## Menambah berita

Tambahkan objek ke `src/data/berita.json` dengan field: `slug`, `kategori`, `tanggal` (`YYYY-MM-DD`, tanggal publikasi sumber), `judul`, `ringkasan`, `sumber` (nama instansi/media), `sumberJudul` (judul artikel asli), `sumberUrl` (**tautan ke artikel spesifik, bukan beranda situs**), `cara`, `tanda[]`, `pencegahan[]`, `tindakan[]`. Tambahkan `sorotan: true` dan `judulPendek` untuk satu berita sorotan. Tulis ringkasan dengan kata sendiri dan pastikan isinya sesuai sumber.

## Batasan

- Berita bersifat statis dan jumlahnya terbatas; tanggal pembaruan tidak dicatat terpisah.
- Pemindaian bergantung pada kuota gratis VirusTotal dan dapat timeout (180 detik).
- Pesan ke AI Assistant diproses Google Gemini versi gratis; jangan kirim data rahasia.
- Tidak ada portal admin; konten dikelola lewat repositori.

## Tim

Luthfi Naufaldi (241401036), Ahmad Zaqi Alexandre Arrauf (251401099), Tengku Hafiz Novandi (251401039). Dosen pengampu: Dr. Eng Ade Candra S.T., M.Kom.