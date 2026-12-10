import { Link } from 'react-router-dom'
import { formatTanggal } from '../lib/format'

export default function NewsCard({ item }) {
  return (
    <article className="card flex flex-col p-5">
      <div className="flex items-center justify-between gap-2">
        <span className="chip">{item.kategori}</span>
        <time dateTime={item.tanggal} className="text-xs text-ink/60">
          {formatTanggal(item.tanggal)}
        </time>
      </div>
      <h3 className="mt-3 text-lg font-bold leading-snug">
        <Link to={`/berita/${item.slug}`} className="hover:underline">
          {item.judul}
        </Link>
      </h3>
      <p className="mt-2 flex-1 text-sm text-ink/70">{item.ringkasan}</p>
      <div className="mt-4 flex items-center justify-between border-t-2 border-mist pt-3 text-xs">
        <span className="text-ink/60">Sumber: {item.sumber}</span>
        <Link to={`/berita/${item.slug}`} className="font-semibold hover:underline">
          Baca detail →
        </Link>
      </div>
    </article>
  )
}