'use client'

import { useState, useEffect } from 'react'
import TopBar from '@/components/layout/TopBar'
import BottomNav from '@/components/layout/BottomNav'
import { supabase } from '@/lib/supabase'

export default function ViewsPage() {
  const [views, setViews] = useState<any[]>([])
  const [title, setTitle] = useState('')
  const [body, setBody] = useState('')
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')

  // Fetch approved views when the page loads
  const fetchViews = async () => {
    const { data } = await supabase
      .from('views')
      .select('*')
      .eq('status', 'approved') 
      .order('created_at', { ascending: false })
    
    if (data) setViews(data)
  }

  useEffect(() => {
    fetchViews()
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setMessage('')

    // Save with 'pending' status so the admin can approve it
    const { error } = await supabase
      .from('views')
      .insert([{ title, body, status: 'pending' }])

    if (error) {
      setMessage(`Error: ${error.message}`)
    } else {
      setMessage('Submitted successfully! Waiting for Admin approval.')
      setTitle('')
      setBody('')
    }
    setLoading(false)
  }

  return (
    <div className="min-h-screen pb-24 bg-[var(--bg)]">
      <TopBar />
      
      <main className="p-4">
        <h1 className="text-2xl font-bold font-display text-[var(--navy)] mb-6">
          Community Views & Opinions
        </h1>

        {/* Submission Form */}
        <div className="bg-white rounded-[var(--r-card)] p-5 shadow-[var(--shadow-sm)] border border-[var(--border)] mb-8">
          <h2 className="font-bold text-[var(--navy)] mb-4">Write a View</h2>
          
          {message && (
            <div className={`p-3 rounded-lg text-sm mb-4 ${message.includes('Error') ? 'bg-red-50 text-red-700' : 'bg-blue-50 text-blue-700'}`}>
              {message}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <input 
              type="text" 
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Title of your view..." 
              className="w-full px-4 py-3 rounded-[var(--r-btn)] border border-[var(--border)] outline-none focus:ring-2 focus:ring-[var(--navy)]" 
            />
            <textarea 
              required
              rows={4}
              value={body}
              onChange={(e) => setBody(e.target.value)}
              placeholder="What is your opinion?" 
              className="w-full px-4 py-3 rounded-[var(--r-btn)] border border-[var(--border)] outline-none focus:ring-2 focus:ring-[var(--navy)]" 
            />
            <button 
              type="submit" 
              disabled={loading}
              className="w-full bg-[var(--gold)] text-white font-bold py-3 rounded-[var(--r-btn)] hover:bg-yellow-600 transition-colors disabled:opacity-50"
            >
              {loading ? 'Submitting...' : 'Submit for Approval'}
            </button>
          </form>
        </div>

        {/* Approved Views List */}
        <h2 className="text-lg font-bold font-display text-[var(--navy)] mb-4">
          Approved Views
        </h2>

        {views.length === 0 ? (
          <div className="text-center p-6 bg-white rounded-xl border border-[var(--border)]">
            <p className="text-[var(--text-muted)]">No approved views yet.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {views.map((view) => (
              <div key={view.id} className="bg-white p-5 rounded-[var(--r-card)] border border-[var(--border)] shadow-[var(--shadow-sm)]">
                <h3 className="font-bold text-[var(--navy)] text-lg">{view.title}</h3>
                <p className="text-[var(--text-muted)] mt-2 text-sm whitespace-pre-wrap">{view.body}</p>
                <p className="text-xs text-[var(--text-muted)] mt-4 border-t border-[var(--border)] pt-3">
                  Posted on {new Date(view.created_at).toLocaleDateString()}
                </p>
              </div>
            ))}
          </div>
        )}
      </main>
      
      <BottomNav />
    </div>
  )
}