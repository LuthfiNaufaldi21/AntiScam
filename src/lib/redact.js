const phone = /(?:\+62|\b62|\b0)8[\d -]{8,13}\d/g
const secret = /\b(otp|pin|cvv|kode\s+verifikasi|kode\s+otp|kode|password|kata\s+sandi)(\s*(?:anda|kamu|saya|adalah|is)?\s*[:=]?\s*)(\d{3,8})\b/gi
const card = /\b(?:\d[ -]?){11,18}\d\b/g

export function redact(text) {
  return text
    .replace(phone, '[nomor disamarkan]')
    .replace(secret, '$1$2[kode disamarkan]')
    .replace(card, '[angka disamarkan]')
}