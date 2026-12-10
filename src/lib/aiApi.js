const alamat = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/ai-chat`
const kunci = import.meta.env.VITE_SUPABASE_ANON_KEY
const RISIKO = ['tinggi', 'sedang', 'rendah', 'informasi', 'di_luar_topik']

function galat(kode) {
  const e = new Error(kode)
  e.kode = kode
  return e
}

function daftarTeks(nilai) {
  return Array.isArray(nilai) ? nilai.filter((x) => typeof x === 'string') : []
}

function validasi(data) {
  if (!data || typeof data.penjelasan !== 'string' || !RISIKO.includes(data.risiko)) {
    throw galat('respons_tidak_valid')
  }
  return {
    risiko: data.risiko,
    modus: typeof data.modus === 'string' ? data.modus : '',
    penjelasan: data.penjelasan,
    rekomendasi: daftarTeks(data.rekomendasi),
    tautan: daftarTeks(data.tautan),
  }
}

export async function tanya(pesan, { signal } = {}) {
  const res = await fetch(alamat, {
    method: 'POST',
    headers: { apikey: kunci, 'Content-Type': 'application/json' },
    body: JSON.stringify({ pesan }),
    signal,
  })
  const data = await res.json().catch(() => ({}))
  if (!res.ok) throw galat(data.error ?? 'gagal')
  return validasi(data)
}