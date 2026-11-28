import { SACCO } from '@/lib/constants'
import Link from 'next/link'

export default function SaccoSnapshot() {
  const hasStarted = SACCO.targetAmount > 0
  const percent = hasStarted ? Math.round((SACCO.raisedAmount / SACCO.targetAmount) * 100) : 0
  
  return (
    <section className="py-4 px-4">
      <div className="bg-white rounded-[var(--r-card)] p-6 shadow-[var(--shadow-md)] border border-[var(--border)]">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold font-display text-[var(--navy)]">
            SACCO Update
          </h2>
          <Link href="/sacco" className="text-sm font-bold text-[var(--gold)]">
            View Schedule →
          </Link>
        </div>
        
        {!hasStarted ? (
          <div className="text-center py-4 bg-slate-50 rounded-xl border border-[var(--border)]">
            <p className="text-[var(--text-muted)] font-medium">
              The SACCO has not officially started yet.
            </p>
            <p className="text-sm text-[var(--text-muted)] mt-1">
              Check back soon for the payout schedule.
            </p>
          </div>
        ) : (
          <>
            <div className="mb-6">
              <div className="flex justify-between text-sm mb-2 font-medium">
                <span className="text-[var(--navy)]">{SACCO.currency} {SACCO.raisedAmount.toLocaleString()} raised</span>
                <span className="text-[var(--text-muted)]">Target: {SACCO.targetAmount.toLocaleString()}</span>
              </div>
              <div className="w-full bg-slate-100 rounded-full h-3">
                <div 
                  className="bg-[var(--gold)] h-3 rounded-full transition-all duration-1000 ease-out" 
                  style={{ width: `${percent}%` }}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-slate-50 rounded-xl p-4 border border-[var(--border)]">
                <span className="text-xs font-bold text-[var(--text-muted)] uppercase">This Week</span>
                <p className="font-bold text-[var(--navy)] mt-1">{SACCO.thisWeek.recipient}</p>
                <span className="inline-block mt-2 text-xs font-bold text-[var(--green)] bg-green-100 px-2 py-1 rounded-full">
                  {SACCO.thisWeek.status === 'paid' ? 'Paid ✅' : 'Pending'}
                </span>
              </div>
              
              <div className="bg-slate-50 rounded-xl p-4 border border-[var(--border)]">
                <span className="text-xs font-bold text-[var(--text-muted)] uppercase">Next Week</span>
                <p className="font-bold text-[var(--navy)] mt-1">{SACCO.nextWeek.recipient}</p>
                <span className="inline-block mt-2 text-xs font-bold text-[var(--gold)] bg-yellow-100 px-2 py-1 rounded-full">
                  Upcoming
                </span>
              </div>
            </div>
          </>
        )}
      </div>
    </section>
  )
}