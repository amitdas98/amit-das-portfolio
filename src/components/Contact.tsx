import type { CV } from '@/types'

export default function Contact({ personal }: { personal: CV['personal'] }) {
  return (
    <section className="sec red" id="sec-contact">
      <h2 className="disp secTitle">Let&apos;s talk</h2>
      <p className="deck">Open to interesting conversations — product engineering, Gen AI, distributed systems, or what you&apos;re building.</p>

      <p className="contactText">
        I&apos;m currently at Yellow.ai and open to conversations about ambitious engineering challenges. If you&apos;re building something interesting, want a second opinion on a system design, or are looking for an engineer who&apos;s shipped at scale — reach out.
      </p>
      <p className="contactText">
        I&apos;m particularly interested in opportunities at the intersection of AI and large-scale backend systems. Remote-friendly. Based in Dhaka, Bangladesh.
      </p>

      <a className="mail" href={`mailto:${personal.email}`}>{personal.email}</a>

      <div className="links">
        <a href={personal.cvFile} target="_blank" rel="noopener">Download CV</a>
        <a href={personal.linkedin} target="_blank" rel="noopener">LinkedIn</a>
        <a href={personal.github} target="_blank" rel="noopener">GitHub</a>
        <a href={`tel:${personal.phone}`}>{personal.phone}</a>
      </div>

      <p className="fine">Based in Dhaka, Bangladesh · Available for remote roles worldwide.</p>
    </section>
  )
}
