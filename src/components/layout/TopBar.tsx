'use client'
import { Bell, User } from 'lucide-react'
import Link from 'next/link'
import { BRAND } from '@/lib/constants'

export default function TopBar() {
  return (
    <header className="sticky top-0 z-50 flex items-center justify-between px-4 h-16 bg-white/90 backdrop-blur-md border-b border-[var(--border)] shadow-[var(--shadow-sm)]">
      <Link href="/" className="font-display font-bold text-xl text-[var(--navy)]">
        {BRAND.name} <span className="text-[var(--gold)]">{BRAND.year}</span>
      </Link>
      
      <div className="flex items-center gap-4">
        <button className="relative p-2 rounded-full hover:bg-slate-100 transition-colors">
          <Bell size={22} className="text-[var(--navy)]" />
          <span className="absolute top-1.5 right-2 w-2 h-2 bg-[var(--red)] rounded-full border-2 border-white" />
        </button>
        
        <Link href="/dashboard" className="w-9 h-9 rounded-full bg-[var(--navy-light)] flex items-center justify-center border-2 border-[var(--gold-light)]">
          <User size={18} className="text-white" />
        </Link>
      </div>
    </header>
  )
}