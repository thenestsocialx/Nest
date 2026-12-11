import type { Metadata } from 'next'
import Image, { getImageProps } from 'next/image'
import { DM_Sans, Lora } from 'next/font/google'
import PublicHeader from '@/components/layout/PublicHeader'
import LandingHelpline from '@/components/layout/LandingHelpline'
import LandingFooter from '@/components/layout/LandingFooter'
import { SITE_URL } from '@/lib/site'
import styles from './walk.module.css'
import { COMPARE, FAQS, HERO, INTERLUDE, MORNING, NUMBERS, STEPS, THOUGHTS, WALL, WHATSAPP_NUMBER, WHATSAPP_TEXT } from './_lib/content'
import { MEET_MINUTES, MEET_TIME, upcomingMornings } from './_lib/schedule'
import Footprints from './_components/Footprints'
import PhotoWall from './_components/PhotoWall'
import RequestForm from './_components/RequestForm'

// Buttons and labels use heavier weights than the site-wide fonts load
const sans = DM_Sans({ subsets: ['latin'], weight: ['400', '500', '600'], style: ['normal', 'italic'], variable: '--wt-sans', display: 'swap' })
const serif = Lora({ subsets: ['latin'], weight: ['400', '500', '600'], style: ['normal', 'italic'], variable: '--wt-serif', display: 'swap' })

// The "next mornings" card and the event listings roll forward every weekend
export const revalidate = 3600

const PAGE_URL = `${SITE_URL}/walk-and-talk`
const TITLE = 'Walk and Talk — Beach Walks in Chennai | The Nest Social'
const DESCRIPTION = 'Every Saturday and Sunday at 6:15 am on Besant Nagar beach, ten people walk in pairs chosen by hand. Forty-five minutes, then coffee. Free and invite-only.'
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_TEXT)}`
const UPDATED = '11 December 2026'

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: 'Walk and Talk — weekend mornings by the sea in Chennai',
    description: 'The quietest hour of your weekend, beside someone chosen.',
    url: PAGE_URL, siteName: 'The Nest Social', type: 'website',
    images: [{ url: HERO.wide.src, width: HERO.wide.width, height: HERO.wide.height, alt: HERO.alt }],
  },
  twitter: { card: 'summary_large_image', title: 'Walk and Talk — weekend mornings by the sea in Chennai', description: 'The quietest hour of your weekend, beside someone chosen.' },
}

const toMinutes = (t: string) => { const [h, m] = t.replace(' am', '').split(':').map(Number); return h * 60 + m }

function jsonLd(mornings: ReturnType<typeof upcomingMornings>) {
  const org = { '@type': 'Organization', '@id': `${SITE_URL}/#org`, name: 'The Nest Social', url: SITE_URL, email: 'care@thenestsocial.com' }
  const place = {
    '@type': 'Place', name: 'Besant Nagar Beach (Elliot’s Beach)',
    address: { '@type': 'PostalAddress', addressLocality: 'Chennai', addressRegion: 'Tamil Nadu', postalCode: '600090', addressCountry: 'IN' },
  }
  return {
    '@context': 'https://schema.org',
    '@graph': [
      org,
      { '@type': 'WebPage', '@id': `${PAGE_URL}#page`, url: PAGE_URL, name: TITLE, description: DESCRIPTION, isPartOf: { '@id': `${SITE_URL}/#site` } },
      { '@type': 'BreadcrumbList', itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
        { '@type': 'ListItem', position: 2, name: 'Walk and Talk', item: PAGE_URL },
      ] },
      ...mornings.map((m) => ({
        '@type': 'Event',
        name: `Walk and Talk — ${m.day} morning`,
        description: 'A paired morning walk on a Chennai beach: ten people, five pairs chosen by hand, forty-five minutes along the water, then coffee.',
        startDate: m.startIso, endDate: m.endIso,
        eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
        eventStatus: 'https://schema.org/EventScheduled',
        location: place,
        image: [`${SITE_URL}${HERO.wide.src}`],
        organizer: { '@id': `${SITE_URL}/#org` },
        isAccessibleForFree: true,
        maximumAttendeeCapacity: 10,
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR', availability: 'https://schema.org/LimitedAvailability', url: `${PAGE_URL}#request` },
      })),
      { '@type': 'FAQPage', mainEntity: FAQS.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
    ],
  }
}

// ── Small line drawings ──

function Waves({ fill }: { fill: string }) {
  const d = 'M0 40 Q 150 14 300 40 T 600 40 T 900 40 T 1200 40 T 1500 40 T 1800 40 T 2100 40 T 2400 40 V 70 H 0 Z'
  return (
    <div className={styles.waves} aria-hidden="true">
      <svg className={styles.waveBack} viewBox="0 0 2400 70" preserveAspectRatio="none"><path d={d} fill={fill} transform="translate(0 -8)" /></svg>
      <svg className={styles.waveFront} viewBox="0 0 2400 70" preserveAspectRatio="none"><path d={d} fill={fill} /></svg>
    </div>
  )
}

function MomentIcon({ kind }: { kind: 'sun' | 'feet' | 'cup' | 'door' }) {
  const common = { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.4, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, 'aria-hidden': true }
  if (kind === 'sun') return <svg {...common}><path d="M3 17h18M7 17a5 5 0 0 1 10 0M12 6v2M5.6 9.6l1.4 1.4M18.4 9.6 17 11" /></svg>
  if (kind === 'feet') return <svg {...common}><ellipse cx="8" cy="9" rx="2.3" ry="3.6" /><ellipse cx="16" cy="15" rx="2.3" ry="3.6" /></svg>
  // a filter-coffee tumbler standing in its davara
  if (kind === 'cup') return <svg {...common}><path d="M8.5 5h7l-1 10h-5zM5 15h14l-1.5 3.5h-11z" /></svg>
  return <svg {...common}><path d="M6 20V4h9v16M15 12h5M18 9.5 20.5 12 18 14.5" /></svg>
}

function Shell() {
  return (
    <svg className={styles.shell} viewBox="0 0 34 30" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" aria-hidden="true">
      <path d="M17 27 C 6 25 2 15 6 8 C 10 2 24 2 28 8 C 32 15 28 25 17 27 Z" />
      <path d="M17 27 L 9 7 M17 27 L 14 4 M17 27 L 20 4 M17 27 L 25 7" />
      <path d="M13 27.5h8" />
    </svg>
  )
}

/** A kattumaram: the catamaran fishing boats on Chennai's beaches */
function Boat({ className }: { className: string }) {
  return (
    <svg className={className} viewBox="0 0 64 42" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" aria-hidden="true">
      <path d="M4 34 Q 32 40 60 34" /><path d="M30 34 V 6" /><path d="M30 8 L 48 30 H 30" />
    </svg>
  )
}

export default function WalkAndTalkPage() {
  const mornings = upcomingMornings(4)
  const next = mornings.slice(0, 2)
  const beforeSun = next.length > 0 && toMinutes(next[0].sunrise) > MEET_MINUTES

  // Different crops for phones and wide screens (the photo is portrait; the wide crop centres the sunrise)
  const common = { alt: HERO.alt, sizes: '100vw', fetchPriority: 'high' as const }
  const { props: { srcSet: wideSet } } = getImageProps({ ...common, ...HERO.wide })
  const { props: { srcSet: tallSet, ...heroImg } } = getImageProps({ ...common, ...HERO.tall })

  return (
    <div className={`${sans.variable} ${serif.variable} ${styles.page}`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd(mornings)).replace(/</g, '\\u003c') }} />
      <PublicHeader dark />

      <main>
        {/* ── Hero ── */}
        <section className={styles.hero} aria-label="Walk and Talk">
          <picture className={styles.heroImg}>
            <source media="(min-width: 760px)" srcSet={wideSet} />
            {/* eslint-disable-next-line jsx-a11y/alt-text -- art-directed via getImageProps; the alt text is in heroImg */}
            <img {...heroImg} srcSet={tallSet} />
          </picture>
          <div className={styles.heroShade} />
          <div className={`${styles.container} ${styles.heroInner}`}>
            <div>
              <p className={styles.heroWhen}><span>Every Saturday &amp; Sunday</span><span>{MEET_TIME}</span><span>Besant Nagar, Chennai</span></p>
              <h1 className={styles.heroTitle}>Chennai’s <em className={styles.honey}>first</em> paired walk community. <span className={styles.underline}>Invite-only.</span></h1>
              <p className={styles.heroSub}>Ten strangers. Five pairs. One Chennai beach. Every Saturday and Sunday morning. We pair you by hand with someone chosen to understand you.</p>
              <div className={styles.heroCtas}>
                <a href="#request" className={`${styles.btn} ${styles.btnCream}`}>Request a spot →</a>
                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className={styles.textLink}>or say hi on WhatsApp</a>
              </div>
              <p className={styles.heroMicro}>Nobody signs up. We invite.</p>
            </div>
            {next.length > 0 && (
              <aside className={styles.nextCard} aria-label="The next walks">
                <p className={`${styles.eyebrow} ${styles.eyebrowHoney}`}>The next mornings</p>
                {next.map((m) => (
                  <div key={m.startIso} className={styles.nextRow}>
                    <span className={styles.nextDay}>{m.day.slice(0, 3)} {m.date}</span>
                    <span className={styles.nextTimes}>Meet <b>{MEET_TIME}</b><br />Sunrise {m.sunrise}</span>
                  </div>
                ))}
                <p className={styles.nextFoot}>{beforeSun ? 'You meet before the sun does.' : 'You meet just as the light comes up.'}</p>
              </aside>
            )}
          </div>
          <Waves fill="#faf0dc" />
        </section>

        {/* ── Two paths, one morning ── */}
        <section className={`${styles.shore} ${styles.sand}`} aria-label="What Walk and Talk is">
          <div className={styles.container}>
            <p className={styles.trailTitle}>Two paths. One morning.</p>
            <Footprints />
            <div className={styles.facts}>
              <div className={styles.chips}>
                <span className={styles.chip}>Free</span>
                <span className={styles.chip}>10 people, 5 pairs</span>
                <span className={styles.chip}>Saturday &amp; Sunday</span>
                <span className={styles.chip}>Besant Nagar, Chennai</span>
              </div>
              <div className={styles.factCard}>
                <p>
                  Walk and Talk is a free weekend morning walk run by The Nest Social in Chennai. Every Saturday and Sunday at
                  6:15 am, ten people meet on Besant Nagar beach and are paired by hand into five pairs for a forty-five minute
                  walk along the water, followed by coffee. Each pair gets a small card with three things to do together.
                  Places are invite-only: you request a spot, we have a short call, then we pair you.
                </p>
              </div>
              <p className={styles.meta}>Updated {UPDATED} · By Sanjay Karthick, founder of The Nest Social</p>
            </div>
          </div>
        </section>

        {/* ── A morning, from first light to coffee ── */}
        <section className={styles.morning} aria-labelledby="morning-title">
          <div className={styles.container}>
            <div className={styles.morningHead}>
              <p className={styles.eyebrow}>From first light to coffee</p>
              <h2 id="morning-title" className={styles.h2}>How a morning goes.</h2>
            </div>
            <div className={styles.tide}>
              <svg className={styles.tideLine} viewBox="0 0 1000 24" preserveAspectRatio="none" aria-hidden="true">
                <path d="M0 12 Q 62 2 125 12 T 250 12 T 375 12 T 500 12 T 625 12 T 750 12 T 875 12 T 1000 12" stroke="#e8c8a0" strokeWidth="1.5" fill="none" />
              </svg>
              <ol className={styles.tideList}>
              {MORNING.map((m) => (
                <li key={m.time} className={styles.moment}>
                  <div>
                    <span className={styles.momentDot} aria-hidden="true" />
                    <div className={styles.momentPhoto}>
                      <Image src={m.photo.src} alt={m.photo.alt} fill sizes="(min-width: 900px) 25vw, 112px" />
                    </div>
                  </div>
                  <div className={styles.momentText}>
                    <p className={styles.momentTime}><MomentIcon kind={m.icon} />{m.time}</p>
                    <h3 className={styles.momentLabel}>{m.label}</h3>
                    <p className={styles.momentNote}>{m.note}</p>
                  </div>
                </li>
              ))}
              </ol>
            </div>
          </div>
        </section>

        {/* ── Numbers, with boats on the horizon ── */}
        <section className={styles.numbers} aria-labelledby="numbers-title">
          <div className={styles.horizon} aria-hidden="true" />
          <Boat className={styles.boat} />
          <Boat className={`${styles.boat} ${styles.boat2}`} />
          <div className={styles.container}>
            <h2 id="numbers-title" className={styles.h2}>Small on purpose.</h2>
            <div className={styles.numGrid}>
              {NUMBERS.map((n) => (
                <div key={n.label} className={styles.num}>
                  <p className={styles.numValue}>{n.value}{n.unit && <small>{n.unit}</small>}</p>
                  <p className={styles.numLabel}>{n.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── In the reader's own words ── */}
        <section className={`${styles.thoughts} ${styles.sand}`} aria-labelledby="thoughts-title">
          <div className={styles.container}>
            <p className={styles.eyebrow}>Maybe one of these is yours</p>
            <h2 id="thoughts-title" className={styles.h2}>The small-talk tax, gone.</h2>
            <div className={styles.thoughtGrid}>
              {THOUGHTS.map((t) => (
                <article key={t.promise} className={styles.thought}>
                  <Shell />
                  <p className={styles.thoughtText}>{t.text}</p>
                  <p className={styles.promise}>{t.promise}</p>
                </article>
              ))}
            </div>
          </div>
          <Waves fill="#f8f0e5" />
        </section>

        {/* ── Photo wall ── */}
        <section className={styles.wall} aria-labelledby="wall-title">
          <div className={styles.container}>
            <div className={styles.wallHead}>
              <p className={styles.eyebrow}>By the water</p>
              <h2 id="wall-title" className={styles.h2}>Mornings like these.</h2>
              <p className={styles.lead}>The beach before the city wakes up. Tap a photo to see it bigger.</p>
            </div>
            <PhotoWall photos={WALL} />
          </div>
        </section>

        {/* ── Not a networking event ── */}
        <section className={styles.compareSec} aria-labelledby="compare-title">
          <div className={styles.container}>
            <p className={styles.eyebrow}>This is not a networking event</p>
            <h2 id="compare-title" className={styles.h2}>Side by side, so you can see it.</h2>
            <div className={styles.compare}>
              <div className={styles.compareCol}>
                <p className={styles.compareHead}>A usual meetup</p>
                {COMPARE.usual.map((r) => <p key={r} className={styles.compareRow}><span className={styles.strike}>{r}</span></p>)}
              </div>
              <div className={`${styles.compareCol} ${styles.compareWalk}`}>
                <p className={styles.compareHead}>A Walk and Talk</p>
                {COMPARE.walk.map((r) => <p key={r} className={styles.compareRow}>{r}</p>)}
              </div>
            </div>
          </div>
        </section>

        {/* ── A quiet line over the sea ── */}
        <section className={styles.interlude} aria-label="A line from the walk">
          <div className={styles.interludeImg}><Image src={INTERLUDE.src} alt={INTERLUDE.alt} fill sizes="100vw" /></div>
          <div className={styles.interludeShade} />
          <div className={styles.interludeInner}>
            <p className={styles.quoteMark} aria-hidden="true">“</p>
            <p className={styles.quote}>We talked of other things that morning, the sea doing the work neither of us could.</p>
            <p className={styles.quoteBy}>From the Walk and Talk journal</p>
          </div>
        </section>

        {/* ── How you get in ── */}
        <section className={`${styles.steps} ${styles.sand}`} aria-labelledby="steps-title">
          <div className={styles.container}>
            <p className={styles.eyebrow}>Invite-only, gently</p>
            <h2 id="steps-title" className={styles.h2}>Three small steps to a morning.</h2>
            <div className={styles.stepGrid}>
              <svg className={styles.stepPath} viewBox="0 0 760 30" preserveAspectRatio="none" aria-hidden="true">
                <path d="M0 15 Q 95 0 190 15 T 380 15 T 570 15 T 760 15" stroke="#c9b08a" strokeWidth="1.5" strokeDasharray="2 7" strokeLinecap="round" fill="none" />
              </svg>
              {STEPS.map((s, i) => (
                <div key={s.title} className={styles.pool}>
                  <div className={styles.poolCircle} aria-hidden="true">{i + 1}</div>
                  <h3 className={styles.poolTitle}>{s.title}</h3>
                  <p className={styles.poolText}>{s.text}</p>
                </div>
              ))}
            </div>
          </div>
          <Waves fill="#f8f0e5" />
        </section>

        {/* ── Request a spot ── */}
        <section id="request" className={styles.request} aria-labelledby="request-title">
          <div className={`${styles.container} ${styles.requestGrid}`}>
            <div>
              <p className={styles.eyebrow}>Request a spot</p>
              <h2 id="request-title" className={styles.h2}>No rush. Really.</h2>
              <p className={styles.lead}>Leave a few details. We’ll write back when a morning opens that fits you.</p>
              <ul className={styles.promises}>
                <li><svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true"><path d="M4 10.5 8 14.5 16 6" /></svg>Free. Nothing to buy, now or later.</li>
                <li><svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true"><path d="M4 10.5 8 14.5 16 6" /></svg>Only Sanjay and Dhinesh read what you send. It’s never shared.</li>
                <li><svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true"><path d="M4 10.5 8 14.5 16 6" /></svg>We write back within three days, sometimes sooner.</li>
              </ul>
            </div>
            <RequestForm />
          </div>
        </section>

        {/* ── Questions ── */}
        <section className={styles.faq} aria-labelledby="faq-title">
          <div className={styles.container}>
            <h2 id="faq-title" className={styles.h2} style={{ textAlign: 'center' }}>Common questions.</h2>
            <div className={styles.faqList}>
              {FAQS.map((f) => (
                <details key={f.q} className={styles.faqItem}>
                  <summary><h3>{f.q}</h3><span className={styles.faqToggle} aria-hidden="true">+</span></summary>
                  <p className={styles.faqAnswer}>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>

      <LandingHelpline />
      <LandingFooter />
    </div>
  )
}
