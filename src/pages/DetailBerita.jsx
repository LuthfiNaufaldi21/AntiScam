import { Link, useParams } from 'react-router-dom'
import berita from '../data/berita.json'
import { formatTanggal } from '../lib/format'

function Kotak({ judul, daftar, kelas }) {
  return (
    <section className={`rounded-2xl border-2 p-4 sm:p-5 ${kelas}`}>
      <h2 className="font-bold">{judul}</h2>
      <ul className="mt-3 list-disc space-y-2 pl-5 text-sm">
        {daftar.map((d) => (
          <li key={d}>{d}</li>
        ))}
      </ul>
    </section>
  )
}

export default function DetailBerita() {
  const { slug } = useParams()
  const item = berita.find((b) => b.slug === slug)

  if (!item) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-20 text-center">
        <h1 className="text-2xl font-bold">Berita tidak ditemukan</h1>
        <p className="mt-2 text-sm text-ink/70">Alamat yang Anda buka tidak sesuai dengan berita mana pun.</p>
        <Link to="/berita" className="btn btn-lime mt-6">
          Kembali ke daftar berita
        </Link>
      </div>
    )
  }

  const terkait = berita.filter((b) => b.slug !== item.slug).slice(0, 2)

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 md:py-10">
      <nav aria-label="Breadcrumb" className="text-xs text-ink/60">
        <Link to="/berita" className="font-semibold hover:underline sm:hidden">
          ← Kembali ke Berita
        </Link>
        <span className="hidden sm:inline">
          <Link to="/" className="hover:underline">Beranda</Link>
          {' / '}
          <Link to="/berita" className="hover:underline">Berita Penipuan</Link>
          {' / '}
          <span className="font-semibold text-ink">{item.judul}</span>
        </span>
      </nav>

      <header className="mt-4 max-w-3xl md:mt-5">
        <p className="flex flex-wrap items-center gap-2 text-xs text-ink/70">
          <span className="chip">{item.kategori}</span>
          <span>Dipublikasikan: {formatTanggal(item.tanggal, true)}</span>
          <span>
            · {item.sumber} ·{' '}
            <a href={item.sumberUrl} target="_blank" rel="noopener noreferrer" className="font-semibold underline">
              {item.sumberJudul ?? item.sumber}
            </a>
          </span>
        </p>
        <h1 className="mt-3 text-2xl font-bold leading-tight sm:text-3xl md:text-4xl">{item.judul}</h1>
      </header>

      <div className="mt-6 grid gap-6 md:mt-8 md:gap-8 lg:grid-cols-[1fr_320px]">
        <article className="space-y-6">
          <section className="card bg-mist p-4 sm:p-5">
            <h2 className="font-bold">Ringkasan Kasus</h2>
            <p className="mt-2 text-sm text-ink/80">{item.ringkasan}</p>
          </section>

          <section>
            <h2 className="text-xl font-bold">Bagaimana Modus Ini Bekerja?</h2>
            <p className="mt-2 text-sm text-ink/80">{item.cara}</p>
          </section>

          <Kotak judul="Tanda Peringatan" daftar={item.tanda} kelas="border-warn-ink bg-warn-bg text-warn-ink" />
          <Kotak judul="Langkah Pencegahan" daftar={item.pencegahan} kelas="border-safe-ink bg-safe-bg text-safe-ink" />
          <Kotak judul="Tindakan Jika Sudah Terlanjur" daftar={item.tindakan} kelas="border-danger-ink bg-danger-bg text-danger-ink" />

          <p className="text-sm">
            Butuh langkah lengkap?{' '}
            <Link to="/panduan" className="font-semibold underline">
              Buka Panduan Pelaporan
            </Link>
          </p>
        </article>

        <aside className="space-y-5 lg:sticky lg:top-24 lg:self-start">
          <div className="card bg-ink p-5 text-white">
            <h2 className="font-bold text-lime">Terima Lampiran Serupa?</h2>
            <p className="mt-2 text-sm text-white/75">
              Jangan dibuka. Anda dapat memeriksa indikasi ancaman lampiran terlebih dahulu melalui fitur Cek File.
            </p>
            <Link to="/cek-file" className="btn btn-lime mt-4 w-full">
              Periksa Lampiran Sekarang
            </Link>
          </div>

          <div className="card p-5">
            <h2 className="font-bold">Berita Terkait</h2>
            <ul className="mt-3 space-y-4">
              {terkait.map((t) => (
                <li key={t.slug} className="text-sm">
                  <p className="text-xs text-ink/60">
                    {t.kategori} · {formatTanggal(t.tanggal)}
                  </p>
                  <Link to={`/berita/${t.slug}`} className="font-semibold hover:underline">
                    {t.judul}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </div>
  )
}