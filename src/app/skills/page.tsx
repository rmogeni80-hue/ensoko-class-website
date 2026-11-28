'use client'

import { useEffect, useState } from 'react'
import TopBar from '@/components/layout/TopBar'
import BottomNav from '@/components/layout/BottomNav'
import { supabase } from '@/lib/supabase'

type Skill = {
  id: number
  title: string
  provider: string
  description: string
  link: string
}

// These are the default links you requested
const DEFAULT_SKILLS = [
  {
    id: 1,
    title: 'Forex Trading for Beginners',
    provider: 'eToro Academy',
    description: 'Learn currency pairs, risk management, and market analysis for free.',
    link: 'https://www.etoro.com/academy/courses/forex-trading/'
  },
  {
    id: 2,
    title: 'Blockchain & Crypto Basics',
    provider: 'GoMining Academy',
    description: 'Free 8-lesson course on Bitcoin, blockchain, and digital assets.',
    link: 'https://gomining.com/academy'
  },
  {
    id: 3,
    title: 'Automotive Repair & Certification',
    provider: 'ASE Study Center',
    description: 'Free prep courses for automotive technicians (Engine, Brakes, etc).',
    link: 'https://asestudy.com/prep-courses/'
  },
  {
    id: 4,
    title: 'Digital Skills & AI',
    provider: 'ALX Africa',
    description: 'Free training in AI, Data Analytics, and Entrepreneurship for Africans.',
    link: 'https://www.alxafrica.com'
  },
  {
    id: 5,
    title: 'Computer Science 101',
    provider: 'Harvard University',
    description: 'Free world-class introduction to computer science and programming.',
    link: 'https://cs50.harvard.edu/x/'
  },
]

export default function SkillsPage() {
  const [skills, setSkills] = useState<Skill[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchSkills = async () => {
      const { data, error } = await supabase
        .from('skills')
        .select('*')
        .order('created_at', { ascending: false })
      
      // If we have data from the database, use it. 
      // If the database is empty, use the DEFAULT_SKILLS list we just created.
      if (data && data.length > 0) {
        setSkills(data)
      } else {
        setSkills(DEFAULT_SKILLS)
      }
      setLoading(false)
    }
    fetchSkills()
  }, [])

  return (
    <div className="min-h-screen pb-24 bg-[var(--bg)]">
      <TopBar />
      
      <main className="p-4">
        <h1 className="text-2xl font-bold font-display text-[var(--navy)] mb-2">
          Learn New Skills
        </h1>
        <p className="text-[var(--text-muted)] mb-6 text-sm">
          Explore free courses and resources to grow your career.
        </p>

        {loading ? (
          <p className="text-center text-[var(--text-muted)]">Loading resources...</p>
        ) : (
          <div className="space-y-4">
            {skills.map((skill) => (
              <div key={skill.id} className="bg-white p-5 rounded-[var(--r-card)] border border-[var(--border)] shadow-[var(--shadow-sm)]">
                <span className="text-xs font-bold text-[var(--gold)] uppercase tracking-wider">{skill.provider}</span>
                <h2 className="font-bold text-lg text-[var(--navy)] mt-1">{skill.title}</h2>
                <p className="text-[var(--text-muted)] text-sm mt-2">{skill.description}</p>
                
                {skill.link && (
                  <a 
                    href={skill.link} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="inline-block mt-4 bg-[var(--navy)] text-white text-sm font-bold py-2 px-4 rounded-[var(--r-btn)]"
                  >
                    Start Learning →
                  </a>
                )}
              </div>
            ))}
          </div>
        )}
      </main>
      
      <BottomNav />
    </div>
  )
}