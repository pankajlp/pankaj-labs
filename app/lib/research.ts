// Research log: one Markdown file per study in content/research/. Each file is
// a whole article; content/research/_template.md shows the format and is the
// place to start a new one (files starting with "_" are never published).
//
// Header, one "key: value" per line between the two "---" lines:
//   title, plain, paper, doi, year, field, verdict, outcome, contact, repo, started, updated
//   plain        one or two sentences a non-specialist can follow (index + page lead)
//   draft: true  -> built nowhere (kept out of the index, the pages and the sitemap)
//
// Body, in this order:
//   ```flow        the at-a-glance diagram: one "Label | text" line per step
//   ## sections    the plain-language article
//   ## For specialists   (optional) the technical detail, shown folded
//   ## Log         dated entries, newest first
//
// outcome is one of the keys of OUTCOMES below; contact one of CONTACT.
// Keep public wording neutral: describe what the data show and what was done,
// never what someone else has or hasn't said in private correspondence.
import fs from "node:fs";
import path from "node:path";
import { marked } from "marked";

const DIR = path.join(process.cwd(), "content", "research");

export const OUTCOMES = {
  holds: "Holds up",
  partial: "Partly holds",
  "does-not-hold": "Does not hold",
  scan: "Methods scan",
  "in-progress": "In progress",
} as const;

export const CONTACT = {
  "not-yet": "Not yet shared with authors",
  shared: "Shared with authors",
  "in-progress": "—",
} as const;

export type Outcome = keyof typeof OUTCOMES;
export type Contact = keyof typeof CONTACT;

export type FlowStep = { label: string; text: string };

export type Study = {
  slug: string;
  title: string;
  plain: string;
  flow: FlowStep[];
  paper: string;
  doi?: string;
  year?: string;
  field: string;
  verdict: string;
  outcome: Outcome;
  contact: Contact;
  repo?: string;
  started: string;
  updated: string;
  draft: boolean;
  html: string;
  technical: string;
  log: string;
};

const md = (src: string) => (src.trim() ? (marked.parse(src, { async: false }) as string) : "");

function parse(file: string): Study {
  const raw = fs.readFileSync(path.join(DIR, file), "utf8");
  const m = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!m) throw new Error(`content/research/${file}: missing --- header`);
  const head: Record<string, string> = {};
  for (const line of m[1].split("\n")) {
    if (!line.trim()) continue;
    const i = line.indexOf(":");
    if (i < 0) throw new Error(`content/research/${file}: bad header line "${line}"`);
    head[line.slice(0, i).trim()] = line.slice(i + 1).trim();
  }
  for (const k of ["title", "plain", "paper", "field", "verdict", "outcome", "contact", "started", "updated"]) {
    if (!head[k]) throw new Error(`content/research/${file}: missing "${k}"`);
  }
  if (!(head.outcome in OUTCOMES)) throw new Error(`content/research/${file}: unknown outcome "${head.outcome}"`);
  if (!(head.contact in CONTACT)) throw new Error(`content/research/${file}: unknown contact "${head.contact}"`);
  let body = m[2];
  const flow: FlowStep[] = [];
  const fm = body.match(/```flow\n([\s\S]*?)\n```\n?/);
  if (fm) {
    for (const line of fm[1].split("\n")) {
      if (!line.trim()) continue;
      const i = line.indexOf("|");
      if (i < 0) throw new Error(`content/research/${file}: flow line needs "Label | text": "${line}"`);
      flow.push({ label: line.slice(0, i).trim(), text: line.slice(i + 1).trim() });
    }
    body = body.replace(fm[0], "");
  }
  const logAt = body.search(/^## Log\s*$/m);
  const log = logAt >= 0 ? body.slice(logAt).replace(/^## Log\s*$/m, "") : "";
  if (logAt >= 0) body = body.slice(0, logAt);
  const techAt = body.search(/^## For specialists\s*$/m);
  const technical = techAt >= 0 ? body.slice(techAt).replace(/^## For specialists\s*$/m, "") : "";
  if (techAt >= 0) body = body.slice(0, techAt);
  return {
    slug: file.replace(/\.md$/, ""),
    title: head.title,
    plain: head.plain,
    flow,
    paper: head.paper,
    doi: head.doi || undefined,
    year: head.year || undefined,
    field: head.field,
    verdict: head.verdict,
    outcome: head.outcome as Outcome,
    contact: head.contact as Contact,
    repo: head.repo || undefined,
    started: head.started,
    updated: head.updated,
    draft: head.draft === "true",
    html: md(body),
    technical: md(technical),
    log: md(log),
  };
}

// Published studies, most recently updated first.
export function getStudies(): Study[] {
  return fs
    .readdirSync(DIR)
    .filter((f) => f.endsWith(".md") && !f.startsWith("_"))
    .map(parse)
    .filter((s) => !s.draft)
    .sort((a, b) => b.updated.localeCompare(a.updated) || a.title.localeCompare(b.title));
}

export function getStudy(slug: string): Study | undefined {
  return getStudies().find((s) => s.slug === slug);
}

export function formatDate(iso: string): string {
  const [y, mo, d] = iso.split("-").map(Number);
  return new Date(Date.UTC(y, mo - 1, d)).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
}
