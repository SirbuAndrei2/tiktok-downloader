import type { Metadata } from 'next'
import { getTranslations, setRequestLocale } from 'next-intl/server'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import AdsterraBanner from '@/components/ads/AdsterraBanner'
import SiteHeader from '@/components/SiteHeader'
import SiteFooter from '@/components/SiteFooter'
import CtaBand from '@/components/CtaBand'
import JsonLd from '@/components/JsonLd'
import { buildFooterColumns } from '@/lib/nav'
import { BASE, OG_IMAGE, pageMetadata } from '@/lib/seo'
import { blogArticle, breadcrumbs } from '@/lib/schema'
import { BLOG_PATH, formatDate, getAllPosts, getPost, postModified, postPath } from '@/lib/blog'

// Every article is prerendered at build time; unknown slugs 404 instead of rendering
// in the Worker. Slugs are returned for every locale on purpose: a child
// generateStaticParams that returns [] for some parent locales makes Next 16 drop
// the whole route from the prerender (seen 2026-12-24). The non-English copies
// prerender as 404 (notFound below) and are never reached: next.config.ts
// 308-redirects /<locale>/blog/<slug> to /blog/<slug>.
export const dynamic = 'force-static'
export const dynamicParams = false

type Props = { params: Promise<{ locale: string; slug: string }> }

export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }))
}

const absolute = (src: string) => (/^https?:\/\//.test(src) ? src : `${BASE}${src.startsWith('/') ? '' : '/'}${src}`)

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params
  setRequestLocale(locale)
  const post = getPost(slug)
  if (!post || locale !== 'en') return {}
  const path = postPath(slug)
  const base = pageMetadata({ locale: 'en', path, title: post.title, description: post.description, translated: false, ogType: 'article', keywords: post.tags.length ? post.tags : undefined })
  const image = post.cover ? { url: absolute(post.cover.src), alt: post.cover.alt } : OG_IMAGE
  return {
    ...base,
    openGraph: {
      type: 'article',
      siteName: 'TokDown',
      locale: 'en_US',
      url: `${BASE}${path}`,
      title: post.title,
      description: post.description,
      images: [image],
      publishedTime: post.date,
      modifiedTime: postModified(post),
      section: post.category,
      tags: post.tags,
      authors: [`${BASE}/about`],
    },
    twitter: { card: 'summary_large_image', title: post.title, description: post.description, images: [image.url] },
  }
}

/** Split the body before its second h2 so the phones-only 300×250 sits after the first section, like the guides. */
function splitAfterFirstSection(html: string): [string, string] {
  const first = html.indexOf('<h2')
  const second = first === -1 ? -1 : html.indexOf('<h2', first + 3)
  return second === -1 ? [html, ''] : [html.slice(0, second), html.slice(second)]
}

export default async function BlogPost({ params }: Props) {
  const { locale, slug } = await params
  setRequestLocale(locale)
  const post = locale === 'en' ? getPost(slug) : undefined
  if (!post) notFound()

  const tNav = await getTranslations({ locale, namespace: 'Nav' })
  const tFooter = await getTranslations({ locale, namespace: 'Footer' })
  const tCommon = await getTranslations({ locale, namespace: 'Common' })
  const tTools = await getTranslations({ locale, namespace: 'Tools' })
  const tHome = await getTranslations({ locale, namespace: 'Home' })

  const path = postPath(slug)
  const modified = postModified(post)
  const showUpdated = !!post.updated && post.updated.slice(0, 10) !== post.date.slice(0, 10)
  const more = getAllPosts().filter((p) => p.slug !== slug).slice(0, 2)
  const [intro, rest] = splitAfterFirstSection(post.html)

  const jsonLd = [
    blogArticle({
      path,
      headline: post.title,
      description: post.description,
      datePublished: post.date,
      dateModified: modified,
      section: post.category,
      tags: post.tags,
      image: post.cover ? absolute(post.cover.src) : undefined,
    }),
    breadcrumbs('en', [{ name: tNav('articles'), path: BLOG_PATH }, { name: post.title, path }]),
  ]

  return (
    <>
      <JsonLd data={jsonLd} />
      <div className="relative flex min-h-screen w-full flex-col">
        <SiteHeader path="/" locale="en" localePath="" labels={{ tools: tNav('tools'), guides: tNav('guides'), articles: tNav('articles'), about: tNav('about'), language: tCommon('language') }} />

        <main className="relative z-10 flex w-full flex-col items-center overflow-x-clip">
          <article className="w-full max-w-2xl px-5 pb-12 pt-12 sm:pt-16">
            <nav aria-label="Breadcrumb" className="mb-8">
              <Link href={BLOG_PATH} className="inline-flex items-center gap-2 text-xs font-medium" style={{ color: 'var(--t4)' }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden><path d="M19 12H5M12 5l-7 7 7 7" /></svg>
                All articles
              </Link>
            </nav>

            <header className="mb-10">
              <p className="eyebrow m-0">{post.category}</p>
              <h1 className="mt-5 text-4xl leading-[1.08] sm:text-5xl">{post.title}</h1>
              <p className="mt-5 text-lg leading-relaxed" style={{ color: 'var(--t3)' }}>{post.description}</p>
              <p className="mono mt-6 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs" style={{ color: 'var(--t4)' }}>
                <span>By the TokDown team</span>
                <span aria-hidden>·</span>
                <time dateTime={post.date}>{formatDate(post.date)}</time>
                {showUpdated && (
                  <>
                    <span aria-hidden>·</span>
                    <span>Updated <time dateTime={post.updated}>{formatDate(post.updated!)}</time></span>
                  </>
                )}
                <span aria-hidden>·</span>
                <span>{post.readingMinutes} min read</span>
              </p>
            </header>

            {post.cover && (
              // eslint-disable-next-line @next/next/no-img-element -- static asset, prerendered page; no image optimizer on Workers
              <img src={post.cover.src} alt={post.cover.alt} className="mb-10 w-full rounded-2xl" style={{ border: '1px solid var(--line)' }} decoding="async" />
            )}

            <div className="article-body" dangerouslySetInnerHTML={{ __html: intro }} />

            {rest && (
              <>
                {/* Phones only: first ad after the opening section, as on the guides */}
                <div className="my-10 md:hidden">
                  <AdsterraBanner size="300x250" only="mobile" />
                </div>
                <div className="article-body mt-10 max-md:mt-0" dangerouslySetInnerHTML={{ __html: rest }} />
              </>
            )}

            {post.tags.length > 0 && (
              <ul className="m-0 mt-12 flex list-none flex-wrap gap-2 p-0" aria-label="Tags">
                {post.tags.map((tag) => <li key={tag} className="pill">{tag}</li>)}
              </ul>
            )}
          </article>

          {more.length > 0 && (
            <section className="w-full max-w-2xl px-5 pb-12" aria-labelledby="more-h">
              <h2 id="more-h" className="mb-6 text-2xl">More articles</h2>
              <ul className="m-0 grid list-none gap-4 p-0 sm:grid-cols-2">
                {more.map((p) => (
                  <li key={p.slug} className="card card--hover flex flex-col gap-2 p-5">
                    <p className="mono m-0 text-xs" style={{ color: 'var(--t4)' }}>{p.category}</p>
                    <Link href={postPath(p.slug)} className="text-base font-semibold no-underline hover:text-white" style={{ color: 'var(--t1)' }}>{p.title}</Link>
                  </li>
                ))}
              </ul>
              <Link href={BLOG_PATH} className="link-ink mt-6 inline-flex items-center gap-2 text-sm">
                All articles <ArrowRight className="size-4" aria-hidden />
              </Link>
            </section>
          )}

          <div className="w-full max-w-2xl px-5 pb-12">
            <AdsterraBanner size="responsive" />
          </div>

          <CtaBand title={tHome('ctaTitle')} subtitle={tHome('ctaSubtitle')} button={tHome('ctaButton')} href="/#tiktok-url" />
        </main>

        <SiteFooter tagline={tFooter('tagline')} copyright={tFooter('notAffiliated', { year: new Date().getFullYear() })} feedback={tFooter('feedback')} columns={buildFooterColumns('', tNav, tFooter, tTools)} />
      </div>
    </>
  )
}
