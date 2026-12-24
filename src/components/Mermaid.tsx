'use client'
import { useEffect } from 'react'

export default function Mermaid() {
  useEffect(() => {
    let cancelled = false

    async function render() {
      const nodes = Array.from(document.querySelectorAll<HTMLElement>('pre.mermaid'))
      if (nodes.length === 0) return

      const mermaid = (await import('mermaid')).default
      if (cancelled) return

      mermaid.initialize({
        startOnLoad: false,
        securityLevel: 'strict',
        fontFamily: 'var(--font-sans), sans-serif',
        theme: 'base',
        themeVariables: {
          background: '#ffffff',
          primaryColor: '#ffffff',
          primaryTextColor: '#000000',
          primaryBorderColor: '#000000',
          secondaryColor: '#ff3b1d',
          tertiaryColor: '#ffffff',
          lineColor: '#000000',
          textColor: '#000000',
          edgeLabelBackground: '#ffffff',
          noteBkgColor: '#ff3b1d',
          noteTextColor: '#000000',
          noteBorderColor: '#000000',
          actorBkg: '#ffffff',
          actorBorder: '#000000',
          actorTextColor: '#000000',
          signalColor: '#000000',
          signalTextColor: '#000000',
          labelBoxBkgColor: '#ffffff',
          labelBoxBorderColor: '#000000',
          labelTextColor: '#000000',
          sequenceNumberColor: '#ffffff',
          fontSize: '15px',
        },
      })

      await mermaid.run({ nodes })
    }

    render().catch(error => console.error('[mermaid]', error))

    return () => {
      cancelled = true
    }
  }, [])

  return null
}
