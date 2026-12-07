import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import Reveal from '@/components/Reveal';
import { CardGrid } from '@/components/Sections';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { features } from '@/data/content';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'LayerSeven TV Features | 4K, TV Guide, VOD and Multi-Screen';
const description =
  'LayerSeven TV features of the best IPTV subscription: 50,000+ channels, 200,000+ VOD in 4K, TV guide, Xtream, M3U and MAG logins, 3 screens, 24/7 help.';
const path = '/features/';

export const metadata = buildMetadata({ title, description, path });

const deep = [
  {
    eyebrow: 'Live TV',
    title: 'Live TV you can browse in seconds',
    text: 'Every channel sits in a genre or country group and shows its name with what is on right now. Hop between sport, news and entertainment with the remote and keep favourites at the top.',
    points: ['50,000+ live channels', 'Now and next for each channel in the guide', 'Favourites and recent channels in most players'],
    image: '/images/player/ls-uefa-replay.webp',
    alt: 'LayerSeven TV player with a European football replay in the preview and a list of replay channels beside it',
    w: 1920,
    h: 952,
    raw: true,
  },
  {
    eyebrow: 'On demand',
    title: '200,000+ VOD titles for when live TV can wait',
    text: 'Films and series have their own sections, complete with covers and ratings. Episodes are split by season, and most players pick up at the minute you left off.',
    points: ['Films and complete series', 'Covers, ratings and short summaries', 'Resume playback in most apps'],
    image: '/images/player/ls-series-wall.webp',
    alt: 'LayerSeven TV player showing rows of series covers from the on-demand library',
    w: 1920,
    h: 952,
    raw: true,
  },
  {
    eyebrow: 'Every screen',
    title: 'One login for the TV, the laptop and the phone',
    text: 'Put the player on every device at home. Your plan sets how many stream together, so a match, a drama and a cartoon can all play at once.',
    points: ['1, 2 or 3 screens at once', 'Smart TVs, sticks, MAG, phones and computers', 'A setup guide per device'],
    image: '/images/player/ls-sports-vip.webp',
    alt: 'LayerSeven TV player with a sports studio show on a premium channel group',
    w: 1920,
    h: 946,
    raw: true,
  },
];

export default function FeaturesPage() {
  const crumbs = [{ name: 'Features', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Features"
        title="What a LayerSeven TV subscription includes"
        lead="LayerSeven TV puts live channels, a 200,000+ VOD library, a TV guide and three login options in one subscription. This page explains what each part means day to day, so you know what you are buying before you open the [plans](/pricing/)."
      />
      <section className="section" aria-labelledby="all-features-title">
        <div className="container">
          <SectionHead eyebrow="At a glance" title="Eight things every LayerSeven TV plan includes" id="all-features-title">
            Each one is part of every [plan](/pricing/), whatever its length or screen count.
          </SectionHead>
          <CardGrid items={features} cols={4} />
        </div>
      </section>

      {deep.map((d, i) => (
        <section key={d.title} className={`section${i % 2 === 0 ? ' section--alt' : ''}`} aria-labelledby={`deep-${i}`}>
          <div className={`container split${i % 2 ? '' : ' split--reverse'}`}>
            <Reveal className="split__media">
              <div className="media-frame media-frame--soft">
                <Image src={d.image} alt={d.alt} width={d.w} height={d.h} sizes="(max-width: 900px) 100vw, 560px" unoptimized={d.raw} />
              </div>
            </Reveal>
            <Reveal>
              <span className="eyebrow">{d.eyebrow}</span>
              <h2 id={`deep-${i}`}>{d.title}</h2>
              <p className="lead">{d.text}</p>
              <ul className="check-list">
                {d.points.map((p) => <li key={p}><Icon name="check" /> <span>{p}</span></li>)}
              </ul>
            </Reveal>
          </div>
        </section>
      ))}

      <section className="section section--alt" aria-labelledby="login-title">
        <div className="container">
          <SectionHead eyebrow="Login options" title="Pick from three login types" id="login-title">
            We send the login that suits your device. The [login types answer](/support/getting-started/#login-types) describes each one.
          </SectionHead>
          <div className="grid grid--3">
            <div className="card card--hover"><div className="icon-badge"><Icon name="lock" /></div><h3>Xtream Codes</h3><p>A server address, a username and a password. It brings in channel groups, the TV guide and the on-demand library in one go, which is why most current players prefer it.</p></div>
            <div className="card card--hover"><div className="icon-badge"><Icon name="doc" /></div><h3>M3U playlist</h3><p>A single web link that almost every player can open, including <Link href="/installation/windows/">VLC on a computer</Link>.</p></div>
            <div className="card card--hover"><div className="icon-badge"><Icon name="box" /></div><h3>MAG portal</h3><p>Made for MAG set-top boxes and tied to the box’s MAC address. The <Link href="/installation/mag/">MAG guide</Link> shows where to enter it.</p></div>
          </div>
        </div>
      </section>

      <CtaBand
        title="Try every feature on your own TV"
        text="Ask for a [free trial](/free-trial/), or go straight to the plans."
        primary={{ href: '/pricing/', label: 'Pick my plan' }}
        whatsappMessage={whatsappMessages.freeTrial}
        whatsappLabel="Get a free trial"
      />
    </>
  );
}
