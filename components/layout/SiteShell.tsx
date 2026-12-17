"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { AppShell } from "@astryxdesign/core/AppShell";
import { Button } from "@astryxdesign/core/Button";
import {
  TopNav,
  TopNavHeading,
  TopNavItem,
} from "@astryxdesign/core/TopNav";
import logo from "../../public/images/brand/logo.webp";
import { BackToTop } from "./BackToTop";
import { HomeOnly } from "./HomeOnly";
import { LogoToTop } from "./LogoToTop";
import { SiteFooter } from "./SiteFooter";
import { SocialLinks } from "./SocialLinks";

const links = [
  ["Services", "/services"],
  ["Projects", "/projects"],
  ["Clients", "/clients"],
  ["News", "/news"],
  ["Contact", "/contact"],
];

export function SiteShell({ children }: { children: React.ReactNode }) {
  const path = usePathname();

  return (
    <AppShell
      height="auto"
      variant="surface"
      // Below 1024px the menu icon takes the links' place, so the logo keeps its size.
      mobileNav={{ breakpoint: "lg" }}
      topNav={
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
              <TopNavItem label="About" href="/about" isSelected={path === "/about"} />
              <TopNavItem label="Products" href="/products" isSelected={path.startsWith("/products")} />
              {links.map(([label, href]) => (
                <TopNavItem key={href} label={label} href={href} isSelected={path === href} />
              ))}
              <SocialLinks className="in-menu" />
            </>
          }
          endContent={<Button label="Request a quote" variant="primary" href="/request-a-quote" />}
        />
      }
    >
      {children}
      <SiteFooter />
      <BackToTop />
      <HomeOnly />
      <LogoToTop />
    </AppShell>
  );
}
