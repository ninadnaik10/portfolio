import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

import { DISCOVERY_LINK, POLICY } from "@/lib/seo";

function prefersMarkdown(accept = ""): boolean {
  return /text\/markdown/i.test(accept) && !/text\/html/i.test(accept);
}

/**
 * Markdown negotiation for agents that send Accept: text/markdown without
 * text/html. Browsers keep receiving HTML. /llm.txt is rewritten in
 * next.config.ts so this file stays limited to the homepage.
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (pathname !== "/" || !["GET", "HEAD"].includes(request.method)) {
    return NextResponse.next();
  }

  const accept = request.headers.get("accept") || "";
  if (prefersMarkdown(accept)) {
    const url = request.nextUrl.clone();
    url.pathname = "/llms-full.txt";
    const headers = new Headers(request.headers);
    headers.set("x-markdown-negotiate", "1");
    const response = NextResponse.rewrite(url, { request: { headers } });
    response.headers.set("Content-Location", "/llms-full.txt");
    response.headers.set("Content-Signal", POLICY);
    response.headers.set("Content-Type", "text/markdown; charset=utf-8");
    response.headers.set("Link", DISCOVERY_LINK);
    response.headers.set("Vary", "Accept");
    response.headers.set("CDN-Cache-Control", "no-store");
    return response;
  }

  const response = NextResponse.next();
  response.headers.set("Content-Signal", POLICY);
  response.headers.set("Link", DISCOVERY_LINK);
  response.headers.append("Vary", "Accept");
  return response;
}

export const config = {
  matcher: ["/"],
};
