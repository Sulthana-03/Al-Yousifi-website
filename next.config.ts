import type { NextConfig } from "next";

// Addresses from the old website, sent to their new pages.
const moved = [
  ["/index.html", "/"],
  ["/about.html", "/about"],
  ["/Services.html", "/services"],
  ["/Projects.html", "/projects"],
  ["/Clients.html", "/clients"],
  ["/News.html", "/news"],
  ["/Contact.html", "/contact"],
  ["/Bolted_Shelving_System.html", "/products/shelving-systems/bolted-shelving"],
];

const nextConfig: NextConfig = {
  async redirects() {
    return [
      ...moved.map(([source, destination]) => ({ source, destination, permanent: true })),
      // Certificates are now a part of the About page.
      { source: "/about/certificates", destination: "/about#certificates", permanent: true },
    ];
  },
};

export default nextConfig;
