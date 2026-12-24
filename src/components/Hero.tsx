import type { CV } from '@/types'
import Counter from '@/components/Counter'
import { SECTIONS } from '@/components/sections'

export default function Hero({ hero, personal }: { hero: CV['hero']; personal: CV['personal'] }) {
  return (
    <section className="hero red" id="top">
      <div className="heroTop">
        <h1>
          <span className="disp">{personal.name}</span>
          <span>{personal.role}</span>
        </h1>
        <nav aria-label="Sections">
          {SECTIONS.filter(section => !section.optional).map(section => (
            <a key={section.href} href={section.href}>{section.label}</a>
          ))}
        </nav>
      </div>

      <Counter />

      <p className="tag">{hero.tagline}</p>
      <div className="cta">
        <a className="btn fill" href={personal.cvFile} target="_blank" rel="noopener">Download CV</a>
        <a className="btn" href="#sec-contact">Get in touch</a>
      </div>
      <p className="status">{hero.statusBadge}</p>
    </section>
  )
}
