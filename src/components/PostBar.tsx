'use client'
import Link from 'next/link'
import { useEffect, useRef } from 'react'
import CopyMarkdown from '@/components/CopyMarkdown'

export default function PostBar({ markdown }: { markdown: string }) {
  const line = useRef<HTMLElement>(null)

  useEffect(() => {
    const prose = document.querySelector<HTMLElement>('.prose')
    const el = line.current
    if (!prose || !el) return

    const update = () => {
      const box = prose.getBoundingClientRect()
      const span = box.height - window.innerHeight * 0.6
      const done = span > 0 ? (60 - box.top) / span : 1
      el.style.width = `${Math.max(0, Math.min(1, done)) * 100}%`
    }

    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  return (
    <div className="bar on">
      <Link href="/">Amit Das</Link>
      <div className="barRight">
        <Link className="opt" href="/#sec-blog">All writing</Link>
        <CopyMarkdown markdown={markdown} />
      </div>
      <i className="prog" ref={line} aria-hidden="true" />
    </div>
  )
}
