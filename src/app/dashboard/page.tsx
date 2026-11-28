'use client'

import { useEffect, useState } from 'react'
import TopBar from '@/components/layout/TopBar'
import BottomNav from '@/components/layout/BottomNav'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { supabase } from '@/lib/supabase'

export default function DashboardPage() {
  const router = useRouter()
  const [userName, setUserName] = useState('Loading...')
  const [userEmail, setUserEmail] = useState('')
  const [initials, setInitials] = useState('..')

  useEffect(() => {
    const getUser = async () => {
      const { data: { user } } = await supabase.auth.getUser()
      
      if (user) {
        // Get the name we saved during registration
        const name = user.user_metadata?.full_name || 'Member'
        setUserName(name)
        setUserEmail(user.email || '')
        
        // Create initials for the profile picture (e.g., "John Doe" -> "JD")
        const nameParts = name.split(' ')
        const initialsStr = nameParts.map((n: string) => n[0]).join('').substring(0, 2).toUpperCase()
        setInitials(initialsStr)
      } else {
        // If no user is logged in, kick them back to login page
        router.push('/login')
      }
    }

    getUser()
  }, [router])

  const handleLogout = async () => {
    await supabase.auth.signOut()
    router.push('/login')
  }

  return (
    <div className="min-h-screen pb-24 bg-[var(--bg)]">
      <TopBar />
      
      <main className="p-4">
        {/* Profile Card */}
        <div className="bg-white rounded-[var(--r-card)] p-6 shadow-[var(--shadow-sm)] border border-[var(--border)] flex items-center gap-4 mb-6">
          <div className="w-16 h-16 rounded-full bg-[var(--navy-light)] flex items-center justify-center text-white text-xl font-bold border-4 border-[var(--gold-light)]">
            {initials}
          </div>
          <div>
            <h1 className="text-xl font-bold font-display text-[var(--navy)]">{userName}</h1>
            <p className="text-sm text-[var(--text-muted)]">{userEmail}</p>
            <p className="text-xs font-bold text-[var(--gold)] uppercase mt-1">Class of 2018 Member</p>
          </div>
        </div>

        {/* Dashboard Menu */}
        <div className="space-y-3">
          <Link href="/my-contributions" className="block bg-white p-4 rounded-xl border border-[var(--border)] shadow-[var(--shadow-sm)] flex justify-between items-center">
            <span className="font-medium text-[var(--navy)]">My Contributions</span>
            <span className="text-[var(--text-muted)]">→</span>
          </Link>

          <Link href="/my-submissions" className="block bg-white p-4 rounded-xl border border-[var(--border)] shadow-[var(--shadow-sm)] flex justify-between items-center">
            <span className="font-medium text-[var(--navy)]">My Submissions</span>
            <span className="text-[var(--text-muted)]">→</span>
          </Link>

          <Link href="/compose" className="block bg-white p-4 rounded-xl border border-[var(--border)] shadow-[var(--shadow-sm)] flex justify-between items-center">
            <span className="font-medium text-[var(--navy)]">Write an Article</span>
            <span className="text-[var(--text-muted)]">→</span>
          </Link>
          
          <button 
            onClick={handleLogout}
            className="w-full text-left bg-white p-4 rounded-xl border border-red-200 shadow-[var(--shadow-sm)] flex justify-between items-center mt-6"
          >
            <span className="font-medium text-red-600">Log Out</span>
            <span className="text-red-600">→</span>
          </button>
        </div>
      </main>
      
      <BottomNav />
    </div>
  )
}