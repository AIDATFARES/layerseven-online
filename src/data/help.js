/**
 * LayerSeven TV help centre: topics and short answers.
 * Every topic has its own page (/support/<id>/); answers are anchored
 * sections (#<slug>) so the search box can jump straight to them.
 * Paragraphs accept [label](/path/) links and **bold**.
 */
export const helpCategories = [
  {
    id: 'getting-started',
    icon: 'play',
    title: 'Start here',
    seoTitle: 'LayerSeven TV | First Steps: Ordering, Logins, First Channel',
    metaDescription: 'LayerSeven TV first steps: the best IPTV subscription starts with a WhatsApp order, an Xtream, M3U or MAG login and a player app for 50,000+ channels.',
    intro: 'Everything for day one: how ordering works, which login you will get, which kind of app to install and how to land on your first channel.',
    articles: [
      {
        slug: 'placing-an-order',
        title: 'How ordering works',
        body: [
          'Choose a length and a screen count on the [pricing page](/pricing/) or in the [order form](/order/). Both open WhatsApp with your choice already typed, so you only press send.',
          'Someone from the LayerSeven TV team answers in that chat, confirms the total and how to pay, then switches your line on. No payment is ever taken on this website.',
        ],
      },
      {
        slug: 'login-types',
        title: 'Xtream Codes, M3U or MAG portal: which login will I get?',
        body: [
          'An **Xtream Codes** login is made of a server address, a username and a password. Most modern players like it because it brings in channel groups, the guide, films and series together.',
          'An **M3U link** is one web address that contains the whole playlist, handy for VLC, older apps and some Smart TV players. A **MAG portal** is an address typed into a MAG box, which recognises your box by its MAC address.',
          'Tell us what device you own and we send the login that suits it. Each [device guide](/installation/) shows where the details go.',
        ],
      },
      {
        slug: 'choosing-a-player',
        title: 'Choosing a player app',
        body: [
          'LayerSeven TV is watched inside player apps made by independent developers. The best one depends on your hardware, so the team recommends a player that currently runs well on your model.',
          'After installing it, open the [guide for your device](/installation/). The player can live on any number of devices; your plan only limits how many stream at once.',
        ],
      },
      {
        slug: 'first-sign-in',
        title: 'Your first sign-in',
        body: [
          'Copy the details exactly as sent. Usernames and passwords are case-sensitive, and even a trailing space triggers an error. The first load pulls in the channel list and guide, which can take a minute or two.',
          'Once it is done, star the channels you watch most so they rise to the top.',
        ],
      },
      {
        slug: 'free-trial-steps',
        title: 'Asking for the free trial',
        body: [
          'Fill in the [free trial form](/free-trial/) with your device, player and the channels you care about. WhatsApp opens with your answers ready to send.',
          'Test access arrives in the chat at no cost, and you choose a plan only if you like the result. The [plan length guide](/blog/choose-iptv-plan/) lists what is worth checking.',
        ],
      },
    ],
  },
  {
    id: 'troubleshooting',
    icon: 'wifi',
    title: 'Troubleshooting',
    seoTitle: 'LayerSeven TV | Fix Buffering, Login Errors, Empty Guide',
    metaDescription: 'LayerSeven TV troubleshooting for the #1 IPTV service: fix buffering, a refused login, an empty TV guide, a dead channel or a crashing app, 24/7 help.',
    intro: 'Quick remedies for the problems we hear about most. If none of them works, the team replies on WhatsApp at any hour.',
    articles: [
      {
        slug: 'buffering',
        title: 'Picture freezes or keeps buffering',
        body: [
          'Restart the device and the router, then swap Wi-Fi for a network cable. While you test, pause downloads, console updates and any other streams in the house.',
          'Count the screens on your plan too: a phone or a second TV still playing in another room takes one. The [buffering guide](/blog/fix-iptv-buffering/) goes through each check in order.',
        ],
      },
      {
        slug: 'login-error',
        title: 'The app refuses my login',
        body: [
          'Type the details by hand rather than pasting. Look for capital letters, a zero that is really the letter O, and a missing http:// or port number in the server address.',
          'Still failing? Send a photo of the screen to the [team](/contact/) and we check the line and resend the details.',
        ],
      },
      {
        slug: 'empty-guide',
        title: 'The TV guide (EPG) is blank',
        body: [
          'The guide is a separate data feed listing what is on now and next. It often shows up a few minutes after the first sign-in. Find Refresh EPG or Update guide in the player settings and run it once.',
          'Some players only show the guide with an Xtream Codes login. If you use an M3U link, ask whether another [login type](/support/getting-started/#login-types) would work better, and make sure the date, time and time zone on the device are right.',
        ],
      },
      {
        slug: 'one-channel-down',
        title: 'One channel will not play',
        body: [
          'Try two or three other channels. If they work, the problem is limited to that channel, so send us its exact name and the group it is in.',
          'If nothing plays, restart the player and the router and go through the [buffering steps](#buffering).',
        ],
      },
      {
        slug: 'app-crashes',
        title: 'The player keeps closing',
        body: [
          'Clear the app cache in the device settings, restart the device and free up some storage. On a Firestick an almost-full stick is the usual culprit.',
          'If it still closes, reinstall the player or ask the team for a different app that suits your device.',
        ],
      },
    ],
  },
  {
    id: 'billing',
    icon: 'plans',
    title: 'Plans and payments',
    seoTitle: 'LayerSeven TV | Billing Help: Renewals, Screens, Refunds',
    metaDescription: 'LayerSeven TV billing help for the best IPTV subscription: renewals, extra screens and the 5-day refund window. Plans from $35, no automatic renewal.',
    intro: 'Renewing, adding screens, refunds and keeping your login to yourself.',
    articles: [
      {
        slug: 'renewing',
        title: 'Renewing your plan',
        body: [
          'Plans never renew by themselves because this website holds no card details. Message the team before your plan ends and pick the next length in the chat or on the [pricing page](/pricing/).',
        ],
      },
      {
        slug: 'upgrading-screens',
        title: 'Adding a screen',
        body: [
          'Need one more screen at home? Send your current plan details to the [team](/contact/) and we explain how to move your line to two or three screens.',
        ],
      },
      {
        slug: 'refunds',
        title: 'Refund requests',
        body: [
          'When a technical fault keeps you from watching and support cannot solve it within 5 days of purchase, you may ask for a refund. The exact terms are in the [refund policy](/refund-policy/).',
        ],
      },
      {
        slug: 'account-safety',
        title: 'Keeping your login private',
        body: [
          'Your login is for your own household. Do not post it online or hand it to people outside your home: shared lines can be suspended, and extra viewers use up your screens.',
        ],
      },
    ],
  },
];

export const getHelpCategory = (id) => helpCategories.find((c) => c.id === id);

/** Flat search index for the help-centre search box. */
export const helpIndex = helpCategories.flatMap((c) =>
  c.articles.map((a) => ({
    category: c.title,
    categoryId: c.id,
    slug: a.slug,
    title: a.title,
    text: a.body.join(' ').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*/g, ''),
  })),
);
