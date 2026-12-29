import { useEffect, useState } from 'react'

type IconName = 'arrow' | 'github' | 'linkedin' | 'mail' | 'external' | 'spark' | 'code'

const projects = [
  {
    title: 'TaleemGO',
    category: 'AI · Education',
    description: 'A WhatsApp assistant for a university LMS. Students can ask about attendance, assignments, grades, lecture files, summaries, and quizzes in natural language.',
    tags: ['Python', 'FastAPI', 'LLM'],
    href: 'https://github.com/Muqadas-Fareed-devt/TaleemGO',
    accent: 'blue',
    symbol: 'TG',
  },
  {
    title: 'Passli',
    category: 'Security · Django',
    description: 'A privacy-first document vault and ephemeral sharing platform using time-gated cryptographic share passes.',
    tags: ['Django', 'Security', 'Python'],
    href: 'https://github.com/Muqadas-Fareed-devt/passli',
    accent: 'purple',
    symbol: 'PL',
  },
  {
    title: 'StudyAI',
    category: 'AI · Productivity',
    description: 'An AI-powered study platform for PDF chat, summaries, quizzes, flashcards, essay support, translation, and study planning.',
    tags: ['AI', 'Python', 'Education'],
    href: 'https://github.com/Muqadas-Fareed-devt/Student-Study-Assistant',
    accent: 'cyan',
    symbol: 'SA',
  },
  {
    title: 'LuxeShop',
    category: 'Full-stack · E-commerce',
    description: 'A Django and Bootstrap e-commerce application with authentication, product search, cart and checkout flows, order history, and an admin dashboard.',
    tags: ['Django', 'Bootstrap', 'SQLite'],
    href: 'https://github.com/Muqadas-Fareed-devt/full-stack-e-commerce-website',
    accent: 'pink',
    symbol: 'LX',
  },
  {
    title: 'Book Search App',
    category: 'Frontend · React',
    description: 'A React and TypeScript app using the Open Library API, with search, book details, favourites, routing, and local storage.',
    tags: ['React', 'TypeScript', 'Vite'],
    href: 'https://github.com/Muqadas-Fareed-devt/book-search-app',
    accent: 'orange',
    symbol: 'BS',
  },
  {
    title: 'Expense Tracker',
    category: 'Python · CLI',
    description: 'A lightweight, zero-dependency console app for tracking expenses with validation, running totals, history, and summary reports.',
    tags: ['Python', 'CLI', 'Validation'],
    href: 'https://github.com/Muqadas-Fareed-devt/Expense-tracker',
    accent: 'green',
    symbol: 'ET',
  },
]

const skills = [
  ['01', 'Frontend', 'React · TypeScript · JavaScript · Vite'],
  ['02', 'Backend', 'Python · Django · FastAPI'],
  ['03', 'Data', 'SQLite · MySQL · Local storage'],
  ['04', 'Product', 'Responsive UI · Accessibility · Git'],
]

function Icon({ name }: { name: IconName }) {
  const paths: Record<IconName, string> = {
    arrow: 'M5 12h14m-6-6 6 6-6 6',
    github: 'M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.61-3.37-1.18-3.37-1.18-.45-1.15-1.11-1.46-1.11-1.46-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.9 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02A9.58 9.58 0 0 1 12 6.84c.85 0 1.7.12 2.5.36 1.9-1.29 2.74-1.02 2.74-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2Z',
    linkedin: 'M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6ZM2 9h4v12H2V9Zm2-7a2 2 0 1 1 0 4 2 2 0 0 1 0-4Z',
    mail: 'M3 5h18v14H3V5Zm0 1 9 7 9-7',
    external: 'M14 3h7v7m0-7-9 9M19 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h6',
    spark: 'm12 3 1.3 5.7L19 10l-5.7 1.3L12 17l-1.3-5.7L5 10l5.7-1.3L12 3Z',
    code: 'm8 9-3 3 3 3m8-6 3 3-3 3m-2-9-4 12',
  }
  return <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={paths[name]} /></svg>
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeProject, setActiveProject] = useState<string | null>(null)

  useEffect(() => {
    const sections = document.querySelectorAll<HTMLElement>('.reveal')
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add('visible')
    }), { threshold: 0.12 })
    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  const closeMenu = () => setMenuOpen(false)

  return (
    <div className="site-shell">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <header className="nav-wrap">
        <nav className="nav container" aria-label="Main navigation">
          <a className="brand" href="#top" onClick={closeMenu}><span className="brand-mark">M</span><span>Muqadas<span className="brand-dot">.</span></span></a>
          <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen} aria-label="Toggle navigation"><span /><span /></button>
          <div className={`nav-links ${menuOpen ? 'open' : ''}`}>
            <a href="#about" onClick={closeMenu}>About</a><a href="#work" onClick={closeMenu}>Work</a><a href="#skills" onClick={closeMenu}>Skills</a><a href="#contact" onClick={closeMenu}>Contact</a>
            <a className="nav-cta" href="https://github.com/Muqadas-Fareed-devt" target="_blank" rel="noreferrer"><Icon name="github" /> GitHub</a>
          </div>
        </nav>
      </header>

      <main id="top">
        <section className="hero container">
          <div className="hero-copy reveal visible">
            <div className="eyebrow"><span className="status-dot" /> Available for learning & collaboration</div>
            <h1>Building digital<br /><span>experiences</span> that matter.</h1>
            <p className="hero-text">I’m Muqadas Fareed, a full-stack developer and AI enthusiast turning thoughtful ideas into useful, polished software.</p>
            <div className="hero-actions"><a className="button button-primary" href="#work">Explore my work <Icon name="arrow" /></a><a className="text-link" href="https://www.linkedin.com/in/muqadas-fareed-24a07837/" target="_blank" rel="noreferrer">Let’s connect <Icon name="external" /></a></div>
            <div className="hero-proof"><span><strong>06</strong> featured projects</span><span className="proof-line" /><span><strong>04</strong> core disciplines</span></div>
          </div>
          <div className="hero-art reveal visible" aria-label="Abstract developer illustration">
            <div className="orb orb-large" /><div className="orb orb-small" /><div className="orbit orbit-one" /><div className="orbit orbit-two" />
            <div className="code-card"><div className="code-top"><span /><span /><span /><b>portfolio.tsx</b></div><pre><code><i>const</i> <em>developer</em> = {'{'}{`\n`}  name: <mark>'Muqadas'</mark>,{`\n`}  focus: <mark>'impact'</mark>,{`\n`}  status: <mark>'building'</mark>{`\n`}{'}'};</code></pre><div className="code-cursor">_</div></div>
            <div className="floating-chip chip-one"><Icon name="code" /> React · TypeScript</div><div className="floating-chip chip-two"><Icon name="spark" /> AI-powered tools</div>
          </div>
        </section>

        <section id="about" className="section container reveal"><div className="section-kicker">01 — About me</div><div className="about-grid"><div><h2>Curious by nature.<br /><span>Precise by craft.</span></h2></div><div className="about-copy"><p>I build practical software with a focus on clear user experiences, useful automation, and maintainable code.</p><p>My work spans full-stack web applications, AI-assisted education tools, secure document sharing, and developer-focused learning projects. I enjoy moving from a rough idea to a product people can actually use.</p><div className="signature"><span className="signature-line" /> <span>Muqadas Fareed</span></div></div></div></section>

        <section id="skills" className="section skills-section reveal"><div className="container"><div className="section-kicker">02 — Capabilities</div><div className="section-heading"><h2>Tools for turning<br /><span>ideas into impact.</span></h2><p>A focused toolkit across the frontend, backend, data, and product layers.</p></div><div className="skills-grid">{skills.map(([num, title, details]) => <div className="skill-item" key={num}><span className="skill-num">{num}</span><div><h3>{title}</h3><p>{details}</p></div><Icon name="arrow" /></div>)}</div></div></section>

        <section id="work" className="section container reveal"><div className="section-kicker">03 — Selected work</div><div className="section-heading work-heading"><h2>A few things<br /><span>I’ve built.</span></h2><a className="text-link" href="https://github.com/Muqadas-Fareed-devt" target="_blank" rel="noreferrer">View all repositories <Icon name="arrow" /></a></div><div className="project-grid">{projects.map((project) => <a className={`project-card ${project.accent} ${activeProject === project.title ? 'active' : ''}`} href={project.href} target="_blank" rel="noreferrer" key={project.title} onMouseEnter={() => setActiveProject(project.title)} onMouseLeave={() => setActiveProject(null)} onFocus={() => setActiveProject(project.title)} onBlur={() => setActiveProject(null)}><div className="project-visual"><span className="project-symbol">{project.symbol}</span><span className="project-open"><Icon name="external" /></span><div className="visual-grid" /></div><div className="project-content"><div className="project-meta"><span>{project.category}</span><Icon name="arrow" /></div><h3>{project.title}</h3><p>{project.description}</p><div className="tag-row">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div></div></a>)}</div></section>

        <section id="contact" className="contact-section reveal"><div className="container contact-inner"><div className="section-kicker">04 — Let’s connect</div><h2>Have an idea?<br /><span>Let’s make it real.</span></h2><p>Whether it’s a web application, an AI tool, or an open-source collaboration, I’d love to hear what you’re building.</p><div className="contact-actions"><a className="button button-primary" href="mailto:muqadasfareed13115@gmail.com">Start a conversation <Icon name="mail" /></a><a className="social-link" href="https://www.linkedin.com/in/muqadas-fareed-24a07837/" target="_blank" rel="noreferrer"><Icon name="linkedin" /> LinkedIn</a><a className="social-link" href="https://github.com/Muqadas-Fareed-devt" target="_blank" rel="noreferrer"><Icon name="github" /> GitHub</a></div></div></section>
      </main>
      <footer className="footer container"><span>© {new Date().getFullYear()} Muqadas Fareed</span><span>Designed & built with intention.</span><a href="#top">Back to top ↑</a></footer>
    </div>
  )
}

export default App

