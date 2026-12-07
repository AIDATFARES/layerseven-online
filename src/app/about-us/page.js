import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import { CardGrid } from '@/components/Sections';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { highlights } from '@/data/content';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'LayerSeven TV | About the Team Behind Your IPTV Subscription';
const description =
  'LayerSeven TV (Layer Seven IPTV): a best-value IPTV service for the USA, Canada and Europe with 50,000+ channels, 200,000+ VOD, free trial and 24/7 help.';
const path = '/about-us/';

export const metadata = buildMetadata({ title, description, path });

const values = [
  { icon: 'doc', title: 'Everything in the open', text: 'Prices, setup guides and [policies](/terms-of-service/) are all published here, so you decide with the whole picture.' },
  { icon: 'devices', title: 'No extra hardware', text: 'LayerSeven TV runs on the [devices already in your home](/devices/), from a Fire TV Stick to a MacBook.' },
  { icon: 'guide', title: 'A guide for each device', text: 'Every [setup guide](/installation/) covers one device, so you only read the steps that apply to you.' },
  { icon: 'chat', title: 'Real people reply', text: 'Your message lands with a team member who looks at your real setup. Start from the [contact page](/contact/).' },
];

export default function AboutPage() {
  const crumbs = [{ name: 'About us', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description, type: 'AboutPage' }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="About us"
        title="About LayerSeven TV"
        lead="LayerSeven TV (also written Layer Seven TV, LayerSeven IPTV or Layerseven) is a [4K IPTV service](/features/) for people who want live TV, sport and films on their own schedule, without a cable contract, a dish or any technical background."
      />

      <section className="section">
        <div className="container split">
          <div className="split__media">
            <div className="media-frame media-frame--soft">
              <Image src="/images/player/ls-series-wall.webp" alt="LayerSeven TV player showing a wall of series covers with years and scores" width={1920} height={952} sizes="(max-width: 900px) 100vw, 560px" unoptimized />
            </div>
          </div>
          <div className="prose">
            <h2>What you get with LayerSeven TV</h2>
            <p>
              LayerSeven TV brings live channels and an on-demand library through your internet connection, in up to 4K. Install a player on a <Link href="/devices/">device you already own</Link>, type in the login we send, and the whole line-up appears, sorted by genre and country.
            </p>
            <h2>Why we built it this way</h2>
            <p>
              Few homes share a single screen any more. The match is on in the lounge, a drama plays on a tablet and the news runs on a phone, often together. LayerSeven TV is shaped around that: <Link href="/pricing/">plans that are simple to read</Link>, a <Link href="/free-trial/">free trial</Link> before you commit, and support that never assumes you know what an M3U link is.
            </p>
          </div>
        </div>
      </section>

      <section className="specs" aria-label="LayerSeven TV in numbers">
        <ul className="specs__list">
          {highlights.map((h) => (
            <li key={h.label}>
              <Icon name={h.icon} />
              <span><strong>{h.value}</strong> <span>{h.label}</span></span>
            </li>
          ))}
        </ul>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead eyebrow="How we work" title="What we care about" />
          <CardGrid items={values} cols={4} />
        </div>
      </section>

      <section className="section section--alt">
        <div className="container split">
          <div className="prose">
            <h2>Aimed at the USA, Canada and Europe</h2>
            <p>
              LayerSeven TV serves viewers in the USA, Canada and Europe, with national and local channels from those regions next to packages from the rest of the world. Looking for something specific? Read the <Link href="/channels/">channels page</Link> or send us your list.
            </p>
            <h2>For resellers</h2>
            <p>
              Independent sellers can offer LayerSeven TV to their own customers through the <Link href="/reseller/">reseller program</Link>, using a personal panel and credit packs.
            </p>
            <h2>Content owners</h2>
            <p>
              Our <Link href="/dmca/">copyright policy</Link> is public, and valid notices from rights holders are acted on.
            </p>
            <div className="btn-row" style={{ marginTop: 32 }}>
              <Link href="/pricing/" className="btn btn--primary">View plans <Icon name="arrow" /></Link>
              <Link href="/faq/" className="btn btn--secondary">Open the FAQ</Link>
            </div>
          </div>
          <div className="split__media">
            <div className="media-frame media-frame--soft">
              <Image src="/images/player/ls-college-football.webp" alt="LayerSeven TV player with a live college football game and a list of US sports channels" width={1920} height={951} sizes="(max-width: 900px) 100vw, 560px" unoptimized />
            </div>
          </div>
        </div>
      </section>

      <CtaBand title="Ask us anything first" text="Send a WhatsApp message before you buy. Many answers are already in the [FAQ](/faq/)." whatsappMessage={whatsappMessages.general} />
    </>
  );
}
