import cvRaw from '@/data/cv.json'
import { getAllPostMeta } from '@/lib/posts'
import type { CV } from '@/types'
import TopBar from '@/components/TopBar'
import Hero from '@/components/Hero'
import Marquee from '@/components/Marquee'
import Projects from '@/components/Projects'
import Experience from '@/components/Experience'
import Skills from '@/components/Skills'
import Blog from '@/components/Blog'
import About from '@/components/About'
import Contact from '@/components/Contact'

const cv = cvRaw as unknown as CV

export default function Home() {
  const posts = getAllPostMeta()

  return (
    <>
      <TopBar />
      <main>
        <Hero hero={cv.hero} personal={cv.personal} />
        <Marquee stats={cv.terminal.stats} />
        <Projects projects={cv.projects} />
        <Experience experience={cv.experience} education={cv.education} />
        <Skills skills={cv.skills} />
        <Blog blog={cv.blog} posts={posts} email={cv.personal.email} />
        <About about={cv.about} />
        <Contact personal={cv.personal} />
      </main>
    </>
  )
}
