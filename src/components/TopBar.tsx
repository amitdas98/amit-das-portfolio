'use client'
import { useEffect, useState } from 'react'
import { SECTIONS } from '@/components/sections'

export default function TopBar() {
  const [shown, setShown] = useState(false)

  useEffect(() => {
    const hero = document.getElementById('top')
    if (!hero) return
    const observer = new IntersectionObserver(([entry]) => setShown(!entry.isIntersecting))
    observer.observe(hero)
    return () => observer.disconnect()
  }, [])

  return (
    <div className={shown ? 'bar on' : 'bar'}>
      <a href="#top">Amit Das</a>
      <nav aria-label="Sections">
        {SECTIONS.map(section => (
          <a key={section.href} href={section.href} className={section.optional ? 'opt' : undefined}>
            {section.label}
          </a>
        ))}
      </nav>
    </div>
  )
}
