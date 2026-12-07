import { buildLlmsFull } from "@/lib/llms";
import { textResponse } from "@/lib/seo";

function respond(request: Request) {
  const negotiate = request.headers.get("x-markdown-negotiate") === "1";
  return textResponse(
    request,
    buildLlmsFull(),
    negotiate
      ? "text/markdown; charset=utf-8"
      : "text/plain; charset=utf-8",
    negotiate
      ? {
          "Content-Location": "/llms-full.txt",
          Vary: "Accept",
        }
      : { Vary: "Accept" },
  );
}

export function GET(request: Request) {
  return respond(request);
}

export function HEAD(request: Request) {
  return respond(request);
}
