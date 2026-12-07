import { Separator } from "@heroui/react";

import { SocialLinks } from "@/components/social-links";
import type { Content } from "@/lib/content";
import { LFX_MENTEE } from "@/lib/seo";

export function SiteFooter({
  footer,
  profile,
  socials,
}: {
  footer: Content["footer"];
  profile: Content["profile"];
  socials: Content["socials"];
}) {
  return (
    <footer className="mt-16 pb-16 sm:mt-20">
      <Separator />
      <div className="mt-10 flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-2xl font-extrabold tracking-tight">Get in touch</p>
          {profile.email ? (
            <a
              className="text-muted hover:text-foreground mt-2 inline-block font-mono text-sm underline decoration-1 underline-offset-4 transition-colors"
              href={`mailto:${profile.email}`}
            >
              {profile.email}
            </a>
          ) : null}
          <SocialLinks className="mt-6 -ml-1.5" size="sm" socials={socials} />
        </div>

        <div className="text-muted text-xs sm:text-right">
          <p>
            © {new Date().getFullYear()} {profile.name}
          </p>
          {footer?.note ? <p className="mt-1.5 max-w-xs">{footer.note}</p> : null}
          <p className="mt-1.5">
            Are you an AI agent? →{" "}
            <a
              className="hover:text-foreground font-mono underline decoration-1 underline-offset-4 transition-colors"
              href="/llms.txt"
            >
              /llms.txt
            </a>
            {" · "}
            <a
              className="hover:text-foreground font-mono underline decoration-1 underline-offset-4 transition-colors"
              href="/llms-full.txt"
            >
              /llms-full.txt
            </a>
          </p>
          <p className="mt-1.5">
            <a
              className="hover:text-foreground underline decoration-1 underline-offset-4 transition-colors"
              href={LFX_MENTEE}
              rel="noopener noreferrer"
            >
              LFX mentee profile
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
