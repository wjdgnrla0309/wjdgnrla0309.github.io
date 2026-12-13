import { useLanguage } from '../LanguageContext'
const navItems = { ko: [['소개','about'],['연구','research'],['경험','experience'],['프로젝트','projects'],['진로설계','whoami'],['연락처','contact']], en: [['About','about'],['Research','research'],['Experience','experience'],['Projects','projects'],['Career design','whoami'],['Contact','contact']] } as const
export function Navbar({ activeSection, onOpenWho }: { activeSection: string; onOpenWho: () => void }) {
  const { language, toggleLanguage } = useLanguage()
  const ko = language === 'ko'
  const go = (id: string) => {
    if (id === 'whoami') return onOpenWho()
    const el = document.getElementById(id)
    if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 44, behavior: 'smooth' })
  }
  return <header className="gnav">
    <nav className="gnav-inner" aria-label={ko ? '주요 메뉴' : 'Primary navigation'}>
      <button className="gnav-brand" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>{ko ? '김정후' : 'Kim Jeonghu'}</button>
      <div className="gnav-links">{navItems[language].map(([label, id]) => <button key={id} className={activeSection === id ? 'is-active' : ''} onClick={() => go(id)}>{label}</button>)}</div>
      <button className="gnav-lang" onClick={toggleLanguage} aria-label={ko ? '영어로 보기' : 'View in Korean'}>{ko ? 'EN' : 'KO'}</button>
    </nav>
  </header>
}
