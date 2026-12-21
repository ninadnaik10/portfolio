/**
 * Shared SEO and agent-discovery constants for ninadnaik.me.
 * Title and description lengths are checked by scripts/check-seo.mjs.
 */

export const SITE = "https://ninadnaik.me";
export const PERSON_ID = `${SITE}/#person`;
export const WEBSITE_ID = `${SITE}/#website`;
export const PROFILE_ID = `${SITE}/#profile`;

export const PAGE_TITLE =
  "Ninad Naik - Backend and AI Agent Engineer | Portfolio";
export const PAGE_DESCRIPTION =
  "Backend engineer in Mumbai building AI agent infrastructure, enterprise integrations, and Linux kernel patches. Open to backend and applied AI roles.";

export const POLICY = "ai-train=yes, search=yes, ai-input=yes";
export const DISCOVERY_LINK =
  '</llms.txt>; rel="describedby"; type="text/plain"';

/** Visible in the LFX card, so it may also appear in Person sameAs. */
export const LFX_MENTEE =
  "https://mentorship.linuxfoundation.org/mentees/27cc932c-c3c9-41d2-afdc-fee8e82af5f5";
export const LFX_PROGRAM =
  "https://mentorship.linuxfoundation.org/project/53378ec5-48d7-4c49-a01f-8cbd3948db3d";

export const INDEXNOW_KEY = "ffb2094114b00137f17d3086a1e4e467";

export function discoveryHeaders(
  extra?: Record<string, string>,
): Record<string, string> {
  return {
    "Content-Signal": POLICY,
    Link: DISCOVERY_LINK,
    "X-Content-Type-Options": "nosniff",
    ...extra,
  };
}

export function textResponse(
  request: Request,
  body: string,
  contentType: string,
  extra?: Record<string, string>,
): Response {
  return new Response(request.method === "HEAD" ? null : body, {
    headers: {
      "Cache-Control": "public, max-age=0, must-revalidate",
      "Content-Type": contentType,
      ...discoveryHeaders(extra),
    },
  });
}
