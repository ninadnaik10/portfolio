import { DISCOVERY_LINK, POLICY, SITE } from "@/lib/seo";

const catalog = {
  specVersion: "1.0",
  host: {
    displayName: "Ninad Naik",
    identifier: `${SITE}/`,
  },
  entries: [
    {
      identifier: "urn:air:ninadnaik.me:profile:index",
      displayName: "Ninad Naik public profile",
      type: "text/plain",
      url: `${SITE}/llms.txt`,
      description:
        "Concise public profile, projects, writing, and links. Markdown served as plain text.",
      representativeQueries: [
        "What does Ninad Naik work on?",
        "What projects has Ninad Naik built?",
      ],
    },
    {
      identifier: "urn:air:ninadnaik.me:profile:full",
      displayName: "Ninad Naik full profile",
      type: "text/plain",
      url: `${SITE}/llms-full.txt`,
      description:
        "Complete career history, technical skills, projects, and references. Markdown served as plain text.",
      representativeQueries: [
        "Summarize Ninad Naik's engineering background.",
        "List Ninad Naik's open-source contributions and projects.",
      ],
    },
  ],
};

function respond(request: Request) {
  return new Response(
    request.method === "HEAD" ? null : JSON.stringify(catalog),
    {
      headers: {
        "Access-Control-Allow-Origin": "*",
        "Cache-Control": "public, max-age=300",
        "Content-Type": "application/json; charset=utf-8",
        "Content-Signal": POLICY,
        Link: DISCOVERY_LINK,
        "X-Content-Type-Options": "nosniff",
      },
    },
  );
}

export function GET(request: Request) {
  return respond(request);
}

export function HEAD(request: Request) {
  return respond(request);
}
