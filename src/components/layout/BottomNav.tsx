'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Home, Newspaper, Wallet, MessageSquare, User } from 'lucide-react'
import { NAV } from '@/lib/constants'

const icons = {
  home: Home,
  news: Newspaper,
  wallet: Wallet,
  chat: MessageSquare,
  user: User,
}

export default function BottomNav() {
  const pathname = usePathname()

  return (
    <nav className="fixed bottom-0 w-full bg-white border-t border-[var(--border)] pb-safe z-50">
      <div className="flex justify-around items-center h-[72px] px-2">
        {NAV.map((item) => {
          const Icon = icons[item.icon as keyof typeof icons]
          const isActive = pathname === item.href
          
          return (
            <Link 
              key={item.label} 
              href={item.href}
              className={`flex flex-col items-center justify-center w-full h-full space-y-1 transition-colors ${
                isActive ? 'text-[var(--navy)]' : 'text-[var(--text-muted)] hover:text-[var(--navy)]'
              }`}
            >
              <div className={`p-1.5 rounded-xl ${isActive ? 'bg-[var(--navy)]/10 text-[var(--navy)]' : ''}`}>
                <Icon size={24} strokeWidth={isActive ? 2.5 : 2} />
              </div>
              <span className={`text-[10px] font-medium ${isActive ? 'font-bold' : ''}`}>
                {item.label}
              </span>
            </Link>
          )
        })}
      </div>
    </nav>
  )
}