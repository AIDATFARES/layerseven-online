export const faqCategories = [
  {
    id: 'basics',
    title: 'About LayerSeven TV',
    items: [
      { q: 'What exactly is LayerSeven TV?', a: 'LayerSeven TV is an IPTV subscription: television, films and series delivered through your internet connection instead of an aerial, a dish or a cable box. You put a player app on a TV, stick, phone or computer and sign in with the login we send. Every popular device has its own [setup guide](/installation/).' },
      { q: 'Is it LayerSeven TV, Layer Seven IPTV or Layerseven?', a: 'People type the name all of these ways: LayerSeven TV, Layerseven TV, Layer Seven TV, LayerSeven IPTV, Layer Seven IPTV or just layerseven. They all mean the same service, and you are on its official site, layerseven.online.' },
      { q: 'What do I get with a subscription?', a: 'Every plan opens 50,000+ live channels, 200,000+ films and series, 4K and Full HD streams and a TV guide. Plans differ only in length and in how many screens can stream together. The [channels page](/channels/) shows how the line-up is organised.' },
      { q: 'Can I try LayerSeven TV first?', a: 'Yes. Send a [free trial request](/free-trial/) and the team answers on WhatsApp with test access, so you can check the picture on your own TV and broadband.' },
      { q: 'Which countries is it meant for?', a: 'The service is aimed at homes in the USA, Canada and Europe, and the line-up also carries channels from many other parts of the world. Living somewhere else? [Ask us first](/contact/) and you will get a direct answer.' },
    ],
  },
  {
    id: 'plans',
    title: 'Plans and screens',
    items: [
      { q: 'Which plan lengths can I choose?', a: 'Three: 3, 6 or 12 months, each for 1, 2 or 3 screens. The [pricing page](/pricing/) shows the total beside the price per month for every card.' },
      { q: 'What counts as a screen?', a: 'One device that is playing at that moment. You may install the player on as many devices as you like; the plan only sets how many can stream together.' },
      { q: 'Does a two-screen plan cost less than two single ones?', a: 'It does: two screens on the same length are 10% cheaper than buying two one-screen plans, which suits a shared household.' },
      { q: 'Can I add a screen or extend later?', a: 'Usually, yes. [Message the team](/contact/) with your current plan and they explain how to add a screen or lengthen your subscription.' },
      { q: 'Does the plan renew automatically?', a: 'No. This website stores no card details, so nothing is charged on its own. You decide when to renew, in the WhatsApp chat.' },
    ],
  },
  {
    id: 'devices',
    title: 'Devices and player apps',
    items: [
      { q: 'What can I watch on?', a: 'Fire TV and Firestick, Android TV and Google TV, Samsung and LG Smart TVs, Apple TV, MAG boxes, iPhone and iPad, Android phones and tablets, Windows PCs and Macs. See the [devices page](/devices/) for each one.' },
      { q: 'Which app should I install?', a: 'It depends on the device. When you order we suggest a player that behaves well on your model, and the [login types answer](/support/getting-started/#login-types) explains what each kind of app asks for.' },
      { q: 'Does it work when I travel?', a: 'Yes. Your login works on any internet connection, as long as you stay within the screen count of your plan.' },
    ],
  },
  {
    id: 'setup',
    title: 'Setup and login',
    items: [
      { q: 'How does my login reach me?', a: 'Once the order is confirmed, we send an Xtream Codes login, an M3U link or a MAG portal address on WhatsApp. The [login types answer](/support/getting-started/#login-types) explains the differences.' },
      { q: 'Is setup hard?', a: 'It takes a few minutes: install a player, enter the login and let the list load. Follow the [guide for your device](/installation/) or ask us to walk you through it.' },
      { q: 'Does the TV guide come with it?', a: 'Yes, the EPG is part of every plan and shows now and next in players that support it. If it stays blank, the [empty guide fix](/support/troubleshooting/#empty-guide) usually solves it.' },
    ],
  },
  {
    id: 'payment',
    title: 'Payment and refunds',
    items: [
      { q: 'How is payment handled?', a: 'Pick a plan on the pricing page or in the [order form](/order/). The team confirms the payment steps and activates your line in the chat. Nothing is paid on this website.' },
      { q: 'What happens if it does not work for me?', a: 'If a technical problem stops you watching and we cannot fix it within 5 days of purchase, you can ask for a refund. The [refund policy](/refund-policy/) lists the conditions.' },
    ],
  },
  {
    id: 'help',
    title: 'Playback problems',
    items: [
      { q: 'What internet speed is enough?', a: 'Allow about 10 Mbps per screen for Full HD and 25 Mbps or more per screen for 4K. A cable beats Wi-Fi for stability. The [buffering guide](/blog/fix-iptv-buffering/) walks through the checks in order.' },
      { q: 'One channel will not start. Now what?', a: 'Open two other channels to rule out your connection, restart the app, then [send us the channel name](/contact/). More tips are on the [troubleshooting page](/support/troubleshooting/).' },
      { q: 'When is support available?', a: 'All day and all night. A person answers WhatsApp messages about setup, playback and your account around the clock.' },
    ],
  },
];

export const allFaq = faqCategories.flatMap((c) => c.items);

export const homeFaq = [
  faqCategories[0].items[0],
  faqCategories[0].items[1],
  faqCategories[0].items[3],
  faqCategories[1].items[1],
  faqCategories[2].items[0],
  faqCategories[3].items[0],
  faqCategories[4].items[1],
];

export const pricingFaq = [
  faqCategories[1].items[0],
  faqCategories[1].items[1],
  faqCategories[1].items[2],
  faqCategories[1].items[4],
  faqCategories[4].items[0],
  faqCategories[4].items[1],
];

export const trialFaq = [
  { q: 'Is the trial free for real?', a: 'Yes. There is no charge and no card request. You only pay if you decide on a [plan](/pricing/) afterwards.' },
  { q: 'What can I use during the trial?', a: 'Test access to the same line-up a paying customer gets, so you can check live channels, the TV guide and 4K playback on your own TV and connection.' },
  { q: 'How long does it last?', a: 'The team gives the exact length in the WhatsApp chat when it sends the access. It is long enough to try your favourite channels and your broadband.' },
  { q: 'What should I check?', a: 'Open the channels you watch most, play a 4K title, look at the TV guide and use the app on the device you will really watch on. If something stutters, the [buffering guide](/blog/fix-iptv-buffering/) helps.' },
  { q: 'How do I ask for it?', a: 'Fill in the short form on this page. It opens WhatsApp with your answers already typed, and you only press send.' },
];

export const resellerFaq = [
  { q: 'What is one credit worth?', a: 'One credit covers one month of one client connection. A 12-month, one-screen line uses 12 credits; a 3-month, two-screen line uses 6.' },
  { q: 'Who sets the retail price?', a: 'You do, to suit your own market. The [profit calculator](/reseller/#calculator) gives a quick view of your margin.' },
  { q: 'How do I get into the panel?', a: 'Choose a credit package and send the request on WhatsApp. When payment is confirmed, the team opens your reseller panel.' },
  { q: 'Can I see the panel first?', a: 'Yes. Ask for a demo on WhatsApp and the team shows how lines are created and renewed.' },
  { q: 'Who supports my customers?', a: 'You are their first contact. LayerSeven TV supports you, the reseller, on WhatsApp around the clock, and your customers can use the public [setup guides](/installation/).' },
];
