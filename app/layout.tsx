import type { Metadata, Viewport } from "next";
import { Anybody, Hanken_Grotesk } from "next/font/google";
import { site } from "@/data/site";
import "./globals.css";

const display = Anybody({ variable: "--font-display", subsets: ["latin"] });
const body = Hanken_Grotesk({ variable: "--font-body", subsets: ["latin"] });

export const metadata: Metadata = {
  title: { default: `${site.name}, software developer`, template: `%s, ${site.name}` },
  description: site.intro,
};

export const viewport: Viewport = { themeColor: "#E0A48C" };

// Runs before first paint: the scroll-driven layout applies only when motion is
// welcome. Without it (or without JavaScript) the page is a plain stacked document.
const enableMotion = `if(!matchMedia("(prefers-reduced-motion: reduce)").matches)document.documentElement.dataset.live=""`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`} suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: enableMotion }} />
        {children}
      </body>
    </html>
  );
}
