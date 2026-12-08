import { GraduationCap, Briefcase, Github, Linkedin, Mail, MapPin, Send } from 'lucide-react'
import { about, education, skills, experience, services, profile } from '../data/portfolio'
import { Section, Reveal, Icon } from './ui'

export function About() {
  return (
    <Section id="about" eyebrow="About me" title="Hardware meets connectivity">
      <div className="about-grid">
        <Reveal className="glass card about-text">
          {about.map((p) => (
            <p key={p.slice(0, 20)}>{p}</p>
          ))}
        </Reveal>
        <div className="edu-list">
          {education.map((e, i) => (
            <Reveal key={e.title} delay={0.1 * i} className="glass card edu">
              <div className="icon-box"><GraduationCap size={22} /></div>
              <div>
                <h3>{e.title}</h3>
                <span className="muted">{e.subtitle}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  )
}

export function Skills() {
  return (
    <Section id="skills" eyebrow="Technical skills" title="What I work with">
      <div className="skills-grid">
        {skills.map((g, i) => (
          <Reveal key={g.title} delay={0.06 * i} className="glass card skill-card">
            <div className="skill-head">
              <div className="icon-box"><Icon name={g.icon} /></div>
              <h3>{g.title}</h3>
            </div>
            <div className="tags">
              {g.items.map((s) => (
                <span key={s} className="tag">{s}</span>
              ))}
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}

export function Experience() {
  return (
    <Section id="experience" eyebrow="Experience" title="Where I've built things">
      <div className="timeline">
        {experience.map((x, i) => (
          <Reveal key={x.company} delay={0.1 * i} className="glass card tl-item">
            <div className="tl-dot"><Briefcase size={16} /></div>
            <div className="tl-top">
              <div>
                <h3>{x.company}{x.place && <span className="muted"> · {x.place}</span>}</h3>
                <p className="accent">{x.role}</p>
              </div>
              <span className="period">{x.period}</span>
            </div>
            <ul className="bullets">
              {x.points.map((p) => <li key={p}>{p}</li>)}
            </ul>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}

export function Services() {
  return (
    <Section id="services" eyebrow="What I can do" title="Services">
      <div className="services-grid">
        {services.map((s, i) => (
          <Reveal key={s.title} delay={0.08 * i} className="glass card service">
            <div className="icon-box lg"><Icon name={s.icon} size={26} /></div>
            <h3>{s.title}</h3>
            <p className="muted">{s.text}</p>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}

export function Contact() {
  const onSubmit = (e) => {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    const subject = encodeURIComponent(`Portfolio enquiry from ${f.get('name')}`)
    const body = encodeURIComponent(`${f.get('message')}\n\n— ${f.get('name')} (${f.get('email')})`)
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
  }

  return (
    <Section id="contact" eyebrow="Contact" title="Let's build something smart">
      <div className="contact-grid">
        <Reveal className="glass card contact-info">
          <p>
            I&apos;m open to Embedded Systems and IoT roles, freelance projects and hardware collaborations.
            Have an idea you want turned into a working prototype? Let&apos;s talk.
          </p>
          <a href={`mailto:${profile.email}`} className="contact-row"><Mail size={18} /> {profile.email}</a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className="contact-row"><Linkedin size={18} /> LinkedIn</a>
          <a href={profile.github} target="_blank" rel="noreferrer" className="contact-row"><Github size={18} /> GitHub</a>
          <span className="contact-row"><MapPin size={18} /> {profile.location}</span>
        </Reveal>
        <Reveal delay={0.1} className="glass card contact-form">
          <form onSubmit={onSubmit}>
            <label>
              Name
              <input name="name" required placeholder="Your name" />
            </label>
            <label>
              Email
              <input name="email" type="email" required placeholder="you@example.com" />
            </label>
            <label>
              Message
              <textarea name="message" rows={4} required placeholder="Tell me about your project…" />
            </label>
            <button className="btn btn-primary" type="submit">
              Send Message <Send size={16} />
            </button>
          </form>
        </Reveal>
      </div>
    </Section>
  )
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        © {new Date().getFullYear()} {profile.name} · Embedded Systems & IoT Developer
      </div>
    </footer>
  )
}
