import type { Metadata } from "next";

const suffix = "Al-Yousifi Storage Systems";
const defaultImage = "/images/photos/forklift-aisle.webp";

/* One place that builds a page's search and sharing details, so every page has a title,
   a description, its own address (canonical) and a share card. */
export function pageMeta({ title, description, path, image = defaultImage }: { title: string; description: string; path: string; image?: string }): Metadata {
  const full = `${title} | ${suffix}`;
  return {
    title: full,
    description,
    alternates: { canonical: path },
    openGraph: { title: full, description, url: path, type: "website", siteName: suffix, locale: "en_GB", images: [image] },
    twitter: { card: "summary_large_image", title: full, description, images: [image] },
  };
}
