'use client'

import { useEffect, useState } from 'react'
import TopBar from '@/components/layout/TopBar'
import BottomNav from '@/components/layout/BottomNav'
import { MEMORIAL } from '@/lib/constants'
import { supabase } from '@/lib/supabase'

type WelfareRecord = {
  id: number
  member_name: string
  amount: number
}

export default function MemorialPage() {
  const [welfare, setWelfare] = useState<WelfareRecord[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchWelfare = async () => {
      // Fetching from the database
      const { data, error } = await supabase
        .from('welfare')
        .select('*')
        .order('amount', { ascending: false })
      
      if (error) {
        console.error("Error fetching welfare:", error)
      }
      
      if (data) {
        console.log("Data fetched successfully:", data) // This will show in your browser console
        setWelfare(data)
      }
      
      setLoading(false)
    }
    fetchWelfare()
  }, [])

  // Calculate the total amount raised
  const totalRaised = welfare.reduce((sum, item) => sum + item.amount, 0)

  return (
    <div className="min-h-screen pb-24 bg-[var(--bg)]">
      <TopBar />
      
      <main className="p-4">
        {/* Memorial Hero Section */}
        <div className="bg-[var(--navy)] rounded-[var(--r-card)] overflow-hidden shadow-[var(--shadow-lg)] mb-6 text-center">
          <div className="w-full h-72 bg-slate-800 relative">
            <img 
              src={MEMORIAL.photo} 
              alt={MEMORIAL.teacherName}
              className="w-full h-full object-cover object-top opacity-90"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[var(--navy)] via-transparent to-transparent" />
          </div>
          
          <div className="p-6 relative -mt-12">
            <h1 className="text-2xl font-bold font-display text-white mb-1">
              {MEMORIAL.teacherName}
            </h1>
            <p className="text-[var(--gold)] font-medium text-sm mb-4">
              {MEMORIAL.title}
            </p>
            <div className="w-16 h-1 bg-[var(--gold)] mx-auto rounded-full mb-2" />
          </div>
        </div>

        {/* Tributes Section */}
        <div className="space-y-4 mb-8">
          <div className="bg-white p-6 rounded-[var(--r-card)] border border-[var(--border)] shadow-[var(--shadow-sm)]">
            <h2 className="font-bold text-[var(--navy)] text-lg mb-2">A Tribute</h2>
            <p className="text-[var(--text-muted)] text-sm leading-relaxed">
              {MEMORIAL.tribute}
            </p>
          </div>

          <div className="bg-white p-6 rounded-[var(--r-card)] border border-[var(--border)] shadow-[var(--shadow-sm)]">
            <h2 className="font-bold text-[var(--navy)] text-lg mb-2">His Legacy</h2>
            <p className="text-[var(--text-muted)] text-sm leading-relaxed">
              {MEMORIAL.legacy}
            </p>
          </div>

          <div className="bg-[var(--navy-light)] p-6 rounded-[var(--r-card)] text-white shadow-[var(--shadow-sm)] text-center italic">
            <h2 className="font-bold text-[var(--gold)] text-sm mb-2 uppercase tracking-widest">Our Prayer</h2>
            <p className="text-sm leading-relaxed mb-4">
              "{MEMORIAL.prayer}"
            </p>
            <p className="font-bold font-display text-[var(--gold)]">Amen.</p>
          </div>
        </div>

        {/* Welfare Contributions (Completed) */}
        <div className="bg-white rounded-[var(--r-card)] border border-[var(--border)] shadow-[var(--shadow-md)] overflow-hidden">
          
          <div className="bg-[var(--navy)] p-5 text-center border-b border-[var(--border)] text-white">
            <h2 className="font-bold text-lg">Send-Off Contribution</h2>
            
            <p className="text-white/90 text-sm mt-2 px-2">
              The class successfully raised and delivered these funds to the family one week ago. 
              <strong className="text-[var(--gold)] block mt-1">NO FURTHER CONTRIBUTIONS ARE NEEDED.</strong>
            </p>
            
            <div className="mt-4 flex flex-col items-center justify-center gap-2">
              <span className="text-xs font-bold text-white bg-green-600 px-3 py-1 rounded-full uppercase tracking-wider shadow-sm">
                Task Completed & Delivered
              </span>
              <p className="text-[var(--gold)] font-bold text-xl mt-2">
                Total Raised: KSh {totalRaised.toLocaleString()}
              </p>
            </div>
          </div>
          
          <div className="p-4 bg-slate-50">
            <h3 className="text-xs font-bold text-[var(--text-muted)] uppercase tracking-wider mb-3">
              List of Contributors (Records)
            </h3>
            
            {loading ? (
              <p className="text-center text-[var(--text-muted)] py-4">Loading list...</p>
            ) : welfare.length === 0 ? (
              <p className="text-center text-red-500 py-4 font-bold">No records found. Please check database.</p>
            ) : (
              <div className="divide-y divide-[var(--border)] bg-white rounded-lg border border-[var(--border)]">
                {welfare.map((record) => (
                  <div key={record.id} className="p-3 flex justify-between items-center">
                    <span className="font-medium text-[var(--navy)] capitalize">{record.member_name}</span>
                    <span className="font-bold text-[var(--navy-light)]">KSh {record.amount}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

      </main>
      
      <BottomNav />
    </div>
  )
}