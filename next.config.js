/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "floridaimmobilienkauf.de" },
      { protocol: "https", hostname: "g.tlcdn.com" },
      { protocol: "https", hostname: "galaxy-prod.tlcdn.com" },
    ],
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          { key: "X-Content-Type-Options", value: "nosniff" },
        ],
      },
    ];
  },
  async redirects() {
    return [
      {
        source: "/objekte",
        destination: "https://floridaimmobilienkauf.de/objekte",
        permanent: true,
      },
      {
        source: "/objekte/:slug",
        destination: "https://floridaimmobilienkauf.de/objekte/:slug",
        permanent: true,
      },
      // Junk URLs from earlier editions (Google Search Console, Dec 3,
      // 2026: 12 pages 404ing). The /immobilien/* pages were property
      // listings, so they go to the listings on kauf.de (same pattern
      // as /objekte above); the /markt/<city> reports go to the
      // matching /regionen/<city> page; the rest go to the closest hub.
      {
        source: "/immobilien",
        destination: "https://floridaimmobilienkauf.de/objekte",
        permanent: true,
      },
      {
        source: "/immobilien/strandimmobilien",
        destination: "https://floridaimmobilienkauf.de/objekte",
        permanent: true,
      },
      {
        source: "/immobilien/wassergrundstuecke",
        destination: "https://floridaimmobilienkauf.de/objekte",
        permanent: true,
      },
      {
        source: "/immobilien/condos",
        destination: "https://floridaimmobilienkauf.de/objekte",
        permanent: true,
      },
      {
        source: "/immobilien/villen",
        destination: "https://floridaimmobilienkauf.de/objekte",
        permanent: true,
      },
      {
        source: "/immobilien/investitionsobjekte",
        destination: "https://floridaimmobilienkauf.de/objekte",
        permanent: true,
      },
      {
        source: "/markt/naples",
        destination: "/regionen/naples",
        permanent: true,
      },
      {
        source: "/markt/marco-island",
        destination: "/regionen/marco-island",
        permanent: true,
      },
      {
        source: "/markt/bonita-springs",
        destination: "/regionen/bonita-springs",
        permanent: true,
      },
      {
        source: "/markt/estero",
        destination: "/regionen/estero",
        permanent: true,
      },
      {
        source: "/markt/investition",
        destination: "/markt",
        permanent: true,
      },
      {
        source: "/regionen/fort-myers-beach",
        destination: "/regionen",
        permanent: true,
      },
      // Natural German URL for the market report (Dec 14, 2026 link
      // audit: only broken destination of 443 checked). The report
      // lives at /markt; nothing links to /marktbericht, so this
      // only catches typed/guessed URLs.
      {
        source: "/marktbericht",
        destination: "/markt",
        statusCode: 301,
      },
    ];
  },
};

module.exports = nextConfig;
