import { BRAND } from '@/lib/constants'

export default function Footer() {
  return (
    <footer className="bg-[var(--navy)] text-white/70 py-8 px-4 text-center mt-12 rounded-t-3xl">
      <p className="font-display font-bold text-xl text-white mb-2">
        {BRAND.fullName}
      </p>
      <p className="text-sm mb-6">{BRAND.tagline}</p>
      <div className="text-xs">
        &copy; {BRAND.year} {BRAND.fullName}. All rights reserved.
      </div>
    </footer>
  )
}