import { MEMORIAL } from '@/lib/constants'
import Link from 'next/link'

export default function MemorialPreview() {
  return (
    <section className="py-6 px-4">
      <div className="bg-[var(--navy)] text-white rounded-[var(--r-card)] p-6 shadow-[var(--shadow-md)] relative overflow-hidden">
        <div className="absolute top-0 right-0 p-4 opacity-10 text-6xl">🕊️</div>
        
        <h2 className="text-xl font-bold font-display mb-2">In Loving Memory</h2>
        <p className="text-white/80 text-sm mb-4">
          Remembering our beloved teacher, <strong>{MEMORIAL.teacherName}</strong>. {MEMORIAL.tribute}
        </p>
        
        <Link href="/memorial" className="inline-block bg-white/10 hover:bg-white/20 transition-colors text-white text-sm font-medium py-2 px-4 rounded-[var(--r-pill)]">
          View Memorial Wall
        </Link>
      </div>
    </section>
  )
}