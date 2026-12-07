/** Marketing blocks. Every claim in this file must stay true for LayerSeven TV. */
import SIZE from './screen-sizes.json'; // pixel size of each processed screenshot (scripts/prepare-images.mjs)

const LOGIN = '/support/getting-started/#login-types';

/** Line-up sections (homepage + /channels/). Only the confirmed totals are published, never per-section counts. */
export const categoryTabs = [
  { id: 'all', label: 'All sections' },
  { id: 'sport', label: 'Sport' },
  { id: 'screen', label: 'Films & series' },
  { id: 'live', label: 'News & networks' },
  { id: 'family', label: 'Kids & family' },
  { id: 'world', label: 'World TV' },
];

export const categories = [
  { id: 'soccer', tab: 'sport', icon: 'trophy', tone: 'orange', title: 'Football on every match day', text: 'Domestic leagues, European cup ties and international tournaments, each kick-off listed in the guide so you can see it coming.' },
  { id: 'us-leagues', tab: 'sport', icon: 'trophy', tone: 'pink', title: 'NFL, NBA, MLB and NHL', text: 'The big American leagues on national sports networks, with extra game-by-game channels that appear around the fixtures.' },
  { id: 'fight-race', tab: 'sport', icon: 'bolt', tone: 'butter', title: 'Motorsport and combat sport', text: 'Grand Prix weekends, boxing and MMA cards sit in their own folders, which saves hunting on a busy Saturday night.' },
  { id: 'films', tab: 'screen', icon: 'film', tone: 'orange', title: 'Films from the 200,000+ library', text: 'New releases and long-time favourites, each with a cover, a rating and a short plot summary before you press play.' },
  { id: 'boxsets', tab: 'screen', icon: 'play', tone: 'pink', title: 'Series, season by season', text: 'Shows are cut into seasons and episodes, so you can start from the pilot or jump to the episode after the one you saw last.' },
  { id: 'uhd', tab: 'screen', icon: 'spark', tone: 'butter', title: 'A separate 4K shelf', text: 'Ultra HD channels and titles are gathered in one group, with Full HD copies nearby for slower connections and older TVs.' },
  { id: 'news', tab: 'live', icon: 'news', tone: 'orange', title: 'Headlines around the clock', text: 'National and world bulletins from early morning to late night, plus live coverage when a story breaks.' },
  { id: 'local', tab: 'live', icon: 'tv', tone: 'pink', title: 'Networks and city stations', text: 'Major networks and their local affiliates, grouped by city, each one showing what is airing now and what comes next.' },
  { id: 'lifestyle', tab: 'live', icon: 'music', tone: 'butter', title: 'Documentary, music and lifestyle', text: 'Nature, travel, cookery, reality and music channels for the evenings with no big match on.' },
  { id: 'cartoons', tab: 'family', icon: 'kids', tone: 'orange', title: 'Children’s channels', text: 'Cartoon and kids’ channels live in a folder of their own, and most players let you keep it apart from the adult groups.' },
  { id: 'family-films', tab: 'family', icon: 'users', tone: 'pink', title: 'Family movie nights', text: 'Animated features and all-ages films in the on-demand library, ready for a wet weekend.' },
  { id: 'world', tab: 'world', icon: 'globe', tone: 'butter', title: 'Channels from other countries', text: 'Packages from Europe, Latin America, Africa, the Middle East and Asia, useful for homes where more than one language is spoken.' },
];

export const steps = [
  { n: 1, title: 'Pick a plan', text: 'Choose 1, 2 or 3 screens and a 3, 6 or 12-month card on the [pricing page](/pricing/), or ask for a [free trial](/free-trial/) first.', href: '/pricing/', cta: 'Compare the plans' },
  { n: 2, title: 'Send the WhatsApp message', text: `The order form writes the message for you. After payment is arranged, your [Xtream, M3U or MAG login](${LOGIN}) comes back in the same chat.`, href: '/order/', cta: 'Open the order form' },
  { n: 3, title: 'Sign in and watch', text: 'Follow the [guide for your device](/installation/), enter the login and the channel list loads. If you get stuck, someone answers on WhatsApp.', href: '/installation/', cta: 'Find your setup guide' },
];

/** Genuine customer reviews only. Leave empty until real, consented reviews exist. */
export const reviews = [];

export const screenFilters = [
  { id: 'all', label: 'All captures' },
  { id: 'sport', label: 'Live sport' },
  { id: 'live', label: 'News & TV' },
  { id: 'vod', label: 'Films & series' },
];

const S = (name) => `/images/player/${name}.webp`;

export const screenSize = (src) => SIZE[src.split('/').pop().replace('.webp', '')] || [1920, 950];

/** Real player captures (app title bar cropped, upscaled to 1920px). Captions describe only what is visible. */
export const screens = [
  { id: 'college-football', cat: 'sport', tag: 'American football', image: S('ls-college-football'), title: 'A live college football game', text: 'A game in progress in the preview window, beside a list of US sports channels and their current programmes.' },
  { id: 'series-wall', cat: 'vod', tag: 'Series', image: S('ls-series-wall'), title: 'A wall of streaming-service series', text: 'Rows of series covers with title, year and score, grouped under streaming-service folders on the left.' },
  { id: 'nba-package', cat: 'sport', tag: 'Basketball', image: S('ls-nba-package'), title: 'An NBA package with one channel per game', text: 'A basketball group where each fixture has its own numbered channel, shown with the end-of-game screen in the preview.' },
  { id: 'uefa-replay', cat: 'sport', tag: 'Football', image: S('ls-uefa-replay'), title: 'European football replays', text: 'A cup replay playing live while the matching list of replay channels runs down the middle column.' },
  { id: 'anime-shelf', cat: 'vod', tag: 'Anime', image: S('ls-anime-shelf'), title: 'An anime shelf in the on-demand section', text: 'A grid of anime series covers, filed in an animation folder with other category groups listed beside it.' },
  { id: 'mlb-package', cat: 'sport', tag: 'Baseball', image: S('ls-mlb-package'), title: 'Baseball with a channel for each game', text: 'An MLB package where a pitcher is mid-delivery in the preview and every fixture is a separate entry in the list.' },
  { id: 'sports-vip', cat: 'live', tag: 'Sports TV', image: S('ls-sports-vip'), title: 'A studio show on a premium sports group', text: 'A pundit on a sports network channel, with the numbered channels of the same VIP group stacked on the left.' },
  { id: 'disney-shelf', cat: 'vod', tag: 'Family series', image: S('ls-disney-shelf'), title: 'Family series sorted by service', text: 'A page of colourful family and teen series covers, each tagged with its year and rating.' },
  { id: 'news-aerial', cat: 'live', tag: 'News', image: S('ls-news-aerial'), title: 'A live news channel', text: 'A news bulletin with a ticker running across the bottom and a column of news channels beside it.' },
  { id: 'champions-replay', cat: 'sport', tag: 'Football', image: S('ls-champions-replay'), title: 'Champions League replay channels', text: 'A match replay open in the player with the numbered replay channels for the competition listed next to it.' },
  { id: 'f1-interview', cat: 'live', tag: 'Motorsport', image: S('ls-f1-interview'), title: 'Formula 1 coverage channels', text: 'A pit-lane style interview on a racing channel, with a group of motorsport channels and their programme lines on the left.' },
  { id: 'hbo-originals', cat: 'vod', tag: 'Drama', image: S('ls-hbo-originals'), title: 'A drama playing from a premium group', text: 'A period drama on screen in the built-in player, with a long column of premium network channels on the left.' },
  { id: 'nhl-night', cat: 'sport', tag: 'Ice hockey', image: S('ls-nhl-night'), title: 'An NHL game with a programme timeline', text: 'Ice hockey on the large preview with the timeline of programmes running along the bottom of the player.' },
];

/** Headline figures (confirmed facts only; see config/site.js). */
export const highlights = [
  { icon: 'tv', value: '50,000+', label: 'live channels' },
  { icon: 'film', value: '200,000+', label: 'films & series' },
  { icon: 'spark', value: '4K & FHD', label: 'picture quality' },
  { icon: 'shield', value: '99.9%', label: 'server uptime' },
  { icon: 'epg', value: 'EPG', label: 'built-in TV guide' },
  { icon: 'screens', value: '1–3', label: 'screens per plan' },
  { icon: 'chat', value: '24/7', label: 'WhatsApp help' },
  { icon: 'globe', value: 'USA · CA · EU', label: 'regions served' },
];

export const features = [
  { icon: 'spark', title: '4K when the feed allows it', text: 'Many channels and titles arrive in 4K Ultra HD and the rest in Full HD. What you finally see also depends on the source, your screen and [your connection](/blog/fix-iptv-buffering/).' },
  { icon: 'epg', title: 'A guide inside the player', text: 'In supported players the [EPG](/support/troubleshooting/#empty-guide) shows now and next at a glance, so you stop channel surfing to find the match.' },
  { icon: 'devices', title: 'No new hardware', text: 'Put a player app on a [device you already own](/devices/): Fire TV, Smart TV, Apple TV, MAG, phone, tablet or computer.' },
  { icon: 'doc', title: 'Xtream, M3U or MAG portal', text: `Use whichever login your app prefers. The [login types answer](${LOGIN}) explains all three in plain words.` },
  { icon: 'grid', title: 'A list you can actually scan', text: 'Sport, news, films, kids and world TV are grouped by type and country, so the [channel line-up](/channels/) is quick to read.' },
  { icon: 'screens', title: 'One to three screens', text: 'Choose how many screens stream together. The player can sit on more devices; your [plan](/pricing/) only limits simultaneous streams.' },
  { icon: 'chat', title: 'A person answers', text: 'Message the [support team](/support/) on WhatsApp at any hour. Someone checks your setup and replies with a fix, not a template.' },
  { icon: 'gift', title: 'Test before paying', text: 'Ask for a [free trial](/free-trial/) and judge the picture on your own TV and broadband before you spend anything.' },
];

/** Short reassurances shown next to the plans. */
export const promises = [
  { icon: 'gift', title: 'Free trial on request', text: 'A [free trial](/free-trial/) lets you try LayerSeven TV on your own screen before you order.' },
  { icon: 'plans', title: 'The total is on the card', text: '[Each plan](/pricing/) shows length, screens and the full price. No contract and no add-ons later.' },
  { icon: 'shield', title: '5-day refund window', text: 'If a technical fault stops playback and support cannot fix it, the [refund policy](/refund-policy/) covers your first 5 days.' },
  { icon: 'globe', title: 'Made for three regions', text: 'Built for viewers in the USA, Canada and Europe, with channels collected from all over the world.' },
];
