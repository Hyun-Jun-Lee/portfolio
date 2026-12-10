"use client";

import { useState } from "react";
import styles from "./company.module.css";
import type { CompanyLanguage } from "./i18n";

export function CopyCompanyEmail({ email, language }: { email: string; language: CompanyLanguage }) {
  const isEnglish = language === "en";
  const [status, setStatus] = useState("");
  const [copying, setCopying] = useState(false);

  async function copy() {
    setCopying(true);
    setStatus("");
    try {
      await navigator.clipboard.writeText(email);
      setStatus(isEnglish ? "Email address copied." : "이메일 주소를 복사했습니다");
    } catch {
      setStatus(isEnglish ? "Could not copy. Please select and copy the email address above." : "복사하지 못했습니다. 위 이메일 주소를 선택해 직접 복사해 주세요.");
    } finally {
      setCopying(false);
    }
  }

  return (
    <div className={styles.copyEmail}>
      <button type="button" onClick={copy} disabled={copying}>
        {isEnglish ? (copying ? "Copying…" : "Copy email address") : (copying ? "복사 중…" : "이메일 주소 복사")}
      </button>
      <p role="status" aria-live="polite">{status}</p>
    </div>
  );
}
