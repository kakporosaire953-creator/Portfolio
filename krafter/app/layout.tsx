import type { Metadata, Viewport } from "next";
// MANROPE — one voice for the whole site: display, titles, navigation, body and
// buttons. Variable, so the scale can move in real 400/500/600/700/800 steps
// instead of synthesising weights it never had.
import "@fontsource-variable/manrope";
// IBM PLEX MONO — indices, technical labels, metadata, dates and small uppercase
// annotations only. Never a paragraph. Static files at the three weights the
// design actually uses.
import "@fontsource/ibm-plex-mono/400.css";
import "@fontsource/ibm-plex-mono/500.css";
import "@fontsource/ibm-plex-mono/600.css";
import "./globals.css";
import "./styles/chrome.css";
import "./styles/pages.css";
import "./styles/glass.css";
import "./styles/accents.css";
import "./styles/intro.css";
import "./styles/competencies.css";
import "./styles/motion.css";

import { Providers } from "@/components/layout/Providers";
import { SkipLink } from "@/components/layout/SkipLink";
import { SiteHeader } from "@/components/navigation/SiteHeader";
import { VerticalRail } from "@/components/navigation/VerticalRail";
import { Footer } from "@/components/layout/Footer";
import { Assistant } from "@/components/assistant/Assistant";
import { Intro } from "@/components/layout/Intro";
import { ScrollReveals } from "@/components/motion/ScrollReveals";
import { PortalReveal } from "@/components/motion/PortalReveal";
import { CursorFollower } from "@/components/motion/CursorFollower";
import { GlassSheen } from "@/components/motion/GlassSheen";
import { profile } from "@/data/profile";
import { BASE_PATH, asset } from "@/lib/utils/asset";
import {
  SITE_DESCRIPTION,
  SITE_TITLE,
  GOOGLE_SITE_VERIFICATION,
  OG_IMAGE,
  siteGraph,
  sitePage,
  SITE_URL,
} from "@/lib/seo";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    template: "%s",
  },
  description: SITE_DESCRIPTION,
  applicationName: "THE KRAFTER",
  authors: [{ name: profile.fullName, url: profile.github }],
  creator: profile.fullName,
  publisher: profile.fullName,
  keywords: [
    "Rosaire Kakpo",
    "THE KRAFTER",
    "développeur frontend Bénin",
    "développeur React Bénin",
    "développeur Next.js Bénin",
    "UI/UX designer Bénin",
    "designer d'interface Cotonou",
    "creative developer Bénin",
    "portfolio développeur Bénin",
    "frontend developer Africa",
  ],
  alternates: { canonical: sitePage("/") },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    alternateLocale: ["en_US"],
    url: sitePage("/"),
    siteName: "THE KRAFTER",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [
      {
        url: OG_IMAGE.url,
        width: OG_IMAGE.width,
        height: OG_IMAGE.height,
        alt: OG_IMAGE.alt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [OG_IMAGE.url],
  },
  robots: {
    index: true,
    follow: true,
    "max-image-preview": "large",
    "max-snippet": -1,
    "max-video-preview": -1,
  },
  icons: {
    icon: [
      { url: asset("/favicon.ico"), sizes: "any" },
      { url: asset("/icon-192.png"), type: "image/png", sizes: "192x192" },
      { url: asset("/icon-512.png"), type: "image/png", sizes: "512x512" },
    ],
    shortcut: asset("/favicon.ico"),
    apple: asset("/apple-icon.png"),
  },
  category: "design",
  // Stated once, in <head>, for crawlers that read it rather than infer it.
  other: {
    "content-language": "fr, en",
  },
  // Ownership proof for Google Search Console, URL-prefix property. Next emits
  // exactly one <meta name="google-site-verification"> from this field, on every
  // page; removing it would make Google ask for the proof again.
  verification: {
    google: GOOGLE_SITE_VERIFICATION,
  },
  manifest: "/manifest.webmanifest",
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  // One colour, always: the interface opens light, so the browser chrome does too.
  themeColor: "#FAF8F3",
};

/** Applies the stored theme + language before first paint (no flash). */
const bootScript = `(function(){try{
var d=document.documentElement;
/* The site opens in light mode, always: dark is a choice the visitor makes,
   never something inherited from the operating system. */
var t=localStorage.getItem('krafter:theme');
if(t!=='light'&&t!=='dark'){t='light';}
d.dataset.theme=t;d.style.colorScheme=t;
var l=localStorage.getItem('krafter:lang');
if(l!=='fr'&&l!=='en'){l='fr';}
d.lang=l;d.dataset.lang=l;
/* The opening scene belongs to the front door, once per session. Any other
   route, a returning visit or reduced motion gets the page straight away.
   Decided here, before the first paint, so nothing flashes. */
var root=(document.documentElement.getAttribute('data-base')||'');
var path=location.pathname.replace(/index\.html$/,'');
var home=(path===root+'/'||path===root||path==='/'||path==='');
/* It used to be once per session, guarded by sessionStorage. That meant the
   scene was visible exactly once and never again for the rest of the visit —
   from the second page load onward there was nothing, which reads as "the
   loading screen is broken" rather than as restraint. It now plays on every
   full load of the homepage, and only there: a client-side navigation does not
   remount the layout, so following a link back to / never replays it. */
var noMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if(!home||noMotion){
  d.classList.add('intro-off');
  d.classList.remove('js-mask-pending');
}else{
  d.classList.add('js-mask-pending');
  /* Suspended before the first paint, not after hydration: the hero holds its
     entrance behind the opening scene from the very first frame. Hero removes
     it when the timeline actually plays. */
  d.classList.add('intro-hold');
  /* The hero stays suspended (intro-hold) until its entrance actually plays,
     which Hero does on the krafter:intro-done event. These two timers are the
     guarantee that a failed chunk can never leave the first screen blank. */
  setTimeout(function(){d.classList.remove('js-mask-pending');},1400);
  setTimeout(function(){d.classList.remove('no-scroll');d.classList.remove('intro-hold');d.classList.remove('intro-active');},2900);
}
}catch(e){document.documentElement.dataset.theme='light';document.documentElement.classList.remove('js-mask-pending');}})();`;

const graphJsonLd = siteGraph();


export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" data-theme="light" data-base={BASE_PATH} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(graphJsonLd) }}
        />
      </head>
      <body id="top">
        <Providers>
          <SkipLink />
          <Intro />
          <SiteHeader />
          <VerticalRail />
          <main id="main" className="page-main" tabIndex={-1}>
            {children}
          </main>
          <Footer />
          <Assistant />
          <ScrollReveals />
          <PortalReveal />
          <CursorFollower />
          <GlassSheen />
          <div className="atmosphere" aria-hidden="true" />
          <div className="noise" aria-hidden="true" />
        </Providers>
      </body>
    </html>
  );
}
