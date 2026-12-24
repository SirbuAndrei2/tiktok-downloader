import type { Metadata } from 'next'
import { getTranslations, setRequestLocale } from 'next-intl/server'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ArrowRight, BookOpen } from 'lucide-react'
import SiteHeader from '@/components/SiteHeader'
import SiteFooter from '@/components/SiteFooter'
import JsonLd from '@/components/JsonLd'
import { buildFooterColumns } from '@/lib/nav'
import { localeUrl, pageMetadata } from '@/lib/seo'
import { breadcrumbs, itemList } from '@/lib/schema'
import { BLOG_PATH, formatDate, getAllPosts, postPath } from '@/lib/blog'

// English-only blog index. Prerendered at build time (no Worker render: 10 ms CPU budget).
// /de/blog, /ar/blog, … are 308-redirected to /blog in next.config.ts; the notFound()
// below only covers the prerender of those locales, which is never served.
export const dynamic = 'force-static'

type Props = { params: Promise<{ locale: string }> }

const TITLE = 'Articles: TikTok downloading tips and guides'
const DESCRIPTION = 'Articles from the TokDown team on saving TikTok videos, sounds and photos: how downloads work, what to check, and how to use clips the right way.'

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  setRequestLocale(locale)
  const meta = pageMetadata({ locale: 'en', path: BLOG_PATH, title: TITLE, description: DESCRIPTION, translated: false })
  // An empty index is thin content: keep it out of the index until the first article ships.
  return getAllPosts().length ? meta : { ...meta, robots: { index: false, follow: true } }
}

export default async function BlogIndex({ params }: Props) {
  const { locale } = await params
  setRequestLocale(locale)
  if (locale !== 'en') notFound()

  const tNav = await getTranslations({ locale, namespace: 'Nav' })
  const tFooter = await getTranslations({ locale, namespace: 'Footer' })
  const tCommon = await getTranslations({ locale, namespace: 'Common' })
  const tTools = await getTranslations({ locale, namespace: 'Tools' })

  const posts = getAllPosts()
  const schema = [
    ...(posts.length ? [itemList('TokDown articles', posts.map((p) => ({ name: p.title, url: localeUrl('en', postPath(p.slug)) })))] : []),
    breadcrumbs('en', [{ name: tNav('articles'), path: BLOG_PATH }]),
  ]

  return (
    <>
      <JsonLd data={schema} />
      <div className="relative flex min-h-screen w-full flex-col">
        {/* The switcher goes to each locale's home: the blog has no translated versions. */}
        <SiteHeader path="/" locale="en" localePath="" labels={{ tools: tNav('tools'), guides: tNav('guides'), articles: tNav('articles'), about: tNav('about'), language: tCommon('language') }} />

        <main className="relative z-10 flex w-full flex-col items-center overflow-x-clip">
          <section className="relative w-full max-w-6xl px-5 pb-12 pt-14 sm:pt-20">
            <span aria-hidden className="blob blob--peach blob--animate -right-24 -top-10 h-72 w-72" />
            <span aria-hidden className="blob blob--sky -left-24 top-32 h-56 w-56" />
            <div className="relative max-w-3xl">
              <span className="pill pill--lime">TokDown blog</span>
              <h1 className="mt-6 text-5xl sm:text-6xl lg:text-7xl">{tNav('articles')}</h1>
              <p className="mt-5 max-w-2xl text-lg leading-relaxed" style={{ color: 'var(--t3)' }}>
                Longer reads from the TokDown team: how TikTok downloads work, what to watch out for, and how to use saved videos, sounds and photos the right way.
              </p>
            </div>
          </section>

          <section className="w-full max-w-6xl px-5 pb-24" aria-label="All articles">
            {posts.length === 0 ? (
              <div className="card flex max-w-2xl flex-col items-start gap-5 p-8">
                <span className="icon-tile"><BookOpen className="size-5" aria-hidden /></span>
                <div className="flex flex-col gap-2">
                  <h2 className="text-2xl">The first articles are on their way</h2>
                  <p className="m-0 text-base leading-relaxed" style={{ color: 'var(--t3)' }}>
                    Nothing is published here yet. Until then, the step-by-step guides answer the most common questions about saving TikTok videos.
                  </p>
                </div>
                <Link href="/guide" className="btn-brand inline-flex h-11 items-center gap-2 rounded-full px-5 text-sm no-underline">
                  {tNav('allGuides')} <ArrowRight className="size-4" aria-hidden />
                </Link>
              </div>
            ) : (
              <ul className="m-0 grid list-none gap-6 p-0 md:grid-cols-2">
                {posts.map((p) => (
                  <li key={p.slug} className="card card--hover flex flex-col gap-4 p-6 sm:p-7">
                    <p className="mono m-0 flex flex-wrap items-center gap-x-2 text-xs" style={{ color: 'var(--t4)' }}>
                      <time dateTime={p.date}>{formatDate(p.date)}</time>
                      <span aria-hidden>·</span>
                      <span>{p.category}</span>
                      <span aria-hidden>·</span>
                      <span>{p.readingMinutes} min read</span>
                    </p>
                    <h2 className="text-2xl sm:text-[1.75rem]">
                      <Link href={postPath(p.slug)} className="no-underline hover:text-white">{p.title}</Link>
                    </h2>
                    <p className="m-0 text-base leading-relaxed" style={{ color: 'var(--t3)' }}>{p.description}</p>
                    <div className="mt-auto pt-2">
                      <Link href={postPath(p.slug)} className="btn-ghost inline-flex h-11 items-center gap-2 rounded-full px-4 text-sm no-underline" aria-label={`Read: ${p.title}`}>
                        Read article <ArrowRight className="size-4" aria-hidden />
                      </Link>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </main>

        <SiteFooter tagline={tFooter('tagline')} copyright={tFooter('notAffiliated', { year: new Date().getFullYear() })} feedback={tFooter('feedback')} columns={buildFooterColumns('', tNav, tFooter, tTools)} />
      </div>
    </>
  )
}
