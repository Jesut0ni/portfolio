import type { Metadata } from "next";
import { Covered_By_Your_Grace, Inter, Poppins } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { profile } from "@/lib/content";
import "./globals.css";

const body = Inter({ subsets: ["latin"], variable: "--font-body", display: "swap" });
const display = Poppins({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-display",
  display: "swap",
});
const hand = Covered_By_Your_Grace({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-hand",
  display: "swap",
});

const title = `${profile.name}, Product Manager`;

export const metadata: Metadata = {
  metadataBase: new URL(profile.url),
  title: { default: title, template: `%s, ${profile.name}` },
  description: profile.description,
  openGraph: { siteName: profile.name, type: "website" },
  twitter: { card: "summary_large_image", creator: "@Jesut0ni" },
};

// Runs before the page paints, so a saved dark theme never flashes light.
const applyTheme = `try{if(localStorage.theme==="dark")document.documentElement.classList.add("dark")}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${body.variable} ${display.variable} ${hand.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: applyTheme }} />
      </head>
      <body>
        {/* Filters that give the pictures their torn-paper edges */}
        <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
          <filter id="cut" x="-5%" y="-5%" width="110%" height="110%">
            <feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="3" seed="4" />
            <feDisplacementMap in="SourceGraphic" scale="9" />
          </filter>
          <filter id="wax" x="-40%" y="-40%" width="180%" height="180%">
            <feTurbulence type="fractalNoise" baseFrequency=".35" numOctaves="2" seed="2" />
            <feDisplacementMap in="SourceGraphic" scale="6" />
          </filter>
        </svg>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
