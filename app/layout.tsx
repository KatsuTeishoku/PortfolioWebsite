import type { Metadata } from "next";
import Script from "next/script";
import { Outfit, Syne } from "next/font/google";
import { SiteChrome } from "@/components/SiteChrome";
import { VantaBackground } from "@/components/VantaBackground";
import { site } from "@/content/site";
import "./globals.css";

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-syne",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

const description =
  "Jhaycee Anthony P. Acain builds embedded firmware, real-time browser instruments, and workflow automation. AI Automation Engineer, Full-Stack Developer, and MS Computer Engineering candidate at the University of San Carlos.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: `${site.name} — ${site.role}`,
  description,
  openGraph: {
    type: "website",
    url: "/",
    title: `${site.name} — ${site.role}`,
    description,
    images: [
      {
        url: "/projects/lab-in-a-box.png",
        width: 1557,
        height: 1311,
        alt: "Lab in A Box trainer kit connected to the LABSoft v2 browser oscilloscope",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — ${site.role}`,
    description,
    images: ["/projects/lab-in-a-box.png"],
  },
};

const themeInit = `(function(){try{var t=localStorage.getItem('theme');if(t!=='light'&&t!=='dark')t='dark';var r=document.documentElement;r.classList.remove('light','dark');r.classList.add(t);r.style.colorScheme=t;}catch(e){document.documentElement.classList.add('dark');document.documentElement.style.colorScheme='dark';}})();`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${syne.variable} ${outfit.variable} dark h-full antialiased`}
    >
      <body className="relative min-h-full font-sans text-foreground">
        <Script id="theme-init" strategy="beforeInteractive">
          {themeInit}
        </Script>
        <VantaBackground />
        <div className="relative z-10">
          <a href="#content" className="skip-link">
            Skip to content
          </a>
          <SiteChrome>{children}</SiteChrome>
        </div>
      </body>
    </html>
  );
}
