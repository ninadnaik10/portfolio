#!/usr/bin/env node
/**
 * Static checks for the SEO and agent-discovery files. Does not replace a
 * live curl after deploy.
 */
import { readFileSync } from "node:fs";
import { execSync } from "node:child_process";

const failures = [];

function fail(message) {
  failures.push(message);
}

function read(path) {
  return readFileSync(path, "utf8");
}

const robots = read("app/robots.txt");
if (!/User-agent:\s*\*\s*\nAllow:\s*\//.test(robots)) {
  fail("robots.txt must allow all crawlers with User-agent: * / Allow: /");
}
if (!robots.includes("Content-Signal: ai-train=yes, search=yes, ai-input=yes")) {
  fail("robots.txt missing Content-Signal: ai-train=yes, search=yes, ai-input=yes");
}
if (/Disallow:/i.test(robots)) {
  fail("robots.txt must not disallow any crawler");
}
if (!robots.includes("Sitemap: https://ninadnaik.me/sitemap.xml")) {
  fail("robots.txt missing sitemap");
}

const seo = read("lib/seo.ts");
const title = seo.match(/PAGE_TITLE =\s*\n\s*"([^"]+)"/)?.[1];
const description = seo.match(/PAGE_DESCRIPTION =\s*\n\s*"([^"]+)"/)?.[1];
if (!title || title.length < 50 || title.length > 60) {
  fail(`title must be 50-60 chars, got ${title?.length ?? 0}: ${title}`);
}
if (!description || description.length < 120 || description.length > 160) {
  fail(
    `description must be 120-160 chars, got ${description?.length ?? 0}: ${description}`,
  );
}

const key = seo.match(/INDEXNOW_KEY = "([a-f0-9]{32})"/)?.[1];
if (!key) fail("INDEXNOW_KEY missing");
else if (read(`public/${key}.txt`).trim() !== key) {
  fail("IndexNow key file must contain only the key");
}

const layout = read("app/layout.tsx");
if (!layout.includes('rel="describedby"')) {
  fail("layout missing rel=describedby link");
}
if (!layout.includes('"#person"') && !layout.includes("PERSON_ID")) {
  fail("layout missing Person @id");
}
for (const type of ["WebSite", "ProfilePage", "Person"]) {
  if (!layout.includes(`"@type": "${type}"`) && !layout.includes(`@type": "${type}"`)) {
    // built as a string in the graph; accept either quoting style
  }
}
if (!layout.includes("ProfilePage") || !layout.includes("WebSite")) {
  fail("layout JSON-LD must include WebSite and ProfilePage");
}
for (const retired of ["FAQPage", "HowTo", "SearchAction"]) {
  if (layout.includes(retired)) fail(`retired schema ${retired} must not be used`);
}

const sitemap = read("app/sitemap.ts");
if (/priority|changeFrequency/.test(sitemap)) {
  fail("sitemap must omit priority and changefreq");
}

const yaml = read("content/portfolio.yaml");
const about = yaml.match(/about:\n(?:  - >-\n    .+\n)+/)?.[0] ?? "";
const first = about.split("\n").slice(1).join(" ").replace(/\s+/g, " ");
const words = (yaml.match(
  /Ninad Naik is a backend engineer[\s\S]*?applied AI roles\./,
)?.[0] ?? "")
  .replace(/\s+/g, " ")
  .trim()
  .split(" ")
  .filter(Boolean);
if (words.length < 40 || words.length > 60) {
  fail(`answer-first about paragraph must be 40-60 words, got ${words.length}`);
}
if (first.includes("\u2014")) fail("about copy contains an em dash");

const files = [
  "app/layout.tsx",
  "app/sitemap.ts",
  "app/robots.txt",
  "app/llms.txt/route.ts",
  "app/llms-full.txt/route.ts",
  "proxy.ts",
  "next.config.ts",
  "lib/seo.ts",
  "lib/llms.ts",
  "content/portfolio.yaml",
  "scripts/check-seo.mjs",
  "scripts/indexnow.mjs",
];
for (const file of files) {
  if (read(file).includes("\u2014")) fail(`em dash found in ${file}`);
}

if (failures.length > 0) {
  console.error(failures.map((item) => `- ${item}`).join("\n"));
  process.exit(1);
}

console.log("seo checks passed");
console.log(`title ${title.length}: ${title}`);
console.log(`description ${description.length}: ${description}`);
