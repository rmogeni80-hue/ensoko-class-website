'use client'

import { useEffect, useState } from 'react'
import TopBar from '@/components/layout/TopBar'
import BottomNav from '@/components/layout/BottomNav'
import { supabase } from '@/lib/supabase'

type SaccoRecord = {
  id: number
  week_number: number
  recipient_name: string
  amount: number
  status: string
  payment_date: string | null
}

export default function SaccoPage() {
  const [schedule, setSchedule] = useState<SaccoRecord[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchSacco = async () => {
      const { data, error } = await supabase
        .from('sacco_schedule')
        .select('*')
        .order('week_number', { ascending: true })

      if (data) setSchedule(data)
      setLoading(false)
    }

    fetchSacco()
  }, [])

  return (
    <div className="min-h-screen pb-24 bg-[var(--bg)]">
      <TopBar />
      
      <main className="p-4">
        {/* Treasurer WhatsApp Card */}
        <div className="bg-white rounded-[var(--r-card)] p-6 shadow-[var(--shadow-md)] border border-[var(--border)] mb-6 text-center">
          <h1 className="text-xl font-bold font-display text-[var(--navy)] mb-2">
            Class SACCO
          </h1>
          <p className="text-sm text-[var(--text-muted)] mb-6">
            The SACCO is currently in progress. Check the weekly schedule below to see who is receiving the payout.
          </p>
          
          <a href="https://wa.me/254704514855" target="_blank" className="block text-center w-full bg-[var(--green)] text-white font-bold py-3 rounded-[var(--r-btn)]">
            Contact Treasurer on WhatsApp
          </a>
        </div>

        {/* Schedule List */}
        <h2 className="text-lg font-bold font-display text-[var(--navy)] mb-4">
          Weekly Payout Schedule
        </h2>

        {loading ? (
          <p className="text-center text-[var(--text-muted)]">Loading schedule...</p>
        ) : schedule.length === 0 ? (
          <div className="bg-white p-6 rounded-xl border border-[var(--border)] text-center">
            <p className="text-[var(--text-muted)]">No schedule has been set yet. The Treasurer will post updates soon.</p>
          </div>
        ) : (
          <div className="space-y-3">
            {schedule.map((record) => (
              <div key={record.id} className="bg-white p-4 rounded-xl border border-[var(--border)] shadow-[var(--shadow-sm)] flex justify-between items-center">
                <div>
                  <span className="text-xs font-bold text-[var(--text-muted)] uppercase">Week {record.week_number}</span>
                  <h3 className="font-bold text-[var(--navy)]">{record.recipient_name}</h3>
                </div>
                <div className="text-right">
                  <span className="block font-bold text-[var(--navy)]">KSh {record.amount.toLocaleString()}</span>
                  
                  {record.status === 'paid' && (
                    <span className="text-xs font-bold text-green-600 bg-green-50 px-2 py-1 rounded-full">Paid ✅</span>
                  )}
                  {record.status === 'this_week' && (
                    <span className="text-xs font-bold text-blue-600 bg-blue-50 px-2 py-1 rounded-full">This Week</span>
                  )}
                  {record.status === 'pending' && (
                    <span className="text-xs font-bold text-gray-500 bg-gray-100 px-2 py-1 rounded-full">Pending</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
      
      <BottomNav />
    </div>
  )
}