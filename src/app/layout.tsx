import type { Metadata } from "next";
import { Inter, Poppins, Roboto } from "next/font/google";
import "./globals.css";
import AnalyticsProvider from "@/components/AnalyticsProvider";
import { FAQ_ITEMS } from "@/lib/faq";

const SITE_URL = "https://tarun-r-s-portfolio.vercel.app";
const TITLE =
  "Tarun R S | Software Engineer · 2 Yrs Exp | AI Agents & Full-Stack";
const DESCRIPTION =
  "Tarun R S — Software Engineer with 2 years of experience at Prodoc AI. I build production AI agents, MCP tool servers, full-stack web and Flutter mobile apps.";
const PROFILE_IMAGE = "/images/landing-page/profile-image.jpg";
const OG_IMAGE = "/og-image.png";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  applicationName: "Tarun R S Portfolio",
  category: "technology",
  alternates: { canonical: "/" },
  authors: [{ name: "Tarun R S", url: SITE_URL }],
  creator: "Tarun R S",
  keywords: [
    "AI agents",
    "multi-agent systems",
    "RAG",
    "MCP",
    "LLM",
    "full-stack developer",
    "Flutter",
    "Software Engineer",
    "Bangalore",
    "Prodoc AI",
  ],
  openGraph: {
    type: "profile",
    title: TITLE,
    description: DESCRIPTION,
    url: "/",
    siteName: "Tarun R S",
    locale: "en_IN",
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: "Tarun R S — Software Engineer · 2 Years Exp · AI Agents & Full-Stack",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [
      {
        url: OG_IMAGE,
        alt: "Tarun R S — Software Engineer · 2 Years Exp · AI Agents & Full-Stack",
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: "Tarun R S",
      url: SITE_URL,
      image: `${SITE_URL}${PROFILE_IMAGE}`,
      jobTitle: "Software Engineer",
      description: DESCRIPTION,
      email: "mailto:tarun.rs82004@gmail.com",
      worksFor: { "@type": "Organization", name: "Prodoc AI" },
      alumniOf: [
        { "@type": "CollegeOrUniversity", name: "Global Academy of Technology" },
        {
          "@type": "CollegeOrUniversity",
          name: "Indian Institute of Technology Ropar",
        },
      ],
      address: {
        "@type": "PostalAddress",
        addressLocality: "Bengaluru",
        addressRegion: "Karnataka",
        addressCountry: "IN",
      },
      mainEntityOfPage: { "@id": `${SITE_URL}/#profilepage` },
      sameAs: [
        "https://www.linkedin.com/in/tarun-rs/",
        "https://github.com/tarun824",
      ],
      knowsAbout: [
        "multi-agent systems",
        "retrieval-augmented generation",
        "vector search",
        "Model Context Protocol",
        "LLM orchestration",
        "function calling",
        "LLM evaluation",
        "Flutter",
        "Kotlin",
        "Node.js",
        "Python",
        "TypeScript",
        "React",
        "microservices",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "Tarun R S",
      description: DESCRIPTION,
      inLanguage: "en-IN",
      publisher: { "@id": `${SITE_URL}/#person` },
    },
    {
      "@type": "ProfilePage",
      "@id": `${SITE_URL}/#profilepage`,
      url: SITE_URL,
      name: TITLE,
      description: DESCRIPTION,
      inLanguage: "en-IN",
      isPartOf: { "@id": `${SITE_URL}/#website` },
      mainEntity: { "@id": `${SITE_URL}/#person` },
    },
    {
      "@type": "ItemList",
      "@id": `${SITE_URL}/#projects`,
      name: "Projects by Tarun R S",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          item: {
            "@type": "SoftwareSourceCode",
            name: "School Information Multi-Agent System",
            description:
              "Multi-agent system with a central router agent using LangChain and GPT-4o-mini, specialized student agent, and custom Python tools for structured school data retrieval.",
            keywords: "Python, LangChain, OpenAI, Agents",
            programmingLanguage: "Python",
            url: "https://github.com/tarun824/School-Agents",
            codeRepository: "https://github.com/tarun824/School-Agents",
            creator: { "@id": `${SITE_URL}/#person` },
          },
        },
        {
          "@type": "ListItem",
          position: 2,
          item: {
            "@type": "SoftwareSourceCode",
            name: "Escrow System",
            description:
              "Secure Node.js and TypeScript backend with JWT auth, Redis caching, MongoDB, BullMQ-powered wallet and escrow workflows, Zod validation, and Prometheus/Grafana monitoring.",
            keywords: "Node.js, TypeScript, MongoDB, Redis, Grafana",
            programmingLanguage: "TypeScript",
            creator: { "@id": `${SITE_URL}/#person` },
          },
        },
        {
          "@type": "ListItem",
          position: 3,
          item: {
            "@type": "SoftwareSourceCode",
            name: "Intelligent Context-Aware Chatbot",
            description:
              "AI chatbot powered by Ollama and Llama 3.2 with local retrieval-augmented generation and context-aware responses.",
            keywords: "Python, Flask, React, Ollama, Llama 3.2, RAG",
            programmingLanguage: "Python",
            creator: { "@id": `${SITE_URL}/#person` },
          },
        },
        {
          "@type": "ListItem",
          position: 4,
          item: {
            "@type": "SoftwareSourceCode",
            name: "Shopin App",
            description:
              "Flutter shopping app with clean architecture, localization, secure storage, group carts, orders, coupons, and coins.",
            keywords: "Flutter, Dart, Firestore, Mobile",
            programmingLanguage: "Dart",
            url: "https://github.com/tarun824/Shopin_buyer_app",
            codeRepository: "https://github.com/tarun824/Shopin_buyer_app",
            creator: { "@id": `${SITE_URL}/#person` },
          },
        },
      ],
    },
    {
      "@type": "FAQPage",
      "@id": `${SITE_URL}/#faq`,
      isPartOf: { "@id": `${SITE_URL}/#website` },
      mainEntity: FAQ_ITEMS.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    },
  ],
};

const roboto = Roboto({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-roboto",
});
const poppins = Poppins({
  weight: ["400", "600"],
  subsets: ["latin"],
  variable: "--font-poppins",
});
const interSans = Inter({
  variable: "--font-inter-sans",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${roboto.className} ${poppins.variable} ${interSans.variable} antialiased`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
        <AnalyticsProvider />
        {children}
      </body>
    </html>
  );
}
