import type { Metadata } from "next";
import { JetBrains_Mono } from "next/font/google";
import { Navigation } from "../components/Navigation";
import { LanguageProvider } from "../components/LanguageProvider";

const jetbrainsMono = JetBrains_Mono({ variable: "--font-jetbrains-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "이현준 | Product Engineer",
  description:
    "기획부터 배포까지, LLM 기반 프로덕트를 직접 설계하고 운영하는 Product Engineer입니다.",
  metadataBase: new URL("https://juniverse.pro"),
  openGraph: {
    title: "이현준 | Product Engineer",
    description:
      "기획부터 배포까지, LLM 기반 프로덕트를 직접 설계하고 운영하는 Product Engineer입니다.",
    url: "https://juniverse.pro/portfolio",
    siteName: "이현준 Portfolio",
    locale: "ko_KR",
    type: "website",
    images: [
      {
        url: "/profile-hero.jpeg",
        width: 4032,
        height: 3024,
        alt: "이현준",
      },
    ],
  },
  twitter: {
    card: "summary",
    title: "이현준 | Product Engineer",
    description:
      "기획부터 배포까지, LLM 기반 프로덕트를 직접 설계하고 운영하는 Product Engineer입니다.",
    images: ["/profile-hero.jpeg"],
  },
  robots: { index: true, follow: true },
};

export default function PortfolioLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <LanguageProvider>
      <div className={jetbrainsMono.variable}>
        <Navigation />
        {children}
      </div>
    </LanguageProvider>
  );
}
