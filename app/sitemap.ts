import type { MetadataRoute } from "next";
import { categories, posts } from "../content/blog";
import { allProducts, groups } from "../content/products";
import { industries } from "../content/industries";
import { services } from "../content/services";
import { projects, siteUrl } from "../content/site";
import { isLive } from "../lib/live";

export const dynamic = "force-static";

// Every public page, for search engines. New blog articles appear here by themselves.
export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/about", "/certificates", "/products", "/industries", "/services", "/projects", "/clients", "/contact", "/request-a-quote", "/blog", "/privacy"];
  return ([
    ...pages.map((path) => ({ url: `${siteUrl}${path}`, priority: path === "" ? 1 : 0.7 })),
    ...groups.map((g) => ({ url: `${siteUrl}/products/${g.slug}`, priority: 0.6 })),
    ...industries.map((i) => ({ url: `${siteUrl}/industries/${i.slug}`, priority: 0.6 })),
    ...services.map((s) => ({ url: `${siteUrl}/services/${s.slug}`, priority: 0.6 })),
    ...projects.filter((p) => p.photo).map((p) => ({ url: `${siteUrl}/projects/${p.slug}`, priority: 0.5 })),
    ...allProducts.map((p) => ({ url: `${siteUrl}/products/${p.group.slug}/${p.slug}`, priority: 0.6 })),
    ...categories.map((c) => ({ url: `${siteUrl}/blog/category/${c.slug}`, priority: 0.5 })),
    ...posts.map((p) => ({ url: `${siteUrl}/blog/${p.slug}`, ...(p.date && { lastModified: p.date }), priority: 0.6 })),
  ]).filter((entry) => isLive(entry.url.slice(siteUrl.length) || "/"));
}
