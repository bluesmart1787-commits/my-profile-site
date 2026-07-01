# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

---

## 언어 및 커뮤니케이션 규칙

- **기본 응답 언어**: 한국어
- **코드 주석**: 한국어로 작성
- **커밋 메시지**: 한국어로 작성
- **문서화**: 한국어로 작성
- **변수명/함수명**: 영어 (코드 표준 준수)

---

## 프로젝트 개요

개발자 웹 이력서 프로젝트입니다. 순수 HTML, CSS, JavaScript와 Tailwind CSS만을 사용하며 별도의 프레임워크나 번들러 없이 동작합니다.

- **기술 스택**: HTML5, CSS3, Vanilla JavaScript, Tailwind CSS
- **배포 대상**: GitHub Pages 또는 Netlify (정적 호스팅)
- **개발 로드맵**: `roadmap.md` 참고

---

## 개발 명령어

### 로컬 개발 서버 실행

빌드 도구 없이 브라우저에서 직접 열거나 간단한 로컬 서버를 사용합니다.

```bash
# Python 내장 서버 (포트 8000)
python3 -m http.server 8000

# Node.js가 설치된 경우
npx serve .

# VS Code Live Server 확장 사용 가능
```

### Tailwind CSS

```bash
# CDN 방식 (index.html에 직접 포함) — 별도 설치 불필요
# CLI 방식으로 전환 시
npm install -D tailwindcss
npx tailwindcss init
npx tailwindcss -i ./style.css -o ./output.css --watch
```

---

## 아키텍처

### 파일 구조 (예정)

```
resume/
├── index.html       # 단일 페이지 — 모든 섹션 포함
├── style.css        # Tailwind 지시어 및 커스텀 스타일
├── script.js        # Intersection Observer, 스크롤, 메뉴 토글
└── assets/
    └── profile.jpg
```

### 핵심 설계 원칙

- **단일 HTML 파일**: 모든 섹션(Hero, About, Skills, Experience, Projects, Education, Contact)이 `index.html` 하나에 포함
- **JS 역할 최소화**: 레이아웃과 스타일은 Tailwind로 처리, JS는 스크롤 이벤트·메뉴 토글 등 인터랙션만 담당
- **Intersection Observer**: 섹션 진입 감지 → 네비게이션 하이라이트 및 fade-in 애니메이션에 사용
- **반응형**: Tailwind breakpoint(`sm:`, `md:`, `lg:`)만으로 처리, 미디어 쿼리 직접 작성 최소화

---

## 커밋 메시지 형식

```
타입: 변경 내용 요약

예시:
feat: Hero 섹션 마크업 및 스타일 추가
fix: 모바일 햄버거 메뉴 토글 오류 수정
style: Skills 섹션 태그 색상 조정
docs: roadmap.md 5단계 항목 업데이트
```
