'use client'
import { useCallback, useEffect, useRef, useState } from 'react'
import type { CV } from '@/types'

const GAP = 16

function stepOf(track: HTMLElement): number {
  const card = track.querySelector<HTMLElement>('.pj')
  return card ? card.offsetWidth + GAP : track.clientWidth
}

export default function Projects({ projects }: { projects: CV['projects'] }) {
  const track = useRef<HTMLDivElement>(null)
  const [place, setPlace] = useState({ index: 1, atStart: true, atEnd: false })
  const total = projects.length

  const mark = useCallback(() => {
    const el = track.current
    if (!el) return
    const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 4
    const index = atEnd ? total : Math.min(total, Math.round(el.scrollLeft / stepOf(el)) + 1)
    setPlace({ index, atStart: el.scrollLeft < 4, atEnd })
  }, [total])

  useEffect(() => {
    const el = track.current
    if (!el) return
    let queued = false
    const onScroll = () => {
      if (queued) return
      queued = true
      requestAnimationFrame(() => {
        queued = false
        mark()
      })
    }
    el.addEventListener('scroll', onScroll, { passive: true })
    mark()
    return () => el.removeEventListener('scroll', onScroll)
  }, [mark])

  function move(direction: 1 | -1) {
    const el = track.current
    if (!el) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    el.scrollBy({ left: direction * stepOf(el), behavior: reduce ? 'auto' : 'smooth' })
  }

  return (
    <section className="sec blk" id="sec-projects">
      <div className="rowHead">
        <div>
          <h2 className="disp secTitle">Featured work</h2>
          <p className="deck">The systems I&apos;m most proud of — each one a lesson in scale, cost, or reliability.</p>
        </div>
        <div className="arrows">
          <span className="pos" aria-live="polite">{place.index} / {total}</span>
          <button type="button" onClick={() => move(-1)} disabled={place.atStart} aria-label="Previous project">&lt;</button>
          <button type="button" onClick={() => move(1)} disabled={place.atEnd} aria-label="Next project">&gt;</button>
        </div>
      </div>

      <div className="track" ref={track} tabIndex={0} aria-label="Projects">
        {projects.map(project => {
          const [head, ...rest] = project.metric.split(' · ')
          return (
            <article key={project.title} className="pj">
              <p className="disp big">{head}</p>
              <p className="rest">{rest.join(', ')}</p>
              <h3>{project.title}</h3>
              <p className="kind">{project.label}</p>
              <p>{project.description}</p>
              <p className="tags">{project.tags.join(', ')}</p>
            </article>
          )
        })}
      </div>
    </section>
  )
}
