import type { NextConfig } from "next";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  {
    key: "Content-Security-Policy",
    // React dev mode needs eval(); production never uses it.
    value: `default-src 'self'; script-src 'self' 'unsafe-inline'${process.env.NODE_ENV === "development" ? " 'unsafe-eval'" : ""}; style-src 'self' 'unsafe-inline'; img-src 'self' data:; media-src 'self'; frame-src https://www.youtube-nocookie.com; font-src 'self'; frame-ancestors 'none'`,
  },
];

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/",
        destination: "/es",
        permanent: true,
      },
      { source: "/news", destination: "/es/news", permanent: true },
      { source: "/expertise", destination: "/es/expertise", permanent: true },
      // Short link for Jorge's job applications; temporary so the target can move.
      { source: "/jorge-valverde", destination: "/en/jorge-valverde", permanent: false },
    ];
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
