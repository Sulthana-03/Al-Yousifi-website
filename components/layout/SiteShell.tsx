"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { AppShell } from "@astryxdesign/core/AppShell";
import { Button } from "@astryxdesign/core/Button";
import {
  TopNav,
  TopNavHeading,
  TopNavItem,
  TopNavMegaMenu,
  TopNavMegaMenuItem,
} from "@astryxdesign/core/TopNav";
import { groups } from "../../content/products";
import logo from "../../public/brand/logo.png";
import { SiteFooter } from "./SiteFooter";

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
      topNav={
        <TopNav
          label="Main"
          heading={
            <TopNavHeading
              headingHref="/"
              logoLabel="Al-Yousifi home"
              logo={<Image src={logo} alt="" priority style={{ width: "auto", height: 64 }} />}
            />
          }
          startContent={
            <>
              <TopNavMegaMenu
                label="Products"
                items={groups.map((group) => (
                  <TopNavMegaMenuItem
                    key={group.slug}
                    title={group.name}
                    description={group.products.map((p) => p.name).join(", ")}
                    icon={group.photo ? <Image src={group.photo} alt="" width={72} height={72} /> : undefined}
                    href={`/products/${group.slug}`}
                  />
                ))}
              />
              <TopNavItem label="About" href="/about" isSelected={path === "/about"} />
              {links.map(([label, href]) => (
                <TopNavItem key={href} label={label} href={href} isSelected={path === href} />
              ))}
            </>
          }
          endContent={<Button label="Request a quote" variant="primary" href="/request-a-quote" />}
        />
      }
    >
      {children}
      <SiteFooter />
    </AppShell>
  );
}
