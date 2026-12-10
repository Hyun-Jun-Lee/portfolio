import type { Metadata } from "next";
import CompanyHome from "../company/CompanyHome";

const title = "exampler — AI for documents and operations";
const description = "exampler is an AI transformation studio building AI agents, workflow automation, data pipelines, and web and mobile products.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, siteName: "exampler", locale: "en_US", type: "website" },
  twitter: { card: "summary", title, description },
};

export default function EnglishPage() {
  return <CompanyHome language="en" />;
}
