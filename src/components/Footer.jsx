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
    <footer className="mt-20 border-t-2 border-ink bg-ink text-white">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="text-lg font-bold">AntiScam</p>
          <p className="mt-2 max-w-xs text-sm text-white/75">
            Platform edukasi dan pemeriksaan awal penipuan digital. Hasilnya bersifat informatif, bukan pemeriksaan resmi.
          </p>
        </div>

        <div>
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

        <div>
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

      <div className="border-t border-white/15 px-4 py-4 text-center text-xs text-white/60">
        © 2026 AntiScam. Konten diverifikasi sebelum dipublikasikan.
      </div>
    </footer>
  )
}