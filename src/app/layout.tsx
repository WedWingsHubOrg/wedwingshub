import type { Metadata } from "next";
import { Cormorant_Garamond, Jost } from "next/font/google";
import type { ReactNode } from "react";
import { SiteNavigationHeader } from "@/components/layout/site-navigation-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { SmoothScrollProvider } from "@/components/layout/smooth-scroll-provider";
import { STUDIO_DESCRIPTION, STUDIO_NAME, STUDIO_TAGLINE } from "@/services/studio-profile-service";
import "@/styles/base-design-tokens-and-typography.css";
import "@/styles/site-header-and-footer.css";
import "@/styles/home-page-sections.css";
import "@/styles/gallery-and-lightbox.css";
import "@/styles/inner-pages.css";

const elegantSerifFont = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  style: ["normal", "italic"],
  variable: "--font-elegant-serif",
});

const cleanSansSerifFont = Jost({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-clean-sans-serif",
});

export const metadata: Metadata = {
  title: { default: `${STUDIO_NAME} — ${STUDIO_TAGLINE}`, template: `%s | ${STUDIO_NAME}` },
  description: STUDIO_DESCRIPTION,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${elegantSerifFont.variable} ${cleanSansSerifFont.variable}`}>
      <body>
        <SmoothScrollProvider>
          <SiteNavigationHeader />
          <main>{children}</main>
          <SiteFooter />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
