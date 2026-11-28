import { BRAND } from '@/lib/constants'

export default function Hero() {
  return (
    <section className="relative w-full h-[40vh] min-h-[300px] flex items-center justify-center overflow-hidden">
      <div 
        className="absolute inset-0 bg-[var(--navy)] bg-cover bg-center"
        style={{ backgroundImage: 'url(/images/hero.jpg)' }}
      />
      <div className="absolute inset-0 bg-black/50" />
      
      <div className="relative z-10 text-center px-4 fade-up">
        <h1 className="text-4xl font-bold font-display text-white mb-2">
          {BRAND.name} <span className="text-[var(--gold)]">{BRAND.year}</span>
        </h1>
        <p className="text-white/80 text-lg">{BRAND.tagline}</p>
      </div>
    </section>
  )
}