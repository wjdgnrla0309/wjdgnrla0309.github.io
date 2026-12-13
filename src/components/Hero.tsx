import { useLanguage } from '../LanguageContext'
export function Hero() {
  const { language } = useLanguage()
  const ko = language === 'ko'
  return <section id="top" className="hero">
    <p className="hero-eyebrow">{ko ? '김정후 · 기계·자동차공학' : 'Kim Jeonghu · Mechanical & Automotive Engineering'}</p>
    <h1 className="hero-title">{ko ? <>열관리를 향한<br />도전.</> : <>Engineering<br />thermal systems.</>}</h1>
    <p className="hero-sub">{ko ? '공주대학교 기계자동차공학 전공, Thermal & Energy Solutions Laboratory 학부연구생' : 'Kongju National University, undergraduate researcher at the Thermal & Energy Solutions Laboratory'}</p>
    <div className="hero-links">
      <a className="link-more" href="#projects">{ko ? '프로젝트 보기' : 'See projects'}</a>
      <a className="link-more" href="/resume.pdf" download>{ko ? '이력서 다운로드' : 'Download resume'}</a>
    </div>
    <div className="hero-media"><img src="/images/projects/kuma/kuma-car.jpg" alt={ko ? 'KUMA Formula Student 차량 주행 사진' : 'KUMA Formula Student car on track'} /></div>
  </section>
}
