export function formatTanggal(iso, panjang = false) {
  return new Intl.DateTimeFormat('id-ID', {
    day: 'numeric',
    month: panjang ? 'long' : 'short',
    year: 'numeric',
  }).format(new Date(iso))
}