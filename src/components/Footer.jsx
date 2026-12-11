import { Link } from 'react-router-dom'

const nav = [
  { to: '/berita', label: 'Berita Penipuan' },
  { to: '/cek-file', label: 'Cek File Mencurigakan' },
  { to: '/ai-assistant', label: 'AI Assistant' },
  { to: '/panduan', label: 'Panduan Pelaporan' },
]

const info = [
  { to: '/tentang', label: 'Tentang AntiScam' },
  { to: '/tentang#privasi', label: 'Kebijakan Privasi' },
  { href: 'https://iasc.ojk.go.id', label: 'Indonesia Anti-Scam Centre (IASC OJK)' },
]

const linkClass = 'text-sm text-white/75 hover:text-lime'

export default function Footer() {
  return (
    <footer className="mt-12 border-t-2 border-ink bg-ink text-white md:mt-20">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-7 md:grid-cols-[1.4fr_1fr_1fr] md:py-10">
        <div>
          <p className="flex items-center gap-2 text-lg font-bold">
            <span className="grid size-7 place-items-center rounded-md bg-lime text-ink md:hidden">
              <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6l-8-3Z" />
                <path d="m9 12 2 2 4-4" />
              </svg>
            </span>
            <span className="md:hidden">AntiScam Indonesia</span>
            <span className="hidden md:inline">AntiScam</span>
          </p>
          <p className="mt-2 max-w-xs text-sm text-white/75">
            <span className="md:hidden">Edukasi keamanan digital. Bukan pemeriksaan resmi.</span>
            <span className="hidden md:inline">
              Platform edukasi dan pemeriksaan awal penipuan digital. Hasilnya bersifat informatif, bukan pemeriksaan resmi.
            </span>
          </p>
        </div>

        <div className="hidden md:block">
          <p className="font-semibold text-lime">Navigasi</p>
          <ul className="mt-3 space-y-2">
            {nav.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className={linkClass}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="hidden md:block">
          <p className="font-semibold text-lime">Informasi dan Privasi</p>
          <ul className="mt-3 space-y-2">
            {info.map((l) => (
              <li key={l.label}>
                {l.to ? (
                  <Link to={l.to} className={linkClass}>
                    {l.label}
                  </Link>
                ) : (
                  <a href={l.href} target="_blank" rel="noopener noreferrer" className={linkClass}>
                    {l.label}
                  </a>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="hidden border-t border-white/15 px-4 py-4 text-center text-xs text-white/60 md:block">
        © 2026 AntiScam. Konten diverifikasi sebelum dipublikasikan.
      </div>
    </footer>
  )
}