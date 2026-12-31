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
const SLUG = '/guide/download-tiktok-playlist'
const H1 = 'Download TikTok Playlists and Favorites, One by One'
const DESCRIPTION = 'Can you download a whole TikTok playlist or your Favorites? What works (one by one, your data export), what bulk downloaders risk, how to stay organized.'

export const metadata: Metadata = pageMetadata({
  locale: 'en',
  path: SLUG,
  title: 'Download TikTok Playlists & Favorites, One by One',
  description: DESCRIPTION,
  translated: false,
  ogType: 'article',
})

// Rendered visibly by <GuideFaq> and mirrored in FAQPage JSON-LD.
const FAQ = [
  { q: 'Can you download a whole TikTok playlist at once?', a: 'Not with TokDown. It takes one video link at a time, and a playlist link is not a video link. Open each video in the playlist, copy its link and paste it in turn. With the TikTok tab and TokDown side by side, that takes a few seconds per video.' },
  { q: 'Can I download all my TikTok Favorites?', a: 'Not in one go. Favorites is a list inside the app, with no single link a downloader can read. Open the Favorites tab on your profile, play each video, copy its link and download it the same way as a playlist video.' },
  { q: 'Is there a TikTok bulk downloader?', a: 'Some tools promise one. They either ask you to paste every link anyway, run a script in your browser, or want your TikTok login so they can scroll your account for you. Scripts break whenever TikTok changes its site, TikTok’s terms forbid automated extraction, and handing over your password risks the account. One by one is slower but safe.' },
  { q: 'How do I download all my own TikTok videos?', a: 'TikTok’s Download your data request gives you an archive of your account data, not a folder of video files. For the videos themselves, save each one from the app (Share, then Save video) or paste the link of each public post into TokDown, which gets the copy without the logo when its no-watermark service has capacity.' },
  { q: 'Is there a limit on how many videos I can download?', a: 'TokDown sets no quota and needs no account. The service that fetches clean TikTok files gets busy at peak times, so after many downloads in a row you may see a “try again” message or a watermarked file. Wait a few minutes and carry on.' },
]

const dates = pageDates(SLUG)
const jsonLd = [
  article({ locale: 'en', path: SLUG, headline: H1, description: DESCRIPTION, datePublished: dates.published, dateModified: dates.modified }),
  faqPage(FAQ),
  breadcrumbs('en', [{ name: 'Guides', path: '/guide' }, { name: 'TikTok Playlists', path: SLUG }]),
]

const STEPS = [
  { n: 1, title: 'Open the playlist or your Favorites', body: 'A creator’s playlists sit on their profile, above the video grid. Your saved videos are in the Favorites tab on your own profile (the bookmark icon).' },
  { n: 2, title: 'Play the first video', body: 'Tap the first video you want to keep. It opens in the normal full-screen view.' },
  { n: 3, title: 'Copy its link', body: 'Tap Share (the arrow) and then Copy link. On a computer, copy the address from the browser bar.' },
  { n: 4, title: 'Download it with TokDown', body: 'Paste the link into tokdown.org, click Download Video, then the HD button. “HD · No Watermark” is the clean file; “HD · With watermark” means the no-watermark service is busy and you are getting TikTok’s own copy.' },
  { n: 5, title: 'Go back and repeat', body: 'Return to the playlist, open the next video and do the same. If a “try again” message appears after a long run, pause for a few minutes.' },
]

const TIPS = [
  { title: 'Make a folder first', body: 'Create a folder named after the playlist before you start and move each file in as it lands. Files are named after the video caption, and twenty of them in Downloads get confusing fast.' },
  { title: 'Copy links in a batch on a computer', body: 'Open the videos in separate tabs, then work through them: copy a link, switch to TokDown, paste, download, close the tab. It is quicker than going back and forth on a phone.' },
  { title: 'Number the files if order matters', body: 'Rename files as 01, 02, 03 and so on while you download. A playlist keeps its order on TikTok, but your Downloads folder sorts by name or date.' },
  { title: 'Request your data for a record', body: 'In Settings and privacy, look for Download your data (under Account on most app versions). The archive lists your posts and activity, which is a useful record, but it is not a bundle of video files.' },
]

export default async function DownloadTikTokPlaylist({ params }: Props) {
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
              There is no single link that downloads a whole TikTok playlist or your Favorites. Here is the quickest way to save them one video at a time, and why bulk tools are not worth the risk.
            </p>
          </header>

          <section className="w-full max-w-2xl mb-10 faq-item" aria-labelledby="reality-h">
            <h2 id="reality-h" className="text-xl font-bold mb-4" style={{ color: 'var(--t1)' }}>Can you download a TikTok playlist?</h2>
            <p className="text-sm leading-relaxed mb-3" style={{ color: 'var(--t3)' }}>
              Yes, but only video by video. Every video in a playlist or in your Favorites has its own link, and a downloader like TokDown saves one link at a time. A playlist link or a profile link on its own gives a downloader nothing to fetch.
            </p>
            <p className="text-sm leading-relaxed" style={{ color: 'var(--t3)' }}>
              Sites that advertise a “playlist download” either take the links one by one behind the scenes, ask you to paste each link anyway, or run browser scripts that break when TikTok changes its pages. The ones that ask you to log in with your TikTok account are the ones to avoid.
            </p>
          </section>

          {/* Phones only: first ad after the opening section instead of only at the end */}
          <div className="w-full max-w-2xl mb-12 md:hidden">
            <AdsterraBanner size="300x250" only="mobile" />
          </div>

          <Separator className="mb-10 max-w-2xl w-full" style={{ background: 'var(--line)' }} />

          <section className="w-full max-w-2xl mb-12" aria-labelledby="steps-h">
            <h2 id="steps-h" className="text-xl font-bold mb-6" style={{ color: 'var(--t1)' }}>How to download a TikTok playlist or your Favorites</h2>
            <ol className="flex flex-col gap-4 list-none p-0 m-0">
              {STEPS.map(({ n, title, body }) => (
                <li key={n} className="faq-item flex gap-4">
                  <span className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-sm font-black" style={{ background: 'rgba(139,108,255,0.15)', color: 'var(--brand)', border: '1px solid rgba(139,108,255,0.3)' }}>{n}</span>
                  <div>
                    <h3 className="text-sm font-bold mb-1" style={{ color: 'var(--t1)' }}>{title}</h3>
                    <p className="text-sm leading-relaxed" style={{ color: 'var(--t3)' }}>{body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <Separator className="mb-10 max-w-2xl w-full" style={{ background: 'var(--line)' }} />

          <section className="w-full max-w-2xl mb-12 text-center">
            <p className="text-sm mb-4" style={{ color: 'var(--t3)' }}>No account and no quota: save as many as you need, one link at a time.</p>
            <Link href="/" className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-bold text-sm text-white transition-opacity hover:opacity-90" style={{ background: 'linear-gradient(135deg, var(--brand) 0%, var(--brand-2) 100%)' }}>
              Open the TikTok downloader →
            </Link>
          </section>

          <Separator className="mb-10 max-w-2xl w-full" style={{ background: 'var(--line)' }} />

          <section className="w-full max-w-2xl mb-12" aria-labelledby="tips-h">
            <h2 id="tips-h" className="text-xl font-bold mb-6" style={{ color: 'var(--t1)' }}>Tips for saving many TikToks</h2>
            <div className="flex flex-col gap-3">
              {TIPS.map(({ title, body }) => (
                <div key={title} className="faq-item">
                  <h3 className="text-sm font-bold mb-1.5" style={{ color: 'var(--brand)' }}>{title}</h3>
                  <p className="text-sm leading-relaxed" style={{ color: 'var(--t3)' }}>{body}</p>
                </div>
              ))}
            </div>
          </section>

          <Separator className="mb-10 max-w-2xl w-full" style={{ background: 'var(--line)' }} />

          <GuideFaq title="Playlist and Favorites FAQ" faq={FAQ} />

          <Separator className="mb-10 max-w-2xl w-full" style={{ background: 'var(--line)' }} />

          <section className="w-full max-w-2xl mb-4" aria-labelledby="related-h">
            <h2 id="related-h" className="text-xl font-bold mb-6" style={{ color: 'var(--t1)' }}>Related guides</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                { href: '/guide/download-tiktok-on-pc', icon: '💻', title: 'Download TikTok on PC and Mac', desc: 'The fastest routine for saving several videos on a computer.' },
                { href: '/guide/download-tiktok-without-watermark', icon: '🚫', title: 'Download without watermark', desc: 'Step by step for every device.' },
                { href: '/guide/download-tiktok-private-video', icon: '🔒', title: 'Private TikTok videos', desc: 'Which videos can be saved, and which cannot.' },
                { href: '/guide/download-tiktok-on-iphone', icon: '📱', title: 'Save to iPhone Camera Roll', desc: 'Move downloads from Files into Photos.' },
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
