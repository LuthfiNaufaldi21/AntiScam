import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { EKSTENSI, MAKS_MB, ekstensi, formatUkuran, namaJenis, periksaBerkas } from '../lib/fileCheck'
import { pindai } from '../lib/scanApi'

const langkah = ['Pilih File', 'Persetujuan', 'Pemeriksaan', 'Hasil']
const langkahAktif = { 1: 0, 2: 0, 9: 0, 10: 0, 3: 1, 4: 2, 5: 3, 6: 3, 7: 3, 8: 3 }

const teksTahap = {
  hash: 'Menyiapkan file di perangkat Anda...',
  cari: 'Mengecek apakah file sudah pernah dipindai...',
  unggah: 'Mengirim file ke VirusTotal...',
  tunggu: 'Menunggu hasil pemindaian...',
}

const pesanGalat = {
  batas: 'Batas permintaan layanan pemindai sedang tercapai. Tunggu sekitar satu menit, lalu coba lagi.',
  timeout: 'Pemeriksaan melewati batas waktu karena layanan pemindai sedang padat.',
  konfigurasi: 'Layanan pemeriksaan belum dikonfigurasi dengan benar di server.',
}

const tampilanHasil = {
  ancaman: {
    judul: 'Ancaman Terdeteksi',
    kelas: 'border-danger-ink bg-danger-bg text-danger-ink',
    saran: [
      'Jangan buka atau pasang file ini.',
      'Hapus file dari perangkat Anda.',
      'Jika sudah terlanjur dibuka atau dipasang, segera ikuti Panduan Pelaporan.',
    ],
  },
  mencurigakan: {
    judul: 'Mencurigakan',
    kelas: 'border-warn-ink bg-warn-bg text-warn-ink',
    saran: [
      'Jangan buka file ini dulu.',
      'Verifikasi pengirim lewat kanal resmi, misalnya telepon atau situs resmi, bukan lewat kontak di pesan tersebut.',
    ],
  },
  tidak_terdeteksi: {
    judul: 'Tidak Terdeteksi',
    kelas: 'border-safe-ink bg-safe-bg text-safe-ink',
    saran: [
      'Tidak ada ancaman yang terdeteksi, tetapi ini belum tentu berarti file aman.',
      'Pemindai bisa belum mengenali file baru atau file yang dibuat khusus untuk menyasar Anda.',
      'Tetap pastikan pengirim dapat dipercaya sebelum membuka file.',
    ],
  },
}

function Ikon({ d, className = 'size-6' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={d} />
    </svg>
  )
}

function Indikator({ aktif }) {
  return (
    <>
      <div className="mt-5 md:hidden" role="group" aria-label={`Langkah ${aktif + 1} dari ${langkah.length}: ${langkah[aktif]}`}>
        <p className="text-sm font-semibold">
          Langkah {aktif + 1} dari {langkah.length}: {langkah[aktif]}
        </p>
        <div className="mt-2 grid grid-cols-4 gap-1.5" aria-hidden="true">
          {langkah.map((nama, i) => (
            <span key={nama} className={`h-2.5 rounded-full border-2 border-ink ${i <= aktif ? 'bg-lime' : 'bg-white'}`} />
          ))}
        </div>
      </div>
      <ol className="mt-6 hidden grid-cols-4 gap-2 md:grid" aria-label="Langkah pemeriksaan">
        {langkah.map((nama, i) => (
          <li
            key={nama}
            aria-current={i === aktif ? 'step' : undefined}
            className={`flex items-center gap-2 rounded-xl border-2 border-ink px-3 py-2 text-sm font-semibold ${i === aktif ? 'bg-ink text-white' : 'bg-white'}`}
          >
            <span className={`grid size-5 shrink-0 place-items-center rounded-full text-xs ${i === aktif ? 'bg-lime text-ink' : 'border border-ink'}`}>{i + 1}</span>
            {nama}
          </li>
        ))}
      </ol>
    </>
  )
}

function Peringatan({ daftar }) {
  if (daftar.length === 0) return null
  return (
    <div className="rounded-xl border-2 border-warn-ink bg-warn-bg p-4 text-sm text-warn-ink">
      <p className="font-bold">Perhatian pada nama file</p>
      <ul className="mt-2 list-disc space-y-1 pl-5">
        {daftar.map((p) => (
          <li key={p}>{p}</li>
        ))}
      </ul>
    </div>
  )
}

function Galat({ judul, children }) {
  return (
    <div role="alert" className="mb-4 rounded-xl border-2 border-danger-ink bg-danger-bg p-4 text-sm text-danger-ink">
      <p className="font-bold">{judul}</p>
      <p className="mt-1">{children}</p>
    </div>
  )
}

function AreaUnggah({ seret, setSeret, onFile, inputRef }) {
  return (
    <div
      onDragOver={(e) => {
        e.preventDefault()
        setSeret(true)
      }}
      onDragLeave={() => setSeret(false)}
      onDrop={(e) => {
        e.preventDefault()
        setSeret(false)
        onFile(e.dataTransfer.files?.[0])
      }}
      className={`rounded-2xl border-2 border-dashed border-ink px-4 py-8 text-center transition sm:px-6 md:py-14 ${seret ? 'bg-lime/40' : 'bg-white'}`}
    >
      <span className="mx-auto grid size-12 place-items-center rounded-full bg-ink text-white">
        <Ikon d="M12 16V5m0 0-4 4m4-4 4 4M5 19h14" />
      </span>
      <p className="mt-4 font-bold">
        <span className="hidden md:inline">Seret file ke sini atau pilih dari perangkat</span>
        <span className="md:hidden">Pilih file dari perangkat Anda</span>
      </p>
      <p className="mx-auto mt-2 max-w-sm text-xs text-ink/60">
        Format didukung: {EKSTENSI.map((e) => `.${e}`).join(', ')} · Maksimum ukuran: {MAKS_MB} MB. File tidak akan dibuka atau dijalankan.
      </p>
      <input
        ref={inputRef}
        type="file"
        accept={EKSTENSI.map((e) => `.${e}`).join(',')}
        className="sr-only"
        tabIndex={-1}
        aria-hidden="true"
        onChange={(e) => onFile(e.target.files?.[0])}
      />
      <button type="button" className="btn btn-dark mt-5 w-full sm:w-auto" onClick={() => inputRef.current?.click()}>
        Pilih File
      </button>
    </div>
  )
}

function KartuBerkas({ berkas }) {
  const ext = ekstensi(berkas.name)
  return (
    <dl className="grid gap-3 rounded-xl border-2 border-ink bg-mist p-4 text-sm sm:grid-cols-3">
      <div className="sm:col-span-3">
        <dt className="text-xs text-ink/60">Nama file</dt>
        <dd className="break-all font-bold">{berkas.name}</dd>
      </div>
      <div>
        <dt className="text-xs text-ink/60">Ukuran</dt>
        <dd className="font-semibold">{formatUkuran(berkas.size)}</dd>
      </div>
      <div className="sm:col-span-2">
        <dt className="text-xs text-ink/60">Jenis</dt>
        <dd className="font-semibold">
          {namaJenis(berkas.name)} (.{ext})
        </dd>
      </div>
    </dl>
  )
}

function Persetujuan({ onSetuju, onBatal }) {
  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold">Persetujuan Pemeriksaan</h2>
      <ul className="list-disc space-y-2 pl-5 text-sm text-ink/80">
        <li>Sidik jari (hash) file dihitung di perangkat Anda lalu dicek ke VirusTotal melalui server AntiScam. Jika file belum dikenal, seluruh isi file dikirim ke VirusTotal untuk dipindai.</li>
        <li>AntiScam tidak membuka atau menjalankan file, tidak menyimpan file, dan tidak mengirim nama asli file.</li>
        <li>File yang dikirim ke VirusTotal dapat dibagikan kepada mitra keamanan dan pelanggan layanan berbayarnya sesuai kebijakan layanan tersebut. Jangan periksa file yang berisi data pribadi atau rahasia.</li>
        <li>Jika Anda batal, file tidak dikirim ke mana pun.</li>
      </ul>
      <div className="flex flex-col gap-3 sm:flex-row">
        <button type="button" className="btn btn-lime w-full sm:w-auto" onClick={onSetuju}>
          Setuju dan Periksa
        </button>
        <button type="button" className="btn btn-light w-full sm:w-auto" onClick={onBatal}>
          Batal
        </button>
      </div>
    </div>
  )
}

function Memeriksa({ tahap, onBatal }) {
  return (
    <div className="py-6 text-center" aria-live="polite">
      <span className="mx-auto block size-12 animate-spin rounded-full border-4 border-ink/20 border-t-ink motion-reduce:animate-none" />
      <h2 className="mt-5 text-xl font-bold">Memeriksa file</h2>
      <p className="mt-2 text-sm text-ink/70">{teksTahap[tahap] ?? teksTahap.hash}</p>
      <p className="mt-1 text-xs text-ink/60">Biasanya 20 sampai 60 detik untuk file yang belum pernah dipindai. Jangan tutup halaman ini.</p>
      <button type="button" className="btn btn-light mt-5 w-full sm:w-auto" onClick={onBatal}>
        Batalkan
      </button>
    </div>
  )
}

function Hasil({ hasil, peringatan, onUlang }) {
  const t = tampilanHasil[hasil.status]
  return (
    <div className="space-y-4">
      <div className={`rounded-2xl border-2 p-5 ${t.kelas}`}>
        <p className="text-xs font-semibold uppercase tracking-wide">Hasil pemeriksaan</p>
        <h2 className="mt-1 text-2xl font-bold">{t.judul}</h2>
        <p className="mt-2 text-sm">
          Dari {hasil.total} mesin pemindai: {hasil.berbahaya} menandai berbahaya, {hasil.curiga} menandai mencurigakan, {hasil.aman} tidak menemukan masalah.
        </p>
      </div>

      <Peringatan daftar={peringatan} />

      <section>
        <h3 className="font-bold">Saran tindakan</h3>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-ink/80">
          {t.saran.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
      </section>

      <p className="rounded-xl bg-mist p-3 text-xs text-ink/70">
        Catatan keterbatasan: hasil ini bersifat informatif dan bukan jaminan mutlak. Pemeriksaan ini bukan pemeriksaan resmi.
      </p>

      <div className="flex flex-col gap-3 sm:flex-row">
        <button type="button" className="btn btn-dark w-full sm:w-auto" onClick={onUlang}>
          Periksa file lain
        </button>
        {hasil.status === 'ancaman' && (
          <Link to="/panduan" className="btn btn-light w-full sm:w-auto">
            Buka Panduan Pelaporan
          </Link>
        )}
      </div>
    </div>
  )
}

export default function CekFile() {
  const [status, setStatus] = useState(1)
  const [berkas, setBerkas] = useState(null)
  const [peringatan, setPeringatan] = useState([])
  const [hasil, setHasil] = useState(null)
  const [kodeGalat, setKodeGalat] = useState('gagal')
  const [tahap, setTahap] = useState('hash')
  const [seret, setSeret] = useState(false)
  const kontrol = useRef(null)
  const input = useRef(null)

  useEffect(() => () => kontrol.current?.abort(), [])

  function reset() {
    kontrol.current?.abort()
    setStatus(1)
    setBerkas(null)
    setPeringatan([])
    setHasil(null)
    setTahap('hash')
    if (input.current) input.current.value = ''
  }

  function pilih(file) {
    if (!file) return
    kontrol.current?.abort()
    setHasil(null)
    setBerkas(file)
    if (input.current) input.current.value = ''
    const cek = periksaBerkas(file)
    setPeringatan(cek.peringatan ?? [])
    setStatus(cek.status)
  }

  async function mulai() {
    const baru = new AbortController()
    kontrol.current = baru
    setStatus(4)
    setTahap('hash')
    try {
      const h = await pindai(berkas, { signal: baru.signal, onTahap: setTahap })
      setHasil(h)
      setStatus(h.status === 'ancaman' ? 5 : h.status === 'mencurigakan' ? 6 : 7)
    } catch (galat) {
      if (galat.name === 'AbortError') return
      setKodeGalat(galat.kode ?? 'gagal')
      setStatus(8)
    }
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-6 md:py-12">
      <h1 className="inline-block rounded-md bg-lime px-2 text-2xl font-bold md:text-3xl">Cek File Mencurigakan</h1>
      <p className="mt-3 max-w-2xl text-sm text-ink/70">
        Periksa lampiran yang sudah ada di perangkat Anda tanpa membukanya. Jangan mengunduh lampiran mencurigakan baru hanya untuk diperiksa.
      </p>

      <Indikator aktif={langkahAktif[status]} />

      <section className="card mt-5 p-4 sm:p-5 md:p-8" aria-live="polite">
        {(status === 1 || status === 9 || status === 10) && (
          <>
            {status === 9 && berkas && (
              <Galat judul="Format tidak didukung">
                File "{berkas.name}" berformat .{ekstensi(berkas.name) || 'tanpa ekstensi'}. Format yang didukung: {EKSTENSI.map((e) => `.${e}`).join(', ')}.
              </Galat>
            )}
            {status === 10 && berkas && (
              <Galat judul="Ukuran melebihi batas">
                File "{berkas.name}" berukuran {formatUkuran(berkas.size)}. Ukuran maksimum yang diperiksa adalah {MAKS_MB} MB.
              </Galat>
            )}
            <AreaUnggah seret={seret} setSeret={setSeret} onFile={pilih} inputRef={input} />
          </>
        )}

        {status === 2 && berkas && (
          <div className="space-y-4">
            <h2 className="text-xl font-bold">File dipilih</h2>
            <KartuBerkas berkas={berkas} />
            <Peringatan daftar={peringatan} />
            <div className="flex flex-col gap-3 sm:flex-row">
              <button type="button" className="btn btn-lime w-full sm:w-auto" onClick={() => setStatus(3)}>
                Lanjutkan
              </button>
              <button type="button" className="btn btn-light w-full sm:w-auto" onClick={reset}>
                Pilih file lain
              </button>
            </div>
          </div>
        )}

        {status === 3 && berkas && (
          <div className="space-y-4">
            <KartuBerkas berkas={berkas} />
            <Peringatan daftar={peringatan} />
            <Persetujuan onSetuju={mulai} onBatal={reset} />
          </div>
        )}

        {status === 4 && <Memeriksa tahap={tahap} onBatal={reset} />}

        {(status === 5 || status === 6 || status === 7) && hasil && (
          <Hasil hasil={hasil} peringatan={peringatan} onUlang={reset} />
        )}

        {status === 8 && (
          <div className="space-y-4">
            <Galat judul="Pemeriksaan gagal">{pesanGalat[kodeGalat] ?? 'Terjadi kesalahan saat memeriksa file. Periksa koneksi internet Anda, lalu coba lagi.'}</Galat>
            <div className="flex flex-col gap-3 sm:flex-row">
              <button type="button" className="btn btn-lime w-full sm:w-auto" onClick={mulai}>
                Coba lagi
              </button>
              <button type="button" className="btn btn-light w-full sm:w-auto" onClick={reset}>
                Pilih file lain
              </button>
            </div>
          </div>
        )}
      </section>

      <p className="mt-4 text-xs text-ink/60">
        Hasil pemeriksaan bersifat informatif dan tidak menggantikan pemeriksaan resmi. Status "Tidak Terdeteksi" tidak menjamin file aman.
      </p>
    </div>
  )
}