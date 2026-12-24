'use client'
import { useEffect, useRef, useState } from 'react'

// 1.5M messages a minute is 25 messages a millisecond.
const MESSAGES_PER_MS = 25

export default function Counter() {
  const number = useRef<HTMLParagraphElement>(null)
  const [still, setStill] = useState(false)

  useEffect(() => {
    const el = number.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setStill(true)
      return
    }

    const format = new Intl.NumberFormat('en-US')
    const start = performance.now()
    let chars = 0
    let frame = 0

    const tick = () => {
      const text = format.format(Math.floor((performance.now() - start) * MESSAGES_PER_MS))
      el.textContent = text
      if (text.length !== chars) {
        chars = text.length
        el.style.setProperty('--n', String(Math.max(7, chars)))
      }
      frame = requestAnimationFrame(tick)
    }

    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [])

  return (
    <>
      <p
        className="disp count"
        ref={number}
        aria-hidden="true"
        style={still ? ({ '--n': 9 } as React.CSSProperties) : undefined}
      >
        {still ? '1,500,000' : '0'}
      </p>
      <p className="note">
        {still
          ? 'messages a minute. That is the peak rate of the Engage engine.'
          : 'messages. That is how many the Engage engine sends at its peak rate of 1.5M a minute, in the time this page has been open.'}
      </p>
    </>
  )
}
