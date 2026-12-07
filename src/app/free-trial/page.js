import Link from 'next/link';
import Icon from '@/components/Icon';
import FaqAccordion from '@/components/FaqAccordion';
import { TrialForm } from '@/components/Forms';
import { JsonLd, PageHero } from '@/components/ui';
import { trialFaq } from '@/data/faq';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, faqLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'LayerSeven TV Free Trial | Test the Service on Your Own TV';
const description =
  'LayerSeven TV free trial of the best IPTV subscription: test 50,000+ channels and 200,000+ VOD in 4K on your own TV, with no card and no commitment.';
const path = '/free-trial/';

export const metadata = buildMetadata({ title, description, path });

const how = [
  { icon: 'doc', title: 'Answer three questions', text: 'Tell us your device, your player and the channels you want to check. It takes about a minute.' },
  { icon: 'whatsapp', title: 'Press send on WhatsApp', text: 'The form opens WhatsApp with your answers already typed.' },
  { icon: 'play', title: 'Watch, then decide', text: 'We reply with trial access and you judge the picture on your own screen and connection.' },
];

export default function FreeTrialPage() {
  const crumbs = [{ name: 'Free trial', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs), faqLd(trialFaq))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Free trial"
        title="Test LayerSeven TV in your own living room"
        lead="The test that counts happens at home, on your television, over your internet line, with the channels you really watch. LayerSeven TV (also typed Layer Seven IPTV or Layerseven) gives a free trial on request, with no card and no strings. Pick a [plan](/pricing/) afterwards only if you like what you saw."
      />
      <section className="section">
        <div className="container trial-layout">
          <TrialForm />
          <aside className="trial-aside" aria-label="How the free trial runs">
            <h2 className="heading-style trial-aside__title">What happens next</h2>
            <ol className="mini-steps">
              {how.map((h, i) => (
                <li key={h.title}>
                  <span className="mini-steps__n" aria-hidden="true">{i + 1}</span>
                  <div>
                    <h3>{h.title}</h3>
                    <p>{h.text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div className="card card--quiet">
              <p><Icon name="info" width="18" height="18" style={{ display: 'inline', verticalAlign: '-3px' }} /> Prepare: skim the <Link href="/blog/choose-iptv-plan/">plan length guide</Link> and the <Link href="/installation/">setup guide</Link> for your device.</p>
            </div>
          </aside>
        </div>
      </section>
      <section className="section section--alt" aria-labelledby="tfaq-title">
        <div className="container faq-split">
          <div className="section-head">
            <span className="eyebrow">About the trial</span>
            <h2 id="tfaq-title">Trial FAQ</h2>
            <p>Something missing? <Link href="/contact/">Contact the team</Link> any time.</p>
          </div>
          <FaqAccordion items={trialFaq} />
        </div>
      </section>
    </>
  );
}
