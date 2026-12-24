"use client";

import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef } from "react";
import { AppShell } from "@astryxdesign/core/AppShell";
import { Button } from "@astryxdesign/core/Button";
import {
  TopNav,
  TopNavHeading,
  TopNavItem,
} from "@astryxdesign/core/TopNav";
import { isLive } from "../../lib/live";
import logo from "../../public/images/brand/logo.webp";
import { BackToTop } from "./BackToTop";
import { KeepHyphens } from "./KeepHyphens";
import { LogoToTop } from "./LogoToTop";
import { ProductsMenu } from "./ProductsMenu";
import { SiteFooter } from "./SiteFooter";
import { SocialLinks } from "./SocialLinks";
import { TopStrip } from "./TopStrip";
import { WhatsAppButton } from "./WhatsAppButton";

const links = [
  ["Industries", "/industries"],
  ["Services", "/services"],
  ["Projects", "/projects"],
  ["Insights", "/blog"],
  ["Contact", "/contact"],
];

export function SiteShell({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  const router = useRouter();
  const live = isLive(path);

  // Opening a page from a link starts at the top. Reloading, or going back and forward, keeps the place you were at.
  const lastPath = useRef(path);
  const viaHistory = useRef(false);
  useEffect(() => {
    const mark = () => { viaHistory.current = true; };
    window.addEventListener("popstate", mark);
    return () => window.removeEventListener("popstate", mark);
  }, []);
  useEffect(() => {
    if (lastPath.current === path) return; // first load or reload: leave the scroll position alone
    lastPath.current = path;
    if (viaHistory.current) { viaHistory.current = false; return; }
    if (window.location.hash) return;
    const top = () => window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    top();
    const frame = window.requestAnimationFrame(top);
    return () => window.cancelAnimationFrame(frame);
  }, [path]);

  // Links to pages that are not shown do nothing; the address of one sends the visitor home.
  useEffect(() => {
    const block = (event: MouseEvent) => {
      const link = (event.target as Element).closest?.("a[href]") as HTMLAnchorElement | null;
      if (!link || link.target === "_blank") return;
      const url = new URL(link.href, window.location.href);
      if (url.origin === window.location.origin && !isLive(url.pathname)) {
        event.preventDefault();
        event.stopPropagation();
        return;
      }
      // A link to the page you are already on takes you to the top of it.
      const here = window.location;
      const plain = !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey && event.button === 0;
      if (plain && url.origin === here.origin && url.pathname === here.pathname && url.search === here.search && !url.hash) {
        event.preventDefault();
        event.stopPropagation();
        const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        window.scrollTo({ top: 0, behavior: still ? "instant" : "smooth" });
        // If something stops the smooth scroll part way, finish the job.
        window.setTimeout(() => { if (window.scrollY > 0) window.scrollTo({ top: 0, behavior: "instant" }); }, 900);
        window.dispatchEvent(new Event("site:close-menus"));
      }
    };
    document.addEventListener("click", block, true);
    return () => document.removeEventListener("click", block, true);
  }, []);
  useEffect(() => {
    if (!live) router.replace("/");
  }, [live, router]);

  return (
    <AppShell
      height="auto"
      variant="surface"
      // Below 1024px the menu icon takes the links' place, so the logo keeps its size.
      mobileNav={{ breakpoint: "lg" }}
      topNav={
        <>
        <TopStrip />
        <TopNav
          label="Main"
          heading={
            <TopNavHeading
              headingHref="/"
              logoLabel="Al-Yousifi home"
              logo={<Image src={logo} alt="" priority style={{ width: "auto", height: 66 }} />}
            />
          }
          startContent={
            <>
              <TopNavItem label="Home" href="/" isSelected={path === "/"} />
              <TopNavItem label="About Us" href="/about" isSelected={path === "/about" || path === "/certificates"} />
              <ProductsMenu />
              {links.map(([label, href]) => (
                <TopNavItem key={href} label={label} href={href} isSelected={path === href || path.startsWith(`${href}/`)} />
              ))}
              <SocialLinks className="in-menu" />
            </>
          }
          endContent={<Button label="Request a quote" variant="primary" href="/request-a-quote" />}
        />
        </>
      }
    >
      {live ? children : null}
      <SiteFooter />
      <WhatsAppButton />
      <BackToTop />
      <LogoToTop />
      <KeepHyphens />
    </AppShell>
  );
}
