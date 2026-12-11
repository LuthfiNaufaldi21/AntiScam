import { Link } from 'react-router-dom'

const fitur = [
  {
    judul: 'Berita Penipuan',
    isi: 'Merangkum modus, tanda peringatan, pencegahan, dan tindakan awal berdasarkan sumber yang dicantumkan pada tiap berita. Informasi edukasi ini bukan pengganti pengumuman atau arahan dari lembaga terkait.',
  },
  {
    judul: 'Cek File',
    isi: 'Menghitung sidik jari file di perangkat dan mencocokkannya dengan VirusTotal. Jika belum dikenal, isi file dikirim ke VirusTotal setelah Anda menyetujui pemeriksaan. Hasil pemindai dapat keliru atau belum mengenali ancaman baru; hasil “Tidak Terdeteksi” bukan jaminan aman.',
  },
  {
    judul: 'AI Assistant',
    isi: 'Menganalisis teks pesan dan memberi indikasi risiko serta saran awal. Teks dikirim ke Google Gemini untuk diproses; sebagian format umum nomor telepon dan kode disamarkan otomatis sebelum dikirim. Penyaringan otomatis tidak selalu mengenali semua data sensitif. AI Assistant tidak membuka tautan atau memeriksa file.',
  },
]

const privasi = [
  'Berita dapat dibaca tanpa mengirim isi berita yang Anda buka sebagai data pribadi ke fitur pemeriksaan.',
  'Saat memakai AI Assistant, teks percakapan ditangani sementara di halaman dan dikirim melalui server AntiScam ke Google Gemini versi gratis. AntiScam tidak menyimpan percakapan secara permanen. Menurut ketentuan layanan gratis tersebut, Google dapat memakai isi permintaan dan jawaban untuk meningkatkan produknya, dan pengulas manusia dapat membacanya. Penyimpanan oleh Google berada di luar kendali AntiScam.',
  'Saat memakai Cek File, sidik jari file dikirim untuk pencarian. Jika file belum dikenal dan Anda menyetujui pemeriksaan, seluruh isi file dikirim ke VirusTotal. AntiScam tidak menyimpan file atau mengirim nama asli file. VirusTotal dapat membagikan file yang diunggah kepada mitra keamanan dan pelanggan layanannya sesuai kebijakannya.',
  'Jangan kirim kata sandi, OTP, PIN, nomor rekening, data kartu, identitas, atau dokumen pribadi. Jangan unggah file yang memuat informasi pribadi atau rahasia. Hapus atau samarkan sendiri informasi tersebut sebelum memakai AI Assistant; penyamaran otomatis tidak dijamin lengkap.',
]

export default function Tentang() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 md:py-16">
      <header className="max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-wide text-ink/60">Tentang AntiScam</p>
        <h1 className="mt-2 text-3xl font-bold leading-tight md:text-5xl">Lebih siap menghadapi penipuan digital</h1>
        <p className="mt-4 text-base leading-relaxed text-ink/70 md:text-lg">
          AntiScam adalah platform edukasi dan pemeriksaan awal untuk membantu masyarakat mengenali indikasi penipuan online, mengambil langkah awal, dan menemukan rujukan yang tepat.
        </p>
      </header>

      <section className="mt-9 rounded-2xl bg-ink p-5 text-white md:p-7">
        <h2 className="text-xl font-bold text-lime md:text-2xl">Tujuan kami</h2>
        <p className="mt-3 text-sm leading-relaxed text-white/80 md:text-base">
          Kami ingin informasi keamanan digital lebih mudah dipahami dan dijangkau, terutama oleh orang yang menerima pesan atau lampiran mencurigakan maupun yang perlu tahu langkah awal setelah menjadi korban. AntiScam membantu pengguna belajar dan menilai risiko awal, lalu mengarahkan mereka untuk memverifikasi dan melapor melalui kanal resmi.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-bold">Cara kerja fitur</h2>
        <div className="mt-4 space-y-3">
          {fitur.map((item) => (
            <article key={item.judul} className="card bg-white p-5 md:p-6">
              <h3 className="text-lg font-bold">{item.judul}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/70 md:text-base">{item.isi}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-10 rounded-2xl border-2 border-info-ink bg-info-bg p-5 text-info-ink md:p-7" id="privasi">
        <h2 className="text-2xl font-bold">Privasi dan data</h2>
        <ul className="mt-4 list-disc space-y-3 pl-5 text-sm leading-relaxed md:text-base">
          {privasi.map((isi) => <li key={isi}>{isi}</li>)}
        </ul>
        <p className="mt-4 text-sm leading-relaxed">
          AntiScam tidak menetapkan periode penyimpanan data pada Google Gemini atau VirusTotal. Untuk rincian retensi data yang diproses layanan tersebut, periksa kebijakan privasi masing-masing penyedia sebelum mengirim teks atau file.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-bold">Sumber dan pembaruan informasi</h2>
        <p className="mt-3 text-sm leading-relaxed text-ink/70 md:text-base">
          Kami mengutamakan sumber resmi dan mencantumkan sumber asli serta tanggal publikasi pada detail berita. Tanggal pembaruan belum dicatat terpisah pada setiap konten, jadi periksa sumber asli untuk informasi paling baru dan prosedur yang berlaku.
        </p>
      </section>

      <section className="mt-10 rounded-2xl bg-mist p-5 md:p-7">
        <h2 className="text-2xl font-bold">Kontak, masukan, dan pelaporan</h2>
        <p className="mt-3 text-sm leading-relaxed text-ink/70 md:text-base">
          Situs ini belum menyediakan kanal kontak khusus untuk koreksi atau saran. Untuk melaporkan dugaan penipuan atau meminta tindak lanjut terkait transaksi, gunakan kanal resmi bank atau penyedia pembayaran dan IASC OJK.
        </p>
        <a href="https://iasc.ojk.go.id" target="_blank" rel="noopener noreferrer" className="btn btn-dark mt-4 px-5 py-3">
          Kunjungi IASC OJK <span aria-hidden="true">↗</span>
        </a>
      </section>

      <section className="mt-10 border-t-2 border-ink/15 pt-7">
        <h2 className="text-2xl font-bold">Batas layanan</h2>
        <p className="mt-3 text-sm leading-relaxed text-ink/70 md:text-base">
          AntiScam adalah alat edukasi dan pemeriksaan awal. AntiScam bukan lembaga penegak hukum, bank, atau layanan pemulihan dana. Hasil AI dan pemindai file dapat tidak lengkap atau keliru, dan tidak menjamin suatu pesan, tautan, atau file aman. Untuk keadaan darurat, hubungi bank atau pihak berwenang melalui kanal resminya.
        </p>
      </section>

      <div className="mt-7 flex flex-wrap gap-3">
        <Link to="/panduan" className="btn btn-lime px-4 py-2.5">Buka Panduan Pelaporan</Link>
        <Link to="/berita" className="btn btn-light px-4 py-2.5">Jelajahi Berita</Link>
      </div>
    </div>
  )
}