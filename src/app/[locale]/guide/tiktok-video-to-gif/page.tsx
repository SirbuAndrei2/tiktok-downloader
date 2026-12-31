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
const SLUG = '/guide/tiktok-video-to-gif'
const H1 = 'TikTok to GIF Converter: Free, Discord-Ready'
const DESCRIPTION = 'Turn a TikTok into a GIF for Discord, chats or slides: download the HD MP4, then convert it in your browser. Free, and nothing is uploaded.'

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
  { q: 'Can I convert a TikTok to a GIF directly?', a: 'Not in one click, because a TikTok link points to a video. Save the MP4 with TokDown first, then open it in the MP4 to GIF converter at tokdown.org/mp4-to-gif. Both steps run in the browser and take about a minute.' },
  { q: 'How do I turn a TikTok into a Discord GIF?', a: 'Download the MP4, convert a 3 to 6 second part at 480 px wide and 12 to 15 fps, and drag the GIF into the Discord chat. Discord’s free upload limit is 20 MB per file. If the GIF comes out bigger, shorten it or pick a narrower width.' },
  { q: 'Why is my TikTok GIF blurry or huge?', a: 'GIF can only show 256 colors per frame and stores far more data than an MP4, so long or wide GIFs balloon fast. Start from the HD MP4, keep the clip short and use 12 to 15 fps at 480 px. TokDown builds a color palette for each clip, which keeps faces, text and gradients cleaner at a smaller size.' },
  { q: 'Does the GIF keep the TikTok sound?', a: 'No. GIF has no audio track at all. If you need the sound, keep the MP4, or save the audio separately with the TikTok to MP3 guide.' },
  { q: 'Can I make a GIF from a TikTok on iPhone?', a: 'Yes. Download the MP4 in Safari, open tokdown.org/mp4-to-gif in Safari, pick the file from the Files app and tap Create GIF. The GIF saves to Files, and from there you can share it or save it to Photos.' },
  { q: 'Is it OK to post a GIF of someone else’s TikTok?', a: 'A reaction GIF in a chat with friends is how most people use them. Posting it publicly or using it for anything commercial is a copyright question; credit the creator, and ask first if it is more than a private joke.' },
]

const dates = pageDates(SLUG)
const jsonLd = [
  article({ locale: 'en', path: SLUG, headline: H1, description: DESCRIPTION, datePublished: dates.published, dateModified: dates.modified }),
  faqPage(FAQ),
  breadcrumbs('en', [{ name: 'Guides', path: '/guide' }, { name: 'TikTok to GIF', path: SLUG }]),
]

const STEPS = [
  { n: 1, title: 'Download the TikTok as an MP4', body: 'Copy the TikTok link, paste it into TokDown and click the HD button. A sharper video gives a sharper GIF. If the button says “HD · With watermark”, the no-watermark service is busy and the logo will show in your GIF too; try again a few minutes later for the clean file.' },
  { n: 2, title: 'Open the MP4 to GIF converter', body: 'Go to tokdown.org/mp4-to-gif and choose the MP4. It runs in your browser with WebAssembly, so the video never leaves your device. Any MP4, MOV or WebM you already have works too.' },
  { n: 3, title: 'Pick the moment', body: 'Set the start time and the length. The converter allows up to 15 seconds, but 3 to 6 seconds is plenty for a reaction GIF and keeps the file small.' },
  { n: 4, title: 'Choose frame rate and width', body: '15 fps at 480 px wide suits chats and Discord. For slides or a README, 12 fps at 640 px stays crisp without getting heavy.' },
  { n: 5, title: 'Create and save the GIF', body: 'Click Create GIF. The converter reads the clip, builds a color palette for it and renders the GIF. Then click Download GIF and share it anywhere that takes GIFs.' },
]

const TOOLS = [
  { name: 'TokDown MP4 to GIF', platform: 'Web (any device)', pros: 'Runs in your browser, nothing uploaded, a color palette built for each clip', cons: 'Up to 15 seconds per GIF' },
  { name: 'Ezgif', platform: 'Web', pros: 'Lots of editing options (crop, speed, effects)', cons: 'Your file is uploaded to its server' },
  { name: 'GIPHY', platform: 'Web, iOS and Android app', pros: 'Hosts the GIF and gives you a link to share', cons: 'The GIF lives on GIPHY; check who can see it' },
  { name: 'Shortcuts (iPhone)', platform: 'iOS only', pros: 'Works offline and saves to Photos', cons: 'You have to build or install a shortcut first' },
]

export default async function TikTokToGif({ params }: Props) {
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
              Turn a TikTok into a GIF in two steps: save the video as an MP4, then convert the part you want in your browser. Nothing is uploaded and you do not need an account.
            </p>
          </header>

          <section className="w-full max-w-2xl mb-12" aria-labelledby="steps-h">
            <h2 id="steps-h" className="text-xl font-bold mb-6" style={{ color: 'var(--t1)' }}>How to make a TikTok into a GIF</h2>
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
            <p className="text-sm mb-4" style={{ color: 'var(--t3)' }}>Step 1: save the TikTok as an MP4.</p>
            <Link href="/" className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-bold text-sm text-white transition-opacity hover:opacity-90" style={{ background: 'linear-gradient(135deg, var(--brand) 0%, var(--brand-2) 100%)' }}>
              Download the TikTok as MP4 →
            </Link>
            <p className="text-sm mt-6 mb-4" style={{ color: 'var(--t3)' }}>Already have the MP4? Go straight to step 2.</p>
            <Link href="/mp4-to-gif" className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-bold text-sm text-white transition-opacity hover:opacity-90" style={{ background: 'linear-gradient(135deg, var(--brand) 0%, var(--brand-2) 100%)' }}>
              Open the MP4 to GIF converter →
            </Link>
          </section>

          <Separator className="mb-10 max-w-2xl w-full" style={{ background: 'var(--line)' }} />

          <section className="w-full max-w-2xl mb-12" aria-labelledby="discord-h">
            <h2 id="discord-h" className="text-xl font-bold mb-4" style={{ color: 'var(--t1)' }}>How to turn a TikTok into a Discord GIF</h2>
            <div className="faq-item text-sm leading-relaxed flex flex-col gap-3" style={{ color: 'var(--t3)' }}>
              <p>
                Discord lets free accounts upload files up to 20 MB (the limit was 10 MB until August 2026), and a short GIF at 480 px usually fits with room to spare. Convert only the moment you want, a few seconds rather than the whole TikTok, then drag the GIF into the message box or attach it with the plus button.
              </p>
              <p>
                If Discord says the file is too large, make the clip shorter first, then drop to 12 fps or 320 px. An animated profile picture or banner is a Nitro feature on Discord, so a free account can send the GIF in chat but cannot set it as an avatar.
              </p>
            </div>
          </section>

          <Separator className="mb-10 max-w-2xl w-full" style={{ background: 'var(--line)' }} />

          <section className="w-full max-w-2xl mb-12" aria-labelledby="tools-h">
            <h2 id="tools-h" className="text-xl font-bold mb-6" style={{ color: 'var(--t1)' }}>Other ways to turn a TikTok into a GIF</h2>
            <div className="rounded-xl overflow-hidden overflow-x-auto" style={{ border: '1px solid var(--line)' }}>
              <table className="w-full text-sm" style={{ borderCollapse: 'collapse', minWidth: 520 }}>
                <thead>
                  <tr style={{ background: 'rgba(139,108,255,0.08)' }}>
                    <th className="text-left px-4 py-3 font-semibold" style={{ color: 'var(--t2)' }}>Tool</th>
                    <th className="text-left px-4 py-3 font-semibold" style={{ color: 'var(--t2)' }}>Platform</th>
                    <th className="text-left px-4 py-3 font-semibold" style={{ color: 'var(--t2)' }}>Pros</th>
                    <th className="text-left px-4 py-3 font-semibold" style={{ color: 'var(--t2)' }}>Cons</th>
                  </tr>
                </thead>
                <tbody>
                  {TOOLS.map(({ name, platform, pros, cons }, i) => (
                    <tr key={name} style={{ background: i % 2 === 0 ? 'var(--line)' : 'transparent', borderTop: '1px solid var(--line)' }}>
                      <td className="px-4 py-3 font-medium" style={{ color: i === 0 ? 'var(--brand)' : 'var(--t2)' }}>{name}</td>
                      <td className="px-4 py-3 text-xs" style={{ color: 'var(--t3)' }}>{platform}</td>
                      <td className="px-4 py-3 text-xs" style={{ color: 'var(--t3)' }}>{pros}</td>
                      <td className="px-4 py-3 text-xs" style={{ color: 'var(--t4)' }}>{cons}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <Separator className="mb-10 max-w-2xl w-full" style={{ background: 'var(--line)' }} />

          <GuideFaq title="TikTok GIF FAQ" faq={FAQ} />

          <Separator className="mb-10 max-w-2xl w-full" style={{ background: 'var(--line)' }} />

          <section className="w-full max-w-2xl mb-4" aria-labelledby="related-h">
            <h2 id="related-h" className="text-xl font-bold mb-6" style={{ color: 'var(--t1)' }}>Related guides</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                { href: '/mp4-to-gif', icon: '🎞️', title: 'MP4 to GIF converter', desc: 'The converter itself: MP4, MOV or WebM in, GIF out.' },
                { href: '/guide/tiktok-to-mp4', icon: '🎬', title: 'TikTok to MP4', desc: 'What resolution the downloaded video has.' },
                { href: '/guide/tiktok-to-mp3', icon: '🎵', title: 'TikTok to MP3', desc: 'Keep the sound that a GIF drops.' },
                { href: '/video-compressor', icon: '🗜️', title: 'Video compressor', desc: 'Shrink the MP4 for Discord or WhatsApp, in your browser.' },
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
