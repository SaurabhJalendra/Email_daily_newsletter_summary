// Weekly digests: wiki/digests/<YYYY>-W<NN>.md, copied into dashboard/data/digests by scripts/copy-data.js.
// Everything here runs at build time (getStaticProps / getStaticPaths), never in the browser.
import fs from 'fs';
import path from 'path';
import { marked } from 'marked';
import DOMPurify from 'isomorphic-dompurify';

const DATA = path.join(process.cwd(), 'data');
const DIGESTS = path.join(DATA, 'digests');
const REPO_WIKI = 'https://github.com/SaurabhJalendra/Email_daily_newsletter_summary/blob/main/wiki';
const WEEK_RE = /^(\d{4})-W(\d{2})$/;

/** Monday (UTC) of ISO week `w` in ISO year `y`: week 1 is the week holding 4 January. */
export function isoWeekMonday(y, w) {
  const jan4 = new Date(Date.UTC(y, 0, 4));
  const dow = jan4.getUTCDay() || 7;
  return new Date(Date.UTC(y, 0, 4 - (dow - 1) + (w - 1) * 7));
}

const iso = (d) => d.toISOString().slice(0, 10);

/** The week ids that have a digest file, oldest first. */
export function listWeeks() {
  if (!fs.existsSync(DIGESTS)) return [];
  return fs.readdirSync(DIGESTS)
    .map((f) => f.replace(/\.md$/, ''))
    .filter((id) => WEEK_RE.test(id))
    .sort();
}

/** Split a markdown file into a front-matter object and the body. */
function frontMatter(raw) {
  const text = raw.replace(/\r\n/g, '\n');
  const m = text.match(/^---\n([\s\S]*?)\n---\n?/);
  if (!m) return { meta: {}, body: text };
  const meta = {};
  for (const line of m[1].split('\n')) {
    const i = line.indexOf(':');
    if (i > 0) meta[line.slice(0, i).trim()] = line.slice(i + 1).trim();
  }
  return { meta, body: text.slice(m[0].length) };
}

let wikiMap = null;
function loadWikiMap() {
  if (wikiMap) return wikiMap;
  const p = path.join(DATA, 'wiki-map.json');
  wikiMap = fs.existsSync(p) ? JSON.parse(fs.readFileSync(p, 'utf-8')) : {};
  return wikiMap;
}

/** [[slug]] / [[slug|label]] -> a markdown link to the wiki page (another digest stays on this site). */
export function resolveWikiLinks(md) {
  const map = loadWikiMap();
  return md.replace(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g, (_, slug, label) => {
    const key = slug.trim().toLowerCase();
    const text = (label || slug).trim();
    const folder = map[key];
    if (!folder) return text;
    if (folder === 'digests') return `[${text}](/weekly/${key.toUpperCase()})`;
    return `[${text}](${REPO_WIKI}/${folder}/${encodeURIComponent(key)}.md)`;
  });
}

const EMOJI_LEAD = /^[\p{Extended_Pictographic}\uFE0F\u200D\s]+/u;
const html = (md) => DOMPurify.sanitize(marked.parse(resolveWikiLinks(md)));

/** Plain text of a short markdown fragment (for list captions). */
const plain = (md) => resolveWikiLinks(md).replace(/\[([^\]]+)\]\([^)]*\)/g, '$1').replace(/[*_`>#]/g, '').replace(/\s+/g, ' ').trim();

/** Header facts for one week: dates, number of daily ingests, a one-line lead. */
function summarise(id, meta, body) {
  const [, y, w] = id.match(WEEK_RE);
  const mon = isoWeekMonday(+y, +w);
  const sun = new Date(mon.getTime() + 6 * 864e5);
  const range = body.match(/\*\*Ingest range\*\*:\s*(\d{4}-\d{2}-\d{2})\s*(?:→|->|to)\s*(\d{4}-\d{2}-\d{2})/);
  const covered = body.match(/\*\*Summaries covered\*\*:\s*(\d+)/);
  let lead = '';
  const desc = meta.description || '';
  const dash = desc.indexOf(' — ');
  if (dash > 0) {
    lead = plain(desc.slice(dash + 3).split(/,\s+/).slice(0, 3).join('; '));
  } else {
    const firstPara = body.split(/\n## /)[1]?.split('\n').slice(1).find((l) => l.trim() && !l.startsWith('#'));
    lead = firstPara ? plain(firstPara) : '';
  }
  if (lead.length > 220) lead = `${lead.slice(0, 217).replace(/\s+\S*$/, '')}…`;
  return {
    id,
    from: range ? range[1] : iso(mon),
    to: range ? range[2] : iso(sun),
    ingests: covered ? +covered[1] : null,
    lead,
  };
}

/** Row data for the list page, newest first, plus weeks missing inside the continuous run. */
export function weekIndex() {
  const weeks = listWeeks();
  const rows = weeks.map((id) => {
    const { meta, body } = frontMatter(fs.readFileSync(path.join(DIGESTS, `${id}.md`), 'utf-8'));
    return summarise(id, meta, body);
  });
  // A gap of up to 4 weeks between two digests is a missed run; longer gaps are before the archive started.
  const missing = [];
  for (let i = 1; i < weeks.length; i++) {
    const [, y0, w0] = weeks[i - 1].match(WEEK_RE);
    const [, y1, w1] = weeks[i].match(WEEK_RE);
    const gap = Math.round((isoWeekMonday(+y1, +w1) - isoWeekMonday(+y0, +w0)) / (7 * 864e5));
    if (gap > 1 && gap <= 4) {
      for (let k = 1; k < gap; k++) {
        const d = new Date(isoWeekMonday(+y0, +w0).getTime() + k * 7 * 864e5);
        missing.push(weekId(d));
      }
    }
  }
  return { rows: rows.reverse(), missing };
}

/** ISO week id ("2026-W47") of a UTC date. */
export function weekId(d) {
  const t = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()));
  const dow = t.getUTCDay() || 7;
  t.setUTCDate(t.getUTCDate() + 4 - dow);
  const y = t.getUTCFullYear();
  const w = Math.ceil(((t - Date.UTC(y, 0, 1)) / 864e5 + 1) / 7);
  return `${y}-W${String(w).padStart(2, '0')}`;
}

/** One week, split into panels: the coverage block above the first "##", then one panel per "##" section. */
export function weekPage(id) {
  const { meta, body } = frontMatter(fs.readFileSync(path.join(DIGESTS, `${id}.md`), 'utf-8'));
  const facts = summarise(id, meta, body);
  const noTitle = body.replace(/^\s*#\s+.*\n/, '');
  const parts = noTitle.split(/^## /m);
  const panels = [];
  // The block above the first "##" is "> **Key**: value" lines: show them as a key-value table.
  const rows = [];
  const rest = [];
  for (const line of parts[0].split('\n')) {
    const m = line.match(/^>\s*\*\*(.+?)\*\*:\s*(.*)$/);
    if (m) rows.push({ k: m[1].trim(), html: DOMPurify.sanitize(marked.parseInline(resolveWikiLinks(m[2]))) });
    else if (line.replace(/^>\s*/, '').trim()) rest.push(line);
  }
  if (rows.length) panels.push({ title: 'Coverage', rows });
  if (rest.join('').trim()) panels.push({ title: rows.length ? 'Notes' : 'Coverage', html: html(rest.join('\n')) });
  for (const part of parts.slice(1)) {
    const nl = part.indexOf('\n');
    const title = (nl < 0 ? part : part.slice(0, nl)).replace(EMOJI_LEAD, '').trim();
    const text = nl < 0 ? '' : part.slice(nl + 1);
    if (title || text.trim()) panels.push({ title, html: html(text) });
  }
  const weeks = listWeeks();
  const i = weeks.indexOf(id);
  return {
    ...facts,
    panels,
    prev: i > 0 ? weeks[i - 1] : null,
    next: i >= 0 && i < weeks.length - 1 ? weeks[i + 1] : null,
  };
}
