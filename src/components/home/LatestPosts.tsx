import Link from 'next/link'

export default function LatestPosts() {
  // Placeholder data (this will come from Supabase later)
  const posts = [
    { id: 1, title: 'Class Reunion Meeting Update', date: 'Oct 24, 2026', category: 'News' },
    { id: 2, title: 'SACCO Contribution Update', date: 'Oct 20, 2026', category: 'SACCO' },
  ]

  return (
    <section className="py-6 px-4">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold font-display text-[var(--navy)]">Latest Posts</h2>
        <Link href="/posts" className="text-sm font-medium text-[var(--gold)]">View All</Link>
      </div>
      
      <div className="flex flex-col gap-3">
        {posts.map((post) => (
          <div key={post.id} className="bg-white p-4 rounded-xl border border-[var(--border)] shadow-[var(--shadow-sm)]">
            <span className="text-xs font-bold text-[var(--gold)] uppercase">{post.category}</span>
            <h3 className="font-bold text-[var(--navy)] mt-1">{post.title}</h3>
            <p className="text-xs text-[var(--text-muted)] mt-2">{post.date}</p>
          </div>
        ))}
      </div>
    </section>
  )
}