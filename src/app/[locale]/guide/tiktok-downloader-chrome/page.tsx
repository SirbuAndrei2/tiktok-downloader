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
const SLUG = '/guide/tiktok-downloader-chrome'
const H1 = 'TikTok Downloader for Chrome, No Extension Needed'
const DESCRIPTION = 'Download TikTok videos in Chrome or on a Chromebook without installing an extension: paste the link, save the MP4, and why extensions are a risk.'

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
  { q: 'Do I need a Chrome extension to download TikTok videos?', a: 'No. Open tokdown.org in a normal Chrome tab, paste the TikTok link and click Download Video. Chrome saves the MP4 like any other download, and nothing gets installed.' },
  { q: 'Is a TikTok downloader Chrome extension safe?', a: 'Some are fine, but you are trusting more than a website. A downloader extension usually needs permission to read and change the pages you visit, so a badly made one, or one that is later sold to a new owner, can inject ads or track your browsing. A website gets none of that access.' },
  { q: 'Where does Chrome save downloaded TikTok videos?', a: 'In your Downloads folder: C:\\Users\\YourName\\Downloads on Windows, Downloads in Finder on a Mac, and My files → Downloads on a Chromebook. Press Ctrl+J (Cmd+Shift+J on a Mac) to see the list in Chrome.' },
  { q: 'Can I download TikTok videos on a Chromebook?', a: 'Yes. TokDown runs in Chrome on ChromeOS like on any other computer. The MP4 lands in My files → Downloads and opens in the Gallery app.' },
  { q: 'Does it work in Chrome for Android?', a: 'Yes. Chrome on Android does not support extensions at all, so a website is the only option there anyway. Paste the link, tap Download Video, and the file goes to Downloads, where your Gallery or Google Photos picks it up.' },
  { q: 'What about Firefox, Edge or Safari?', a: 'The same steps work in every current browser. The advice on extensions applies to Firefox and Edge add-ons too: you do not need one to save a TikTok.' },
]

const dates = pageDates(SLUG)
const jsonLd = [
  article({ locale: 'en', path: SLUG, headline: H1, description: DESCRIPTION, datePublished: dates.published, dateModified: dates.modified }),
  faqPage(FAQ),
  breadcrumbs('en', [{ name: 'Guides', path: '/guide' }, { name: 'TikTok Downloader for Chrome', path: SLUG }]),
]

const STEPS = [
  { n: 1, title: 'Copy the TikTok link', body: 'On tiktok.com, open the video and copy the address from the bar at the top (Ctrl+C, or Cmd+C on a Mac). In the phone app, tap Share and then Copy link.' },
  { n: 2, title: 'Open TokDown in a new tab', body: 'Press Ctrl+T (Cmd+T on a Mac), type tokdown.org and press Enter.' },
  { n: 3, title: 'Paste and press Download Video', body: 'Click the box, paste with Ctrl+V or Cmd+V (or click Paste), then click Download Video.' },
  { n: 4, title: 'Click the HD button', body: '“HD · No Watermark” saves the clean file. If it reads “HD · With watermark”, the no-watermark service is at capacity and you would get TikTok’s own file with the logo; try again in a few minutes if you want it clean.' },
  { n: 5, title: 'Open the file', body: 'Chrome shows the finished download under the download icon at the top right. Click it to open the MP4, or press Ctrl+J (Cmd+Shift+J on a Mac) for the full list.' },
]

const TIPS = [
  { title: 'Video opens in a tab instead of saving?', body: 'Right-click the download button and choose “Save link as…”. Chrome then asks where to put the MP4.' },
  { title: 'Pick a folder for your TikToks', body: 'Chrome → Settings → Downloads → Location → Change. Or turn on “Ask where to save each file before downloading” to file each clip as you go.' },
  { title: 'Allow several downloads for photo posts', body: 'Slideshows save as separate images. The first time, Chrome asks whether tokdown.org may download multiple files: click Allow.' },
  { title: 'Keep the TikTok tab and TokDown side by side', body: 'Copy in one tab, switch with Ctrl+Tab, paste in the other. It is the fastest way to save several videos, since there is no bulk download.' },
]

export default async function TikTokDownloaderChrome({ params }: Props) {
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
            <p className="text-xs font-semibold mb-3 tracking-widest uppercase" style={{ color: 'var(--brand)' }}>Chrome guide · Updated December 2026</p>
            <h1 className="text-3xl sm:text-4xl font-black mb-4 leading-tight" style={{ color: 'var(--t1)' }}>
              {H1}
            </h1>
            <p className="text-sm leading-relaxed max-w-lg mx-auto" style={{ color: 'var(--t3)' }}>
              Most people searching for a TikTok downloader Chrome extension only need a website. Here is how to save TikToks in Chrome on Windows, Mac or a Chromebook, and why an extension is the riskier choice.
            </p>
          </header>

          <section className="w-full max-w-2xl mb-12" aria-labelledby="steps-h">
            <h2 id="steps-h" className="text-xl font-bold mb-6" style={{ color: 'var(--t1)' }}>How to download TikTok videos in Chrome</h2>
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

          {/* Phones only: first ad after the opening section instead of only at the end */}
          <div className="w-full max-w-2xl mb-12 md:hidden">
            <AdsterraBanner size="300x250" only="mobile" />
          </div>

          <Separator className="mb-10 max-w-2xl w-full" style={{ background: 'var(--line)' }} />

          <section className="w-full max-w-2xl mb-12 text-center">
            <p className="text-sm mb-4" style={{ color: 'var(--t3)' }}>Link copied? Paste it on the home page.</p>
            <Link href="/" className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-bold text-sm text-white transition-opacity hover:opacity-90" style={{ background: 'linear-gradient(135deg, var(--brand) 0%, var(--brand-2) 100%)' }}>
              Open the TikTok downloader →
            </Link>
          </section>

          <Separator className="mb-10 max-w-2xl w-full" style={{ background: 'var(--line)' }} />

          <section className="w-full max-w-2xl mb-12" aria-labelledby="ext-h">
            <h2 id="ext-h" className="text-xl font-bold mb-4" style={{ color: 'var(--t1)' }}>Why skip the Chrome extension</h2>
            <div className="faq-item text-sm leading-relaxed flex flex-col gap-3" style={{ color: 'var(--t3)' }}>
              <p>
                A downloader extension has to see the TikTok page to add its button, so it usually asks for permission to read and change your data on the sites you visit, often on every site. Chrome shows that warning when you install it. The extension then updates itself in the background, and if the developer sells it or gets careless, the next update can start injecting ads or collecting your browsing history without asking again.
              </p>
              <p>
                A website only runs on its own page, and only while the tab is open. TokDown cannot see your other tabs, your TikTok account or your browser data. If you already installed a downloader extension you no longer use, remove it at chrome://extensions.
              </p>
            </div>
          </section>

          <Separator className="mb-10 max-w-2xl w-full" style={{ background: 'var(--line)' }} />

          <section className="w-full max-w-2xl mb-12" aria-labelledby="cb-h">
            <h2 id="cb-h" className="text-xl font-bold mb-4" style={{ color: 'var(--t1)' }}>TikTok downloader on a Chromebook</h2>
            <div className="faq-item text-sm leading-relaxed flex flex-col gap-3" style={{ color: 'var(--t3)' }}>
              <p>
                A Chromebook works exactly like Chrome on any other computer. Open the video on tiktok.com, copy the address, paste it into TokDown and click the HD button. The MP4 goes to My files → Downloads, and the Gallery app plays it.
              </p>
              <p>
                School and work Chromebooks are the exception: an administrator can block downloads or certain sites. If the download never starts and Chrome shows a “blocked by your administrator” message, that is a device policy, and only whoever manages the Chromebook can change it.
              </p>
            </div>
          </section>

          <Separator className="mb-10 max-w-2xl w-full" style={{ background: 'var(--line)' }} />

          <section className="w-full max-w-2xl mb-12" aria-labelledby="tips-h">
            <h2 id="tips-h" className="text-xl font-bold mb-6" style={{ color: 'var(--t1)' }}>Chrome tips</h2>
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

          <GuideFaq title="Chrome FAQ" faq={FAQ} />

          <Separator className="mb-10 max-w-2xl w-full" style={{ background: 'var(--line)' }} />

          <section className="w-full max-w-2xl mb-4" aria-labelledby="related-h">
            <h2 id="related-h" className="text-xl font-bold mb-6" style={{ color: 'var(--t1)' }}>Related guides</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                { href: '/guide/download-tiktok-on-pc', icon: '💻', title: 'Download TikTok on PC and Mac', desc: 'Where files go on Windows and macOS, and what to do when they do not.' },
                { href: '/guide/snaptik-alternative', icon: '🛡️', title: 'Is SnapTik safe?', desc: 'A checklist for judging any TikTok downloader.' },
                { href: '/guide/tiktok-to-mp4', icon: '🎬', title: 'TikTok to MP4', desc: 'What resolution and format the file really has.' },
                { href: '/guide/download-tiktok-without-watermark', icon: '🚫', title: 'Download without watermark', desc: 'Full walkthrough for every device.' },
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
