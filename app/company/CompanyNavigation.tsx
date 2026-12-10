"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowIcon } from "./ArrowIcon";
import styles from "./company.module.css";
import type { CompanyLanguage } from "./i18n";

const links = [
  { href: "#services", label: "하는 일" },
  { href: "#work", label: "프로젝트" },
  { href: "#about", label: "소개" },
];

export function CompanyNavigation({ language }: { language: CompanyLanguage }) {
  const isEnglish = language === "en";
  const navigationLinks = isEnglish ? [
    { href: "#services", label: "Services" },
    { href: "#work", label: "Projects" },
    { href: "#about", label: "About" },
  ] : links;
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const previous = document.documentElement.lang;
    document.documentElement.lang = language;
    return () => { document.documentElement.lang = previous; };
  }, [language]);
  useEffect(() => {
    if (!open) return;
    const dismiss = (event: KeyboardEvent) => {
      if (event.key === "Escape") { setOpen(false); toggle.current?.focus(); }
    };
    window.addEventListener("keydown", dismiss);
    return () => window.removeEventListener("keydown", dismiss);
  }, [open]);

  return (
    <header className={styles.header}>
      <div className={`${styles.container} ${styles.headerInner}`}>
        <a className={styles.wordmark} href="#top" aria-label={isEnglish ? "exampler home" : "exampler 홈"} onClick={() => setOpen(false)}><span className={styles.brandMark} aria-hidden="true">e</span>exampler<span className={styles.brandDot}>.</span></a>
        <nav className={styles.desktopNav} aria-label={isEnglish ? "Main navigation" : "주 메뉴"}>{navigationLinks.map((link) => <a key={link.href} href={link.href}>{link.label}</a>)}</nav>
        <div className={styles.headerActions}>
          <a className={styles.navContact} href="#contact" onClick={() => setOpen(false)}>{isEnglish ? "Start a project" : "프로젝트 문의"} <ArrowIcon /></a>
          <nav className={styles.languageToggle} aria-label={isEnglish ? "Language" : "언어 선택"}>
            <Link href="/" hrefLang="ko" lang="ko" aria-label="한국어" aria-current={!isEnglish ? "page" : undefined} onClick={() => setOpen(false)}>KO</Link>
            <Link href="/en" hrefLang="en" lang="en" aria-label="English" aria-current={isEnglish ? "page" : undefined} onClick={() => setOpen(false)}>EN</Link>
          </nav>
          <button ref={toggle} type="button" className={styles.menuButton} aria-label={isEnglish ? (open ? "Close menu" : "Open menu") : (open ? "메뉴 닫기" : "메뉴 열기")} aria-expanded={open} aria-controls="company-menu" onClick={() => setOpen(!open)}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d={open ? "M6 6l12 12M6 18 18 6" : "M4 6h16M4 12h16M4 18h16"} /></svg></button>
        </div>
      </div>
      {open && <nav id="company-menu" className={styles.mobileNav} aria-label={isEnglish ? "Mobile navigation" : "모바일 메뉴"}>{[...navigationLinks, { href: "#contact", label: isEnglish ? "Start a project" : "프로젝트 문의" }].map((link) => <a key={link.href} href={link.href} onClick={() => setOpen(false)}>{link.label}<ArrowIcon /></a>)}</nav>}
    </header>
  );
}
