import type { NextConfig } from "next";

const discoveryHeaders = [
  {
    key: "Referrer-Policy",
    value: "strict-origin-when-cross-origin",
  },
  {
    key: "Strict-Transport-Security",
    value: "max-age=31536000; includeSubDomains",
  },
  {
    key: "X-Content-Type-Options",
    value: "nosniff",
  },
  {
    key: "X-Frame-Options",
    value: "DENY",
  },
  {
    key: "Link",
    value: '</llms.txt>; rel="describedby"; type="text/plain"',
  },
  {
    key: "Content-Signal",
    value: "ai-train=yes, search=yes, ai-input=yes",
  },
];

const nextConfig: NextConfig = {
  // Next's dev server serves /_next/* only to allowed origins, so opening the
  // dev URL from a phone on the LAN gets 403 on every chunk: the HTML renders
  // but React never hydrates, and anything interactive is silently dead.
  // Only affects `next dev`. `next start` has no such restriction.
  allowedDevOrigins: ["192.168.0.*", "localhost", "127.0.0.1"],
  async headers() {
    return [
      {
        source: "/:path*",
        headers: discoveryHeaders,
      },
      {
        source: "/llms.txt",
        headers: [
          { key: "Content-Type", value: "text/plain; charset=utf-8" },
        ],
      },
      {
        source: "/llms-full.txt",
        headers: [
          { key: "Content-Type", value: "text/plain; charset=utf-8" },
        ],
      },
      {
        source: "/.well-known/ai-catalog.json",
        headers: [
          {
            key: "Content-Type",
            value: "application/json; charset=utf-8",
          },
          { key: "Access-Control-Allow-Origin", value: "*" },
        ],
      },
      {
        source: "/.well-known/ard.json",
        headers: [
          {
            key: "Content-Type",
            value: "application/json; charset=utf-8",
          },
          { key: "Access-Control-Allow-Origin", value: "*" },
        ],
      },
    ];
  },
  async rewrites() {
    return [
      {
        source: "/.well-known/ard.json",
        destination: "/.well-known/ai-catalog.json",
      },
      {
        source: "/llm.txt",
        destination: "/llms.txt",
      },
    ];
  },
};

export default nextConfig;
