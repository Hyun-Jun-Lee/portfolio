export const company = {
  name: "exampler",
  legalName: "엑셈플러",
  representative: "이현준",
  registration: "496-08-03505",
  address: "경기도 화성시 동탄구 동탄감배산로 30, 1627동 406호",
  email: "tomatalk.support@gmail.com",
};

export const services = [
  { number: "01", name: "AI 에이전트 & 업무 자동화", english: "Agentic workflows", description: "반복되는 판단과 점검을 AI 워크플로우로 연결합니다. 질문을 이해하고, 필요한 도구를 사용하고, 결과를 검증하는 흐름을 설계합니다.", examples: "운영 분석 · 보고서 작성 · 업무 도구 연동" },
  { number: "02", name: "데이터 & 지식 파이프라인", english: "Data to knowledge", description: "흩어진 문서와 데이터를 AI가 활용할 수 있는 지식으로 바꿉니다. 수집과 정제부터 원문 근거를 찾을 수 있는 검색 구조까지 구축합니다.", examples: "문서 구조화 · 검색 컨텍스트 · 데이터 처리" },
  { number: "03", name: "AI 프로덕트 개발", english: "Ideas into products", description: "검증할 아이디어를 실제 사용 가능한 웹·앱으로 만듭니다. AI 기능과 사용자 경험, 백엔드와 배포를 하나의 제품으로 연결합니다.", examples: "프로토타입 · 웹·앱 개발 · 서비스 운영" },
];

// Representative participation credentials from the original portfolio;
// these do not imply direct client contracts with exampler.
export const cases = [
  {
    id: "samsung", number: "01", organization: "삼성전자 DS", category: "운영 업무 전환", period: "2026.04 — 2026.07",
    title: "반복되는 DB 점검을,\n질문으로 시작하는 운영 분석으로",
    intro: "Oracle DB의 성능 저하와 이상 징후를 분석하는 AI 에이전트. DBA와 SRE의 반복적인 초기 점검 절차를 AI 분석 워크플로우로 전환했습니다.",
    before: "담당자가 데이터를 확인하며 수행하던 반복적인 초기 원인 분석",
    after: "질문에 맞는 전문 에이전트를 조합해 분석 결과를 제공하는 흐름",
    role: "AI Engineering Consultant",
    highlights: ["문제 정의와 기능 기획, Classifier 기반 전문 에이전트 오케스트레이션 구조 설계", "고정 테스트셋과 기대 답변, LLM-as-a-judge를 활용한 응답 품질 평가 체계 설계", "Celery·RabbitMQ 기반으로 에이전트 실행과 운영 알람 분석의 비동기 처리 확장"],
    tags: ["AI Agent", "SRE", "Workflow Automation"],
  },
  {
    id: "sk-hynix", number: "02", organization: "SK하이닉스", category: "문서 지식화", period: "2026.09 — 2026.12 (예정)",
    title: "흩어진 기업 문서를,\n근거를 찾을 수 있는 AI 지식으로",
    intro: "PDF·DOCX·PPTX의 구조와 위치 정보를 보존하는 문서 처리 파이프라인. 업무 도메인별로 문서를 분류하고, 원문 근거와 연결된 검색 컨텍스트를 생성합니다.",
    before: "본문·표·그림이 여러 형식에 분산되어 있는 비정형 문서",
    after: "문서 구조와 출처를 보존한 업무 도메인별 검색 컨텍스트",
    role: "AI Engineering · 비정형 문서 처리 담당",
    highlights: ["본문·표·그림을 원본 순서와 페이지·슬라이드 위치를 보존하며 추출하는 파이프라인 구현", "도메인별 문서 분류와 요약·개체·사건을 원문 근거에 연결하는 컨텍스트 생성", "Temporal 워커와 페이지 분할 처리, 실패 구간 재시도로 문서 처리 흐름 구성"],
    tags: ["Document Intelligence", "Data Pipeline", "LLM"],
  },
];

export const process = [
  { step: "01", title: "업무를 이해합니다", description: "현재의 업무 흐름과 데이터, 반복되는 문제를 함께 살펴보고 해결할 범위를 정합니다." },
  { step: "02", title: "작게 검증합니다", description: "핵심 가설을 프로토타입으로 확인하고, 실제 업무에 도움이 되는지 평가합니다." },
  { step: "03", title: "현장에 연결합니다", description: "기존 시스템과 연동하고, 사용자가 일하는 흐름에 맞춰 서비스를 구현합니다." },
  { step: "04", title: "운영하며 개선합니다", description: "응답 품질과 처리 흐름을 점검하고, 운영 중 발견한 문제를 개선합니다." },
];
