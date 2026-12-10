import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "exampler — 기업의 문서와 운영 업무를 AI로 연결합니다",
  description:
    "엑셈플러는 AI 에이전트, 업무 자동화, 데이터 파이프라인을 설계하고 구현하는 AX 개발 스튜디오입니다.",
  openGraph: {
    title: "exampler — 기업의 문서와 운영 업무를 AI로 연결합니다",
    description:
      "AI를 실제 업무에 연결합니다. AI 에이전트부터 데이터 파이프라인, 웹·앱 개발까지.",
    siteName: "exampler · 엑셈플러",
    locale: "ko_KR",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "exampler — 기업의 문서와 운영 업무를 AI로 연결합니다",
    description:
      "AI 에이전트, 업무 자동화, 데이터 파이프라인을 설계하고 구현하는 AX 개발 스튜디오.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ko"
      className={`${plusJakartaSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {children}
      </body>
    </html>
  );
}
