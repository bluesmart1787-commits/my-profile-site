# 개발자 웹 이력서 개발 로드맵

## 기술 스택
- HTML5
- CSS3
- JavaScript (Vanilla)
- Tailwind CSS

---

## 프로젝트 구조

```
resume/
├── index.html
├── style.css          # Tailwind 커스텀 스타일
├── script.js          # 인터랙션 처리
└── assets/
    └── profile.jpg    # 프로필 이미지
```

---

## 단계별 개발 계획

### 1단계 — 프로젝트 세팅
- [ ] 폴더 구조 생성
- [ ] `index.html` 기본 템플릿 작성
- [ ] Tailwind CSS CDN 또는 CLI 세팅
- [ ] Google Fonts 연결 (예: Noto Sans KR)

### 2단계 — 레이아웃 설계
- [ ] 전체 페이지 1컬럼 레이아웃 구성
- [ ] 반응형 breakpoint 계획 (mobile / tablet / desktop)
- [ ] 색상 팔레트 및 타이포그래피 정의

### 3단계 — 섹션별 마크업 및 스타일링

#### Hero 섹션
- [ ] 이름, 직함, 한줄 소개
- [ ] 프로필 이미지
- [ ] GitHub / LinkedIn / 이메일 링크 버튼

#### About 섹션
- [ ] 자기소개 텍스트
- [ ] 간단한 개인 정보 (위치, 경력 연수 등)

#### Skills 섹션
- [ ] 기술 카테고리별 태그 (Frontend / Backend / Tools)
- [ ] 아이콘 또는 배지 형태로 표시

#### Experience 섹션
- [ ] 타임라인 레이아웃
- [ ] 회사명, 직책, 기간, 담당 업무

#### Projects 섹션
- [ ] 프로젝트 카드 그리드 레이아웃
- [ ] 프로젝트명, 설명, 기술 스택 태그, GitHub/데모 링크

#### Education 섹션
- [ ] 학교명, 전공, 졸업연도

#### Contact 섹션
- [ ] 이메일, 링크 목록
- [ ] (선택) 간단한 문의 폼

### 4단계 — JavaScript 인터랙션
- [ ] 스크롤 시 네비게이션 하이라이트 (Intersection Observer)
- [ ] 섹션 등장 애니메이션 (fade-in on scroll)
- [ ] 모바일 햄버거 메뉴 토글
- [ ] 스무스 스크롤

### 5단계 — 반응형 처리
- [ ] 모바일(~768px) 레이아웃 점검
- [ ] 태블릿(768px~1024px) 레이아웃 점검
- [ ] 데스크탑(1024px~) 레이아웃 점검

### 6단계 — 마무리
- [ ] 크로스 브라우저 테스트 (Chrome, Safari, Firefox)
- [ ] 접근성 점검 (alt 태그, 색상 대비)
- [ ] 성능 최적화 (이미지 압축, 불필요한 CSS 제거)
- [ ] GitHub Pages 또는 Netlify 배포

---

## 참고 디자인 포인트
- 색상: 다크 네이비 + 포인트 컬러 (예: `#4F46E5` Indigo)
- 폰트: 헤딩 Bold, 본문 Regular, 코드 Mono
- 카드에 `shadow` + `rounded-xl` 활용
- Tailwind `group`, `hover:` 유틸리티로 인터랙션 추가

---

## 예상 소요 시간
| 단계 | 예상 시간 |
|------|-----------|
| 1단계 세팅 | 30분 |
| 2단계 레이아웃 | 1시간 |
| 3단계 섹션 구현 | 3~4시간 |
| 4단계 인터랙션 | 1~2시간 |
| 5단계 반응형 | 1시간 |
| 6단계 마무리/배포 | 1시간 |
| **합계** | **약 8~10시간** |
