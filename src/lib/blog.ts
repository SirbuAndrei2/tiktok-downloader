import fs from 'node:fs'
import path from 'node:path'
import { Marked, type Tokens } from 'marked'
import { parse as parseYaml } from 'yaml'

/**
 * English-only blog ("Articles") read from Markdown files at BUILD TIME.
 *
 * Posts live in `content/blog/<slug>.md` (the article factory copies them
 * there). Every blog route is prerendered (generateStaticParams +
 * dynamicParams = false + force-static), so this module never runs in the
 * Worker: the Workers Free plan has 10 ms CPU per request and no project files.
 *
 * Frontmatter (YAML): title (a trailing " | TokDown" is stripped), description, date (ISO), updated?, category,
 * tags[], draft? (true = never rendered), source {book, location} (internal,
 * never rendered), cover {src, alt}?.
 */
export const POSTS_DIR = path.join(process.cwd(), 'content', 'blog')
export const BLOG_PATH = '/blog'

export type PostMeta = {
  slug: string
  title: string
  description: string
  /** YYYY-MM-DD or full ISO string, as written in the frontmatter. */
  date: string
  updated?: string
  category: string
  tags: string[]
  cover?: { src: string; alt: string }
  readingMinutes: number
}

export type Post = PostMeta & { html: string }

const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/
const FRONTMATTER_RE = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/

function asDateString(value: unknown, field: string, file: string): string {
  const s = value instanceof Date ? value.toISOString() : typeof value === 'string' ? value.trim() : ''
  if (!s || Number.isNaN(Date.parse(s))) throw new Error(`[blog] ${file}: "${field}" must be an ISO date, got ${JSON.stringify(value)}`)
  return s
}

/** Factory titles often end with " | TokDown": the layout template adds the brand, so drop it here. */
const BRAND_SUFFIX_RE = /\s+[|\u2013\u2014-]\s*TokDown(?:\.org)?\s*$/i
export function stripBrand(title: string) {
  return title.replace(BRAND_SUFFIX_RE, '').trim()
}

function requireString(fm: Record<string, unknown>, field: string, file: string): string {
  const v = fm[field]
  if (typeof v !== 'string' || !v.trim()) throw new Error(`[blog] ${file}: frontmatter "${field}" is required`)
  return v.trim()
}

/** Internal blog links are written `/blog/<slug>/`; the site has no trailing slashes (they 308), so drop it. */
function normalizeHref(href: string) {
  if (/^\/blog\/[^?#]*\/(?=$|[?#])/.test(href)) return href.replace(/\/(?=$|[?#])/, '')
  return href
}

function escapeAttr(s: string) {
  return s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
}

function slugifyHeading(text: string) {
  return text
    .toLowerCase()
    .replace(/<[^>]+>/g, '')
    .replace(/&[a-z0-9#]+;/g, '')
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
}

function renderMarkdown(md: string): string {
  const ids = new Map<string, number>()
  const marked = new Marked({
    gfm: true,
    renderer: {
      // The page H1 is the frontmatter title, so a stray "# " in the body becomes an h2.
      heading({ tokens, depth }: Tokens.Heading) {
        const level = Math.min(Math.max(depth, 2), 6)
        const inner = this.parser.parseInline(tokens)
        let id = slugifyHeading(inner) || `section-${level}`
        const n = ids.get(id) ?? 0
        ids.set(id, n + 1)
        if (n) id = `${id}-${n}`
        return `<h${level} id="${id}">${inner}</h${level}>\n`
      },
      link({ href, title, tokens }: Tokens.Link) {
        const inner = this.parser.parseInline(tokens)
        const target = normalizeHref(href)
        const external = /^https?:\/\//i.test(target) && !/^https?:\/\/(www\.)?tokdown\.org(\/|$)/i.test(target)
        const titleAttr = title ? ` title="${escapeAttr(title)}"` : ''
        const rel = external ? ' rel="noopener"' : ''
        return `<a href="${escapeAttr(target)}"${titleAttr}${rel}>${inner}</a>`
      },
      image({ href, title, text }: Tokens.Image) {
        const titleAttr = title ? ` title="${escapeAttr(title)}"` : ''
        return `<img src="${escapeAttr(href)}" alt="${escapeAttr(text)}"${titleAttr} loading="lazy" decoding="async">`
      },
    },
  })
  return marked.parse(md, { async: false }) as string
}

/** Parses one file; null for drafts (`draft: true`), which are never rendered. */
function readPost(file: string): Post | null {
  const slug = file.replace(/\.md$/, '')
  if (!SLUG_RE.test(slug)) throw new Error(`[blog] ${file}: file name must be a lowercase-hyphen slug`)
  const raw = fs.readFileSync(path.join(POSTS_DIR, file), 'utf8')
  const m = FRONTMATTER_RE.exec(raw)
  if (!m) throw new Error(`[blog] ${file}: missing YAML frontmatter (--- … ---)`)
  const fm = (parseYaml(m[1]) ?? {}) as Record<string, unknown>
  if (fm.draft === true) return null
  const body = m[2]

  const cover = fm.cover as { src?: unknown; alt?: unknown } | undefined
  const words = body.replace(/[#>*_`[\]()-]/g, ' ').split(/\s+/).filter(Boolean).length

  return {
    slug,
    title: stripBrand(requireString(fm, 'title', file)),
    description: requireString(fm, 'description', file),
    date: asDateString(fm.date, 'date', file),
    updated: fm.updated ? asDateString(fm.updated, 'updated', file) : undefined,
    category: requireString(fm, 'category', file),
    tags: Array.isArray(fm.tags) ? fm.tags.map(String) : [],
    cover: cover && typeof cover.src === 'string' ? { src: cover.src, alt: typeof cover.alt === 'string' ? cover.alt : '' } : undefined,
    // `source` (book + location) is internal provenance and is deliberately not copied.
    readingMinutes: Math.max(1, Math.round(words / 230)),
    html: renderMarkdown(body),
  }
}

let cache: Post[] | null = null

/** Published posts (draft: true excluded), newest first. Empty when content/blog is missing or empty. */
export function getAllPosts(): Post[] {
  if (cache) return cache
  const files = fs.existsSync(POSTS_DIR) ? fs.readdirSync(POSTS_DIR).filter((f) => f.endsWith('.md')) : []
  cache = files
    .map(readPost)
    .filter((p): p is Post => p !== null)
    .sort((a, b) => Date.parse(b.date) - Date.parse(a.date) || a.slug.localeCompare(b.slug))
  return cache
}

export function getPost(slug: string): Post | undefined {
  return getAllPosts().find((p) => p.slug === slug)
}

export function postPath(slug: string) {
  return `${BLOG_PATH}/${slug}`
}

export function postModified(p: PostMeta) {
  return p.updated ?? p.date
}

/** "December 24, 2026" (UTC, so a YYYY-MM-DD date never shifts a day). */
export function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' })
}
