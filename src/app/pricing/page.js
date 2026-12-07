import Link from 'next/link';
import Icon from '@/components/Icon';
import Pricing from '@/components/Pricing';
import FaqAccordion from '@/components/FaqAccordion';
import WhatsAppButton from '@/components/WhatsAppButton';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { resellerConfig } from '@/config/pricing';
import { whatsappMessages } from '@/config/site';
import { pricingFaq } from '@/data/faq';
import { formatMoney } from '@/lib/pricing';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, faqLd, graph, serviceLd, webPageLd } from '@/lib/jsonld';

const title = 'LayerSeven TV | IPTV Subscription Prices: 3, 6 & 12 Months';
const description =
  'LayerSeven TV pricing: the best IPTV subscription from $35, with 50,000+ channels, 200,000+ VOD in 4K, 1 to 3 screens, free trial and a 5-day refund.';
const path = '/pricing/';

export const metadata = buildMetadata({ title, description, path });

export default function PricingPage() {
  const crumbs = [{ name: 'Pricing', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs), serviceLd(), faqLd(pricingFaq))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Pricing"
        title="LayerSeven TV prices: choose 3, 6 or 12 months"
        lead="A LayerSeven TV plan is one payment for a fixed number of months. Each card spells out what you get: 50,000+ [live channels](/channels/), 200,000+ VOD films and series, 4K and Full HD, the TV guide, a free trial and help at any hour. Set the screen count first, then the length. The service is also searched as Layer Seven IPTV or Layerseven TV."
      />

      <section className="section" id="all-plans" aria-labelledby="all-title">
        <div className="container">
          <SectionHead eyebrow="Plans" title="One card per length, one switch for screens" id="all-title" center>
            Use the switch to see prices for one, two or three screens. Two screens cost 10% less than two single-screen plans, and the 12-month card has the lowest price per month.
          </SectionHead>
          <Pricing syncUrl planHeading="h3" />
        </div>
      </section>

      <section className="section section--alt" id="trial" aria-labelledby="trial-title">
        <div className="container">
          <div className="trial-strip">
            <Icon name="gift" />
            <div>
              <h2 id="trial-title">Test LayerSeven TV before you spend a cent</h2>
              <p>Name your device and a few channels you follow, and a trial login comes back on WhatsApp, so the picture is judged on your own TV and broadband first. If a fault stays unsolved after you subscribe, the <Link href="/refund-policy/">refund policy</Link> explains your options.</p>
            </div>
            <div className="btn-row">
              <Link href="/free-trial/" className="btn btn--primary">Request a free trial <Icon name="arrow" /></Link>
              <WhatsAppButton message={whatsappMessages.freeTrial} variant="outline">Ask on WhatsApp</WhatsAppButton>
            </div>
          </div>
          <p className="muted" style={{ marginTop: 22 }}>
            Want to sell to your own customers instead? The <Link href="/reseller/">reseller program</Link> runs on credit packages from {formatMoney(resellerConfig.packages[0].price)} rather than retail plans.
          </p>
        </div>
      </section>

      <section className="section" aria-labelledby="pfaq-title">
        <div className="container faq-split">
          <SectionHead eyebrow="FAQ" title="Questions about plans and payment" id="pfaq-title">
            Want more? The [full FAQ](/faq/) also covers devices, setup and how the brand name is written.
          </SectionHead>
          <FaqAccordion items={pricingFaq} />
        </div>
      </section>

      <CtaBand
        title="Not sure which card fits?"
        text="Tell us who watches and how many screens run at once, and we point you to the right plan. Or begin with a [free trial](/free-trial/)."
        primary={{ href: '/order/', label: 'Open the order form' }}
        whatsappMessage={whatsappMessages.general}
      />
    </>
  );
}
