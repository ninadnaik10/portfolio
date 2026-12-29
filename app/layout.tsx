import type { Metadata } from "next";
import { JetBrains_Mono, Open_Sans } from "next/font/google";
import Script from "next/script";

import { Providers } from "@/app/providers";
import { MicrosoftClarity } from "@/components/clarity";
import { getContent } from "@/lib/content";
import {
  LFX_MENTEE,
  PAGE_DESCRIPTION,
  PAGE_TITLE,
  PERSON_ID,
  PROFILE_ID,
  SITE,
  WEBSITE_ID,
} from "@/lib/seo";

import "./globals.css";

const openSans = Open_Sans({
  variable: "--font-open-sans",
  subsets: ["latin"],
});

/** Section numbers, dates and small caps keep their monospace texture. */
const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

const GA_ID = "G-DXE20LWGMY";
const CLARITY_ID = "zzrqrxusy6";

const { about, profile, socials } = getContent();
const visibleDescription = about[0] ?? PAGE_DESCRIPTION;

const ogImage = {
  alt: `${profile.name} - ${profile.role}`,
  height: 630,
  url: "/opengraph-image.png",
  width: 1200,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  alternates: {
    canonical: SITE,
    types: { "text/plain": "/llms.txt" },
  },
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: SITE,
    siteName: profile.name,
    type: "profile",
    images: [ogImage],
  },
  twitter: {
    card: "summary_large_image",
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    images: [ogImage],
  },
  robots: { index: true, follow: true },
};

const sameAs = [
  ...socials.filter((item) => !item.url.startsWith("mailto:")).map((item) => item.url),
  LFX_MENTEE,
];

/**
 * Values here are also rendered on the page: name, role, location, email,
 * the opening summary, and the profile links.
 */
const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": PERSON_ID,
      name: profile.name,
      url: `${SITE}/`,
      jobTitle: profile.role,
      description: visibleDescription,
      email: profile.email,
      address: profile.location
        ? {
            "@type": "PostalAddress",
            addressLocality: "Mumbai",
            addressCountry: "India",
          }
        : undefined,
      sameAs,
    },
    {
      "@type": "WebSite",
      "@id": WEBSITE_ID,
      url: `${SITE}/`,
      name: profile.name,
      description: PAGE_DESCRIPTION,
      publisher: { "@id": PERSON_ID },
    },
    {
      "@type": "ProfilePage",
      "@id": PROFILE_ID,
      url: `${SITE}/`,
      name: PAGE_TITLE,
      mainEntity: { "@id": PERSON_ID },
    },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      className={`${openSans.variable} ${jetbrainsMono.variable} h-full antialiased`}
      lang="en"
      suppressHydrationWarning
    >
      <head>
        <link href="/llms.txt" rel="describedby" type="text/plain" />
      </head>
      <body className="bg-background text-foreground flex min-h-full flex-col">
        <script
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
          }}
          type="application/ld+json"
        />
        <Providers>{children}</Providers>
        <MicrosoftClarity projectId={CLARITY_ID} />

        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
          strategy="afterInteractive"
        />
        <Script id="gtag-init" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${GA_ID}');`}
        </Script>
      </body>
    </html>
  );
}
