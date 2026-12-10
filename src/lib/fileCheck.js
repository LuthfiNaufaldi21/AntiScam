export const EKSTENSI = ['pdf', 'docx', 'xlsx', 'apk', 'zip']
export const MAKS_MB = 32
export const MAKS_BYTE = MAKS_MB * 1024 * 1024

const dokumen = ['pdf', 'doc', 'docx', 'xls', 'xlsx', 'ppt', 'pptx', 'txt', 'jpg', 'jpeg', 'png', 'gif', 'mp3', 'mp4']
const berbahaya = ['apk', 'exe', 'scr', 'bat', 'cmd', 'com', 'msi', 'jar', 'js', 'vbs', 'lnk', 'ps1', 'sh', 'dmg', 'pif']
const arsip = ['zip']

const jenis = {
  pdf: 'Dokumen PDF',
  docx: 'Dokumen Word',
  xlsx: 'Lembar kerja Excel',
  apk: 'Aplikasi Android (APK)',
  zip: 'Arsip ZIP',
}

export function ekstensi(nama) {
  const i = nama.lastIndexOf('.')
  return i < 0 ? '' : nama.slice(i + 1).toLowerCase()
}

export function namaJenis(nama) {
  return jenis[ekstensi(nama)] ?? 'Tidak dikenal'
}

export function formatUkuran(byte) {
  if (byte < 1024 * 1024) return `${Math.max(1, Math.round(byte / 1024))} KB`
  return `${(byte / (1024 * 1024)).toFixed(1)} MB`
}

export function peringatanEkstensi(nama) {
  const hasil = []
  const bagian = nama.toLowerCase().split('.')
  const terakhir = bagian[bagian.length - 1]
  const sebelum = bagian[bagian.length - 2]

  if (/[\u202a-\u202e\u2066-\u2069]/.test(nama)) {
    hasil.push('Nama file memuat karakter tersembunyi yang dapat menyamarkan ekstensi asli file.')
  }
  if (bagian.length >= 3 && dokumen.includes(sebelum) && (berbahaya.includes(terakhir) || arsip.includes(terakhir))) {
    hasil.push(`Ekstensi ganda: file ini tampak seperti .${sebelum}, padahal sebenarnya .${terakhir}.`)
  }
  if (terakhir === 'apk') {
    hasil.push('File .apk adalah paket aplikasi Android, bukan dokumen. Jangan dipasang dari pesan yang tidak dikenal.')
  }
  return hasil
}

export function periksaBerkas(file) {
  if (!EKSTENSI.includes(ekstensi(file.name))) return { status: 9 }
  if (file.size > MAKS_BYTE) return { status: 10 }
  return { status: 2, peringatan: peringatanEkstensi(file.name) }
}

export async function sha256(file) {
  const isi = await file.arrayBuffer()
  const hash = await crypto.subtle.digest('SHA-256', isi)
  return Array.from(new Uint8Array(hash))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('')
}