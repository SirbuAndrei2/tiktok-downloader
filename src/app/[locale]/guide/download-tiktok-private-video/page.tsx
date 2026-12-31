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
const SLUG = '/guide/download-tiktok-private-video'
const H1 = 'Can You Download Private TikTok Videos?'
const DESCRIPTION = 'Can you download private TikTok videos? What is possible, what is not, and how to save your own private TikTok videos from the app, the legitimate way.'

export const metadata: Metadata = pageMetadata({
  locale: 'en',
  path: SLUG,
  title: H1,
  description: DESCRIPTION,
  translated: false,
  ogType: 'article',
})

// Rendered visibly by <GuideFaq> and mirrored in FAQPage JSON-LD.
const FAQ = [
  { q: 'Can you download someone else’s private TikTok video?', a: 'No. A private video only plays for the owner and the followers they approved, and only while those people are logged in. No web downloader, TokDown included, can fetch it. A site that claims it can is either not telling the truth or wants your TikTok login.' },
  { q: 'How do I download my own private TikTok videos?', a: 'From the TikTok app. Open the video on your profile, tap Share (or the ⋯ menu) and choose Save video. TikTok keeps download options for your own content even when other people cannot download it. The saved copy usually carries the TikTok logo and your username.' },
  { q: 'Can I download all my private TikTok videos at once?', a: 'Not as video files. TikTok’s Download your data request gives you an archive of your account data, not your videos. Save each private video from the app, one at a time.' },
  { q: 'Can I download a friends-only TikTok?', a: 'Not with a web downloader. Friends-only posts are not public, so they only play for approved friends inside the app. If the creator allows saving, the Save video option there works; otherwise ask the creator for the file.' },
  { q: 'Why does a public video have no Save button?', a: 'That is a different setting. The creator turned video downloads off, or is under 16, and TikTok then hides Save video for everyone else. Our guide to the missing Save video option explains each case.' },
  { q: 'Do “private TikTok downloader” sites work?', a: 'They cannot do what the name says without logging in as someone who is allowed to watch. The ones that ask for your username and password put your account at risk. Never give a website your TikTok password.' },
]

const dates = pageDates(SLUG)
const jsonLd = [
  article({ locale: 'en', path: SLUG, headline: H1, description: DESCRIPTION, datePublished: dates.published, dateModified: dates.modified }),
  faqPage(FAQ),
  breadcrumbs('en', [{ name: 'Guides', path: '/guide' }, { name: 'Private TikTok Videos', path: SLUG }]),
]

const PRIVACY_LEVELS = [
  { level: 'Public', downloadable: true, note: 'Anyone can watch it, so a web downloader can fetch it from its link' },
  { level: 'Friends', downloadable: null, note: 'Only inside the TikTok app, as an approved friend, if the creator allows saving' },
  { level: 'Private account or Only me', downloadable: false, note: 'No outside tool can fetch it. The owner can still save it from the app' },
]

const OWN_STEPS = [
  { n: 1, title: 'Open the video on your profile', body: 'Tap Profile at the bottom of the app, then tap the private video in your grid.' },
  { n: 2, title: 'Open the share menu', body: 'Tap Share (the arrow), or the ⋯ button on some app versions.' },
  { n: 3, title: 'Tap Save video', body: 'TikTok saves the video to your camera roll or gallery. Menu names can differ slightly between app versions.' },
]

const ALTERNATIVES = [
  { icon: '📥', title: 'Save your own from the app', body: 'Use Save video on your own posts, as above. It works for private and Only me posts, with TikTok’s watermark on the copy.' },
  { icon: '💬', title: 'Ask the creator', body: 'For someone else’s private video, ask them to send you the file or to share it publicly. It is the only route that respects their choice.' },
  { icon: '🔖', title: 'Keep it in Favorites', body: 'If you follow a private account, tap the bookmark icon. The video stays in your Favorites tab for as long as the creator keeps it up.' },
  { icon: '🖥️', title: 'Screen recording', body: 'It captures whatever plays on your screen, buttons and captions included, at your screen’s resolution. The creator’s privacy choice and copyright still apply to the recording.' },
]

export default async function DownloadPrivateTikTok({ params }: Props) {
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
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M19 12H5M12 5l-7 7 7 7" /></svg>
              Back to downloader
            </Link>
          </div>

          <header className="w-full max-w-2xl mb-10 text-center">
            <p className="text-xs font-semibold mb-3 tracking-widest uppercase" style={{ color: 'var(--brand)' }}>Guide · Updated December 2026</p>
            <h1 className="text-3xl sm:text-4xl font-black mb-4 leading-tight" style={{ color: 'var(--t1)' }}>
              {H1}
            </h1>
            <p className="text-sm leading-relaxed max-w-lg mx-auto" style={{ color: 'var(--t3)' }}>
              Your own, yes, from the TikTok app. Someone else’s, no. Here is why, how to save your own private videos, and what to do about the rest.
            </p>
          </header>

          <section className="w-full max-w-2xl mb-10 faq-item" aria-labelledby="answer-h">
            <h2 id="answer-h" className="text-xl font-bold mb-4" style={{ color: 'var(--t1)' }}>The short answer</h2>
            <p className="text-sm leading-relaxed mb-3" style={{ color: 'var(--t3)' }}>
              Another person’s private TikTok cannot be downloaded by TokDown or any other outside tool. TikTok only plays a private video for its owner and the followers they approved, and only while they are logged in, so there is no public file for a downloader to fetch.
            </p>
            <p className="text-sm leading-relaxed" style={{ color: 'var(--t3)' }}>
              A site or app that says it downloads private TikToks is either not delivering what it promises or asking for a TikTok username and password to log in for you. Never hand those over.
            </p>
          </section>

          {/* Phones only: first ad after the opening section instead of only at the end */}
          <div className="w-full max-w-2xl mb-12 md:hidden">
            <AdsterraBanner size="300x250" only="mobile" />
          </div>

          <Separator className="mb-10 max-w-2xl w-full" style={{ background: 'var(--line)' }} />

          <section className="w-full max-w-2xl mb-12" aria-labelledby="own-h">
            <h2 id="own-h" className="text-xl font-bold mb-4" style={{ color: 'var(--t1)' }}>How to download your own private TikTok videos</h2>
            <p className="text-sm leading-relaxed mb-6" style={{ color: 'var(--t3)' }}>
              TikTok keeps download options for your own posts, even when your account is private and nobody else can save them. The copy usually has the TikTok logo and your username on it.
            </p>
            <ol className="flex flex-col gap-4 list-none p-0 m-0">
              {OWN_STEPS.map(({ n, title, body }) => (
                <li key={n} className="faq-item flex gap-4">
                  <span className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-sm font-black" style={{ background: 'rgba(139,108,255,0.15)', color: 'var(--brand)', border: '1px solid rgba(139,108,255,0.3)' }}>{n}</span>
                  <div>
                    <h3 className="text-sm font-bold mb-1" style={{ color: 'var(--t1)' }}>{title}</h3>
                    <p className="text-sm leading-relaxed" style={{ color: 'var(--t3)' }}>{body}</p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="text-sm leading-relaxed mt-4" style={{ color: 'var(--t3)' }}>
              There is no way to save all your private videos at once. TikTok’s Download your data request is an archive of account data, not a folder of videos, so plan on saving them one by one.
            </p>
          </section>

          <Separator className="mb-10 max-w-2xl w-full" style={{ background: 'var(--line)' }} />

          <section className="w-full max-w-2xl mb-12" aria-labelledby="levels-h">
            <h2 id="levels-h" className="text-xl font-bold mb-6" style={{ color: 'var(--t1)' }}>Which TikTok videos can be downloaded</h2>
            <div className="rounded-xl overflow-hidden" style={{ border: '1px solid var(--line)' }}>
              <table className="w-full text-sm" style={{ borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ background: 'rgba(139,108,255,0.08)' }}>
                    <th className="text-left px-4 py-3 font-semibold" style={{ color: 'var(--t2)' }}>Who can watch</th>
                    <th className="text-center px-4 py-3 font-semibold" style={{ color: 'var(--t2)' }}>Web downloader?</th>
                    <th className="text-left px-4 py-3 font-semibold" style={{ color: 'var(--t2)' }}>Notes</th>
                  </tr>
                </thead>
                <tbody>
                  {PRIVACY_LEVELS.map(({ level, downloadable, note }, i) => (
                    <tr key={level} style={{ background: i % 2 === 0 ? 'var(--line)' : 'transparent', borderTop: '1px solid var(--line)' }}>
                      <td className="px-4 py-3 font-medium" style={{ color: 'var(--t2)' }}>{level}</td>
                      <td className="px-4 py-3 text-center">
                        {downloadable === true ? <span style={{ color: 'var(--success)' }}>✓ Yes</span> : downloadable === false ? <span style={{ color: 'var(--brand)' }}>✗ No</span> : <span style={{ color: 'var(--brand-2)' }}>⚠ App only</span>}
                      </td>
                      <td className="px-4 py-3 text-xs" style={{ color: 'var(--t3)' }}>{note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-xs mt-3" style={{ color: 'var(--t4)' }}>
              A public video with no Save button is a different case: the creator turned downloads off, or is under 16. See{' '}
              <Link href="/guide/tiktok-no-save-video-option" className="underline">no Save video option on TikTok</Link>.
            </p>
          </section>

          <Separator className="mb-10 max-w-2xl w-full" style={{ background: 'var(--line)' }} />

          <section className="w-full max-w-2xl mb-12" aria-labelledby="alternatives-h">
            <h2 id="alternatives-h" className="text-xl font-bold mb-6" style={{ color: 'var(--t1)' }}>What you can do instead</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {ALTERNATIVES.map(({ icon, title, body }) => (
                <div key={title} className="feature-card">
                  <span className="text-2xl mb-3 block" aria-hidden>{icon}</span>
                  <h3 className="text-sm font-bold mb-1.5" style={{ color: 'var(--t1)' }}>{title}</h3>
                  <p className="text-xs leading-relaxed" style={{ color: 'var(--t4)' }}>{body}</p>
                </div>
              ))}
            </div>
          </section>

          <Separator className="mb-10 max-w-2xl w-full" style={{ background: 'var(--line)' }} />

          <section className="w-full max-w-2xl mb-12 text-center">
            <p className="text-sm mb-4" style={{ color: 'var(--t3)' }}>Saving a public TikTok instead? Paste its link on the home page.</p>
            <Link href="/" className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-bold text-sm text-white transition-opacity hover:opacity-90" style={{ background: 'linear-gradient(135deg, var(--brand) 0%, var(--brand-2) 100%)' }}>
              Download a public TikTok video →
            </Link>
          </section>

          <Separator className="mb-10 max-w-2xl w-full" style={{ background: 'var(--line)' }} />

          <GuideFaq title="Private TikTok FAQ" faq={FAQ} />

          <Separator className="mb-10 max-w-2xl w-full" style={{ background: 'var(--line)' }} />

          <section className="w-full max-w-2xl mb-4" aria-labelledby="related-h">
            <h2 id="related-h" className="text-xl font-bold mb-6" style={{ color: 'var(--t1)' }}>Related guides</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                { href: '/guide/tiktok-no-save-video-option', icon: '⛔', title: 'No Save video option', desc: 'Why the button disappears on public videos.' },
                { href: '/guide/save-tiktok-draft', icon: '📝', title: 'Save TikTok drafts', desc: 'Get a draft into your camera roll without posting it publicly.' },
                { href: '/guide/is-it-legal-to-download-tiktok-videos', icon: '⚖️', title: 'Is it legal?', desc: 'What copyright law and TikTok’s terms say.' },
                { href: '/guide/download-tiktok-without-watermark', icon: '🚫', title: 'Download without watermark', desc: 'For public videos, on any device.' },
              ].map(({ href, icon, title, desc }) => (
                <Link key={href} href={href} className="feature-card no-underline" style={{ display: 'block' }}>
                  <span className="text-2xl mb-3 block" aria-hidden>{icon}</span>
                  <h3 className="text-sm font-bold mb-1" style={{ color: 'var(--t1)' }}>{title}</h3>
                  <p className="text-xs" style={{ color: 'var(--t4)' }}>{desc}</p>
                </Link>
              ))}
            </div>
          </section>
          <div className="w-full max-w-2xl px-4 pb-12">
            <AdsterraBanner size="responsive" />
          </div>
        </main>

        <footer className="relative z-10 border-t text-center py-6 px-4" style={{ borderColor: 'var(--line)', color: 'var(--t4)' }}>
          <nav className="flex flex-wrap justify-center gap-5 mb-3">
            {[{ href: '/', label: 'Downloader' }, { href: '/tools', label: 'All tools' }, { href: '/guide', label: 'All guides' }, { href: '/about', label: 'About' }, { href: '/guide/download-tiktok-without-watermark', label: 'No Watermark Guide' }, { href: '/guide/tiktok-to-mp3', label: 'TikTok to MP3' }, { href: '/privacy', label: 'Privacy' }, { href: '/terms', label: 'Terms' }].map(({ href, label }) => (
              <Link key={href} href={href} className="text-xs hover:underline" style={{ color: 'var(--t4)' }}>{label}</Link>
            ))}
          </nav>
          <p className="text-xs">© {new Date().getFullYear()} TokDown. Not affiliated with TikTok or ByteDance.</p>
        </footer>
      </div>
    </>
  )
}
