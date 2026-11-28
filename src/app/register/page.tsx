'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { BRAND } from '@/lib/constants'
import { supabase } from '@/lib/supabase'

export default function RegisterPage() {
  const router = useRouter()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            full_name: name,
          },
        },
      })

      if (error) {
        setError(error.message)
        setLoading(false)
      } else {
        // Success! Redirect to dashboard
        router.push('/dashboard')
      }
    } catch (err: any) {
      setError(err.message || 'An error occurred during registration.')
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex flex-col justify-center py-12 px-6 bg-[var(--bg)]">
      <div className="sm:mx-auto sm:w-full sm:max-w-md text-center mb-8">
        <h2 className="text-3xl font-extrabold text-[var(--navy)] font-display">
          Join {BRAND.name} {BRAND.year}
        </h2>
        <p className="mt-2 text-sm text-[var(--text-muted)]">
          Register to comment, submit articles, and view SACCO updates.
        </p>
      </div>

      <div className="sm:mx-auto sm:w-full sm:max-w-md bg-white py-8 px-6 shadow-[var(--shadow-md)] rounded-[var(--r-card)] border border-[var(--border)]">
        <form onSubmit={handleRegister} className="space-y-5">
          
          {error && (
            <div className="bg-red-50 text-red-600 p-3 rounded-lg text-sm border border-red-200">
              {error}
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-[var(--navy)] mb-1">Full Name</label>
            <input 
              type="text" 
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="John Doe" 
              className="w-full px-4 py-3 rounded-[var(--r-btn)] border border-[var(--border)] focus:ring-2 focus:ring-[var(--navy)] outline-none" 
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-[var(--navy)] mb-1">Email Address</label>
            <input 
              type="email" 
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com" 
              className="w-full px-4 py-3 rounded-[var(--r-btn)] border border-[var(--border)] focus:ring-2 focus:ring-[var(--navy)] outline-none" 
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-[var(--navy)] mb-1">Password</label>
            <input 
              type="password" 
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••" 
              className="w-full px-4 py-3 rounded-[var(--r-btn)] border border-[var(--border)] focus:ring-2 focus:ring-[var(--navy)] outline-none" 
            />
          </div>

          <button 
            type="submit" 
            disabled={loading}
            className="w-full bg-[var(--navy)] text-white font-bold py-3 rounded-[var(--r-btn)] hover:bg-[var(--navy-light)] transition-colors disabled:opacity-50"
          >
            {loading ? 'Creating Account...' : 'Create Account'}
          </button>
        </form>

        <div className="mt-6 text-center text-sm">
          <span className="text-[var(--text-muted)]">Already have an account? </span>
          <Link href="/login" className="font-bold text-[var(--gold)] hover:underline">
            Sign in
          </Link>
        </div>
      </div>
    </div>
  )
}