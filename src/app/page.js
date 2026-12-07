import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import Pricing from '@/components/Pricing';
import FaqAccordion from '@/components/FaqAccordion';
import WhatsAppButton from '@/components/WhatsAppButton';
import Reveal from '@/components/Reveal';
import CategoryExplorer from '@/components/CategoryExplorer';
import ScreenGallery from '@/components/ScreenGallery';
import { DeviceGrid, PostCard, Steps } from '@/components/Sections';
import { CtaBand, JsonLd, RichText, SectionHead } from '@/components/ui';
import { facts, whatsappMessages } from '@/config/site';
import { highlights, promises } from '@/data/content';
import { homeFaq } from '@/data/faq';
import { posts } from '@/data/blog';
import { resellerConfig } from '@/config/pricing';
import { activeDurations, formatMoney, getPrice, lowestPlanPrice } from '@/lib/pricing';
import { buildMetadata } from '@/lib/seo';
import { faqLd, graph, serviceLd, webPageLd } from '@/lib/jsonld';

const homeFrom = formatMoney(lowestPlanPrice(1));
const title = 'LayerSeven TV | Buy the Best IPTV Subscription for 2027';
const description =
  'LayerSeven TV (also typed Layer Seven IPTV) is the best IPTV subscription: 50,000+ live channels, 200,000+ VOD films & series in 4K, free trial, 24/7 help.';

export const metadata = buildMetadata({ title, description, path: '/' });

export default function HomePage() {
  const monthly = activeDurations()
    .map((d) => ({ d, p: getPrice(1, d.id).price }))
    .filter((x) => x.p != null)
    .map((x) => x.p / x.d.months);
  const lowestMonthly = monthly.length ? formatMoney(Math.min(...monthly)) : null;
  const packs = resellerConfig.packages;

  return (
    <>
      <JsonLd data={graph(webPageLd({ path: '/', name: title, description }), serviceLd(), faqLd(homeFaq))} />

      {/* Hero: full-width photo, flat dark overlay, copy on the left */}
      <section className="ls-hero" aria-labelledby="hero-title">
        <Image
          className="ls-hero__bg"
          src="/images/sections/ls-hero-match.webp"
          alt="Five friends on a sofa cheering a football match on TV with pizza and a ball on the table, watched with LayerSeven TV"
          fill
          sizes="100vw"
          priority
          unoptimized
        />
        <div className="ls-hero__shade" aria-hidden="true" />
        <div className="container ls-hero__inner">
          <div className="ls-hero__copy">
            <p className="ls-hero__pill">{homeFrom ? `IPTV plans from ${homeFrom}` : 'Official LayerSeven TV website'}</p>
            <h1 id="hero-title">LayerSeven TV: the IPTV subscription built for match nights and movie nights</h1>
            <p className="lead">
              LayerSeven TV, also typed as Layer Seven IPTV or Layerseven, opens <Link href="/channels/">50,000+ live channels</Link> and a 200,000+ title film and series library on the screens already in your home. Pictures go up to 4K from servers with 99.9% uptime, through a free player app on any <Link href="/devices/">TV, stick, phone or computer</Link>, and each device has its own <Link href="/installation/">setup guide</Link>.
            </p>
            <div className="btn-row">
              <Link href="/pricing/" className="btn btn--primary btn--lg">
                Compare plans <Icon name="arrow" />
              </Link>
              {facts.freeTrial && (
                <WhatsAppButton message={whatsappMessages.freeTrial} size="lg" variant="outline">
                  Get a free trial
                </WhatsAppButton>
              )}
            </div>
            <ul className="ls-hero__points">
              <li><Icon name="spark" /> 4K and Full HD</li>
              <li><Icon name="screens" /> 1, 2 or 3 screens</li>
              <li><Icon name="chat" /> Help day and night</li>
              {lowestMonthly && <li><Icon name="plans" /> About {lowestMonthly} a month</li>}
            </ul>
          </div>
        </div>
      </section>

      {/* Fact board: confirmed facts only */}
      <section className="specs" aria-label="LayerSeven TV key facts">
        <ul className="specs__list">
          {highlights.map((h) => (
            <li key={h.label}>
              <Icon name={h.icon} />
              <span><strong>{h.value}</strong> <span>{h.label}</span></span>
            </li>
          ))}
        </ul>
      </section>

      {/* Plans */}
      <section className="section section--alt" id="plans" aria-labelledby="plans-title">
        <div className="container">
          <SectionHead eyebrow="IPTV subscription plans" title="Pick a length, then decide how many screens" id="plans-title" center>
            All LayerSeven TV plans carry the whole [channel line-up](/channels/), the film and series library, 4K and Full HD, the TV guide and [round-the-clock help](/support/). The longer the plan, the lower the monthly cost.
          </SectionHead>
          <Pricing />
          <div className="grid grid--4 promises">
            {promises.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.05} className="promise">
                <Icon name={p.icon} />
                <div>
                  <h3>{p.title}</h3>
                  <p><RichText text={p.text} /></p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Why LayerSeven TV / how it works */}
      <section className="section" aria-labelledby="how-title">
        <div className="container">
          <SectionHead eyebrow="How it works" title="Three steps between you and the first channel" id="how-title" center>
            There is no installer visit, no dish and no rented box. A [compatible device](/devices/) and your home internet are enough.
          </SectionHead>
          <Steps />
        </div>
      </section>

      {/* Categories */}
      <section className="section" aria-labelledby="cats-title">
        <div className="container">
          <SectionHead eyebrow="Inside the line-up" title="Live TV and on-demand, sorted so you find it fast" id="cats-title">
            Sport, films, news, kids’ shows and world channels each have a corner of their own, so tonight’s match or the next episode is a few taps away.
          </SectionHead>
          <CategoryExplorer />
        </div>
      </section>

      {/* Player screenshot strip */}
      <section className="section section--alt" aria-labelledby="gallery-title">
        <div className="container">
          <SectionHead eyebrow="Real player captures" title="Look inside the player before you subscribe" id="gallery-title">
            Unedited captures from a player app: live sport, news, series and film shelves. All of it comes with one [LayerSeven TV plan](/pricing/), and the [channels page](/channels/) shows how the groups are organised. Tap a capture to enlarge it.
          </SectionHead>
          <ScreenGallery />
          <div className="gallery-cta">
            <div>
              <p className="gallery-cta__title">Want to see this on your own TV?</p>
              <p>Look at the <Link href="/pricing/">plans</Link>, check your <Link href="/devices/">device</Link> or ask if your favourite channel is in the line-up.</p>
            </div>
            <div className="btn-row">
              <Link href="/pricing/" className="btn btn--primary">See plans <Icon name="arrow" /></Link>
              <WhatsAppButton message={whatsappMessages.channels} variant="outline">Check a channel</WhatsAppButton>
            </div>
          </div>
        </div>
      </section>

      {/* Screens in the home */}
      <section className="section" aria-labelledby="home-title">
        <div className="container">
          <div className="build-intro">
            <div>
              <span className="eyebrow">One account, every room</span>
              <h2 id="home-title">Match the screens to your household</h2>
              <p className="lead">
                On two or three screens the match can run in the lounge, a series in the bedroom and a cartoon on a tablet, all at once and all under one LayerSeven TV login.
              </p>
              <ul className="check-list">
                <li><Icon name="check" /> <span>Two screens are 10% cheaper than two single-screen plans</span></li>
                <li><Icon name="check" /> <span>Install the player on as many devices as you like; the plan only caps simultaneous streams</span></li>
                <li><Icon name="check" /> <span>Unsure which length to take? Read the <Link href="/blog/choose-iptv-plan/">plan length guide</Link></span></li>
              </ul>
            </div>
            <div className="media-frame media-frame--soft">
              <Image
                src="/images/sections/ls-remote-wall.webp"
                alt="A hand holding a remote in front of a wall of TV channel thumbnails, showing the LayerSeven TV channel range"
                width={1400}
                height={952}
                sizes="(max-width: 900px) 100vw, 540px"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Devices */}
      <section className="section section--alt" aria-labelledby="devices-title">
        <div className="container">
          <SectionHead eyebrow="Devices" title="It plays on the screens you already own" id="devices-title">
            LayerSeven TV works on [Fire TV Stick](/installation/firestick/), [Samsung](/installation/samsung-tv/) and [LG](/installation/lg-tv/) Smart TVs, [Android TV](/installation/android-tv/), Apple TV, MAG boxes, phones, tablets and computers, and every one has a step-by-step guide.
          </SectionHead>
          <DeviceGrid limit={6} />
          <div className="btn-row" style={{ marginTop: 32 }}>
            <Link href="/devices/" className="btn btn--secondary">All devices <Icon name="arrow" /></Link>
            <Link href="/installation/" className="btn btn--ghost">Setup guides</Link>
          </div>
        </div>
      </section>

      {/* Reseller teaser */}
      <section className="section" aria-labelledby="resell-title">
        <div className="container">
          <div className="resell-teaser">
            <div>
              <span className="eyebrow">For resellers</span>
              <h2 id="resell-title">Sell IPTV under your own name with LayerSeven TV</h2>
              <p className="lead">
                Buy credits in bulk, create customer lines in your own panel and set your own retail price. One credit pays for one month of one connection, and packages start at {packs[0].credits} credits for {formatMoney(packs[0].price)}.
              </p>
              <div className="btn-row">
                <Link href="/reseller/" className="btn btn--primary">Reseller program <Icon name="arrow" /></Link>
                <WhatsAppButton message={whatsappMessages.resellerDemo} variant="outline">Ask for a panel demo</WhatsAppButton>
              </div>
            </div>
            <ul className="resell-teaser__list">
              <li><Icon name="panel" /> <span><strong>Your own panel</strong> to create, renew and track lines</span></li>
              <li><Icon name="coins" /> <span><strong>Credit packs</strong> from {packs[0].credits} up to {packs[packs.length - 1].credits} credits</span></li>
              <li><Icon name="calc" /> <span><strong>A margin calculator</strong> inside the <Link href="/reseller/">reseller page</Link></span></li>
              <li><Icon name="chat" /> <span><strong>A direct WhatsApp line</strong> to the LayerSeven TV team</span></li>
            </ul>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section section--alt" aria-labelledby="faq-title">
        <div className="container faq-split">
          <div className="faq-split__aside">
            <SectionHead eyebrow="FAQ" title="Quick answers before you decide" id="faq-title">
              The questions people ask us most, answered in a few lines. The [full FAQ](/faq/) and the [help centre](/support/) dig deeper.
            </SectionHead>
            <div className="faq-foot">
              <p>Something else on your mind?</p>
              <WhatsAppButton message={whatsappMessages.general} variant="outline">Message the team</WhatsAppButton>
            </div>
          </div>
          <FaqAccordion items={homeFaq} />
        </div>
      </section>

      {/* Blog */}
      <section className="section" aria-labelledby="blog-title">
        <div className="container">
          <SectionHead eyebrow="From the blog" title="Two practical IPTV guides" id="blog-title">
            Two long, hands-on articles from the LayerSeven TV team. Browse them on the [blog](/blog/).
          </SectionHead>
          <div className="post-grid post-grid--two">
            {posts.slice(0, 2).map((p) => (
              <PostCard key={p.slug} post={p} />
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Ready to watch with LayerSeven TV?"
        text="Choose a plan now, or [ask for a free trial](/free-trial/) and check the picture on your own TV first."
        primary={{ href: '/pricing/', label: 'See LayerSeven TV plans' }}
        whatsappMessage={whatsappMessages.freeTrial}
        whatsappLabel="Free trial on WhatsApp"
      />
    </>
  );
}
