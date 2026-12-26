/* The pages that are shown for now. Every other page still exists and still builds, but it cannot be opened:
   clicking a link to it does nothing, and typing its address sends the visitor to the home page.
   To show a page again, add its address here: a plain path such as "/contact", or a pattern where * stands for one part,
   such as "/blog/*". */
export const livePages = ["/", "/about", "/products", "/products/*", "/products/*/*", "/industries", "/industries/*"];

const matches = (pattern: string, path: string) => {
  const p = pattern.split("/");
  const s = path.split("/");
  return p.length === s.length && p.every((part, i) => part === "*" || part === s[i]);
};

export function isLive(pathname: string) {
  if (/\.\w+$/.test(pathname)) return true; // files such as images
  const path = pathname.split(/[?#]/)[0].replace(/\/$/, "") || "/";
  return livePages.some((pattern) => matches(pattern, path));
}
