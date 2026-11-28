import TopBar from '@/components/layout/TopBar'
import BottomNav from '@/components/layout/BottomNav'

export default function PostsPage() {
  return (
    <div className="min-h-screen pb-20">
      <TopBar />
      <main className="p-6">
        <h1 className="text-2xl font-bold font-display text-[var(--navy)] mb-4">Official Posts</h1>
        <p className="text-[var(--text-muted)]">Announcements and updates from the Chairman will appear here.</p>
      </main>
      <BottomNav />
    </div>
  )
}