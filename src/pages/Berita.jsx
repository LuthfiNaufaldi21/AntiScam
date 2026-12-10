import { useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import berita from '../data/berita.json'
import NewsCard from '../components/NewsCard'
import { formatTanggal } from '../lib/format'

const perHalaman = 6
const kategoriList = [...new Set(berita.map((b) => b.kategori))]

export default function Berita() {
  const [params] = useSearchParams()
  const awal = params.get('kategori')
  const [kata, setKata] = useState('')
  const [kategori, setKategori] = useState(kategoriList.includes(awal) ? awal : 'Semua')
  const [urutan, setUrutan] = useState('terbaru')
  const [halaman, setHalaman] = useState(1)

  const sorotan = berita.find((b) => b.sorotan)

  const hasil = useMemo(() => {
    const q = kata.trim().toLowerCase()
    return berita
      .filter((b) => kategori === 'Semua' || b.kategori === kategori)
      .filter((b) => !q || `${b.judul} ${b.ringkasan} ${b.kategori} ${b.sumber}`.toLowerCase().includes(q))
      .sort((a, b) => (urutan === 'terbaru' ? b.tanggal.localeCompare(a.tanggal) : a.tanggal.localeCompare(b.tanggal)))
  }, [kata, kategori, urutan])

  const totalHalaman = Math.max(1, Math.ceil(hasil.length / perHalaman))
  const halamanAktif = Math.min(halaman, totalHalaman)
  const tampil = hasil.slice((halamanAktif - 1) * perHalaman, halamanAktif * perHalaman)

  const ubah = (setter) => (nilai) => {
    setter(nilai)
    setHalaman(1)
  }

  const chipClass = (aktif) =>
    `rounded-full border-2 border-ink px-3 py-1 text-sm font-medium transition ${aktif ? 'bg-ink text-white' : 'bg-white hover:bg-mist'}`

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <h1 className="inline-block rounded-md bg-lime px-2 text-3xl font-bold">Berita Penipuan Online</h1>
      <p className="mt-3 max-w-xl text-sm text-ink/70">
        Kumpulan kasus penipuan digital terverifikasi di Indonesia beserta penjelasan modus, tanda peringatan, dan langkah pencegahannya.
      </p>

      {sorotan && (
        <section className="card mt-8 grid items-center gap-6 bg-ink p-8 text-white md:grid-cols-[1.4fr_1fr]">
          <div>
            <p className="text-xs">
              <span className="chip mr-2">Sorotan utama · {sorotan.kategori}</span>
              {formatTanggal(sorotan.tanggal)} · Sumber: {sorotan.sumber}
            </p>
            <h2 className="mt-3 text-3xl font-bold leading-tight">{sorotan.judulPendek}</h2>
            <p className="mt-3 text-sm text-white/75">{sorotan.ringkasan}</p>
            <Link to={`/berita/${sorotan.slug}`} className="btn btn-lime mt-5">
              Pelajari Modus dan Solusi
            </Link>
          </div>
          <div className="hidden justify-center md:flex" aria-hidden="true">
            <div className="rounded-2xl border-2 border-lime bg-white p-4 text-ink">
              <div className="h-3 w-32 rounded bg-lime" />
              <div className="mt-3 h-1 w-32 rounded bg-ink/30" />
              <div className="mt-2 h-1 w-24 rounded bg-ink/30" />
              <p className="mt-4 rounded-md border border-danger-ink bg-danger-bg px-2 py-1 text-xs font-semibold text-danger-ink">
                Undangan_Resmi.apk
              </p>
            </div>
          </div>
        </section>
      )}

      <section className="mt-10 grid gap-4 md:grid-cols-[1fr_220px]" aria-label="Pencarian dan pengurutan">
        <div>
          <label htmlFor="cari" className="text-xs font-semibold">
            Cari berita atau kata kunci modus
          </label>
          <input
            id="cari"
            type="search"
            value={kata}
            onChange={(e) => ubah(setKata)(e.target.value)}
            placeholder="Contoh: phishing, WhatsApp, BUMN, QRIS"
            className="mt-1 w-full rounded-xl border-2 border-ink bg-white px-3 py-2 text-sm"
          />
        </div>
        <div>
          <label htmlFor="urut" className="text-xs font-semibold">
            Urutkan
          </label>
          <select
            id="urut"
            value={urutan}
            onChange={(e) => ubah(setUrutan)(e.target.value)}
            className="mt-1 w-full rounded-xl border-2 border-ink bg-white px-3 py-2 text-sm"
          >
            <option value="terbaru">Terbaru lebih dulu</option>
            <option value="terlama">Terlama lebih dulu</option>
          </select>
        </div>
      </section>

      <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Filter kategori">
        {['Semua', ...kategoriList].map((k) => (
          <button
            key={k}
            type="button"
            aria-pressed={kategori === k}
            onClick={() => ubah(setKategori)(k)}
            className={chipClass(kategori === k)}
          >
            {k === 'Semua' ? `Semua (${berita.length})` : k}
          </button>
        ))}
      </div>

      {tampil.length === 0 ? (
        <div className="card mt-8 p-8 text-center">
          <p className="font-semibold">Tidak ada berita yang cocok.</p>
          <p className="mt-1 text-sm text-ink/70">Coba kata kunci lain atau pilih kategori Semua.</p>
        </div>
      ) : (
        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {tampil.map((item) => (
            <NewsCard key={item.slug} item={item} />
          ))}
        </div>
      )}

      {totalHalaman > 1 && (
        <nav className="mt-10 flex flex-wrap items-center justify-center gap-2" aria-label="Paginasi">
          <button type="button" className="btn btn-light" disabled={halamanAktif === 1} onClick={() => setHalaman(halamanAktif - 1)}>
            Sebelumnya
          </button>
          {Array.from({ length: totalHalaman }, (_, i) => i + 1).map((n) => (
            <button
              key={n}
              type="button"
              aria-current={n === halamanAktif ? 'page' : undefined}
              onClick={() => setHalaman(n)}
              className={`btn px-3 ${n === halamanAktif ? 'btn-dark' : 'btn-light'}`}
            >
              {n}
            </button>
          ))}
          <button type="button" className="btn btn-light" disabled={halamanAktif === totalHalaman} onClick={() => setHalaman(halamanAktif + 1)}>
            Berikutnya
          </button>
        </nav>
      )}
    </div>
  )
}