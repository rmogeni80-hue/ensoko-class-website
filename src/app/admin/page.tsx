'use client'

import { useState } from 'react'
import { supabase } from '@/lib/supabase'
import TopBar from '@/components/layout/TopBar'
import BottomNav from '@/components/layout/BottomNav'

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState('posts')
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')

  // Post State
  const [postTitle, setPostTitle] = useState('')
  const [postContent, setPostContent] = useState('')
  const [postCategory, setPostCategory] = useState('News')

  // Skill State
  const [skillTitle, setSkillTitle] = useState('')
  const [skillProvider, setSkillProvider] = useState('')
  const [skillDesc, setSkillDesc] = useState('')
  const [skillLink, setSkillLink] = useState('')

  // Job State
  const [jobTitle, setJobTitle] = useState('')
  const [jobCompany, setJobCompany] = useState('')
  const [jobDesc, setJobDesc] = useState('')
  const [jobLink, setJobLink] = useState('')

  const handlePublishPost = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setMessage('')
    const { error } = await supabase.from('posts').insert([{ title: postTitle, content: postContent, category: postCategory }])
    if (error) setMessage(`Error: ${error.message}`)
    else {
      setMessage('Post published successfully! ✅')
      setPostTitle('')
      setPostContent('')
    }
    setLoading(false)
  }

  const handlePublishSkill = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setMessage('')
    const { error } = await supabase.from('skills').insert([{ title: skillTitle, provider: skillProvider, description: skillDesc, link: skillLink }])
    if (error) setMessage(`Error: ${error.message}`)
    else {
      setMessage('Skill link added successfully! ✅')
      setSkillTitle('')
      setSkillProvider('')
      setSkillDesc('')
      setSkillLink('')
    }
    setLoading(false)
  }

  const handlePublishJob = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setMessage('')
    const { error } = await supabase.from('jobs').insert([{ title: jobTitle, company: jobCompany, description: jobDesc, apply_link: jobLink }])
    if (error) setMessage(`Error: ${error.message}`)
    else {
      setMessage('Job added successfully! ✅')
      setJobTitle('')
      setJobCompany('')
      setJobDesc('')
      setJobLink('')
    }
    setLoading(false)
  }

  return (
    <div className="min-h-screen pb-24 bg-[var(--bg)]">
      <TopBar />
      
      <main className="p-4">
        <h1 className="text-2xl font-bold font-display text-[var(--navy)] mb-4">
          Admin Dashboard
        </h1>

        {/* Tabs */}
        <div className="flex bg-slate-200 rounded-lg p-1 mb-6">
          <button onClick={() => {setActiveTab('posts'); setMessage('')}} className={`flex-1 py-2 text-sm font-bold rounded-md ${activeTab === 'posts' ? 'bg-white text-[var(--navy)] shadow-sm' : 'text-[var(--text-muted)]'}`}>Posts</button>
          <button onClick={() => {setActiveTab('skills'); setMessage('')}} className={`flex-1 py-2 text-sm font-bold rounded-md ${activeTab === 'skills' ? 'bg-white text-[var(--navy)] shadow-sm' : 'text-[var(--text-muted)]'}`}>Skills</button>
          <button onClick={() => {setActiveTab('jobs'); setMessage('')}} className={`flex-1 py-2 text-sm font-bold rounded-md ${activeTab === 'jobs' ? 'bg-white text-[var(--navy)] shadow-sm' : 'text-[var(--text-muted)]'}`}>Jobs</button>
        </div>

        {message && (
          <div className={`p-3 rounded-lg text-sm mb-4 ${message.includes('Error') ? 'bg-red-50 text-red-600' : 'bg-green-50 text-green-600'}`}>
            {message}
          </div>
        )}

        {/* POSTS FORM */}
        {activeTab === 'posts' && (
          <form onSubmit={handlePublishPost} className="bg-white rounded-[var(--r-card)] p-5 shadow-sm border border-[var(--border)] space-y-4">
            <select value={postCategory} onChange={(e) => setPostCategory(e.target.value)} className="w-full px-4 py-3 rounded-[var(--r-btn)] border border-[var(--border)]">
              <option value="News">News</option>
              <option value="SACCO">SACCO Update</option>
              <option value="Announcement">Announcement</option>
            </select>
            <input type="text" required value={postTitle} onChange={(e) => setPostTitle(e.target.value)} placeholder="Post Title" className="w-full px-4 py-3 rounded-[var(--r-btn)] border border-[var(--border)]" />
            <textarea required rows={4} value={postContent} onChange={(e) => setPostContent(e.target.value)} placeholder="Write your update here..." className="w-full px-4 py-3 rounded-[var(--r-btn)] border border-[var(--border)]" />
            <button type="submit" disabled={loading} className="w-full bg-[var(--navy)] text-white font-bold py-3 rounded-[var(--r-btn)]">{loading ? 'Publishing...' : 'Publish Post'}</button>
          </form>
        )}

        {/* SKILLS FORM */}
        {activeTab === 'skills' && (
          <form onSubmit={handlePublishSkill} className="bg-white rounded-[var(--r-card)] p-5 shadow-sm border border-[var(--border)] space-y-4">
            <input type="text" required value={skillTitle} onChange={(e) => setSkillTitle(e.target.value)} placeholder="Course/Skill Title (e.g., Forex Trading)" className="w-full px-4 py-3 rounded-[var(--r-btn)] border border-[var(--border)]" />
            <input type="text" required value={skillProvider} onChange={(e) => setSkillProvider(e.target.value)} placeholder="Provider (e.g., eToro, ALX)" className="w-full px-4 py-3 rounded-[var(--r-btn)] border border-[var(--border)]" />
            <textarea required rows={3} value={skillDesc} onChange={(e) => setSkillDesc(e.target.value)} placeholder="Short description..." className="w-full px-4 py-3 rounded-[var(--r-btn)] border border-[var(--border)]" />
            <input type="url" required value={skillLink} onChange={(e) => setSkillLink(e.target.value)} placeholder="Link (https://...)" className="w-full px-4 py-3 rounded-[var(--r-btn)] border border-[var(--border)]" />
            <button type="submit" disabled={loading} className="w-full bg-[var(--navy)] text-white font-bold py-3 rounded-[var(--r-btn)]">{loading ? 'Adding...' : 'Add Skill Link'}</button>
          </form>
        )}

        {/* JOBS FORM */}
        {activeTab === 'jobs' && (
          <form onSubmit={handlePublishJob} className="bg-white rounded-[var(--r-card)] p-5 shadow-sm border border-[var(--border)] space-y-4">
            <input type="text" required value={jobTitle} onChange={(e) => setJobTitle(e.target.value)} placeholder="Job Title (e.g., Sales Executive)" className="w-full px-4 py-3 rounded-[var(--r-btn)] border border-[var(--border)]" />
            <input type="text" required value={jobCompany} onChange={(e) => setJobCompany(e.target.value)} placeholder="Company (e.g., Equity Bank)" className="w-full px-4 py-3 rounded-[var(--r-btn)] border border-[var(--border)]" />
            <textarea required rows={3} value={jobDesc} onChange={(e) => setJobDesc(e.target.value)} placeholder="Job Description..." className="w-full px-4 py-3 rounded-[var(--r-btn)] border border-[var(--border)]" />
            <input type="url" required value={jobLink} onChange={(e) => setJobLink(e.target.value)} placeholder="Apply Link (https://...)" className="w-full px-4 py-3 rounded-[var(--r-btn)] border border-[var(--border)]" />
            <button type="submit" disabled={loading} className="w-full bg-[var(--gold)] text-white font-bold py-3 rounded-[var(--r-btn)]">{loading ? 'Adding...' : 'Add Job'}</button>
          </form>
        )}

      </main>
      
      <BottomNav />
    </div>
  )
}