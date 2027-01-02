import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { Curtain } from "@/components/motion/curtain";
import { FocusIn } from "@/components/motion/focus-in";
import { Intro } from "@/components/motion/intro";
import { SmoothScroll } from "@/components/motion/smooth-scroll";
import { JsonLd } from "@/components/ui/json-ld";
import { company, siteUrl } from "@/content/site";
import { themeScript } from "@/lib/theme-script";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const space = Space_Grotesk({ subsets: ["latin"], variable: "--font-space" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains", preload: false });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: `${company.name} | ${company.category}`, template: `%s | ${company.name}` },
  description: company.description,
  applicationName: company.name,
  formatDetection: { telephone: false },
};
export const viewport: Viewport = {
  themeColor: [{ media: "(prefers-color-scheme: light)", color: "#F4F5F0" }, { media: "(prefers-color-scheme: dark)", color: "#0D1715" }],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="light" suppressHydrationWarning className={`${inter.variable} ${space.variable} ${mono.variable}`}>
      <head><script dangerouslySetInnerHTML={{ __html: themeScript }} /></head>
      <body>
        <a href="#main" className="fixed top-3 left-3 z-[60] -translate-y-24 rounded-full bg-foreground px-5 py-3 text-background transition-transform focus:translate-y-0">Skip to content</a>
        <Intro />
        <SmoothScroll />
        <Navbar />
        <div id="page" className="overflow-x-clip">
          <main id="main" tabIndex={-1} className="outline-none">{children}</main>
          <Footer />
        </div>
        <Curtain />
        <FocusIn />
        <JsonLd data={{
          "@context": "https://schema.org", "@type": "Organization", name: company.name, url: siteUrl, slogan: company.tagline,
          description: company.description, logo: `${siteUrl}/icon.svg`,
          ...(company.email ? { email: company.email } : {}), ...(company.phone ? { telephone: company.phone } : {}),
          ...(company.social.length ? { sameAs: company.social.map((s) => s.href) } : {}),
        }} />
      </body>
    </html>
  );
}
