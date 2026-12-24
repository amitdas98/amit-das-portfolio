import type { CV } from '@/types'

export default function Skills({ skills }: { skills: CV['skills'] }) {
  const items = skills.flatMap(group => group.items)
  const ordered = [...items.filter(item => item.primary), ...items.filter(item => !item.primary)]

  return (
    <section className="sec red" id="sec-skills">
      <h2 className="disp secTitle">Skills</h2>
      <p className="deck">The tools I reach for first — and the ones I&apos;ll pick up when the job demands it.</p>
      <p className="deck"><strong>Solid:</strong> reach for first. <strong>Outline:</strong> pick up when the job demands it.</p>
      <div className="disp words">
        {ordered.map(item => (
          <span key={item.name} className={item.primary ? undefined : 'out'}>{item.name}</span>
        ))}
      </div>
    </section>
  )
}
