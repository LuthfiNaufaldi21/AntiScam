import { useEffect, useState } from 'react'
import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import Beranda from './pages/Beranda'
import Berita from './pages/Berita'
import DetailBerita from './pages/DetailBerita'
import CekFile from './pages/CekFile'
import AiAssistant from './pages/AiAssistant'
import Panduan from './pages/Panduan'
import Tentang from './pages/Tentang'

function Segera({ judul }) {
  return (
    <div className="mx-auto max-w-6xl px-4 py-20">
      <h1 className="text-3xl font-bold">{judul}</h1>
      <p className="mt-3 text-sm text-ink/70">Halaman ini dibuat pada urutan berikutnya.</p>
    </div>
  )
}

export default function App() {
  const [dark, setDark] = useState(() => {
    const tersimpan = localStorage.getItem('antiscam-theme')
    return tersimpan ? tersimpan === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches
  })

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
    document.documentElement.style.colorScheme = dark ? 'dark' : 'light'
    localStorage.setItem('antiscam-theme', dark ? 'dark' : 'light')
  }, [dark])

  return (
    <Routes>
      <Route element={<Layout dark={dark} onToggleTheme={() => setDark((aktif) => !aktif)} />}>
        <Route index element={<Beranda />} />
        <Route path="berita" element={<Berita />} />
        <Route path="berita/:slug" element={<DetailBerita />} />
        <Route path="cek-file" element={<CekFile />} />
        <Route path="ai-assistant" element={<AiAssistant />} />
        <Route path="panduan" element={<Panduan />} />
        <Route path="tentang" element={<Tentang />} />
        <Route path="*" element={<Segera judul="Halaman tidak ditemukan" />} />
      </Route>
    </Routes>
  )
}
