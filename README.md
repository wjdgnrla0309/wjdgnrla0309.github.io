<div align="center">

<img src="public/images/readme/banner.svg" alt="KIM JEONGHU — Mechanical Engineering Portfolio" width="100%"/>

### 열관리를 향한 도전 — 공주대학교 기계자동차공학부 김정후 포트폴리오

[![Live](https://img.shields.io/badge/LIVE-wjdgnrla0309.github.io-4a9eff?style=for-the-badge&labelColor=080a0d)](https://wjdgnrla0309.github.io)
![React](https://img.shields.io/badge/React_19-4a9eff?style=flat-square&logo=react&logoColor=white&labelColor=0f1319)
![TypeScript](https://img.shields.io/badge/TypeScript-4a9eff?style=flat-square&logo=typescript&logoColor=white&labelColor=0f1319)
![Vite](https://img.shields.io/badge/Vite-ff6b35?style=flat-square&logo=vite&logoColor=white&labelColor=0f1319)
![GitHub Pages](https://img.shields.io/badge/GitHub_Pages-ff6b35?style=flat-square&logo=github&logoColor=white&labelColor=0f1319)

</div>

---

## 📌 소개

소개 · 학력 · 경력 · 연구 · 프로젝트 · 기술 · 진로설계를 **한 페이지**에 모은 포트폴리오 사이트입니다. 한국어/영어 전환을 지원합니다.

**프로젝트 섹션:** KUMA Formula Student · KUMA 팀 웹사이트 · 열교환기·배터리 냉각 · Auto Journal 기고 · 달착륙선 낙하 시험(창의적공학설계)

## 🗂 구성

| 위치 | 내용 |
| --- | --- |
| `src/components/` | 화면 구성 요소 (Hero, About, Education, Experience, Research, Projects, Skills, Contact, WhoAmI 등) |
| `src/components/futureDesign.tsx` | 진로설계(나의 미래설계) 타임라인 |
| `src/data/` | 프로젝트·경력 등 표시 데이터 |
| `src/LanguageContext.tsx` | 한국어/영어 전환 |
| `index.html`, `assets/` | 배포용 정적 빌드 결과 (`npm run build`가 생성) |
| `index.vite.html` | 개발 서버 진입 파일 |

## 🚀 실행과 배포

```bash
npm install
npx vite          # 로컬 개발: http://localhost:5173/index.vite.html
npm run build     # 타입 검사 + 빌드 + 결과를 저장소 루트로 복사
npm run lint
```

`npm run build` 후 변경 파일을 커밋해 `main`에 푸시하면 GitHub Pages에 반영됩니다.

## 📝 참고

- Who am I·진로설계 페이지의 편집 내용은 각 브라우저의 localStorage(`whoami-slides`)에만 저장됩니다. 모든 방문자에게 반영하려면 소스의 기본값을 수정한 뒤 재배포해야 합니다.

<div align="center"><sub>© 2026 · Designed &amp; built by Kim Jeonghu</sub></div>
