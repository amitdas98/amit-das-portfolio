import type { CV } from '@/types'
import { renderRich } from '@/components/rich'

export default function Experience({
  experience,
  education,
}: {
  experience: CV['experience']
  education: CV['education']
}) {
  return (
    <section className="sec wht" id="sec-experience">
      <h2 className="disp secTitle">Experience</h2>
      <p className="deck" style={{ marginBottom: 40 }}>
        Four years at one company, three levels deep, and a long list of production incidents that didn&apos;t page anyone.
      </p>

      {experience.map(entry =>
        entry.roles.map(role => (
          <div key={`${entry.company}-${role.title}`} className="role">
            <h3 className="disp">{role.title}</h3>
            <p className="when">{entry.company}, {role.startDate} to {role.endDate}</p>
            <ul>
              {role.bullets.map((bullet, i) => (
                <li key={i}>{renderRich(bullet)}</li>
              ))}
            </ul>
          </div>
        )),
      )}

      <div id="sec-education">
        {education.map(item => (
          <div key={item.institution} className="edu">
            <h3>{item.institution}</h3>
            <p className="when">{item.label}</p>
            <p>{item.description}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
