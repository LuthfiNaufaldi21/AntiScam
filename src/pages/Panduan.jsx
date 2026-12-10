import { Link } from 'react-router-dom'

const langkah = [
  {
    nomor: '01',
    judul: 'Putuskan koneksi internet perangkat',
    isi: 'Aktifkan mode pesawat atau matikan Wi-Fi dan data seluler pada perangkat yang diduga terinfeksi. Jangan gunakan perangkat itu untuk membuka aplikasi perbankan.',
  },
  {
    nomor: '02',
    judul: 'Hubungi bank atau penyedia pembayaran',
    isi: 'Telepon call center resmi bank atau penyedia pembayaran secepatnya untuk meminta bantuan mengamankan akun atau memblokir transaksi. Cari nomor dari kartu, aplikasi, atau situs resmi—jangan dari pesan mencurigakan.',
  },
  {
    nomor: '03',
    judul: 'Simpan bukti kejadian',
    isi: 'Simpan tangkapan layar percakapan, nomor telepon atau rekening, tautan, bukti transfer, serta catatan waktu dan kronologi. Jangan hapus percakapan sebelum bukti tersimpan.',
  },
  {
    nomor: '04',
    judul: 'Hapus aplikasi yang mencurigakan',
    isi: 'Jika memasang aplikasi dari tautan atau sumber tidak dikenal, hapus aplikasi tersebut. Jika perangkat masih menunjukkan aktivitas aneh, tetap biarkan koneksinya mati dan minta bantuan teknisi tepercaya.',
  },
  {
    nomor: '05',
    judul: 'Ganti kata sandi dari perangkat aman',
    isi: 'Gunakan perangkat lain yang aman untuk mengganti kata sandi akun penting, terutama email dan perbankan. Aktifkan verifikasi dua langkah dan keluarkan sesi atau perangkat yang tidak dikenal.',
  },
  {
    nomor: '06',
    judul: 'Laporkan ke Indonesia Anti-Scam Centre',
    isi: 'Buat laporan melalui kanal resmi IASC OJK dan siapkan bukti transaksi serta informasi rekening atau tujuan dana. Ikuti petunjuk pada situs IASC untuk langkah pelaporan terbaru.',
  },
]

export default function Panduan() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 md:py-16">
      <header className="max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-wide text-ink/60">Panduan Pelaporan</p>
        <h1 className="mt-2 text-3xl font-bold leading-tight md:text-5xl">Jika sudah terlanjur tertipu</h1>
        <p className="mt-4 text-base leading-relaxed text-ink/70 md:text-lg">
          Bertindak cepat dapat membantu mengamankan akun dan menyiapkan laporan. Ikuti langkah berikut satu per satu.
        </p>
      </header>

      <div role="note" className="mt-7 rounded-2xl border-2 border-warn-ink bg-warn-bg p-4 text-sm leading-relaxed text-warn-ink md:p-5">
        <strong>Jangan kirim PIN, kata sandi, atau kode OTP kepada siapa pun.</strong> Bank dan petugas resmi tidak meminta kode rahasia tersebut melalui telepon atau chat.
      </div>

      <ol className="mt-7 space-y-3 md:mt-9 md:space-y-4">
        {langkah.map((item) => (
          <li key={item.nomor} className="card flex gap-4 bg-white p-4 md:gap-5 md:p-6">
            <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-lime text-sm font-bold md:size-12">{item.nomor}</span>
            <div>
              <h2 className="text-base font-bold md:text-lg">{item.judul}</h2>
              <p className="mt-1.5 text-sm leading-relaxed text-ink/70 md:text-base">{item.isi}</p>
            </div>
          </li>
        ))}
      </ol>

      <section className="mt-7 rounded-2xl bg-ink p-5 text-white md:mt-9 md:p-7">
        <h2 className="text-xl font-bold md:text-2xl">Laporkan melalui kanal resmi</h2>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-white/75">
          Buka situs Indonesia Anti-Scam Centre untuk mengikuti prosedur pelaporan. Pastikan alamat situs benar dan jangan membayar pihak yang menjanjikan pengembalian dana.
        </p>
        <a href="https://iasc.ojk.go.id" target="_blank" rel="noopener noreferrer" className="btn btn-lime mt-5 px-5 py-3">
          Kunjungi IASC OJK <span aria-hidden="true">↗</span>
        </a>
      </section>

      <p className="mt-7 text-sm leading-relaxed text-ink/60">
        Perlu bantuan mengenali pesan atau file? Gunakan pemeriksaan awal AntiScam, lalu tetap verifikasi dan laporkan melalui pihak resmi.
      </p>
      <div className="mt-4 flex flex-wrap gap-3">
        <Link to="/ai-assistant" className="btn btn-dark px-4 py-2.5">Tanya CakCek</Link>
        <Link to="/cek-file" className="btn btn-light px-4 py-2.5">Cek File</Link>
      </div>
    </div>
  )
}
