import { DISCOVERY_LINK, POLICY, SITE } from "@/lib/seo";

/**
 * Public resource index only. No callable MCP or A2A endpoints are advertised.
 */
function body(origin: string) {
  return JSON.stringify({
    name: "Ninad Naik",
    description:
      "Public profile resources. No callable A2A or MCP agents are advertised.",
    agents: [],
    resources: {
      profile: `${origin}/llms.txt`,
      fullProfile: `${origin}/llms-full.txt`,
      website: `${origin}/`,
      catalog: `${origin}/.well-known/ai-catalog.json`,
    },
  });
}

function respond(request: Request) {
  const origin = new URL(request.url).origin || SITE;
  return new Response(request.method === "HEAD" ? null : body(origin), {
    headers: {
      "Cache-Control": "public, max-age=300",
      "Content-Type": "application/json; charset=utf-8",
      "Content-Signal": POLICY,
      Link: DISCOVERY_LINK,
      "X-Content-Type-Options": "nosniff",
    },
  });
}

export function GET(request: Request) {
  return respond(request);
}

export function HEAD(request: Request) {
  return respond(request);
}

export function POST() {
  return methodNotAllowed();
}

export function PUT() {
  return methodNotAllowed();
}

export function DELETE() {
  return methodNotAllowed();
}

function methodNotAllowed() {
  return new Response("Method Not Allowed", {
    status: 405,
    headers: { Allow: "GET, HEAD" },
  });
}
