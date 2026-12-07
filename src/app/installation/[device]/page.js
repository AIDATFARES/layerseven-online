import Link from 'next/link';
import { notFound } from 'next/navigation';
import Icon from '@/components/Icon';
import FaqAccordion from '@/components/FaqAccordion';
import WhatsAppButton from '@/components/WhatsAppButton';
import { CtaBand, JsonLd, PageHero, RichText } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { getGuide, guides } from '@/data/guides';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, faqLd, graph, howToLd, plainText, webPageLd } from '@/lib/jsonld';

/** Per-device meta descriptions (unique per guide). */
const guideMeta = {
  firestick: 'LayerSeven TV on a Firestick or Fire TV: fetch a player from the Amazon Appstore, enter your Xtream or M3U login and open 50,000+ channels in up to 4K.',
  'android-tv': 'LayerSeven TV on Android TV and Google TV: add a Google Play player, sign in once and get live channels plus 200,000+ VOD titles on the big screen.',
  'samsung-tv': 'LayerSeven TV on a Samsung Smart TV with no extra hardware: pick a Tizen player in Samsung Apps, link your playlist and enjoy 4K with a TV guide.',
  'lg-tv': 'LayerSeven TV on an LG Smart TV: install a webOS player from the LG Content Store, connect your playlist and stream sport, news and films, with fixes.',
  'apple-tv': 'LayerSeven TV on Apple TV: take a tvOS player from the App Store, sign in with the Siri Remote and watch live channels and 4K films in a few clear steps.',
  mag: 'LayerSeven TV on a MAG box: send the MAC address, enter the portal URL, restart and the channel list loads with its guide. Error fixes and 24/7 WhatsApp help.',
  iphone: 'LayerSeven TV on iPhone and iPad: install an App Store player, log in and take live TV and series along, then AirPlay it to the TV at home.',
  android: 'LayerSeven TV on Android phones and tablets: add a Google Play player, sign in and watch channels and films anywhere, or cast to the TV with one tap.',
  windows: 'LayerSeven TV on a Windows PC: stream live channels and 4K films through a Microsoft Store player or VLC and your M3U link, with step-by-step fixes.',
  mac: 'LayerSeven TV on a Mac: make a MacBook or iMac your TV with a native player or VLC, 50,000+ live channels and 200,000+ titles. Simple setup steps.',
};

const guideTitle = (name) => {
  const long = `LayerSeven TV | How to Install IPTV on ${name}`;
  return long.length <= 60 ? long : `LayerSeven TV | IPTV on ${name}`;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return guides.map((g) => ({ device: g.slug }));
}

export async function generateMetadata({ params }) {
  const { device } = await params;
  const g = getGuide(device);
  if (!g) return {};
  return buildMetadata({
    title: guideTitle(g.device.seoName || g.device.name),
    description: guideMeta[g.device.slug] || `LayerSeven TV setup guide for ${g.device.seoName || g.device.name}: add a player, type your login and watch 50,000+ channels, with 24/7 WhatsApp help.`,
    path: `/installation/${g.slug}/`,
  });
}

export default async function GuidePage({ params }) {
  const { device } = await params;
  const g = getGuide(device);
  if (!g) notFound();
  const path = `/installation/${g.slug}/`;
  const crumbs = [
    { name: 'Setup guides', path: '/installation/' },
    { name: g.device.name, path },
  ];
  const related = g.related.map(getGuide).filter(Boolean);

  return (
    <>
      <JsonLd
        data={graph(
          webPageLd({ path, name: g.title, description: plainText(g.intro) }),
          breadcrumbLd(crumbs),
          howToLd(g),
          faqLd(g.faq),
        )}
      />
      <PageHero breadcrumbs={crumbs} eyebrow="Setup guide" title={g.title} lead={g.intro}>
        <div className="btn-row">
          <a href="#steps" className="btn btn--primary">Jump to the steps</a>
          <WhatsAppButton message={whatsappMessages.installation(g.device.name)} variant="outline">
            Walk me through it
          </WhatsAppButton>
        </div>
      </PageHero>

      <section className="section">
        <div className="container guide-layout">
          <div>
            <div className="guide-section">
              <h2>What you need first</h2>
              <ul className="req-list">
                {g.requirements.map((r) => (
                  <li key={r}><Icon name="check" /> {r}</li>
                ))}
              </ul>
            </div>

            <div className="guide-section" id="steps">
              <h2>Setting up LayerSeven TV on {g.device.short}</h2>
              <ol className="step-list">
                {g.steps.map((s) => (
                  <li key={s.title}>
                    <h3>{s.title}</h3>
                    <p><RichText text={s.body} /></p>
                  </li>
                ))}
              </ol>
            </div>

            <div className="guide-section">
              <h2>Fixing problems on {g.device.short}</h2>
              <div className="grid" style={{ gap: 14 }}>
                {g.troubleshooting.map((t) => (
                  <div key={t.q} className="card" style={{ padding: 22 }}>
                    <h3 style={{ fontSize: '1.02rem' }}>{t.q}</h3>
                    <p><RichText text={t.a} /></p>
                  </div>
                ))}
              </div>
            </div>

            <div className="guide-section">
              <h2>Common questions about {g.device.short}</h2>
              <FaqAccordion items={g.faq} defaultOpen={-1} />
            </div>
          </div>

          <aside className="guide-aside" aria-label="Guide navigation">
            <div className="card">
              <p className="heading-style guide-aside__title">Stuck on a step?</p>
              <p style={{ marginBottom: 16 }}>Send the device model and a photo of your screen, or look through the <Link href="/support/">help centre</Link>.</p>
              <WhatsAppButton message={whatsappMessages.installation(g.device.name)} block size="sm">
                Chat on WhatsApp
              </WhatsAppButton>
            </div>
            {related.length > 0 && (
              <div className="card">
                <p className="heading-style guide-aside__title">Related devices</p>
                <ul>
                  {related.map((r) => (
                    <li key={r.slug}><Link href={`/installation/${r.slug}/`}>{r.device.name}</Link></li>
                  ))}
                </ul>
              </div>
            )}
            <div className="card">
              <p className="heading-style guide-aside__title">More links</p>
              <ul>
                <li><Link href="/devices/">All devices</Link></li>
                <li><Link href="/pricing/">Pricing</Link></li>
                <li><Link href="/faq/">FAQ</Link></li>
                <li><Link href="/support/getting-started/#login-types">Xtream, M3U or MAG?</Link></li>
              </ul>
            </div>
          </aside>
        </div>
      </section>

      <CtaBand
        title={`Ready to watch on ${g.device.short}?`}
        text="Choose a [LayerSeven TV plan](/pricing/) or [ask for a free trial](/free-trial/). Your login arrives on WhatsApp as soon as the line is active."
        whatsappMessage={whatsappMessages.installation(g.device.name)}
        whatsappLabel="Ask the team"
      />
    </>
  );
}
