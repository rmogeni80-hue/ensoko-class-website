import TopBar from '@/components/layout/TopBar'
import BottomNav from '@/components/layout/BottomNav'
import Footer from '@/components/layout/Footer'
import Hero from '@/components/home/Hero'
import Officers from '@/components/home/Officers'
import SaccoSnapshot from '@/components/home/SaccoSnapshot'
import MemorialPreview from '@/components/home/MemorialPreview'
import LatestPosts from '@/components/home/LatestPosts'
import SkillsPreview from '@/components/home/SkillsPreview'

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <TopBar />
      
      <main className="flex-1 bg-[var(--bg)]">
        <Hero />
        <Officers />
        <SaccoSnapshot />
        <MemorialPreview />
        <LatestPosts />
        <SkillsPreview />
      </main>

      <Footer />
      <BottomNav />
    </div>
  )
}