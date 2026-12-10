import { CompanyNavigation } from "./CompanyNavigation";
import { CopyCompanyEmail } from "./CopyCompanyEmail";
import { ArrowIcon } from "./ArrowIcon";
import { cases, company, process, services } from "./content";
import { companyTranslator, type CompanyLanguage } from "./i18n";
import styles from "./company.module.css";

function WorkflowIllustration({ language }: { language: CompanyLanguage }) {
  const t = companyTranslator(language);
  return (
    <figure className={styles.workflow}>
      <div className={styles.workflowTop}><span>{t("문서를 AI가 활용하는 지식으로")}</span><span>{t("처리 흐름 예시")}</span></div>
      <ol className={styles.documentFlow}>
        <li><span className={styles.flowStep}>{t("01 / 원문")}</span><h3>{t("운영 점검 가이드")}</h3><p>{t("“점검 결과는 담당자 검토 후 기록한다.”")}</p><span className={styles.sourceRef}>{t("PDF · 3쪽 · 점검 절차")}</span></li>
        <li><span className={styles.flowStep}>{t("02 / 구조화")}</span><h3>{t("문맥을 보존해 추출")}</h3><p>{t("업무: 운영 점검")}<br />{t("절차: 담당자 검토 → 결과 기록")}</p><span className={styles.sourceRef}>{t("본문과 원문 위치를 함께 보존")}</span></li>
        <li><span className={styles.flowStep}>{t("03 / 근거 연결")}</span><h3>{t("다시 찾을 수 있는 지식")}</h3><p>{t("점검 결과는 언제 기록하나요?")}<br /><strong>{t("담당자 검토 후 기록합니다.")}</strong></p><span className={styles.sourceRef}>{t("근거: 운영 점검 가이드, 3쪽")}</span></li>
      </ol>
      <figcaption>{t("설명을 위한 가상 문서 예시입니다.")}</figcaption>
    </figure>
  );
}

export default function CompanyHome({ language = "ko" }: { language?: CompanyLanguage }) {
  const t = companyTranslator(language);
  const emailLink = `mailto:${company.email}?subject=${encodeURIComponent(t("[exampler] 프로젝트 문의"))}&body=${encodeURIComponent([t("현재 업무:"), "", t("해결하고 싶은 문제:"), "", t("희망 일정 (선택):"), ""].join("\n"))}`;
  return (
    <div className={styles.site} id="top" lang={language}>
      <a className={styles.skipLink} href="#main">{t("본문으로 바로가기")}</a>
      <CompanyNavigation language={language} />
      <main id="main">
        <section className={`${styles.container} ${styles.hero}`} aria-labelledby="hero-title">
          <div className={styles.heroCopy}>
            <p className={styles.eyebrow}>{t("기업 업무를 위한 AX 개발 스튜디오")}</p>
            <h1 id="hero-title">{t("기업의 문서와")}<br />{t("운영 업무를")}<br /><span>{t("AI로 연결합니다")}</span></h1>
            <p className={styles.heroDescription}>{t("문서에서 필요한 근거를 찾고, 반복되는 운영 점검을 줄입니다. AI 에이전트와 데이터 파이프라인을 실제 업무에 맞춰 설계하고 구현합니다.")}</p>
            <div className={styles.heroActions}><a className={styles.primaryButton} href="#contact">{t("프로젝트 문의")} <ArrowIcon /></a><a className={styles.textLink} href="#work">{t("프로젝트 보기")} <span aria-hidden="true">↓</span></a></div>
          </div>
          <aside className={styles.experienceStrip} aria-label={t("대표자 프로젝트 참여 경험")}>
            <p>{t("대표자 프로젝트 참여 경험")}</p>
            <a href="#samsung"><strong>{t("삼성전자 DS")}</strong><span>{t("DB 운영 분석")}</span><ArrowIcon /></a>
            <a href="#sk-hynix"><strong>{t("SK하이닉스")}</strong><span>{t("문서 지식화")}</span><ArrowIcon /></a>
          </aside>
          <WorkflowIllustration language={language} />
          <div className={styles.heroBottom}><span>{t("문서 처리 · 운영 분석 · AI 에이전트")}</span><span>{t("문제 정의부터 개발, 운영까지")} <span aria-hidden="true">↘</span></span></div>
        </section>

        <section id="services" className={`${styles.container} ${styles.section}`} aria-labelledby="services-title">
          <div className={styles.sectionHeading}><p className={styles.eyebrow}>{t("01 / 제공 서비스")}</p><div><h2 id="services-title">{t("AI를, 일의 한가운데로")}</h2><p>{t("AX는 AI로 업무와 서비스를 바꾸는 일입니다.")}<br />{t("지금 필요한 변화부터 함께 설계합니다.")}</p></div></div>
          <div className={styles.services}>{services.map((service) => <article className={styles.service} key={service.number}><div className={styles.serviceTop}><span>{service.number}</span></div><h3>{t(service.name)}</h3><p className={styles.serviceDescription}>{t(service.description)}</p><p className={styles.serviceExamples}>{t(service.examples)}</p></article>)}</div>
        </section>

        <section id="work" className={styles.workSection} aria-labelledby="work-title">
          <div className={styles.container}>
            <div className={styles.sectionHeading}><p className={styles.eyebrow}>{t("02 / 프로젝트 경험")}</p><div><h2 id="work-title">{t("현장의 문제에서 시작한 AX")}</h2><p>{t("대표 이현준의 프로젝트 참여 경험입니다.")}<br />{t("각 현장에서 맡은 역할과 구현한 변화를 소개합니다.")}</p></div></div>
            <div className={styles.cases}>{cases.map((project) => <article className={styles.case} id={project.id} key={project.id}>
              <div className={styles.caseMeta}><span>{project.number} / {t(project.category)}</span><span>{t(project.period)}</span></div>
              <div className={styles.caseContent}>
                <div className={styles.caseIntro}><p className={styles.organization}>{t(project.organization)}<span>{t("프로젝트 참여")}</span></p><h3>{t(project.title)}</h3><p>{t(project.intro)}</p><div className={styles.tags}>{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div></div>
                <div className={styles.caseEvidence}>
                  <div className={styles.changeRow}><span>{t("기존 업무")}</span><p>{t(project.before)}</p></div><div className={styles.changeArrow} aria-hidden="true">↓</div><div className={`${styles.changeRow} ${styles.after}`}><span>{t("전환한 방식")}</span><p>{t(project.after)}</p></div>
                  {project.id === "samsung" && <div className={styles.metric}><div><span>{t("1시간 이상")}</span><span aria-hidden="true">→</span><strong>{t("평균 3분 이내")}</strong></div><p>{t("반복적인 초기 원인 분석 케이스 기준 점검·응답 시간.")}<br />{t("대표자 참여 프로젝트의 해당 케이스 결과입니다.")}</p></div>}
                  {project.id === "sk-hynix" && <div className={styles.documentTypes}><span>PDF</span><span>DOCX</span><span>PPTX</span><p>{t("문서 → 본문·표·그림 추출 → 출처 연결")}</p><p>{t("결과와 함께 페이지·슬라이드 위치를 보존합니다.")}</p></div>}
                </div>
              </div>
              <details className={styles.caseDetails}><summary>{t("참여 역할과 구현 내용")} <span aria-hidden="true">+</span></summary><div><p>{t(project.role)}</p><ul>{project.highlights.map((highlight) => <li key={highlight}>{t(highlight)}</li>)}</ul></div></details>
            </article>)}</div>
          </div>
        </section>

        <section className={`${styles.container} ${styles.section}`} aria-labelledby="process-title">
          <div className={styles.sectionHeading}><p className={styles.eyebrow}>{t("03 / 진행 방식")}</p><div><h2 id="process-title">{t("작게 시작하고, 끝까지 연결합니다")}</h2><p>{t("필요한 기술보다 먼저, 해결할 문제를 정의합니다.")}</p></div></div>
          <ol className={styles.process}>{process.map((item) => <li key={item.step}><span>{item.step}</span><h3>{t(item.title)}</h3><p>{t(item.description)}</p></li>)}</ol>
        </section>

        <section id="about" className={`${styles.container} ${styles.about}`} aria-labelledby="about-title">
          <div><p className={styles.eyebrow}>{t("04 / 엑셈플러 소개")}</p><p className={styles.aboutStatement}>{t("문제 정의부터")}<br /><span>{t("운영까지")}</span></p></div>
          <div className={styles.aboutCopy}><h2 id="about-title">{t("가능성을 실제 쓰임으로")}</h2><p>{t("엑셈플러는 AI를 업무와 제품에 연결하는 개발 스튜디오입니다. AI 에이전트, 데이터 파이프라인, 백엔드 개발 경험을 바탕으로 기획부터 구현, 운영까지 함께합니다.")}</p><p>{t("대표 이현준이 문제를 이해하는 단계부터 직접 참여합니다. 현장의 제약을 고려하고, 사용자가 계속 쓸 수 있는 형태로 완성하는 것을 중요하게 생각합니다.")}</p><a className={styles.textLink} href="/portfolio">{t("대표자 포트폴리오")} <ArrowIcon /></a></div>
        </section>

        <section id="contact" className={styles.contact} aria-labelledby="contact-title"><div className={`${styles.container} ${styles.contactInner}`}><div><p className={styles.eyebrow}>{t("프로젝트 문의")}</p><h2 id="contact-title">{t("어떤 일을")}<br />{t("바꾸고 싶으신가요?")}</h2><p>{t("반복되는 업무, 활용하지 못한 데이터, 만들고 싶은 서비스.")}<br />{t("정리되지 않은 아이디어부터 이야기해 주세요.")}</p></div><div className={styles.contactAction}><a className={styles.contactButton} href={emailLink}>{t("이메일로 문의")} <ArrowIcon /></a><a className={styles.contactEmail} href={`mailto:${company.email}`}>{company.email}</a><p>{t("현재 업무와 해결할 문제를 알려주세요.")}<br />{t("희망 일정이 있다면 함께 적어주세요.")}</p><CopyCompanyEmail email={company.email} language={language} /></div></div></section>
      </main>
      <footer className={styles.footer}><div className={styles.container}><div className={styles.footerTop}><a href="#top" className={styles.wordmark}>exampler<span className={styles.brandDot}>.</span></a><span>{t("문서와 운영 업무를 연결하는 AI")}</span><a className={styles.backTop} href="#top">{t("맨 위로")} <span aria-hidden="true">↑</span></a></div><div className={styles.footerBottom}><address><p>{t("운영:")} {t(company.legalName)} <span>·</span>{t("대표")} {t(company.representative)} <span>·</span>{t("사업자등록번호")} {company.registration}</p><p>{t(company.address)}</p><a href={`mailto:${company.email}`}>{company.email}</a></address><p>© {new Date().getFullYear()} exampler</p></div></div></footer>
    </div>
  );
}
