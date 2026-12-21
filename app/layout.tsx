import type { Metadata } from "next";
import { Geist, Jost } from "next/font/google";
import { PageLoader } from "../components/layout/PageLoader";
import { SiteShell } from "../components/layout/SiteShell";
import { siteUrl } from "../content/site";
import { Providers } from "./providers";
import "./globals.css";

const geist = Geist({ variable: "--font-geist", subsets: ["latin"] });
const jost = Jost({ variable: "--font-jost", subsets: ["latin"] });

export const metadata: Metadata = {
  // Makes every page address and share picture in the page head a full web address.
  metadataBase: new URL(siteUrl),
  title: "Al-Yousifi Storage Systems",
  description: "Racking and shelving, designed, supplied and installed in Kuwait.",
  applicationName: "Al-Yousifi Storage Systems",
  openGraph: { siteName: "Al-Yousifi Storage Systems", locale: "en_GB", type: "website" },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geist.variable} ${jost.variable}`}>
      <body>
        <PageLoader />
        <Providers>
          <SiteShell>{children}</SiteShell>
        </Providers>
      </body>
    </html>
  );
}
