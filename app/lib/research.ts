// Research log: one Markdown file per study in content/research/.
// The header between the two "---" lines holds the fields the index table
// needs; everything below it is the study page. Add a study by adding a file.
//
// Header format, one "key: value" per line:
//   title, paper, doi, year, field, verdict, outcome, contact, repo, started, updated
//   draft: true   -> built nowhere (kept out of the index, the pages and the sitemap)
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

export type Study = {
  slug: string;
  title: string;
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
};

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
  for (const k of ["title", "paper", "field", "verdict", "outcome", "contact", "started", "updated"]) {
    if (!head[k]) throw new Error(`content/research/${file}: missing "${k}"`);
  }
  if (!(head.outcome in OUTCOMES)) throw new Error(`content/research/${file}: unknown outcome "${head.outcome}"`);
  if (!(head.contact in CONTACT)) throw new Error(`content/research/${file}: unknown contact "${head.contact}"`);
  return {
    slug: file.replace(/\.md$/, ""),
    title: head.title,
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
    html: marked.parse(m[2], { async: false }) as string,
  };
}

// Published studies, most recently updated first.
export function getStudies(): Study[] {
  return fs
    .readdirSync(DIR)
    .filter((f) => f.endsWith(".md"))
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
