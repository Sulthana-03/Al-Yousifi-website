import type { MetadataRoute } from "next";
import { categories, posts } from "../content/blog";
import { allProducts, groups } from "../content/products";
import { siteUrl } from "../content/site";

export const dynamic = "force-static";

// Every public page, for search engines. New blog articles appear here by themselves.
export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/about", "/products", "/services", "/projects", "/clients", "/contact", "/request-a-quote", "/blog"];
  return [
    ...pages.map((path) => ({ url: `${siteUrl}${path}`, priority: path === "" ? 1 : 0.7 })),
    ...groups.map((g) => ({ url: `${siteUrl}/products/${g.slug}`, priority: 0.6 })),
    ...allProducts.map((p) => ({ url: `${siteUrl}/products/${p.group.slug}/${p.slug}`, priority: 0.6 })),
    ...categories.map((c) => ({ url: `${siteUrl}/blog/category/${c.slug}`, priority: 0.5 })),
    ...posts.map((p) => ({ url: `${siteUrl}/blog/${p.slug}`, ...(p.date && { lastModified: p.date }), priority: 0.6 })),
  ];
}
