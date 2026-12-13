import type { ReactNode } from 'react'
// 나의 미래설계: 목표 공고에서 거꾸로 졸업까지의 학기를 설계한다. 모든 본문은 E()로 편집 모드에서 수정 가능(브라우저 localStorage 저장).
// 출처: Notion 수강과목 DB(학기별 수강 계획), 열관리 로드맵(2026.10–2027.12), 공학자의 진로설계 3주차 자료. 확인 못 한 값은 [확인 필요]로 둔다.
type Ed = (id: string, d: string) => ReactNode
type Hd = (n: number, t: string) => ReactNode

// 졸업 → 지금. [시점, 목표, 핵심 수강(직무 연결), 그 외 수강(Notion), 학기 중 활동, 졸업행 여부]
const STEPS: [string, string, string, string, string, boolean?][] = [
  ['졸업 2029.02', '졸업요건 충족', '', '', '', true],
  ['4-2 · 2028-2', '관심 직무로 공채⁠·⁠인턴 지원, 면접 준비 (시기 확정 전)', '유체기계, 멀티스케일 열유체공학', '스포츠팬과스포츠마케팅, 타과콜라주, 융탐4(미정)', '지원 · 프로젝트 경험을 직무와 연결해 설명'],
  ['4-1 · 2028-1', '포트폴리오 정리, 여름 인턴 지원', '창의적종합설계 II', '융탐3, MD 2과목(선택 후보⁠·⁠의무 미확정)', '포트폴리오 정리'],
  ['3-2 · 2027-2', '냉각 해석 프로젝트 1개를 끝까지 완성하고 CV에 정리 (2027.12)', '열유체공학실험, 공기조화 및 냉동공학, 창의적종합설계 I, 시스템모델링 및 제어', '기계요소설계, 융탐2', 'Battery Cold Plate CFD 정리 · KUMA 대회 데이터 정리(9월)'],
  ['3-1 · 2027-1', '열전달 수업 내용을 Fluent로 직접 풀어 보기 (2027.06)', '열전달, 전산열유체공학, 수치해석', '기구학, 전산지원제도, 융탐1', '손계산과 Fluent 결과 비교 · KUMA 냉각계 제작⁠·⁠시험'],
  ['2-2 · 2026-2 (지금)', '유체역학 성적 확보 · Fluent 기본 해석 순서 익히기 (2026.12)', '유체역학, 고체역학, 컴퓨팅적사고(재수강)', '창의적공학설계, 기계공작실습, 동역학, 미래첨단기술의 이해 I⁠·⁠II, 공학자의 진로설계', '전공⁠·⁠GPA 1순위 · KUMA 냉각계 구조⁠·⁠필요 데이터 정리'],
  ['2-1 · 2026-1 (완료)', '전체 GPA 3.81 (2026-1 성적표 기준)', '열역학', '기계공작법, 기전공학기초, 공업수학 II, 딥러닝기계학습, 정역학', 'KUMA 활동 · 2026 FSK 종합 14위는 팀 기록 [대회 시점⁠·⁠본인 역할 확인 필요]'],
]

// 방학은 학기에 넣지 않고 따로 둔다. [제목, 내용]
const VAC: Record<string, [string, string]> = {
  w0: ['겨울방학 2026.12~2027.02', '간단한 유동 해석 1개 해 보기 (2027.02) · Python 기초로 결과 CSV 그래프화 · OPIc IH 목표로 준비(저강도 유지) · 가능하면 교내 CATIA 교육, AI랩 교육 수강'],
  s1: ['여름방학 2027.07~08', '인턴 지원(관련 직무일 때만) · KUMA 대회(2027년 8월 말 예상, 미확정)'],
  w1: ['겨울방학 2027.12~2028.02', '겨울 인턴 지원 · CV⁠·⁠프로젝트 1p 정리'],
  s2: ['여름방학 2028.07~08', '인턴 지원'],
}
// 시간순 배치 [종류, 키(STEPS 인덱스 또는 VAC 키), 연도]. 근거 없는 빈 방학은 넣지 않는다.
const SEQ: ['s' | 'v', number | string, number][] = [['s', 6, 2026], ['s', 5, 2026], ['v', 'w0', 2026], ['s', 4, 2027], ['v', 's1', 2027], ['s', 3, 2027], ['v', 'w1', 2027], ['s', 2, 2028], ['v', 's2', 2028], ['s', 1, 2028], ['s', 0, 2029]]

// 공고에서 확인할 항목 ↔ 내 준비 계획
const REQ: [string, string][] = [
  ['직무 관련 경험', '2027 여름⁠·⁠겨울 인턴(관련 직무일 때), Battery Cold Plate CFD, KUMA 냉각계 실차 시험'],
  ['전공⁠·⁠해석 역량', '열전달⁠·⁠수치해석⁠·⁠전산열유체(3-1)로 Fluent 해석 경험 쌓기'],
  ['학점', '현재 전체 GPA 3.81(2026-1 성적표 기준) · 핵심 과목 A/A+ 목표, 재수강 성적 확보'],
  ['어학', 'OPIc IH 목표 (전공을 침범하지 않는 저강도 유지)'],
  ['도구⁠·⁠AI 활용', 'Python 최소기초(numpy⁠·⁠pandas⁠·⁠matplotlib) · 열유체 계산⁠·⁠데이터 처리⁠·⁠자동화에 활용'],
]

// 시간 배분(계획 시간 10 기준). 색은 항목별로 고정
const TC: Record<string, string> = { 전공: '#4a9eff', KUMA: '#ff6b35', 연구실: '#8f6fd0', 영어: '#3dbfa0', 취업: '#aab4c2' }
const TIME: [string, [string, number][]][] = [
  ['평소', [['전공', 4.5], ['KUMA', 1.5], ['연구실', 2.75], ['영어', 0.75], ['취업', 0.5]]],
  ['방학', [['전공', 3], ['KUMA', 1.5], ['연구실', 2.5], ['영어', 1.5], ['취업', 1.5]]],
  ['시험 2주 전', [['전공', 8], ['KUMA', 0.25], ['연구실', 0.75], ['영어', 0.5], ['취업', 0.5]]],
]
function TimeBar({ name, parts }: { name: string; parts: [string, number][] }) {
  return <div className="wa-tb">
    <b>{name}</b>
    <div className="wa-tb-bar" role="img" aria-label={`${name}: ${parts.map(([k, v]) => `${k} ${v * 10}%`).join(', ')}`}>{parts.map(([k, v]) => <i key={k} style={{ flex: v, background: TC[k] }} />)}</div>
    <p>{parts.map(([k, v]) => <span key={k}><u style={{ background: TC[k] }} />{k} {v * 10}%</span>)}</p>
  </div>
}

function Sem({ i, E }: { i: number; E: Ed }) {
  const [t, goal, core, rest, acts, end] = STEPS[i]
  const big = /^\d-\d/.exec(t)?.[0] ?? '졸업'
  return <div className={`wa-sem${end ? ' end' : ''}${i === 5 ? ' now' : i === 6 ? ' past' : ''}`}>
    <span className="wa-sem-n">{big}</span>
    <div className="wa-sem-b">
      <strong>{E(`fd_s${i}t`, t)}</strong>
      <p><b>목표</b>{E(`fd_s${i}g`, goal)}</p>
      {core && <p><b>핵심</b><span className="wa-core">{E(`fd_s${i}k`, core)}</span></p>}
      {rest && <details className="wa-rest"><summary>그 외 수강</summary>{E(`fd_s${i}o`, rest)}</details>}
      {acts && <p><b>활동</b>{E(`fd_s${i}a`, acts)}</p>}
    </div>
  </div>
}

export function futureSlides(E: Ed, Head: Hd): ReactNode[] {
  return [
    <>
      {Head(6, '나의 미래설계')}
      <h4 className="wa-sec">① 목표 공고</h4>
      <div className="wa-goal">
        <div><b>목표 직무 (확정 전, 포괄적으로 둠)</b><p className="wa-goal-job">{E('fd_job', '기계⁠·⁠자동차 분야의 열⁠·⁠유체 관련 직무 (자동차 열관리 R&D는 유력 후보, 확정 전)')}</p></div>
        <div><b>목표 공고 시점</b><p>{E('fd_when', '졸업 전후의 신입⁠·⁠인턴 공고 (시기 확정 전)')}</p></div>
      </div>
      <div className="wa-req">
        {REQ.map(([k, v], i) => <div key={i}><b>{E(`fd_rk${i}`, k)}</b><span>{E(`fd_rp${i}`, v)}</span></div>)}
      </div>
      <h4 className="wa-sec">② 학기별 역산 로드맵</h4>
      <div className="wa-seq">
        {SEQ.map(([kind, k, y], n) => <div key={`${kind}${k}`} className={`wa-seq-r ${kind === 'v' ? 'v' : 's'}`}>
          <b className="wa-seq-y">{n === 0 || SEQ[n - 1][2] !== y ? y : ''}</b>
          <i className="wa-seq-node" />
          {kind === 's' ? <Sem i={k as number} E={E} /> : <div className="wa-vac"><strong>{E(`fd_vt_${k}`, VAC[k as string][0])}</strong><span>{E(`fd_vb_${k}`, VAC[k as string][1])}</span></div>}
        </div>)}
      </div>
      <h4 className="wa-sec">③ 실행 기준</h4>
      <div className="wa-run">
        <div><b>시간 배분 (계획 시간 10 기준)</b>{TIME.map(([n, parts]) => <TimeBar key={n} name={n} parts={parts} />)}</div>
        <div><b>지키는 원칙</b>
          <ol>
            <li>{E('fd_r1', '시험 2주 전에는 새 CFD⁠·⁠Python⁠·⁠개인 프로젝트 학습을 멈춘다')}</li>
            <li>{E('fd_r2', '새 툴은 Fluent, Python 데이터 처리, 1D 순서로 하나씩 배운다')}</li>
            <li>{E('fd_r3', '새 활동을 넣을 때는 뺄 활동과 시간을 먼저 정한다')}</li>
          </ol>
        </div>
      </div>
    </>,
  ]
}
