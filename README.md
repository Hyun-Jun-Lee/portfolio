# exampler

AX 개발 스튜디오 엑셈플러의 회사 홈페이지입니다. 기존 개인 포트폴리오를 함께 유지합니다.

## 실행

```bash
npm install
npm run dev
```

- `/`: 한국어 회사 홈페이지
- `/en`: 영어 회사 홈페이지 (우상단 KO/EN 전환)
- `/portfolio`: 기존 개인 포트폴리오 (한국어·영어)

## 구성

- `app/company/CompanyHome.tsx`: 회사 홈페이지 섹션
- `app/company/content.ts`: 사업자 정보, 서비스, 대표자 프로젝트 참여 사례
- `app/company/i18n.ts`: 회사 페이지 영어 번역
- `app/company/company.module.css`: 회사 홈페이지 전용 반응형 스타일
- `app/company/CompanyNavigation.tsx`: 데스크톱·모바일 내비게이션
- `app/portfolio/`: 기존 포트폴리오 페이지와 레이아웃
- `app/layout.tsx`: 공통 폰트와 회사 메타데이터

회사 페이지 코드를 `app/company`에 모아 향후 별도 저장소로 이전하기 쉽게 구성했습니다. 회사 페이지는 포트폴리오의 번역·내비게이션 컴포넌트에 의존하지 않습니다. 공통 폰트와 전역 스타일은 루트 레이아웃에서 제공합니다.

문의는 `mailto:` 링크로 사용자의 이메일 앱을 엽니다. 별도의 문의 수집 서버는 없습니다. 삼성전자 DS와 SK하이닉스 사례는 대표자의 참여 경력으로 표시합니다.

## 검증

```bash
npm run build
npx eslint app/company app/layout.tsx app/page.tsx app/portfolio
```

배포 도메인은 아직 정하지 않아 회사 페이지에 도메인을 고정하지 않았습니다. 도메인 확정 후 metadataBase, canonical URL, 소셜 공유 이미지와 사이트맵을 설정하면 됩니다.
