import { Link } from 'react-router-dom'
import berita from '../data/berita.json'
import { formatTanggal } from '../lib/format'

const garis = {
  perisai: ['M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6l-8-3Z', 'm9 12 2 2 4-4'],
  chat: ['M4 5h16v11H9l-5 4z', 'M8 10h8', 'M8 13h5'],
  phishing: ['M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1', 'M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1'],
  marketplace: ['M5 8h14l-1 12H6z', 'M9 8a3 3 0 0 1 6 0'],
  investasi: ['M4 19h16', 'M7 16v-4', 'M12 16V8', 'M17 16v-7'],
  sosial: ['M4 5h16v11H9l-5 4z', 'M9 10h.01', 'M12 10h.01', 'M15 10h.01'],
  lampiran: ['M7 3h7l5 5v13H7z', 'M14 3v5h5'],
}

const gambar = {
  berita: (
    <>
      <rect x="10" y="16" width="60" height="48" rx="6" />
      <rect x="18" y="26" width="22" height="14" rx="3" fill="#b8f34f" />
      <path d="M46 28h16M46 36h16M18 50h44" />
    </>
  ),
  file: (
    <>
      <path d="M22 10h28l12 12v48H22z" />
      <path d="M50 10v12h12" />
      <circle cx="42" cy="48" r="11" fill="#b8f34f" />
      <path d="m36 48 4 4 8-9" stroke="#14141f" />
    </>
  ),
  chat: (
    <>
      <path d="M10 14h60v38H34L18 66V52h-8z" fill="#b8f34f" />
      <path d="M28 33h.01M40 33h.01M52 33h.01" stroke="#14141f" strokeWidth="5" />
    </>
  ),
  panduan: (
    <>
      <rect x="14" y="10" width="52" height="60" rx="6" />
      <rect x="22" y="20" width="8" height="8" rx="2" fill="#b8f34f" />
      <rect x="22" y="36" width="8" height="8" rx="2" fill="#b8f34f" />
      <rect x="22" y="52" width="8" height="8" rx="2" fill="#b8f34f" />
      <path d="M38 24h20M38 40h20M38 56h20" />
    </>
  ),
}

const kategori = [
  { desktop: 'Phishing', mobile: 'Phishing', nilai: 'Phishing', ikon: 'phishing' },
  { desktop: 'Penipuan Marketplace', mobile: 'Marketplace', nilai: 'Marketplace', ikon: 'marketplace' },
  { desktop: 'Investasi Palsu', mobile: 'Investasi Palsu', nilai: 'Investasi', ikon: 'investasi' },
  { desktop: 'Social Engineering', mobile: null, nilai: null, ikon: 'sosial' },
  { desktop: 'Lampiran Mencurigakan', mobile: 'File APK', nilai: 'Lampiran Berbahaya', ikon: 'lampiran' },
]

const fitur = [
  { to: '/berita', judul: 'Berita Penipuan', teks: 'Ringkasan kasus terbaru lengkap dengan tanda bahaya dan sumber resmi.', aksi: 'Baca berita', gambar: 'berita', gelap: false },
  { to: '/cek-file', judul: 'Cek File', teks: 'Periksa lampiran mencurigakan tanpa membukanya di perangkat Anda.', aksi: 'Periksa file', gambar: 'file', gelap: true },
  { to: '/ai-assistant', judul: 'AI Assistant', teks: 'Tempel teks pesan mencurigakan untuk mengetahui indikasi risiko dan sarannya.', aksi: 'Mulai bertanya', gambar: 'chat', gelap: true },
  { to: '/panduan', judul: 'Panduan Pelaporan', teks: 'Langkah darurat pengamanan akun, penyimpanan bukti, dan kanal resmi IASC OJK.', aksi: 'Pelajari panduan', gambar: 'panduan', gelap: false },
]

function Ikon({ nama, className }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {garis[nama].map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  )
}

function Gambar({ nama, className }) {
  return (
    <svg viewBox="0 0 80 80" className={className} fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {gambar[nama]}
    </svg>
  )
}

function Judul({ children, deskripsi, aksi }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
      <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
        <h2 className="rounded-md bg-lime px-2.5 py-0.5 text-xl font-bold md:text-3xl">{children}</h2>
        <p className="hidden max-w-xl text-sm text-ink/60 md:block">{deskripsi}</p>
      </div>
      {aksi && <div className="hidden md:block">{aksi}</div>}
    </div>
  )
}

function Hero() {
  return (
    <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 pb-6 pt-8 md:grid-cols-[1.05fr_0.95fr] md:pb-14 md:pt-16">
      <div>
        <h1 className="text-3xl font-bold leading-[1.15] sm:text-4xl md:text-5xl md:leading-[1.08] lg:text-6xl">
          Kenali Penipuan.
          <br />
          Lindungi Dirimu.
        </h1>
        <p className="mt-4 max-w-xl text-sm text-ink/70 md:mt-6 md:text-base">
          Kenali modus penipuan online terbaru di Indonesia, pelajari cara mencegahnya, konsultasi dengan AI, dan periksa lampiran sebelum membukanya.
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row md:mt-8">
          <Link to="/cek-file" className="btn btn-dark w-full px-5 py-3 sm:w-auto">
            <Ikon nama="perisai" className="size-4" />
            Cek File Mencurigakan
          </Link>
          <Link to="/ai-assistant" className="btn btn-lime w-full px-5 py-3 sm:w-auto">
            Konsultasi AI Assistant
          </Link>
        </div>
      </div>

      <div className="hidden justify-center md:flex" aria-hidden="true">
        <svg viewBox="0 0 420 320" className="w-full max-w-lg text-ink" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <ellipse cx="210" cy="165" rx="190" ry="130" strokeDasharray="3 9" strokeWidth="2" />
          <circle cx="58" cy="100" r="9" fill="#fff" stroke="#14141f" />
          <circle cx="342" cy="238" r="6" fill="currentColor" />
          <path d="M210 40 122 74v84c0 52 36 88 88 104 52-16 88-52 88-104V74l-88-34Z" fill="#b8f34f" stroke="#14141f" strokeWidth="4" />
          <rect x="168" y="108" width="84" height="64" rx="8" fill="#fff" stroke="#14141f" />
          <rect x="182" y="122" width="36" height="12" rx="4" fill="#b8f34f" stroke="#14141f" />
          <path d="M182 150h56M182 160h38" stroke="#14141f" />
          <circle cx="254" cy="190" r="20" fill="#fff" stroke="#14141f" strokeWidth="4" />
          <path d="m269 205 20 20" stroke="#14141f" strokeWidth="6" />
          <path d="M340 50 346 64 360 70 346 76 340 90 334 76 320 70 334 64Z" fill="#b8f34f" />
          <path d="M72 238v18M63 247h18" strokeWidth="2.5" />
        </svg>
      </div>
    </section>
  )
}

function Kategori() {
  return (
    <section className="mx-auto max-w-6xl px-4">
      <ul className="flex flex-wrap gap-2 md:justify-between md:gap-4 md:border-y md:border-ink/20 md:py-5">
        {kategori.map((k) => (
          <li key={k.desktop} className={k.mobile ? '' : 'hidden md:block'}>
            <Link
              to={k.nilai ? `/berita?kategori=${encodeURIComponent(k.nilai)}` : '/berita'}
              className="flex items-center gap-2 rounded-full border-2 border-ink bg-white px-3 py-1 text-xs font-medium transition hover:bg-lime md:border-0 md:bg-transparent md:px-2 md:text-sm"
            >
              <Ikon nama={k.ikon} className="hidden size-4 md:block" />
              <span className="md:hidden">{k.mobile}</span>
              <span className="hidden md:inline">{k.desktop}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}

function KartuFitur({ f }) {
  const warna = f.gelap ? 'bg-ink text-white' : 'bg-white text-ink'
  const teks = f.gelap ? 'text-white/70' : 'text-ink/65'
  const lingkar = f.gelap ? 'bg-lime text-ink' : 'bg-ink text-white'

  return (
    <Link to={f.to} className={`card group flex items-stretch justify-between gap-6 p-5 transition hover:-translate-y-0.5 md:min-h-52 md:p-7 ${warna}`}>
      <div className="flex flex-col items-start">
        <span className="chip px-2.5 py-1 text-sm">{f.judul}</span>
        <p className={`mt-3 max-w-sm flex-1 text-sm leading-relaxed md:mt-4 ${teks}`}>{f.teks}</p>
        <div className="mt-5 flex items-center gap-3 text-sm font-semibold md:mt-6">
          <span className={`grid size-7 place-items-center rounded-full transition group-hover:translate-x-1 md:size-8 ${lingkar}`}>→</span>
          {f.aksi}
        </div>
      </div>
      <Gambar nama={f.gambar} className="hidden size-24 shrink-0 self-center md:block" />
    </Link>
  )
}

function FiturUtama() {
  return (
    <section className="mx-auto max-w-6xl px-4 pt-10 md:pt-14">
      <Judul deskripsi="Satu tempat untuk memahami modus penipuan, berkonsultasi dengan AI, memeriksa lampiran, dan mengikuti panduan pelaporan.">
        Fitur Utama
      </Judul>
      <div className="mt-5 grid gap-4 md:mt-7 md:grid-cols-2 md:gap-5">
        {fitur.map((f) => (
          <KartuFitur key={f.to} f={f} />
        ))}
      </div>
    </section>
  )
}

function AjakanBertanya() {
  return (
    <section className="mx-auto hidden max-w-6xl px-4 pt-14 md:block">
      <div className="card flex items-center justify-between gap-6 bg-mist px-10 py-9">
        <div>
          <h2 className="text-3xl font-bold">Ragu dengan pesan atau file yang kamu terima?</h2>
          <p className="mt-3 max-w-2xl text-sm text-ink/65">
            Jangan terburu-buru klik tautan atau mentransfer dana. Tanyakan indikasi penipuannya ke AI Assistant kami, tanpa perlu login.
          </p>
          <Link to="/ai-assistant" className="btn btn-dark mt-6 px-5 py-3">
            Tanya CakCek
          </Link>
        </div>
        <svg viewBox="0 0 120 120" className="size-28 shrink-0 text-ink" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="60" cy="60" r="44" />
          <path d="M60 22 68 52 98 60 68 68 60 98 52 68 22 60 52 52Z" fill="#b8f34f" />
          <circle cx="102" cy="28" r="6" fill="currentColor" />
        </svg>
      </div>
    </section>
  )
}

function BeritaTerbaru() {
  const terbaru = [...berita].sort((a, b) => b.tanggal.localeCompare(a.tanggal)).slice(0, 3)
  const kelasItem = [
    'flex max-md:border-b border-white/15',
    'flex md:border-l border-white/15',
    'hidden md:flex md:border-l border-white/15',
  ]

  return (
    <section className="mx-auto max-w-6xl px-4 pt-10 md:pt-14">
      <Judul
        deskripsi="Laporan modus penipuan online terkini di Indonesia beserta langkah penanganannya."
        aksi={
          <Link to="/berita" className="text-sm font-semibold hover:underline">
            Lihat semua berita →
          </Link>
        }
      >
        Berita Terbaru
      </Judul>

      <div className="card mt-5 bg-ink text-white md:mt-7 md:grid md:grid-cols-3">
        {terbaru.map((item, i) => (
          <article key={item.slug} className={`flex-col p-5 md:p-8 ${kelasItem[i]}`}>
            <div className="flex items-center justify-between gap-3">
              <span className="chip">{item.kategori}</span>
              <time dateTime={item.tanggal} className="hidden text-xs text-white/60 md:block">
                {formatTanggal(item.tanggal)}
              </time>
            </div>
            <h3 className="mt-3 text-base font-bold leading-snug md:mt-4 md:text-xl">
              <Link to={`/berita/${item.slug}`} className="hover:underline">
                {item.judul}
              </Link>
            </h3>
            <p className="mt-3 hidden flex-1 text-sm leading-relaxed text-white/65 md:block">{item.ringkasan}</p>
            <Link to={`/berita/${item.slug}`} className="mt-4 text-sm font-semibold text-lime hover:underline md:mt-5">
              Baca selengkapnya →
            </Link>
          </article>
        ))}
      </div>
    </section>
  )
}

export default function Beranda() {
  return (
    <>
      <Hero />
      <Kategori />
      <FiturUtama />
      <AjakanBertanya />
      <BeritaTerbaru />
    </>
  )
}