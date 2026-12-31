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
const SLUG = '/guide/tiktok-to-mp4'
const H1 = 'TikTok to MP4: HD, 1080p and 4K Explained'
const DESCRIPTION = 'Is TikTok MP4 or MOV, does TikTok lower video quality, and can you get 1080p or 4K? What the downloaded MP4 file really is and how to play or edit it.'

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
  { q: 'Is TikTok MP4 or MOV?', a: 'MP4. TikTok streams every video as MP4, so a downloaded TikTok is a .mp4 file. MOV is the format iPhones record in; when you upload a MOV, TikTok converts it to its own MP4 versions.' },
  { q: 'Does TikTok reduce video quality?', a: 'Yes. TikTok re-encodes every upload into several streaming versions with a lower bitrate than the original file, so fine detail and dark scenes lose some sharpness. A downloader saves one of those versions and cannot bring back what TikTok removed.' },
  { q: 'Can you download TikTok videos in 1080p?', a: 'When TikTok has a 1080p version of the video, yes: the HD button saves the largest version TikTok serves. Many videos only exist at 720p because of how they were filmed or uploaded, and then 720p is the best any tool can give you.' },
  { q: 'Does TikTok support 4K?', a: 'Creators can upload high-resolution files, but what viewers stream, and what any downloader can save, is TikTok’s own rendered version, and 1080p is the usual ceiling. A site that offers a “4K” TikTok download is selling an upscaled copy at best.' },
  { q: 'Is the downloaded MP4 watermark-free?', a: 'Usually. TokDown gets the clean file from a no-watermark service. When that service is at capacity, the result shows “HD · With watermark” instead and offers TikTok’s own file with the logo and username. Try again a few minutes later for the clean copy.' },
  { q: 'Which codec does the MP4 use?', a: 'Most TikTok MP4s use H.264 video with AAC audio. Some HD versions use H.265 (HEVC), which current phones, Macs and browsers play. On an older Windows PC, open those in VLC or install Microsoft’s HEVC Video Extensions.' },
  { q: 'Can I edit a downloaded TikTok MP4?', a: 'Yes. It is a normal video file, so CapCut, iMovie, Clipchamp, DaVinci Resolve and Premiere Pro open it without any conversion. If an editor refuses it, the download probably stopped early: check the file size and download it again.' },
]

const dates = pageDates(SLUG)
const jsonLd = [
  article({ locale: 'en', path: SLUG, headline: H1, description: DESCRIPTION, datePublished: dates.published, dateModified: dates.modified }),
  faqPage(FAQ),
  breadcrumbs('en', [{ name: 'Guides', path: '/guide' }, { name: 'TikTok to MP4', path: SLUG }]),
]

const STEPS = [
  {
    n: 1,
    title: 'Copy the TikTok link',
    body: 'In the TikTok app, tap Share (the arrow) and then Copy link. On a computer you can copy the address from the browser bar while the video is open.',
  },
  {
    n: 2,
    title: 'Paste it into TokDown',
    body: 'Open tokdown.org in any browser, paste the link into the box and press Download Video.',
  },
  {
    n: 3,
    title: 'Pick the HD button',
    body: '“HD · No Watermark” saves the largest version TikTok has. If the button reads “HD · With watermark”, the no-watermark service is busy and you are getting TikTok’s own file with the logo; wait a few minutes and try again if you want it clean.',
  },
  {
    n: 4,
    title: 'Find the MP4',
    body: 'The file goes to your Downloads folder, or to Files → Downloads on an iPhone. It is a standard .mp4 that plays and edits anywhere.',
  },
]

const QUALITY_INFO = [
  {
    label: 'HD button',
    resolution: 'The largest version TikTok serves, usually 720p or 1080p',
    watermark: 'None when the no-watermark service answers; TikTok’s logo on the fallback',
    best: 'Editing, keeping a copy',
  },
  {
    label: 'SD button',
    resolution: 'A smaller version, shown only when TikTok has one',
    watermark: 'Same as the HD button',
    best: 'Sending in chats',
  },
  {
    label: 'Audio MP3',
    resolution: 'Sound only',
    watermark: 'Not applicable',
    best: 'Music, voice-overs',
  },
]

const USE_CASES = [
  { icon: '✂️', title: 'Editing', desc: 'Drop the MP4 into CapCut, iMovie or Premiere to trim it, add captions or study how a creator cut their video.' },
  { icon: '💾', title: 'Offline copy', desc: 'Keep a clip you want to rewatch on a flight or in case the creator deletes it. Keep it for yourself.' },
  { icon: '📤', title: 'Sending to someone', desc: 'Share the file in WhatsApp, Telegram, email or AirDrop when a TikTok link would not open for them.' },
  { icon: '🖥️', title: 'Slides and moodboards', desc: 'Put a reference clip in a presentation or a design board, with the creator credited.' },
]

export default async function TikTokToMp4({ params }: Props) {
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
              What you actually get when you save a TikTok as an MP4: the format, the resolution, how much quality TikTok keeps from the upload, and why nobody can give you a real 4K copy.
            </p>
          </header>

          <section className="w-full max-w-2xl mb-10 faq-item" aria-labelledby="answer-h">
            <h2 id="answer-h" className="text-xl font-bold mb-4" style={{ color: 'var(--t1)' }}>The short answer</h2>
            <p className="text-sm leading-relaxed" style={{ color: 'var(--t3)' }}>
              TikTok videos are MP4 files, never MOV. TikTok compresses every upload, and the best version it streams is usually 720p or 1080p, so that is the most any downloader can save. TokDown’s HD button gets you that version, normally without the watermark.
            </p>
          </section>

          <section className="w-full max-w-2xl mb-12" aria-labelledby="steps-h">
            <h2 id="steps-h" className="text-xl font-bold mb-6" style={{ color: 'var(--t1)' }}>
              How to save a TikTok as an MP4
            </h2>
            <ol className="flex flex-col gap-4 list-none p-0 m-0">
              {STEPS.map(({ n, title, body }) => (
                <li key={n} className="faq-item flex gap-4">
                  <span
                    className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-sm font-black"
                    style={{ background: 'rgba(139,108,255,0.15)', color: 'var(--brand)', border: '1px solid rgba(139,108,255,0.3)' }}
                  >
                    {n}
                  </span>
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
            <p className="text-sm mb-4" style={{ color: 'var(--t3)' }}>Have the link? Paste it on the home page and pick the HD button.</p>
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-bold text-sm text-white transition-opacity hover:opacity-90"
              style={{ background: 'linear-gradient(135deg, var(--brand) 0%, var(--brand-2) 100%)' }}
            >
              Open the TikTok downloader →
            </Link>
          </section>

          <Separator className="mb-10 max-w-2xl w-full" style={{ background: 'var(--line)' }} />

          <section className="w-full max-w-2xl mb-12" aria-labelledby="quality-h">
            <h2 id="quality-h" className="text-xl font-bold mb-6" style={{ color: 'var(--t1)' }}>
              What each download button gives you
            </h2>
            <div className="rounded-xl overflow-hidden overflow-x-auto" style={{ border: '1px solid var(--line)' }}>
              <table className="w-full text-sm" style={{ borderCollapse: 'collapse', minWidth: 520 }}>
                <thead>
                  <tr style={{ background: 'rgba(139,108,255,0.08)' }}>
                    <th className="text-left px-4 py-3 font-semibold" style={{ color: 'var(--t2)' }}>Button</th>
                    <th className="text-left px-4 py-3 font-semibold" style={{ color: 'var(--t2)' }}>Resolution</th>
                    <th className="text-left px-4 py-3 font-semibold" style={{ color: 'var(--t2)' }}>Watermark</th>
                    <th className="text-left px-4 py-3 font-semibold" style={{ color: 'var(--t2)' }}>Good for</th>
                  </tr>
                </thead>
                <tbody>
                  {QUALITY_INFO.map(({ label, resolution, watermark, best }, i) => (
                    <tr key={label} style={{ background: i % 2 === 0 ? 'var(--line)' : 'transparent', borderTop: '1px solid var(--line)' }}>
                      <td className="px-4 py-3 font-medium align-top" style={{ color: i === 0 ? 'var(--brand)' : 'var(--t2)' }}>{label}</td>
                      <td className="px-4 py-3 text-xs align-top" style={{ color: 'var(--t3)' }}>{resolution}</td>
                      <td className="px-4 py-3 text-xs align-top" style={{ color: 'var(--t3)' }}>{watermark}</td>
                      <td className="px-4 py-3 text-xs align-top" style={{ color: 'var(--t3)' }}>{best}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <Separator className="mb-10 max-w-2xl w-full" style={{ background: 'var(--line)' }} />

          <section className="w-full max-w-2xl mb-12" aria-labelledby="reduce-h">
            <h2 id="reduce-h" className="text-xl font-bold mb-4" style={{ color: 'var(--t1)' }}>
              Does TikTok reduce video quality?
            </h2>
            <div className="faq-item text-sm leading-relaxed flex flex-col gap-3" style={{ color: 'var(--t3)' }}>
              <p>
                Yes, every time. TikTok never streams the file the creator uploaded. It re-encodes each upload into several versions at different sizes and bitrates, and the app picks one to match your screen and connection. The data TikTok sends to browsers lists those versions, and the biggest one is what the HD button saves.
              </p>
              <p>
                That is why a downloaded TikTok can look a little softer than the original, especially in dark scenes, fast motion or fine text. No downloader can undo it, because the lost detail is not in any file TikTok serves. If a clip looks blurry on TikTok, it will look the same in the MP4.
              </p>
              <p>
                If it is your own video, upload a sharp 1080p file and switch on the high-quality upload option on the post screen where your app version offers it. That gives TikTok more to work with than a file your phone has already compressed.
              </p>
            </div>
          </section>

          <Separator className="mb-10 max-w-2xl w-full" style={{ background: 'var(--line)' }} />

          <section className="w-full max-w-2xl mb-12" aria-labelledby="fourk-h">
            <h2 id="fourk-h" className="text-xl font-bold mb-4" style={{ color: 'var(--t1)' }}>
              1080p and 4K: what is realistic
            </h2>
            <div className="faq-item text-sm leading-relaxed flex flex-col gap-3" style={{ color: 'var(--t3)' }}>
              <p>
                You get the largest version TikTok has for that video. For most recent videos that is 1080p, for many it is 720p, and older or low-light clips can be smaller. The HD and SD labels describe TikTok’s versions relative to each other, so “HD” on a 720p video still means 720p.
              </p>
              <p>
                Creators can upload files above 1080p, but viewers stream TikTok’s own rendered versions, and 1080p is the usual ceiling. A “TikTok 4K downloader” cannot fetch a file that TikTok does not serve, so at best it upscales a 1080p copy, which adds pixels without adding detail.
              </p>
            </div>
          </section>

          <Separator className="mb-10 max-w-2xl w-full" style={{ background: 'var(--line)' }} />

          <section className="w-full max-w-2xl mb-12" aria-labelledby="format-h">
            <h2 id="format-h" className="text-xl font-bold mb-4" style={{ color: 'var(--t1)' }}>
              Is TikTok MP4 or MOV?
            </h2>
            <div className="faq-item text-sm leading-relaxed flex flex-col gap-3" style={{ color: 'var(--t3)' }}>
              <p>
                MP4. iPhones record in MOV, and TikTok accepts MOV uploads, but it converts them into its own MP4 versions before anyone watches. TokDown saves the MP4 as TikTok serves it, without converting it again, so there is no extra quality loss on our side.
              </p>
              <p>
                Inside the MP4 the video is usually H.264 with AAC audio, which plays on any phone, computer or smart TV. Some HD versions use H.265 (HEVC). Current iPhones, Android phones, Macs and browsers play those too; on an older Windows PC, use VLC or install Microsoft’s HEVC Video Extensions.
              </p>
            </div>
          </section>

          <Separator className="mb-10 max-w-2xl w-full" style={{ background: 'var(--line)' }} />

          <section className="w-full max-w-2xl mb-12" aria-labelledby="uses-h">
            <h2 id="uses-h" className="text-xl font-bold mb-6" style={{ color: 'var(--t1)' }}>
              What people use the MP4 for
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {USE_CASES.map(({ icon, title, desc }) => (
                <div key={title} className="feature-card">
                  <span className="text-2xl mb-3 block" aria-hidden>{icon}</span>
                  <h3 className="text-sm font-bold mb-1.5" style={{ color: 'var(--t1)' }}>{title}</h3>
                  <p className="text-xs leading-relaxed" style={{ color: 'var(--t4)' }}>{desc}</p>
                </div>
              ))}
            </div>
          </section>

          <Separator className="mb-10 max-w-2xl w-full" style={{ background: 'var(--line)' }} />

          <GuideFaq title="TikTok MP4 FAQ" faq={FAQ} />

          <Separator className="mb-10 max-w-2xl w-full" style={{ background: 'var(--line)' }} />

          <section className="w-full max-w-2xl mb-4" aria-labelledby="related-h">
            <h2 id="related-h" className="text-xl font-bold mb-6" style={{ color: 'var(--t1)' }}>
              Related guides
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <Link href="/guide/tiktok-to-mp3" className="feature-card no-underline" style={{ display: 'block' }}>
                <span className="text-2xl mb-3 block" aria-hidden>🎵</span>
                <h3 className="text-sm font-bold mb-1" style={{ color: 'var(--t1)' }}>TikTok to MP3</h3>
                <p className="text-xs" style={{ color: 'var(--t4)' }}>Download just the sound of a TikTok as an MP3.</p>
              </Link>
              <Link href="/guide/download-tiktok-without-watermark" className="feature-card no-underline" style={{ display: 'block' }}>
                <span className="text-2xl mb-3 block" aria-hidden>🚫</span>
                <h3 className="text-sm font-bold mb-1" style={{ color: 'var(--t1)' }}>Download without watermark</h3>
                <p className="text-xs" style={{ color: 'var(--t4)' }}>Where the logo comes from and how to get the clean file.</p>
              </Link>
              <Link href="/guide/download-tiktok-on-iphone" className="feature-card no-underline" style={{ display: 'block' }}>
                <span className="text-2xl mb-3 block" aria-hidden>📱</span>
                <h3 className="text-sm font-bold mb-1" style={{ color: 'var(--t1)' }}>Save to iPhone Camera Roll</h3>
                <p className="text-xs" style={{ color: 'var(--t4)' }}>Move the MP4 from Files into Photos.</p>
              </Link>
              <Link href="/guide/download-tiktok-on-android" className="feature-card no-underline" style={{ display: 'block' }}>
                <span className="text-2xl mb-3 block" aria-hidden>🤖</span>
                <h3 className="text-sm font-bold mb-1" style={{ color: 'var(--t1)' }}>Save to Android gallery</h3>
                <p className="text-xs" style={{ color: 'var(--t4)' }}>Find the MP4 in Gallery, Google Photos or Downloads.</p>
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
