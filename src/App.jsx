import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import Beranda from './pages/Beranda'
import Berita from './pages/Berita'
import DetailBerita from './pages/DetailBerita'
import CekFile from './pages/CekFile'
import AiAssistant from './pages/AiAssistant'

function Segera({ judul }) {
  return (
    <div className="mx-auto max-w-6xl px-4 py-20">
      <h1 className="text-3xl font-bold">{judul}</h1>
      <p className="mt-3 text-sm text-ink/70">Halaman ini dibuat pada urutan berikutnya.</p>
    </div>
  )
}

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Beranda />} />
        <Route path="berita" element={<Berita />} />
        <Route path="berita/:slug" element={<DetailBerita />} />
        <Route path="cek-file" element={<CekFile />} />
        <Route path="ai-assistant" element={<AiAssistant />} />
        <Route path="panduan" element={<Segera judul="Panduan Pelaporan" />} />
        <Route path="tentang" element={<Segera judul="Tentang" />} />
        <Route path="*" element={<Segera judul="Halaman tidak ditemukan" />} />
      </Route>
    </Routes>
  )
}