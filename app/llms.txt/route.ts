import { buildLlmsIndex } from "@/lib/llms";
import { discoveryHeaders } from "@/lib/seo";

/** Prerendered so the compact index is a static CDN file. */
export const dynamic = "force-static";

export function GET() {
  return new Response(buildLlmsIndex(), {
    headers: {
      "Cache-Control": "public, max-age=0, must-revalidate",
      "Content-Type": "text/plain; charset=utf-8",
      ...discoveryHeaders(),
    },
  });
}
