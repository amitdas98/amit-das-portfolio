import type { CV } from '@/types'
import { renderRich } from '@/components/rich'

export default function About({ about }: { about: CV['about'] }) {
  const paragraphs = [about.lead, ...about.paragraphs, ...about.callout.lines]

  return (
    <section className="sec wht" id="sec-about">
      <h2 className="disp secTitle">About</h2>
      <p className="deck">High-impact engineer who treats shipping as a craft and observability as a first-class citizen.</p>
      <div className="about">
        {paragraphs.map((text, i) => (
          <p key={i}>{renderRich(text)}</p>
        ))}
      </div>
    </section>
  )
}
