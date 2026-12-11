import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import berita from '../data/berita.json'
import { tanya } from '../lib/aiApi'
import { redact } from '../lib/redact'

const MAKS_KARAKTER = 2000

const saranPertanyaan = [
  'Bagaimana cara mengenali pesan phishing di WhatsApp?',
  'Apa yang harus dilakukan jika terlanjur transfer?',
  'Apakah pesan undangan file .apk ini aman?',
]

const tautanPeta = {
  ...Object.fromEntries(berita.map((b) => [b.slug, { to: `/berita/${b.slug}`, label: `Baca artikel: ${b.judul}` }])),
  panduan: { to: '/panduan', label: 'Lihat Panduan Pelaporan' },
  'cek-file': { to: '/cek-file', label: 'Periksa file di Cek File' },
}

const tampilanRisiko = {
  tinggi: { awalan: 'Indikasi Risiko Tinggi', kelas: 'border-danger-ink bg-danger-bg text-danger-ink' },
  sedang: { awalan: 'Indikasi Risiko Sedang', kelas: 'border-warn-ink bg-warn-bg text-warn-ink' },
  rendah: { awalan: 'Indikasi Risiko Rendah', kelas: 'border-safe-ink bg-safe-bg text-safe-ink' },
  informasi: { awalan: 'Informasi Edukasi', kelas: 'border-info-ink bg-info-bg text-info-ink' },
}

const pesanGalat = {
  batas: 'Layanan AI sedang dibatasi karena terlalu banyak permintaan. Tunggu sekitar satu menit, lalu coba lagi.',
  konfigurasi: 'Layanan AI belum dikonfigurasi dengan benar di server.',
  diblokir: 'Pesan ini tidak dapat dianalisis oleh layanan AI. Coba ubah atau persingkat pesan Anda.',
  respons_tidak_valid: 'Respons dari server tidak sesuai format. Pastikan function ai-chat versi terbaru sudah di-deploy ke Supabase.',
  pesan_tidak_valid: 'Pesan tidak valid. Pastikan pesan tidak kosong dan tidak lebih dari 2000 karakter.',
}

const galatUmum = 'Pesan gagal diproses. Periksa koneksi internet Anda, lalu coba lagi.'

function sekarang() {
  return Date.now()
}

function waktu(ms) {
  const jam = new Intl.DateTimeFormat('id-ID', { hour: '2-digit', minute: '2-digit', hour12: false, timeZone: 'Asia/Jakarta' })
    .format(new Date(ms))
    .replace('.', ':')
  return `${jam} WIB`
}

function keRiwayat(daftar) {
  return daftar.map((p) => ({ peran: p.peran, teks: p.peran === 'pengguna' ? p.teks : p.hasil.penjelasan }))
}

function Maskot({ className = 'size-9' }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <circle cx="24" cy="24" r="23" fill="#b8f34f" stroke="#14141f" strokeWidth="2.5" />
      <path d="M24 9 12 14v9c0 8 5 13 12 15 7-2 12-7 12-15v-9L24 9Z" fill="#14141f" />
      <circle cx="19" cy="22" r="2.4" fill="#b8f34f" />
      <circle cx="29" cy="22" r="2.4" fill="#b8f34f" />
      <path d="M19 28.5c1.4 1.8 3.2 2.6 5 2.6s3.6-.8 5-2.6" fill="none" stroke="#b8f34f" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  )
}

function IkonPerisai({ className = 'size-4' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6l-8-3Z" />
    </svg>
  )
}

function IkonInfo() {
  return (
    <svg viewBox="0 0 24 24" className="size-5 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 11v5M12 8v.01" />
    </svg>
  )
}

function IkonKirim() {
  return (
    <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M22 2 11 13M22 2l-7 20-4-9-9-4 20-7Z" />
    </svg>
  )
}

function Label({ risiko, modus }) {
  const t = tampilanRisiko[risiko]
  if (!t) return null
  return (
    <span className={`inline-flex items-center gap-1 rounded-full border-2 px-3 py-0.5 text-xs font-bold ${t.kelas}`}>
      <IkonPerisai className="size-3.5 shrink-0" />
      {t.awalan}
      {modus ? `: ${modus}` : ''}
    </span>
  )
}

function GelembungPengguna({ pesan }) {
  return (
    <div className="flex justify-end">
      <div className="max-w-[88%] rounded-2xl border-2 border-ink bg-lime/70 p-3 sm:max-w-[85%]">
        <p className="text-xs text-ink/60">Anda · {waktu(pesan.waktu)}</p>
        <p className="mt-1 whitespace-pre-wrap break-words text-sm">{pesan.teks}</p>
        {pesan.disamarkan && <p className="mt-2 text-xs text-ink/60">Nomor dan kode sensitif disamarkan sebelum dikirim.</p>}
      </div>
    </div>
  )
}

function GelembungAsisten({ pesan }) {
  const { hasil } = pesan
  const tautan = hasil.tautan.map((k) => tautanPeta[k]).filter(Boolean)
  return (
    <div className="flex items-start gap-2">
      <Maskot className="mt-1 hidden size-8 shrink-0 sm:block" />
      <div className="w-full min-w-0 max-w-full rounded-2xl border-2 border-ink bg-paper p-3 sm:p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs text-ink/60">CakCek · {waktu(pesan.waktu)}</p>
          <Label risiko={hasil.risiko} modus={hasil.modus} />
        </div>
        <p className="mt-3 whitespace-pre-wrap break-words text-sm text-ink/90">{hasil.penjelasan}</p>

        {hasil.rekomendasi.length > 0 && (
          <div className="mt-3 rounded-xl border-2 border-mist bg-white p-3">
            <p className="text-sm font-bold">Rekomendasi Tindakan</p>
            <ul className="mt-2 space-y-1.5 text-sm">
              {hasil.rekomendasi.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
          </div>
        )}

        {tautan.length > 0 && (
          <ul className="mt-3 flex flex-col gap-1.5 text-xs font-semibold sm:flex-row sm:flex-wrap sm:gap-x-4">
            {tautan.map((t) => (
              <li key={t.to}>
                <Link to={t.to} className="underline hover:text-ink/70">
                  {t.label} →
                </Link>
              </li>
            ))}
          </ul>
        )}

        <p className="mt-3 border-t-2 border-mist pt-2 text-xs text-ink/60">
          Catatan: Analisis AI didasarkan pada teks yang Anda kirim dan tidak memeriksa isi file secara langsung. Bukan pemeriksaan resmi.
        </p>
      </div>
    </div>
  )
}

function Memuat() {
  return (
    <div className="flex" role="status">
      <div className="flex items-center gap-3 rounded-2xl border-2 border-ink bg-white px-4 py-3 text-sm">
        <span className="size-5 shrink-0 animate-spin rounded-full border-4 border-ink/20 border-t-ink motion-reduce:animate-none" />
        CakCek sedang menganalisis teks...
      </div>
    </div>
  )
}

function Kosong({ onPilih }) {
  return (
    <div className="grid h-full place-items-center px-1 py-6 text-center sm:px-4 sm:py-10">
      <div>
        <Maskot className="mx-auto size-16" />
        <p className="mt-4 text-lg font-bold">Hai, aku CakCek!</p>
        <p className="mx-auto mt-1 max-w-sm text-sm text-ink/70">
          Aku asisten AI-nya AntiScam. Tempel pesan yang mencurigakan atau tanya apa saja soal penipuan online, nanti kubantu cek tanda-tandanya. Aku AI, jadi jawabanku bukan pemeriksaan resmi.
        </p>
        <div className="mt-5 flex flex-col gap-2 lg:hidden">
          {saranPertanyaan.map((s) => (
            <button key={s} type="button" className="w-full rounded-xl border-2 border-ink bg-white px-3 py-2.5 text-left text-sm hover:bg-mist" onClick={() => onPilih(s)}>
              {s}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

export default function AiAssistant() {
  const [pesan, setPesan] = useState([])
  const [isi, setIsi] = useState('')
  const [memuat, setMemuat] = useState(false)
  const [galat, setGalat] = useState(null)
  const kontrol = useRef(null)
  const gulir = useRef(null)
  const nomor = useRef(0)

  useEffect(() => () => kontrol.current?.abort(), [])

  useEffect(() => {
    const el = gulir.current
    if (el) el.scrollTop = el.scrollHeight
  }, [pesan, memuat, galat])

  async function proses(daftar) {
    kontrol.current?.abort()
    const baru = new AbortController()
    kontrol.current = baru
    setMemuat(true)
    setGalat(null)
    try {
      const hasil = await tanya(keRiwayat(daftar), { signal: baru.signal })
      nomor.current += 1
      setPesan([...daftar, { id: nomor.current, peran: 'asisten', waktu: sekarang(), hasil }])
    } catch (g) {
      if (g.name === 'AbortError') return
      setGalat(g.kode ?? 'gagal')
    } finally {
      if (kontrol.current === baru) setMemuat(false)
    }
  }

  function kirim(teksMentah) {
    if (memuat) return
    const asli = teksMentah.trim()
    if (!asli) return
    const teks = redact(asli)
    nomor.current += 1
    const daftar = [...pesan, { id: nomor.current, peran: 'pengguna', waktu: sekarang(), teks, disamarkan: teks !== asli }]
    setPesan(daftar)
    setIsi('')
    proses(daftar)
  }

  function baruLagi() {
    kontrol.current?.abort()
    setPesan([])
    setIsi('')
    setMemuat(false)
    setGalat(null)
  }

  function onKey(e) {
    if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) {
      e.preventDefault()
      kirim(isi)
    }
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 md:py-12">
      <div className="grid gap-5 lg:grid-cols-[320px_1fr] lg:grid-rows-[auto_1fr] lg:gap-6">
        <section className="card p-4 sm:p-5 lg:col-start-1 lg:row-start-1">
          <div className="flex items-center gap-3">
            <Maskot className="size-12 shrink-0" />
            <div className="min-w-0 flex-1">
              <h1 className="text-lg font-bold leading-tight">AI Assistant</h1>
              <p className="text-xs text-ink/60">Dipandu oleh CakCek</p>
            </div>
            <button type="button" className="btn btn-dark shrink-0 px-3 py-1.5 text-xs lg:hidden" onClick={baruLagi} aria-label="Percakapan baru">
              + Baru
            </button>
          </div>
          <p className="mt-3 hidden text-sm text-ink/70 lg:block">
            Kenalan dulu, ini CakCek, asisten AI-nya AntiScam. Tempel pesan yang mencurigakan atau tanya soal penipuan online, lalu CakCek bantu mengenali tanda-tandanya dan langkah awalnya.
          </p>
          <button type="button" className="btn btn-dark mt-4 hidden px-3 py-1.5 text-xs lg:inline-flex" onClick={baruLagi}>
            + Percakapan Baru
          </button>
          <div className="hidden lg:block">
            <p className="mt-5 text-xs font-semibold">Pertanyaan yang disarankan</p>
            <ul className="mt-2 space-y-2">
              {saranPertanyaan.map((s) => (
                <li key={s}>
                  <button
                    type="button"
                    disabled={memuat}
                    onClick={() => kirim(s)}
                    className="w-full rounded-xl border-2 border-ink bg-white px-3 py-2 text-left text-sm transition hover:bg-mist disabled:opacity-50"
                  >
                    “{s}”
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="card flex min-h-[28rem] flex-col overflow-hidden lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:min-h-[32rem]" aria-label="Percakapan dengan CakCek">
          <header className="flex items-center justify-between gap-3 border-b-2 border-ink px-3 py-3 sm:px-4">
            <div className="flex min-w-0 items-center gap-3">
              <Maskot className="size-9 shrink-0" />
              <div className="min-w-0">
                <h2 className="font-bold leading-tight">CakCek</h2>
                <p className="text-xs text-ink/60">Asisten AI AntiScam · Bukan pengganti pemeriksaan resmi</p>
              </div>
            </div>
            <span className="hidden shrink-0 rounded-full border-2 border-ink px-3 py-0.5 text-xs font-semibold sm:block">Sesi Privat</span>
          </header>

          <div ref={gulir} className="max-h-[58svh] min-h-[18rem] flex-1 space-y-4 overflow-y-auto p-3 sm:p-4 lg:max-h-[60vh] lg:min-h-[22rem]" aria-live="polite">
            {pesan.length === 0 && !memuat && !galat && <Kosong onPilih={kirim} />}
            {pesan.map((p) => (p.peran === 'pengguna' ? <GelembungPengguna key={p.id} pesan={p} /> : <GelembungAsisten key={p.id} pesan={p} />))}
            {memuat && <Memuat />}
            {galat && (
              <div role="alert" className="rounded-xl border-2 border-danger-ink bg-danger-bg p-4 text-sm text-danger-ink">
                <p className="font-bold">Gagal memproses pesan</p>
                <p className="mt-1">{pesanGalat[galat] ?? galatUmum}</p>
                <button type="button" className="btn btn-light mt-3 w-full sm:w-auto" onClick={() => proses(pesan)}>
                  Coba lagi
                </button>
              </div>
            )}
          </div>

          <form
            className="border-t-2 border-ink p-3"
            onSubmit={(e) => {
              e.preventDefault()
              kirim(isi)
            }}
          >
            <label htmlFor="pesan-ai" className="sr-only">
              Tempel pesan mencurigakan atau ajukan pertanyaan
            </label>
            <div className="flex items-end gap-2 sm:gap-3">
              <textarea
                id="pesan-ai"
                rows={2}
                value={isi}
                maxLength={MAKS_KARAKTER}
                onChange={(e) => setIsi(e.target.value)}
                onKeyDown={onKey}
                placeholder="Tempel pesan mencurigakan atau ajukan pertanyaan"
                className="min-h-12 min-w-0 flex-1 resize-none rounded-xl border-2 border-ink bg-white px-3 py-2 text-sm"
              />
              <button type="submit" className="btn btn-dark shrink-0" disabled={memuat || !isi.trim()} aria-label="Kirim pesan">
                <span className="hidden sm:inline">Kirim</span>
                <IkonKirim />
              </button>
            </div>
          </form>
        </section>

        <section className="flex gap-3 rounded-2xl border-2 border-info-ink bg-info-bg p-4 text-sm text-info-ink lg:col-start-1 lg:row-start-2 lg:self-start">
          <IkonInfo />
          <div>
            <p className="font-bold">Peringatan Privasi &amp; Akurasi</p>
            <p className="mt-2">
              Jangan pernah membagikan OTP, PIN, kata sandi, atau nomor rekening. Pesan dikirim ke Google Gemini versi gratis, yang menurut ketentuannya dapat memakai isi pesan untuk pengembangan produk dan dibaca pengulas manusia, jadi samarkan data pribadi sebelum mengirim. Jawaban AI bersifat informatif dan bukan jaminan keamanan absolut. AntiScam tidak menyimpan percakapan secara permanen.
            </p>
          </div>
        </section>
      </div>
    </div>
  )
}