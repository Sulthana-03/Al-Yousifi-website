"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";

/*
 * Temporary: only the home page is open. Links to other pages do nothing and
 * a typed address goes back home. To open the site again, remove <HomeOnly />
 * from SiteShell and delete this file.
 */
export function HomeOnly() {
  const path = usePathname();
  const router = useRouter();

  useEffect(() => {
    if (path !== "/") router.replace("/");
  }, [path, router]);

  useEffect(() => {
    const block = (event: MouseEvent) => {
      const link = (event.target as Element).closest?.("a[href]");
      if (!(link instanceof HTMLAnchorElement)) return;
      // Phone and email links have another origin, so they keep working.
      if (link.origin === window.location.origin && link.pathname !== "/") event.preventDefault();
    };
    // On window, in the capture phase, so it runs before the router's own handler.
    window.addEventListener("click", block, true);
    window.addEventListener("auxclick", block, true);
    return () => {
      window.removeEventListener("click", block, true);
      window.removeEventListener("auxclick", block, true);
    };
  }, []);

  return null;
}
