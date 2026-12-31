import type { Metadata } from 'next'
import { setRequestLocale } from 'next-intl/server'
import { pageMetadata } from '@/lib/seo'
import { article, breadcrumbs, faqPage } from '@/lib/schema'
import { pageDates } from '@/lib/content-dates'
import JsonLd from '@/components/JsonLd'
import GuideFaq from '@/components/GuideFaq'
import Link from 'next/link'
import AdsterraBanner from '@/components/ads/AdsterraBanner'
import { notFound } from 'next/navigation'
import { Separator } from '@/components/ui/separator'

// English-only guide: no /de or /ar translation exists, so those URLs must 404.
type Props = { params: Promise<{ locale: string }> }
const SLUG = '/guide/snaptik-alternative'
const H1 = 'SnapTik Alternative: Is SnapTik or SSSTik Safe?'
const DESCRIPTION = 'Is SnapTik safe? Is SSSTik safe? A checklist for choosing any TikTok downloader, what TokDown does and does not do, and how its ads work.'

export const metadata: Metadata = pageMetadata({
  locale: 'en',
  path: SLUG,
  title: H1,
  description: DESCRIPTION,
  translated: false,
  ogType: 'article',
})

// Rendered visibly by <GuideFaq> and mirrored in FAQPage JSON-LD.
// Claims about other sites are limited to what anyone can see on their home pages (checked 2026-12-31).
const FAQ = [
  { q: 'Is SnapTik safe?', a: 'We have not tested SnapTik’s ads or its apps, so we cannot vouch for it either way. What we could see on 31 December 2026: snaptik.app is a working web downloader that only needs a TikTok link, and its home page promotes its own iPhone and Android apps. Use the website, ignore any button that appears before you paste a link, and never install anything to save a video.' },
  { q: 'Is SSSTik safe?', a: 'The same answer applies. ssstik.io works as a website that only needs a link, and its home page also points to mobile apps in the App Store and Google Play. We have not tested those apps or the site’s ads. Judge it with the checklist on this page.' },
  { q: 'Can a TikTok downloader give my phone a virus?', a: 'A video file fetched from TikTok’s servers is just a video. The risk comes from what a site asks you to do: install an app or APK, allow notifications, open a file that is not an MP4, MP3 or image, or log in with your TikTok account. Say no to all of those and a web downloader has very little room to do harm.' },
  { q: 'What is a good SnapTik alternative?', a: 'Any web downloader that gives you one real download button after you paste a link, never asks for your TikTok password and needs no app or extension. TokDown works that way, and so does cobalt (cobalt.tools), an open-source downloader whose project page says it has no ads or trackers.' },
  { q: 'Is TokDown better than SnapTik?', a: 'We have not run a dated, side-by-side test, so we do not claim that. What we can tell you is how TokDown works: no account, files streamed through our server without being stored, and TikTok downloads that rely on a no-watermark service that is sometimes at capacity, in which case you get TikTok’s watermarked file or a retry message.' },
  { q: 'Is there a TikTok downloader with no ads?', a: 'cobalt says it has none. Most other free downloaders, TokDown included, pay for their servers with ads. TokDown shows banners, a social bar and one pop-under that opens only after a download result appears, and no ad sits on top of the real download buttons.' },
  { q: 'Can I download TikTok without SnapTik?', a: 'Yes. Any of the web tools above does the same job. For your own videos, TikTok’s app also lets you save a copy from the Share menu, but that copy carries the TikTok logo and your username.' },
]

const dates = pageDates(SLUG)
const jsonLd = [
  article({ locale: 'en', path: SLUG, headline: H1, description: DESCRIPTION, datePublished: dates.published, dateModified: dates.modified }),
  faqPage(FAQ),
  breadcrumbs('en', [{ name: 'Guides', path: '/guide' }, { name: 'SnapTik Alternative', path: SLUG }]),
]

// What TokDown itself does, stated plainly. Other sites are not scored: we have no dated test of them.
const FACTS = [
  { feature: 'TikTok video without watermark (MP4)', value: 'Yes, while the no-watermark service has capacity. Otherwise the button reads “HD · With watermark” and the file is TikTok’s own' },
  { feature: 'TikTok sound as MP3', value: 'Yes' },
  { feature: 'TikTok photo slideshows', value: 'Yes, every image in full size' },
  { feature: 'Private or friends-only videos', value: 'No. Nobody can fetch them without the owner’s login' },
  { feature: 'Bulk or whole-profile download', value: 'No, one link at a time' },
  { feature: 'Account, app or extension needed', value: 'No' },
  { feature: 'Videos stored on our servers', value: 'No, streamed through in one pass' },
  { feature: 'Ads', value: 'Yes: banners, a social bar and one pop-under after a download result' },
]

const CHECKLIST = [
  {
    icon: '🔘',
    title: 'One real download button',
    desc: 'The file button should only appear after you paste a link. A big “Download” button that shows up before that is almost always an ad.',
  },
  {
    icon: '🔒',
    title: 'Never your TikTok password',
    desc: 'Public videos need no login. A downloader that asks for your TikTok username and password is a phishing risk, whatever it promises in return.',
  },
  {
    icon: '🧩',
    title: 'No APK, app or extension',
    desc: 'A website works on every phone and computer. An APK from outside the Play Store or a browser extension gets far more access to your device than a web page.',
  },
  {
    icon: '🔔',
    title: 'Block notification requests',
    desc: 'A downloader has no reason to send you notifications. If the browser asks “Allow notifications?”, tap Block: allowed sites can push ads to your phone later.',
  },
  {
    icon: '📄',
    title: 'Check what you got',
    desc: 'A TikTok download ends in .mp4, .mp3 or .jpg. If you get an .exe, .apk, .zip or a “player” to install, delete it without opening it.',
  },
  {
    icon: '📋',
    title: 'Clear about ads and limits',
    desc: 'Free tools run on ads and on upstream services that get busy. A site you can trust says which ads it runs and shows a plain error when a video cannot be fetched.',
  },
]

const ALTERNATIVES = [
  {
    name: 'TokDown',
    url: 'tokdown.org',
    highlight: true,
    pros: ['No account, app or extension', 'MP4, MP3 and photo slideshows', 'Also X videos, YouTube thumbnails, a compressor and a GIF maker'],
    cons: ['Shows ads, including a pop-under after a result', 'The no-watermark service is sometimes at capacity', 'No private videos or bulk download'],
  },
  {
    name: 'SnapTik',
    url: 'snaptik.app',
    highlight: false,
    pros: ['Long-running web downloader that needs only a link'],
    cons: ['Home page promotes its own mobile apps, which we did not test', 'We have not checked its ads or redirects'],
  },
  {
    name: 'SSSTik',
    url: 'ssstik.io',
    highlight: false,
    pros: ['Long-running web downloader that needs only a link'],
    cons: ['Home page points to mobile apps, which we did not test', 'We have not checked its ads or redirects'],
  },
  {
    name: 'cobalt',
    url: 'cobalt.tools',
    highlight: false,
    pros: ['Open source; its project page says no ads or trackers', 'Handles many sites besides TikTok'],
    cons: ['We have not tested it on TikTok links recently'],
  },
]

export default async function SnaptikAlternative({ params }: Props) {
  const { locale } = await params
  setRequestLocale(locale)
  if (locale !== 'en') notFound()

  return (
    <>
      <JsonLd data={jsonLd} />

      <div className="relative flex flex-col min-h-screen w-full">
        <main className="relative z-10 flex flex-col items-center w-full px-4 py-12">

          <div className="w-full max-w-2xl mb-8">
            <Link href="/" className="inline-flex items-center gap-2 text-xs font-medium" style={{ color: 'var(--t4)' }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M19 12H5M12 5l-7 7 7 7" />
              </svg>
              Back to downloader
            </Link>
          </div>

          <header className="w-full max-w-2xl mb-10 text-center">
            <p className="text-xs font-semibold mb-3 tracking-widest uppercase" style={{ color: 'var(--brand)' }}>Guide · Updated December 2026</p>
            <h1 className="text-3xl sm:text-4xl font-black mb-4 leading-tight" style={{ color: 'var(--t1)' }}>
              {H1}
            </h1>
            <p className="text-sm leading-relaxed max-w-lg mx-auto" style={{ color: 'var(--t3)' }}>
              What we could check about SnapTik and SSSTik ourselves, the warning signs that apply to any TikTok downloader, and what TokDown does, ads included.
            </p>
          </header>

          <section className="w-full max-w-2xl mb-10 faq-item" aria-labelledby="safe-h">
            <h2 id="safe-h" className="text-xl font-bold mb-4" style={{ color: 'var(--t1)' }}>Is SnapTik safe? Is SSSTik safe?</h2>
            <div className="flex flex-col gap-3 text-sm leading-relaxed" style={{ color: 'var(--t3)' }}>
              <p>
                We can only tell you what we checked. On 31 December 2026, snaptik.app and ssstik.io were both working websites that turn a TikTok link into a download, with no account needed. Both home pages also promoted mobile apps in the App Store and Google Play. We have not tested those apps or the ads on either site, so we are not going to call them safe or unsafe.
              </p>
              <p>
                What makes any downloader risky is easy to spot. The danger is rarely the video file. It is a fake button that opens an ad, a request to allow notifications, a prompt to install an APK or a “player”, or a form that wants your TikTok login. Use the website, paste the link, take the MP4, and say no to everything else. The checklist below works for SnapTik, SSSTik, TokDown and any site you find next.
              </p>
              <p>
                Whether keeping the video is allowed is a separate question about copyright and TikTok’s terms, covered in{' '}
                <Link href="/guide/is-it-legal-to-download-tiktok-videos" className="underline" style={{ color: 'var(--t2)' }}>is it legal to download TikTok videos</Link>.
              </p>
            </div>
          </section>

          {/* Phones only: first ad after the opening section instead of only at the end */}
          <div className="w-full max-w-2xl mb-12 md:hidden">
            <AdsterraBanner size="300x250" only="mobile" />
          </div>

          <Separator className="mb-10 max-w-2xl w-full" style={{ background: 'var(--line)' }} />

          <section className="w-full max-w-2xl mb-12" aria-labelledby="why-h">
            <h2 id="why-h" className="text-xl font-bold mb-6" style={{ color: 'var(--t1)' }}>
              How to tell if a TikTok downloader is safe
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {CHECKLIST.map(({ icon, title, desc }) => (
                <div key={title} className="feature-card">
                  <span className="text-2xl mb-3 block" aria-hidden>{icon}</span>
                  <h3 className="text-sm font-bold mb-1.5" style={{ color: 'var(--t1)' }}>{title}</h3>
                  <p className="text-xs leading-relaxed" style={{ color: 'var(--t4)' }}>{desc}</p>
                </div>
              ))}
            </div>
          </section>

          <Separator className="mb-10 max-w-2xl w-full" style={{ background: 'var(--line)' }} />

          {/* What TokDown does (no scores for other sites: we have no dated test of them) */}
          <section className="w-full max-w-2xl mb-12" aria-labelledby="compare-h">
            <h2 id="compare-h" className="text-xl font-bold mb-6" style={{ color: 'var(--t1)' }}>
              What TokDown does and does not do
            </h2>
            <div className="rounded-xl overflow-hidden overflow-x-auto" style={{ border: '1px solid var(--line)' }}>
              <table className="w-full text-sm" style={{ borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ background: 'rgba(139,108,255,0.08)' }}>
                    <th className="text-left px-4 py-3 font-semibold" style={{ color: 'var(--t2)', width: '40%' }}>Feature</th>
                    <th className="text-left px-4 py-3 font-semibold" style={{ color: 'var(--brand)' }}>TokDown</th>
                  </tr>
                </thead>
                <tbody>
                  {FACTS.map(({ feature, value }, i) => (
                    <tr key={feature} style={{ background: i % 2 === 0 ? 'var(--line)' : 'transparent', borderTop: '1px solid var(--line)' }}>
                      <td className="px-4 py-3" style={{ color: 'var(--t3)' }}>{feature}</td>
                      <td className="px-4 py-3" style={{ color: 'var(--t2)' }}>{value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-xs mt-3" style={{ color: 'var(--t4)' }}>
              We do not score other downloaders. Their ads and features change often and we have not run a dated test, so check any site, this one included, before you rely on it.
            </p>
          </section>

          <Separator className="mb-10 max-w-2xl w-full" style={{ background: 'var(--line)' }} />

          {/* Individual tool breakdowns */}
          <section className="w-full max-w-2xl mb-12" aria-labelledby="tools-h">
            <h2 id="tools-h" className="text-xl font-bold mb-6" style={{ color: 'var(--t1)' }}>
              SnapTik alternatives at a glance
            </h2>
            <div className="flex flex-col gap-3">
              {ALTERNATIVES.map(({ name, url, highlight, pros, cons }) => (
                <div
                  key={name}
                  className="faq-item"
                  style={highlight ? { borderLeft: '2px solid var(--brand)' } : {}}
                >
                  <div className="flex items-center gap-2 mb-3">
                    <h3 className="text-sm font-bold" style={{ color: highlight ? 'var(--brand)' : 'var(--t1)' }}>{name}</h3>
                    <span className="text-xs" style={{ color: 'var(--t4)' }}>({url})</span>
                    {highlight && (
                      <span className="text-xs px-2 py-0.5 rounded-full font-semibold" style={{ background: 'rgba(139,108,255,0.15)', color: 'var(--brand)', border: '1px solid rgba(139,108,255,0.3)' }}>
                        This site
                      </span>
                    )}
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-xs font-semibold mb-1.5" style={{ color: 'var(--success)' }}>Pros</p>
                      <ul className="flex flex-col gap-1">
                        {pros.map((p) => (
                          <li key={p} className="text-xs" style={{ color: 'var(--t3)' }}>+ {p}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <p className="text-xs font-semibold mb-1.5" style={{ color: 'var(--danger)' }}>Cons</p>
                      <ul className="flex flex-col gap-1">
                        {cons.map((c) => (
                          <li key={c} className="text-xs" style={{ color: 'var(--t3)' }}>− {c}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <Separator className="mb-10 max-w-2xl w-full" style={{ background: 'var(--line)' }} />

          {/* CTA */}
          <section className="w-full max-w-2xl mb-12 text-center">
            <p className="text-sm mb-2" style={{ color: 'var(--t2)' }}>Want to try TokDown? It is free and needs no account or app.</p>
            <p className="text-xs mb-5" style={{ color: 'var(--t4)' }}>Paste a public TikTok link to save the video or its sound.</p>
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-bold text-sm text-white transition-opacity hover:opacity-90"
              style={{ background: 'linear-gradient(135deg, var(--brand) 0%, var(--brand-2) 100%)' }}
            >
              Open the TikTok downloader →
            </Link>
          </section>

          <Separator className="mb-10 max-w-2xl w-full" style={{ background: 'var(--line)' }} />

          <GuideFaq title="SnapTik and SSSTik FAQ" faq={FAQ} />

          <Separator className="mb-10 max-w-2xl w-full" style={{ background: 'var(--line)' }} />

          <section className="w-full max-w-2xl mb-4" aria-labelledby="related-h">
            <h2 id="related-h" className="text-xl font-bold mb-6" style={{ color: 'var(--t1)' }}>
              Related guides
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <Link href="/guide/download-tiktok-without-watermark" className="feature-card no-underline" style={{ display: 'block' }}>
                <span className="text-2xl mb-3 block" aria-hidden>📖</span>
                <h3 className="text-sm font-bold mb-1" style={{ color: 'var(--t1)' }}>Download without watermark</h3>
                <p className="text-xs" style={{ color: 'var(--t4)' }}>Step by step for iPhone, Android, PC and Mac.</p>
              </Link>
              <Link href="/guide/tiktok-downloader-chrome" className="feature-card no-underline" style={{ display: 'block' }}>
                <span className="text-2xl mb-3 block" aria-hidden>🧩</span>
                <h3 className="text-sm font-bold mb-1" style={{ color: 'var(--t1)' }}>Chrome without an extension</h3>
                <p className="text-xs" style={{ color: 'var(--t4)' }}>Why a website is safer than a downloader add-on.</p>
              </Link>
              <Link href="/guide/tiktok-to-mp4" className="feature-card no-underline" style={{ display: 'block' }}>
                <span className="text-2xl mb-3 block" aria-hidden>🎬</span>
                <h3 className="text-sm font-bold mb-1" style={{ color: 'var(--t1)' }}>TikTok to MP4</h3>
                <p className="text-xs" style={{ color: 'var(--t4)' }}>What resolution you really get, and why there is no 4K.</p>
              </Link>
              <Link href="/guide/tiktok-to-mp3" className="feature-card no-underline" style={{ display: 'block' }}>
                <span className="text-2xl mb-3 block" aria-hidden>🎵</span>
                <h3 className="text-sm font-bold mb-1" style={{ color: 'var(--t1)' }}>TikTok to MP3</h3>
                <p className="text-xs" style={{ color: 'var(--t4)' }}>Save just the sound of a TikTok.</p>
              </Link>
            </div>
          </section>
          <div className="w-full max-w-2xl px-4 pb-12">
            <AdsterraBanner size="responsive" />
          </div>
        </main>

        <footer className="relative z-10 border-t text-center py-6 px-4" style={{ borderColor: 'var(--line)', color: 'var(--t4)' }}>
          <nav className="flex flex-wrap justify-center gap-5 mb-3">
            {[
              { href: '/', label: 'Downloader' },
              { href: '/tools', label: 'All tools' }, { href: '/guide', label: 'All guides' },              { href: '/about', label: 'About' },
              { href: '/guide/download-tiktok-without-watermark', label: 'No Watermark Guide' },
              { href: '/guide/tiktok-to-mp3', label: 'TikTok to MP3' },
              { href: '/privacy', label: 'Privacy' },
              { href: '/terms', label: 'Terms' },
            ].map(({ href, label }) => (
              <Link key={href} href={href} className="text-xs hover:underline" style={{ color: 'var(--t4)' }}>{label}</Link>
            ))}
          </nav>
          <p className="text-xs">© {new Date().getFullYear()} TokDown. Not affiliated with TikTok or ByteDance.</p>
        </footer>
      </div>
    </>
  )
}
