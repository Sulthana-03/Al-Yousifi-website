import type { Metadata } from "next";
import { Geist, Jost } from "next/font/google";
import { PageLoader } from "../components/layout/PageLoader";
import { SiteShell } from "../components/layout/SiteShell";
import { Providers } from "./providers";
import "./globals.css";

const geist = Geist({ variable: "--font-geist", subsets: ["latin"] });
const jost = Jost({ variable: "--font-jost", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Al-Yousifi Storage Systems",
  description: "Racking and shelving, designed, supplied and installed in Kuwait.",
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
