import { sha256 } from './fileCheck'

const alamat = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/scan-file`
const kunci = import.meta.env.VITE_SUPABASE_ANON_KEY
const JEDA_MS = 20000
const BATAS_MS = 180000

async function panggil({ body, signal }) {
  const headers = { apikey: kunci }
  if (typeof body === 'string') headers['Content-Type'] = 'application/json'
  const res = await fetch(alamat, { method: 'POST', headers, body, signal })
  const data = await res.json().catch(() => ({}))
  if (!res.ok) {
    const galat = new Error(data.error ?? 'gagal')
    galat.kode = data.error ?? 'gagal'
    throw galat
  }
  return data
}

function tidur(ms, signal) {
  return new Promise((selesai, gagal) => {
    const timer = setTimeout(selesai, ms)
    signal?.addEventListener(
      'abort',
      () => {
        clearTimeout(timer)
        gagal(new DOMException('Dibatalkan', 'AbortError'))
      },
      { once: true }
    )
  })
}

export async function pindai(file, { signal, onTahap = () => {} } = {}) {
  onTahap('hash')
  const hash = await sha256(file)

  onTahap('cari')
  const ada = await panggil({ body: JSON.stringify({ aksi: 'cari', hash }), signal })
  if (ada.ditemukan) return ada

  onTahap('unggah')
  const form = new FormData()
  form.append('file', file)
  const { id } = await panggil({ body: form, signal })

  onTahap('tunggu')
  const mulai = Date.now()
  while (Date.now() - mulai < BATAS_MS) {
    await tidur(JEDA_MS, signal)
    try {
      const hasil = await panggil({ body: JSON.stringify({ aksi: 'hasil', id }), signal })
      if (hasil.selesai) return hasil
    } catch (galat) {
      if (galat.kode !== 'batas') throw galat
    }
  }

  const habis = new Error('timeout')
  habis.kode = 'timeout'
  throw habis
}