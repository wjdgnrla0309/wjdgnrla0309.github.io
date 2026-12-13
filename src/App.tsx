import { useEffect, useLayoutEffect, useState } from 'react'
import { ArrowUp } from 'lucide-react'
import { Navbar } from './components/Navbar'
import { About } from './components/About'
import { Research } from './components/Research'
import { Experience } from './components/Experience'
import { Projects } from './components/Projects'
import { WhoAmI } from './components/WhoAmI'
import './whoami.css'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'
import './App.css'
import './site.css'
import { LanguageProvider } from './LanguageContext'

const sections = ['about', 'research', 'experience', 'projects', 'contact']
export default function App() {
  const [activeSection, setActiveSection] = useState('about')
  const [showTop, setShowTop] = useState(false)
  const [showWho, setShowWho] = useState(false)
  // 스크롤 등장: 섹션·카드·연구 항목이 화면에 들어오면 위로 떠오르며 나타난다
  useLayoutEffect(() => {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) } }), { threshold: 0.12 })
    document.querySelectorAll<HTMLElement>('.section-block, .contact-section, .project-group, .project-card, .focus-row').forEach((el, i) => {
      el.classList.add('reveal'); el.style.setProperty('--d', `${(i % 3) * 0.08}s`); io.observe(el)
    })
    return () => io.disconnect()
  }, [])
  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 700)
    const observer = new IntersectionObserver(entries => {
      const hit = entries.filter(e => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
      if (hit) setActiveSection(hit.target.id)
    }, { rootMargin: '-25% 0px -55%', threshold: [0.1, 0.3, 0.5] })
    sections.forEach(id => { const el = document.getElementById(id); if (el) observer.observe(el) })
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => { observer.disconnect(); window.removeEventListener('scroll', onScroll) }
  }, [])
  return <LanguageProvider><div className="dossier"><Navbar activeSection={activeSection} onOpenWho={() => setShowWho(true)} /><div className="content"><main><About /><Research /><Experience /><Projects /><Contact /></main><Footer /></div><button className={`scroll-top ${showTop ? 'visible' : ''}`} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="맨 위로 이동"><ArrowUp size={18} /></button>{showWho && <WhoAmI onClose={() => setShowWho(false)} />}</div></LanguageProvider>
}
