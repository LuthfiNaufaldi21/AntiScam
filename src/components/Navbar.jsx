import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'

const links = [
  { to: '/berita', label: 'Berita' },
  { to: '/panduan', label: 'Panduan' },
  { to: '/ai-assistant', label: 'AI Assistant' },
  { to: '/tentang', label: 'Tentang' },
]

function Logo() {
  return (
    <Link to="/" className="flex items-center gap-2 font-bold">
      <span className="grid size-8 place-items-center rounded-lg bg-ink text-lime">
        <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6l-8-3Z" />
          <path d="m9 12 2 2 4-4" />
        </svg>
      </span>
      AntiScam
    </Link>
  )
}

function IkonTema({ dark }) {
  return (
    <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {dark ? (
        <>
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
        </>
      ) : (
        <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" />
      )}
    </svg>
  )
}

function TombolTema({ dark, onToggle }) {
  const tujuan = dark ? 'terang' : 'gelap'
  return (
    <button type="button" onClick={onToggle} className="btn btn-light size-10 shrink-0 p-0" aria-label={`Ganti ke mode ${tujuan}`} title={`Mode ${tujuan}`}>
      <IkonTema dark={dark} />
    </button>
  )
}

export default function Navbar({ dark, onToggleTheme }) {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)

  const linkClass = ({ isActive }) =>
    `rounded-lg px-3 py-1.5 text-sm font-medium transition ${isActive ? 'bg-lime' : 'hover:bg-mist'}`

  return (
    <header className="sticky top-0 z-40 border-b-2 border-ink bg-paper/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4">
        <Logo />

        <nav className="hidden items-center gap-1 md:flex" aria-label="Navigasi utama">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} className={linkClass}>
              {l.label}
            </NavLink>
          ))}
          <NavLink to="/cek-file" className="btn btn-light ml-2">
            Cek File
          </NavLink>
          <span className="mx-3 h-6 w-0.5 bg-ink/20" aria-hidden="true" />
          <TombolTema dark={dark} onToggle={onToggleTheme} />
        </nav>

        <div className="flex items-center gap-2 md:hidden">
          <Link to="/cek-file" onClick={close} className="btn btn-lime">
            Cek File
          </Link>
          <TombolTema dark={dark} onToggle={onToggleTheme} />
          <button
            type="button"
            className="btn btn-light size-10 shrink-0 p-0"
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? 'Tutup menu' : 'Buka menu'}
            onClick={() => setOpen(!open)}
          >
            <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
              <path d={open ? 'M6 6l12 12M18 6 6 18' : 'M4 7h16M4 12h16M4 17h16'} />
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <nav id="menu-mobile" className="border-t-2 border-ink bg-paper px-4 py-3 md:hidden" aria-label="Navigasi mobile">
          <ul className="flex flex-col gap-1">
            {links.map((l) => (
              <li key={l.to}>
                <NavLink to={l.to} onClick={close} className={({ isActive }) => `block py-2.5 ${linkClass({ isActive })}`}>
                  {l.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  )
}