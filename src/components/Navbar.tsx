import { Download, GitBranch, Mail } from 'lucide-react'
import { useLanguage } from '../LanguageContext'
const navItems = { ko: [['소개','about'],['연구','research'],['경험','experience'],['프로젝트','projects'],['진로설계','whoami'],['연락처','contact']], en: [['About','about'],['Research','research'],['Experience','experience'],['Projects','projects'],['Career design','whoami'],['Contact','contact']] } as const
const tags = ['Thermal management', 'Heat exchanger', 'Automotive', 'HVAC · heat pump', 'Data center', 'MATLAB']
export function Navbar({ activeSection, onOpenWho }: { activeSection: string; onOpenWho: () => void }) {
  const { language, toggleLanguage } = useLanguage()
  const ko = language === 'ko'
  const go = (id: string) => id === 'whoami' ? onOpenWho() : document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  return <aside className="rail">
    <div className="lang-switch" role="group" aria-label={ko ? '언어 선택' : 'Language'}>
      <button aria-pressed={ko} onClick={() => !ko && toggleLanguage()}>KO</button>
      <button aria-pressed={!ko} onClick={() => ko && toggleLanguage()}>EN</button>
    </div>
    <div>
      <img className="rail-photo" src="/profile.jpg" alt={ko ? '김정후 프로필 사진' : 'Jeonghu Kim'} />
      <p className="rail-name">{ko ? '김정후' : 'Jeonghu Kim'}</p>
      <p className="rail-role">{ko ? '기계공학전공 학부연구생' : 'Mechanical engineering undergraduate researcher'}</p>
      {/* 학교와 연구실을 줄로 나눠, 줄 끝에 '·'가 남지 않게 */}
      <p className="rail-meta">{ko ? <>공주대학교 기계공학전공<br />Thermal & Energy Solutions Laboratory 학부연구생</> : <>Kongju National University<br />Undergraduate researcher, Thermal & Energy Solutions Laboratory</>}</p>
      <p className="rail-tags">{tags.flatMap((t, i) => i ? [', ', <span key={t}>{t}</span>] : [<span key={t}>{t}</span>])}</p>
    </div>
    <nav aria-label={ko ? '주요 메뉴' : 'Primary navigation'}>
      {navItems[language].map(([label, id]) => <button key={id} className={`rail-link ${activeSection === id ? 'active' : ''}`} onClick={() => go(id)}>{label}</button>)}
    </nav>
    <div className="rail-foot">
      <a href="https://github.com/wjdgnrla0309" target="_blank" rel="noreferrer"><GitBranch size={16} />GitHub</a>
      <a href="/resume.pdf" download><Download size={16} />{ko ? '이력서' : 'Resume'}</a>
      <a href="mailto:wjdgnrla0309@gmail.com"><Mail size={16} />wjdgnrla0309@gmail.com</a>    </div>
  </aside>
}
