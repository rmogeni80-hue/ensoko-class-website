'use client'

import { useEffect, useState } from 'react'
import TopBar from '@/components/layout/TopBar'
import BottomNav from '@/components/layout/BottomNav'
import { supabase } from '@/lib/supabase'

type Post = {
  id: number
  title: string
  content: string
  category: string
  created_at: string
}

export default function PostsPage() {
  const [posts, setPosts] = useState<Post[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchPosts = async () => {
      // This fetches every post from the database
      const { data, error } = await supabase
        .from('posts')
        .select('*')
        .order('created_at', { ascending: false })

      if (error) {
        console.log("Error fetching posts:", error)
      }

      if (data) {
        setPosts(data)
      }
      setLoading(false)
    }

    fetchPosts()
  }, [])

  return (
    <div className="min-h-screen pb-24 bg-[var(--bg)]">
      <TopBar />
      
      <main className="p-4">
        <h1 className="text-2xl font-bold font-display text-[var(--navy)] mb-6">
          Official Updates
        </h1>

        {loading ? (
          <p className="text-center text-[var(--text-muted)]">Loading posts...</p>
        ) : posts.length === 0 ? (
          <div className="bg-white p-6 rounded-xl border border-[var(--border)] text-center">
            <p className="text-[var(--text-muted)]">No posts yet. Go to /admin to publish one!</p>
          </div>
        ) : (
          <div className="space-y-4">
            {posts.map((post) => (
              <div key={post.id} className="bg-white p-5 rounded-[var(--r-card)] border border-[var(--border)] shadow-[var(--shadow-sm)]">
                <span className="text-xs font-bold text-[var(--gold)] uppercase tracking-wider">
                  {post.category}
                </span>
                <h2 className="font-bold text-lg text-[var(--navy)] mt-1">{post.title}</h2>
                <p className="text-[var(--text-muted)] mt-2 text-sm whitespace-pre-wrap">{post.content}</p>
                <p className="text-xs text-[var(--text-muted)] mt-4 border-t border-[var(--border)] pt-3">
                  Posted on {new Date(post.created_at).toLocaleDateString()}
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