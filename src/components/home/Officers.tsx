import { OFFICERS } from '@/lib/constants'

export default function Officers() {
  return (
    <section className="py-8 px-4">
      <h2 className="text-xl font-bold font-display text-[var(--navy)] mb-4">
        Class Officials
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {OFFICERS.map((officer, index) => (
          <div key={index} className="bg-white rounded-[var(--r-card)] p-6 shadow-[var(--shadow-sm)] border border-[var(--border)] flex flex-col items-center text-center">
            
            <div className="w-24 h-24 rounded-full overflow-hidden mb-4 border-4 border-[var(--gold-light)]">
              <img 
                src={officer.photo} 
                alt={officer.name}
                className="w-full h-full object-cover bg-slate-200" 
              />
            </div>
            
            <span className="text-xs font-bold uppercase tracking-wider text-[var(--gold)] mb-1">
              {officer.role}
            </span>
            <h3 className="text-lg font-bold text-[var(--navy)]">{officer.name}</h3>
            <p className="text-sm text-[var(--text-muted)] mt-2 italic">
              "{officer.message}"
            </p>

            {'whatsapp' in officer && (
              <a 
                href={`https://wa.me/${officer.whatsapp}`} 
                target="_blank" 
                rel="noopener noreferrer"
                className="mt-4 w-full bg-[var(--green)] text-white text-sm font-bold py-2 rounded-[var(--r-btn)] flex items-center justify-center gap-2"
              >
                Send Payment Proof
              </a>
            )}
          </div>
        ))}
      </div>
    </section>
  )
}