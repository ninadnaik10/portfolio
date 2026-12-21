import { getContent } from "@/lib/content";
import { LFX_MENTEE, LFX_PROGRAM, PAGE_DESCRIPTION, SITE } from "@/lib/seo";

function line(text: string): string {
  return text.replace(/\s+/g, " ").trim();
}

function firstSentence(text: string): string {
  const clean = line(text);
  const match = clean.match(/^.*?[.!?](?:\s|$)/);
  return (match ? match[0] : clean).trim();
}

/** Compact index: H1, blockquote summary, categorized links. */
export function buildLlmsIndex(): string {
  const { profile, projects, socials } = getContent();
  const out: string[] = [
    `# ${profile.name}`,
    "",
    `> ${PAGE_DESCRIPTION}`,
    "",
    "## Profile",
    `- [Website](${SITE}): Portfolio, experience, projects, and research.`,
    `- [Full profile](${SITE}/llms-full.txt): Complete plain-text reference.`,
  ];

  if (profile.resume) {
    out.push(`- [Resume](${profile.resume}): PDF resume.`);
  }

  out.push("", "## Projects");
  for (const work of projects) {
    const href = work.url ?? work.repo;
    const label = href ? `[${work.name}](${href})` : work.name;
    out.push(`- ${label}: ${firstSentence(work.description)}`);
    if (work.repo && work.url) out.push(`  - Source: ${work.repo}`);
  }

  out.push(
    "",
    "## Writing",
    "- [Tech blog](https://tech.ninadnaik.me): Technical writing, including the Linux kernel mentorship post.",
    "- [Essays](https://blog.ninadnaik.me): Essays and notes on learning, books, and technology.",
    "",
    "## Profiles",
  );

  for (const social of socials) {
    if (social.url.startsWith("mailto:")) continue;
    out.push(`- [${social.label}](${social.url})`);
  }
  out.push(
    `- [LFX mentee profile](${LFX_MENTEE})`,
    `- [LFX mentorship program](${LFX_PROGRAM})`,
    "",
  );

  return out.join("\n");
}

/** Complete plain-text reference, generated from the same YAML as the page. */
export function buildLlmsFull(): string {
  const {
    about,
    education,
    experience,
    open_source,
    profile,
    projects,
    research,
    skills,
    socials,
  } = getContent();

  const out: string[] = [`# ${profile.name}`, ""];

  out.push(`> ${line(about[0] ?? PAGE_DESCRIPTION)}`);
  out.push("");

  for (const paragraph of about.slice(1)) {
    out.push(line(paragraph));
    out.push("");
  }

  if (experience.length > 0) {
    out.push("## Experience", "");
    for (const job of experience) {
      const org = job.url ? `[${job.company}](${job.url})` : job.company;
      const note = job.note ? ` (${job.note})` : "";
      const where = job.location ? `, ${job.location}` : "";
      out.push(
        `- **${job.role}** at ${org}${note}, ${job.start} to ${job.end}${where}`,
      );
      for (const highlight of job.highlights) out.push(`  - ${line(highlight)}`);
      if (job.stack?.length) out.push(`  - Stack: ${job.stack.join(", ")}`);
    }
    out.push("");
  }

  if (education.length > 0) {
    out.push("## Education", "");
    for (const degree of education) {
      const detail = degree.detail ? ` (${degree.detail})` : "";
      out.push(
        `- **${degree.degree}** at ${degree.institution}, ${degree.start} to ${degree.end}${detail}`,
      );
    }
    out.push("");
  }

  if (open_source.programs.length > 0 || open_source.contributions.length > 0) {
    out.push("## Open source", "");
    for (const program of open_source.programs) {
      const org = program.url
        ? `[${program.company}](${program.url})`
        : program.company;
      out.push(
        `- **${program.role}** at ${org}, ${program.start} to ${program.end}`,
      );
      for (const highlight of program.highlights) {
        out.push(`  - ${line(highlight)}`);
      }
    }
    for (const work of open_source.contributions) {
      const href = work.url ?? work.repo;
      const label = href ? `[${work.name}](${href})` : work.name;
      out.push(`- ${label}: ${line(work.description)}`);
    }
    out.push("");
  }

  if (projects.length > 0) {
    out.push("## Projects", "");
    for (const work of projects) {
      const href = work.url ?? work.repo;
      const label = href ? `[${work.name}](${href})` : work.name;
      const when = work.date ? ` (${work.date})` : "";
      out.push(`- ${label}${when}: ${line(work.description)}`);
      if (work.stack?.length) out.push(`  - Stack: ${work.stack.join(", ")}`);
      if (work.repo && work.url) out.push(`  - Source: ${work.repo}`);
    }
    out.push("");
  }

  if (research.length > 0) {
    out.push("## Research", "");
    for (const paper of research) {
      const authors = paper.authors ? `, ${paper.authors}` : "";
      const venue = paper.venue
        ? paper.venue_url
          ? `, [${paper.venue}](${paper.venue_url})`
          : `, ${paper.venue}`
        : "";
      out.push(`- **${paper.title}**${authors}${venue}`);
      if (paper.status) out.push(`  - ${line(paper.status)}`);
      if (paper.summary) out.push(`  - ${line(paper.summary)}`);
      for (const highlight of paper.highlights ?? []) {
        out.push(`  - ${line(highlight)}`);
      }
      if (paper.url) out.push(`  - ${paper.url_label ?? "Link"}: ${paper.url}`);
    }
    out.push("");
  }

  if (skills.length > 0) {
    out.push("## Skills", "");
    for (const group of skills) {
      out.push(`- **${group.group}**: ${group.items.join(", ")}`);
    }
    out.push("");
  }

  out.push("## Links", "");
  out.push(`- [Portfolio](${SITE})`);
  out.push(`- [Full profile](${SITE}/llms-full.txt)`);
  if (profile.resume) out.push(`- [Resume](${profile.resume})`);
  for (const social of socials) {
    out.push(`- [${social.label}](${social.url})`);
  }
  out.push(`- [LFX mentee profile](${LFX_MENTEE})`);
  out.push(`- [LFX mentorship program](${LFX_PROGRAM})`);
  out.push("");

  return out.join("\n");
}
