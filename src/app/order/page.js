import OrderForm from '@/components/OrderForm';
import { JsonLd, PageHero } from '@/components/ui';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'LayerSeven TV | Order Your IPTV Subscription in a Few Taps';
const description =
  'LayerSeven TV order form for the best IPTV subscription: pick 3, 6 or 12 months and 1 to 3 screens, name your device, confirm on WhatsApp. 50,000+ channels.';
const path = '/order/';

export const metadata = buildMetadata({ title, description, path });

export default function OrderPage() {
  const crumbs = [
    { name: 'Pricing', path: '/pricing/' },
    { name: 'Order', path },
  ];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Order"
        title="Order your LayerSeven TV subscription"
        lead="Select a plan, the screens and your device, and this form writes the WhatsApp message for you. A team member then confirms the total, the payment and the activation in the chat. Prefer to compare first? See the [prices](/pricing/) or read the [refund policy](/refund-policy/)."
      />
      <section className="section">
        <div className="container">
          <OrderForm />
        </div>
      </section>
    </>
  );
}
