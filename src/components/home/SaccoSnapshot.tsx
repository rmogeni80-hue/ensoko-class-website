import { SACCO } from '@/lib/constants'
import Link from 'next/link'

export default function SaccoSnapshot() {
  return (
    <section className="py-4 px-4">
      <div className="bg-white rounded-[var(--r-card)] p-6 shadow-sm border border-[var(--border)]">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold text-[var(--navy)]">SACCO Update</h2>
          <Link href="/sacco" className="text-sm font-bold text-[var(--gold)]">View →</Link>
        </div>
        <div className="text-center py-4 bg-slate-50 rounded-xl">
          <p className="text-[var(--text-muted)] font-medium">The SACCO has not started yet.</p>
        </div>
      </div>
    </section>
  )
}