import { ArrowUpRight } from 'lucide-react'
import { useRef } from 'react'
import { useLanguage } from '../LanguageContext'

export function TechnicalArticle({ number }: { number: number }) {
  const { language } = useLanguage()
  const ko = language === 'ko'
  const dialogRef = useRef<HTMLDialogElement>(null)
  const imageUrl = `${import.meta.env.BASE_URL}images/articles/auto-journal-2026-10-kuma.png`

  return <article className="project-card technical-article" aria-labelledby="kuma-article-title" lang="ko">
    <button type="button" onClick={() => dialogRef.current?.showModal()} aria-haspopup="dialog" lang={language}>
      <div className="project-visual">
        <img src={imageUrl} alt={ko ? 'Auto Journal 2026년 10월호 KUMA 파워트레인 기고, 60–61쪽' : 'KUMA powertrain technical article in Auto Journal, October 2026, pages 60–61'} loading="lazy" />
        <span>0{number}</span>
      </div>
      <div className="project-content">
        <p className="project-category">Technical Article{ko ? ' / 기고' : ''} · KUMA POWERTRAIN</p>
        <h3 id="kuma-article-title">트랙 위에서 증명한 공학의 본질: KUMA 파워트레인 팀 첫 포뮬러 도전기</h3>
        {!ko && <p className="article-title-en" lang="en">English: Proving the essence of engineering on the track — the KUMA powertrain team’s first Formula challenge (translated title)</p>}
        <p lang={language}>{ko ? 'KUMA 파워트레인 팀의 첫 포뮬러 도전 경험을 담은 기술 기고.' : 'A technical article on the KUMA powertrain team’s first Formula challenge.'}</p>
        <div className="project-meta">Auto Journal · <time dateTime="2026-10">{ko ? '2026년 10월' : 'October 2026'}</time> · pp. 60–61</div>
        <span className="view-project">{ko ? '클릭하여 크게 보기' : 'Click to enlarge'} <ArrowUpRight size={17} /></span>
      </div>
    </button>
    <dialog ref={dialogRef} className="article-image-dialog" aria-label={ko ? 'Auto Journal 기고 원문 확대' : 'Auto Journal article enlarged'} lang={language} onClick={event => { if (event.target === event.currentTarget) dialogRef.current?.close() }}>
      <div className="article-image-toolbar">
        <p>Auto Journal · 2026.10 · pp. 60–61</p>
        <button type="button" autoFocus onClick={() => dialogRef.current?.close()}>{ko ? '← 돌아가기 / 닫기' : '← Back / Close'}</button>
      </div>
      <div className="article-image-scroll"><img src={imageUrl} alt={ko ? 'KUMA 파워트레인 기고 원문 60–61쪽' : 'KUMA powertrain article, pages 60–61'} width={1287} height={852} /></div>
    </dialog>
  </article>
}
