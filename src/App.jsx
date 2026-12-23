import { useEffect, useState } from 'react'
import { profile, skills, projects } from './data.js'

const sections = ['about', 'skills', 'projects', 'experience', 'education', 'contact']
const cap = (s) => s[0].toUpperCase() + s.slice(1)

function Ext({ href, className, children }) {
  return <a href={href} className={className} target="_blank" rel="noopener noreferrer">{children}</a>
}

// Decorative illustrations, not screenshots of the real apps.
function Art({ type }) {
  return (
    <div className={`art art-${type}`} aria-hidden="true">
      <div className="window">
        <div className="dots"><i /><i /><i /></div>
        {type === 'eco' && <div className="a-eco"><span>🌿</span><div><b /><b /><b /></div></div>}
        {type === 'money' && <div className="a-bars">{[45, 70, 35, 90, 60, 80].map((h, i) => <b key={i} style={{ height: `${h}%` }} />)}</div>}
        {type === 'shop' && <div className="a-grid">{['👜', '👟', '⌚'].map((e) => <div key={e}><span>{e}</span><b /></div>)}</div>}
        {type === 'task' && <div className="a-list">{[1, 1, 0].map((d, i) => <div key={i}><span>{d ? '✓' : ''}</span><b /></div>)}</div>}
      </div>
    </div>
  )
}

export default function App() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')

  useEffect(() => {
    const reveal = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('show'); reveal.unobserve(e.target) }
    }), { threshold: 0.1 })
    document.querySelectorAll('.reveal').forEach((el) => reveal.observe(el))

    const onScroll = () => {
      const atEnd = window.innerHeight + window.scrollY >= document.body.scrollHeight - 4
      const current = sections.filter((id) => document.getElementById(id).getBoundingClientRect().top < 140).pop()
      setActive(atEnd ? 'contact' : current || '')
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => { reveal.disconnect(); window.removeEventListener('scroll', onScroll) }
  }, [])

  return (
    <>
      <header className="nav">
        <a href="#home" className="logo">{profile.name}</a>
        <button className="burger" aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? '✕' : '☰'}</button>
        <nav className={open ? 'open' : ''}>
          {sections.map((id) => (
            <a key={id} href={`#${id}`} className={active === id ? 'active' : ''} onClick={() => setOpen(false)}>{cap(id)}</a>
          ))}
        </nav>
      </header>

      <main>
        <section id="home" className="hero">
          <div className="hero-text">
            <p className="eyebrow">Hello, I'm</p>
            <h1>{profile.name}</h1>
            <h2>Computer Science and Engineering Student</h2>
            <p>I build web applications and am growing my frontend and full-stack development skills, with an interest in Artificial Intelligence and emerging technologies.</p>
            <div className="row">
              <a className="btn primary" href="#projects">View Projects</a>
              <a className="btn" href={profile.resume} download>Download Resume</a>
              <a className="btn" href="#contact">Contact Me</a>
            </div>
          </div>
          <div className="orb" aria-hidden="true">
            <img className="photo" src="/profile.jpg" alt={profile.name} />
            <span className="chip c1">React.js</span><span className="chip c2">Node.js</span><span className="chip c3">MongoDB</span>
          </div>
        </section>

        <section id="about" className="reveal">
          <h3>About Me</h3>
          <p className="card wide">I am a B.E. Computer Science and Engineering student at Prathyusha Engineering College. I completed a three-month Data Analytics internship and have developed web applications, including a full-stack application built with React.js, Node.js, Express.js and MongoDB.</p>
        </section>

        <section id="skills" className="reveal">
          <h3>Technical Skills</h3>
          <div className="grid three">
            {skills.map((s) => (
              <article className="card" key={s.group}>
                <div className="icon">{s.icon}</div>
                <h4>{s.group}</h4>
                <ul className="tags">{s.items.map((i) => <li key={i}>{i}</li>)}</ul>
              </article>
            ))}
          </div>
        </section>

        <section id="projects" className="reveal">
          <h3>Projects</h3>
          <div className="grid two">
            {projects.map((p) => (
              <article className="card project" key={p.title}>
                <Art type={p.art} />
                <div className="body">
                  <span className="badge">{p.tag}</span>
                  <h4>{p.icon} {p.title}</h4>
                  <ul className="points">{p.points.map((t) => <li key={t}>{t}</li>)}</ul>
                  {p.tech.length > 0 && <ul className="tags">{p.tech.map((t) => <li key={t}>{t}</li>)}</ul>}
                  <div className="row links">
                    {p.links.map((l, i) => <Ext key={l.url} href={l.url} className={`btn small ${i === 0 ? 'primary' : ''}`}>{l.label} ↗</Ext>)}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="experience" className="reveal">
          <h3>Internship Experience</h3>
          <article className="card wide">
            <span className="badge">3 Months</span>
            <h4>Data Analytics Intern · Edutenter</h4>
            <p>Completed a three-month Data Analytics internship and received an internship completion certificate.</p>
          </article>
        </section>

        <section id="education" className="reveal">
          <h3>Education</h3>
          <article className="card wide">
            <span className="badge">2024 – 2028</span>
            <h4>Prathyusha Engineering College</h4>
            <p>B.E. Computer Science and Engineering · {profile.location}</p>
          </article>
        </section>

        <section id="contact" className="reveal contact">
          <h3>Let's Connect</h3>
          <p>I am looking for internships and entry-level opportunities.</p>
          <div className="row">
            <a className="btn primary" href={`mailto:${profile.email}`}>✉ {profile.email}</a>
            <a className="btn" href={`tel:${profile.phone.replaceAll(' ', '')}`}>☎ {profile.phone}</a>
            <Ext className="btn" href={profile.linkedin}>LinkedIn ↗</Ext>
            <Ext className="btn" href={profile.github}>GitHub ↗</Ext>
          </div>
        </section>
      </main>

      <footer>© {new Date().getFullYear()} {profile.name}</footer>
    </>
  )
}
