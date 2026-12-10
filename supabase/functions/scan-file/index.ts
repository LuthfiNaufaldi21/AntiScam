export {}
const VT = 'https://www.virustotal.com/api/v3'
const MAKS_BYTE = 32 * 1024 * 1024
const EKSTENSI = ['pdf', 'docx', 'xlsx', 'apk', 'zip']
const AMBANG_ANCAMAN = 3

const cors = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
}

function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...cors, 'Content-Type': 'application/json' },
  })
}

function diizinkan(req: Request) {
  const mentah = Deno.env.get('SUPABASE_PUBLISHABLE_KEYS')
  if (!mentah) return true
  try {
    const kunci = Object.values(JSON.parse(mentah)) as string[]
    return kunci.includes(req.headers.get('apikey') ?? '')
  } catch {
    return true
  }
}

function vt(path: string, init: RequestInit = {}) {
  return fetch(`${VT}${path}`, {
    ...init,
    headers: {
      'x-apikey': Deno.env.get('VT_API_KEY') ?? '',
      accept: 'application/json',
      ...(init.headers ?? {}),
    },
  })
}

function putusan(stats: Record<string, number>) {
  const berbahaya = stats.malicious ?? 0
  const curiga = stats.suspicious ?? 0
  const aman = (stats.harmless ?? 0) + (stats.undetected ?? 0)
  const total = berbahaya + curiga + aman
  let status = 'tidak_terdeteksi'
  if (berbahaya >= AMBANG_ANCAMAN) status = 'ancaman'
  else if (berbahaya > 0 || curiga > 0) status = 'mencurigakan'
  return { status, berbahaya, curiga, aman, total }
}

async function cari(hash: string) {
  if (!/^[a-f0-9]{64}$/.test(hash)) return json({ error: 'hash_tidak_valid' }, 400)
  const res = await vt(`/files/${hash}`)
  if (res.status === 404) return json({ ditemukan: false })
  if (res.status === 429) return json({ error: 'batas' }, 429)
  if (!res.ok) return json({ error: 'gagal' }, 502)
  const data = await res.json()
  const stats = data?.data?.attributes?.last_analysis_stats
  if (!stats) return json({ ditemukan: false })
  const hasil = putusan(stats)
  if (hasil.total === 0) return json({ ditemukan: false })
  return json({ ditemukan: true, ...hasil })
}

async function unggah(req: Request) {
  const panjang = Number(req.headers.get('content-length') ?? 0)
  if (panjang > MAKS_BYTE + 1024 * 1024) return json({ error: 'ukuran' }, 413)
  const form = await req.formData()
  const file = form.get('file')
  if (!(file instanceof File)) return json({ error: 'file_tidak_ada' }, 400)
  const ext = file.name.toLowerCase().split('.').pop() ?? ''
  if (!EKSTENSI.includes(ext)) return json({ error: 'format' }, 415)
  if (file.size > MAKS_BYTE) return json({ error: 'ukuran' }, 413)
  const kirim = new FormData()
  kirim.append('file', file, `berkas.${ext}`)
  const res = await vt('/files', { method: 'POST', body: kirim })
  if (res.status === 429) return json({ error: 'batas' }, 429)
  if (!res.ok) return json({ error: 'gagal' }, 502)
  const data = await res.json()
  const id = data?.data?.id
  if (!id) return json({ error: 'gagal' }, 502)
  return json({ id })
}

async function hasil(id: string) {
  if (!/^[A-Za-z0-9=:_-]{10,300}$/.test(id)) return json({ error: 'id_tidak_valid' }, 400)
  const res = await vt(`/analyses/${id}`)
  if (res.status === 429) return json({ error: 'batas' }, 429)
  if (!res.ok) return json({ error: 'gagal' }, 502)
  const data = await res.json()
  const atribut = data?.data?.attributes
  if (atribut?.status !== 'completed') return json({ selesai: false })
  return json({ selesai: true, ...putusan(atribut.stats ?? {}) })
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response(null, { headers: cors })
  if (req.method !== 'POST') return json({ error: 'metode' }, 405)
  if (!diizinkan(req)) return json({ error: 'tidak_diizinkan' }, 401)
  if (!Deno.env.get('VT_API_KEY')) return json({ error: 'konfigurasi' }, 500)

  try {
    const tipe = req.headers.get('content-type') ?? ''
    if (tipe.includes('multipart/form-data')) return await unggah(req)
    const body = await req.json()
    if (body.aksi === 'cari') return await cari(String(body.hash ?? ''))
    if (body.aksi === 'hasil') return await hasil(String(body.id ?? ''))
    return json({ error: 'aksi_tidak_valid' }, 400)
  } catch {
    return json({ error: 'gagal' }, 502)
  }
})