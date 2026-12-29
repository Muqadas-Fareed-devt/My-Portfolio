import { useEffect } from 'react'
import './styles.css'

const projects = [
  { number: '01', name: 'TaleemGO', type: 'Education platform', description: 'A multilingual university LMS assistant for attendance, assignments, grades, voice notes, lecture summaries and quizzes.', stack: 'Python Â· WhatsApp assistant', href: 'https://github.com/Muqadas-Fareed-devt/TaleemGO', tone: 'blue' },
  { number: '02', name: 'Passli', type: 'Privacy tooling', description: 'A zero-knowledge document sharing platform built around encrypted transfers, one-time QR passes and controlled expiry.', stack: 'HTML Â· Security', href: 'https://github.com/Muqadas-Fareed-devt/passli', tone: 'violet' },
  { number: '03', name: 'StudyAI', type: 'Learning assistant', description: 'A focused study companion for organizing learning tasks and turning complex material into a more usable workflow.', stack: 'Python Â· AI tooling', href: 'https://github.com/Muqadas-Fareed-devt/Student-Study-Assistant', tone: 'warm' },
  { number: '04', name: 'LuxeShop', type: 'Commerce experience', description: 'A full-stack e-commerce build exploring product discovery, catalog structure and a polished shopping flow.', stack: 'Full-stack web', href: 'https://github.com/Muqadas-Fareed-devt/full-stack-e-commerce-website', tone: 'blue' },
  { number: '05', name: 'Book Search App', type: 'Search interface', description: 'A simple, useful book discovery interface that keeps the search experience clear and the results easy to scan.', stack: 'JavaScript Â· API', href: 'https://github.com/Muqadas-Fareed-devt/book-search-app', tone: 'violet' },
  { number: '06', name: 'Expense Tracker', type: 'Personal finance', description: 'A practical tracker for recording everyday spending and keeping financial information visible at a glance.', stack: 'Web application', href: 'https://github.com/Muqadas-Fareed-devt/Expense-tracker', tone: 'warm' },
]
const skills = ['Python', 'Django', 'FastAPI', 'JavaScript', 'TypeScript', 'React', 'Vite', 'Bootstrap', 'SQLite', 'MySQL']

function App() {
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add('is-visible')), { threshold: 0.12 })
    document.querySelectorAll('.reveal').forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [])

  return <div className="site-shell">
    <header className="topbar"><a className="wordmark" href="#top">MF<span>.</span></a><nav className="nav-links" aria-label="Primary navigation"><a href="#work">Selected work</a><a href="#about">About</a><a href="#contact">Contact</a></nav><a className="availability" href="mailto:muqadasfareed13115@gmail.com"><i />Open to meaningful work</a></header>
    <main id="top">
      <section className="hero section-pad"><div className="hero-copy reveal"><p className="eyebrow">Developer portfolio Â· 2025</p><h1>Building useful<br /><em>digital spaces.</em></h1><p className="hero-intro">Iâ€™m Muqadas Fareed, a developer who likes turning practical ideas into clear, dependable web products.</p><div className="hero-actions"><a className="button button-dark" href="#work">See selected work <span>â†—</span></a><a className="text-link" href="https://github.com/Muqadas-Fareed-devt" target="_blank" rel="noreferrer">GitHub profile <span>â†—</span></a></div></div><figure className="hero-image reveal"><img src="/images/hero-workspace.jpg" alt="A laptop and notebook on a dark developer workspace" /><figcaption><span>01</span> A quieter way to build</figcaption></figure></section>
      <section id="about" className="intro-section section-pad reveal"><p className="section-label">01 / About</p><div className="intro-grid"><h2>Good software should feel considered.</h2><div><p>I work across frontend and backend development, with a focus on interfaces that are straightforward to use and systems that are built to hold up.</p><p>My projects move between education, privacy, commerce and small tools. The common thread is simple: make the idea useful, then make the experience feel intentional.</p><a className="text-link" href="https://www.linkedin.com/in/muqadas-fareed-24a07837/" target="_blank" rel="noreferrer">Connect on LinkedIn <span>â†—</span></a></div></div></section>
      <section id="work" className="work-section section-pad"><div className="section-heading reveal"><p className="section-label">02 / Selected work</p><h2>A few things Iâ€™ve<br /><em>made along the way.</em></h2></div><div className="project-list">{projects.map((project) => <a className={`project-row reveal ${project.tone}`} href={project.href} target="_blank" rel="noreferrer" key={project.name}><span className="project-number">{project.number}</span><div className="project-main"><p className="project-type">{project.type}</p><h3>{project.name}</h3><p className="project-description">{project.description}</p></div><div className="project-meta"><span>{project.stack}</span><span className="arrow">â†—</span></div></a>)}</div></section>
      <section className="stack-section section-pad reveal"><p className="section-label">03 / Tools I use</p><div className="stack-grid"><h2>Enough tools<br /><em>to make it real.</em></h2><div className="skill-list">{skills.map((skill, index) => <span key={skill}><small>0{index + 1}</small>{skill}</span>)}</div></div></section>
      <section id="contact" className="contact-section section-pad reveal"><p className="section-label">04 / Contact</p><h2>Have a useful idea?<br /><em>Letâ€™s talk about it.</em></h2><div className="contact-bottom"><a className="email-link" href="mailto:muqadasfareed13115@gmail.com">muqadasfareed13115@gmail.com <span>â†—</span></a><div className="social-links"><a href="https://github.com/Muqadas-Fareed-devt" target="_blank" rel="noreferrer">GitHub</a><a href="https://www.linkedin.com/in/muqadas-fareed-24a07837/" target="_blank" rel="noreferrer">LinkedIn</a></div></div></section>
    </main><footer className="footer section-pad"><span>Â© {new Date().getFullYear()} Muqadas Fareed</span><span>Designed and built with care</span><a href="#top">Back to top â†‘</a></footer>
  </div>
}
export default App

