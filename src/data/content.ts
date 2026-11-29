/*
 * Everything the site says lives in this file.
 * Video numbers were taken from each video's YouTube page on 28 Nov 2026.
 * Update them here and every page picks up the change.
 */

/** Path to a file in public/, correct whether the site lives at / or a subfolder. */
export const asset = (path: string) => `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`;

export const SITE = {
  name: 'RiddleEdits',
  email: 'rgsfirdaus@gmail.com',
  booking: 'https://calendar.google.com/calendar/appointments/schedules/AcZssZ1i59Eaq-oPaBmzgbslQ6Wxd5GeDzb9uRUKhL2o75jZic2mTDZdGS4_Lb0-iCAVUeG0oaJhzgW-',
  x: 'https://x.com/RiddlePlayZz',
  instagram: 'https://www.instagram.com/riddle.editzzz/',
  showreelId: '5EAMyKkARdA'
};

export type Niche = 'gta' | 'roblox';

export interface Creator {
  id: string;
  name: string;
  subs: string;
  avatar: string;
  url: string;
}

export const CREATORS: Creator[] = [
  { id: 'rageelixir', name: 'RageElixir', subs: '7.64M', avatar: asset('/creators/rageelixir.jpg'), url: 'https://youtube.com/@rageelixir' },
  {
    id: 'ktg',
    name: 'KTG Gaming',
    subs: '1.61M',
    avatar: 'https://yt3.googleusercontent.com/J7l-6TDnkaB63-l77isom6M7Pq7obG0qFeH_6x3XDjDN6I3Y80uksFta1ajed-kK6cjifTod=s176-c-k-c0x00ffffff-no-rj',
    url: 'https://youtube.com/@KTGGaming'
  },
  { id: 'mia', name: 'Mia', subs: '769K', avatar: asset('/creators/mia.jpg'), url: 'https://youtube.com/@mia-yt' },
  { id: 'miloblox', name: 'MiloBlox', subs: '482K', avatar: asset('/creators/miloblox.jpg'), url: 'https://youtube.com/@miloblox-yt' },
  { id: 'kwil', name: 'Kwil', subs: '441K', avatar: asset('/creators/kwil.jpg'), url: 'https://youtube.com/@kw_il' },
  { id: 'sharktactics', name: 'SharkTactics', subs: '362K', avatar: asset('/creators/sharktactics.jpg'), url: 'https://youtube.com/@sharktactics' },
  { id: 'beckblox', name: 'BeckBlox', subs: '188K', avatar: asset('/creators/thebeckblox.jpg'), url: 'https://youtube.com/@thebeckblox' },
  { id: 'daltyn', name: 'Daltyn', subs: '127K', avatar: asset('/creators/daltynblox.jpg'), url: 'https://youtube.com/@daltynblox' },
  { id: 'doodle', name: 'Doodle Arkey Plays', subs: '120K', avatar: asset('/creators/doodlearkeyplays.jpg'), url: 'https://youtube.com/@doodlearkeyplays' }
];

export const creator = (id: string) => CREATORS.find((c) => c.id === id)!;

export interface Video {
  id: string; // YouTube id
  title: string;
  creatorId: string;
  niche: Niche;
  views: number;
  length: string;
  likes: number;
  published: string;
}

// Work pages: GTA sorted by views; Roblox grouped by client (MiloBlox, KTG Gaming, Mia, Kwil first), then the rest.
export const VIDEOS: Video[] = [
  { id: "rJdJbEmO-ko", title: "GTA 5, But We Have INFINITE STARS..", creatorId: 'doodle', niche: 'gta', views: 470530, length: '14:52', likes: 5507, published: 'Apr 2026' },
  { id: "Azr4fHfz0vY", title: "Surviving 100 Days in a Zombie Apocalypse..", creatorId: 'doodle', niche: 'gta', views: 434626, length: '18:43', likes: 4562, published: 'Apr 2026' },
  { id: "j3OAPYuMq7s", title: "I Made NPCs Remember Everything to Troll My Friend", creatorId: 'doodle', niche: 'gta', views: 423682, length: '10:45', likes: 4539, published: 'Jun 2026' },
  { id: "NauJYpxNV-8", title: "Doodle is NOT OKAY.. (GTA RP)", creatorId: 'doodle', niche: 'gta', views: 286397, length: '13:53', likes: 3731, published: 'Apr 2026' },
  { id: "pb9SKHt8D0I", title: "GTA But I Can Shapeshift", creatorId: 'doodle', niche: 'gta', views: 252695, length: '17:53', likes: 2691, published: 'Jun 2026' },
  { id: "BysJhcnYWDY", title: "We Ran Away From Arkey For 24 Hours!", creatorId: 'doodle', niche: 'gta', views: 252056, length: '18:30', likes: 3318, published: 'Jul 2026' },
  { id: "K4HkGRIG9kA", title: "Huggy Wuggy is HAUNTING ME in GTA RP..", creatorId: 'doodle', niche: 'gta', views: 238502, length: '10:26', likes: 3051, published: 'Apr 2026' },
  { id: "JDkKnnLG6AA", title: "We Escaped MAX SECURITY PRISON in GTA RP!", creatorId: 'doodle', niche: 'gta', views: 236717, length: '17:54', likes: 2929, published: 'Apr 2026' },
  { id: "ul-omdsGBMI", title: "I Became a FAKE COP To Arrest My Friend in GTA RP..", creatorId: 'doodle', niche: 'gta', views: 220439, length: '19:52', likes: 2933, published: 'Apr 2026' },
  { id: "-uioPou_dH0", title: "I Trolled My Friend with Fake Hitman Jobs", creatorId: 'doodle', niche: 'gta', views: 179666, length: '13:55', likes: 2661, published: 'Jun 2026' },
  { id: "U0okceYtlNk", title: "Doodle is MISSING in GTA RP..", creatorId: 'doodle', niche: 'gta', views: 177311, length: '12:25', likes: 2514, published: 'Apr 2026' },
  { id: "8p4zznjv_eM", title: "JUGGERNAUT vs 5 STARS in GTA 5!", creatorId: 'doodle', niche: 'gta', views: 174967, length: '12:42', likes: 2263, published: 'May 2026' },
  { id: "ZKeGeTR3F4c", title: "Adopted By HACKER FAMILY in GTA RP!", creatorId: 'doodle', niche: 'gta', views: 159533, length: '15:49', likes: 2047, published: 'May 2026' },
  { id: "po85BGdPURE", title: "I Secretly Got Hired As Butler To Troll My Friend", creatorId: 'doodle', niche: 'gta', views: 145020, length: '18:54', likes: 2211, published: 'Jul 2026' },
  { id: "RDIOaAxFzC4", title: "I Stole My Friend’s Body To Commit Crimes..", creatorId: 'doodle', niche: 'gta', views: 139544, length: '15:25', likes: 1996, published: 'Jul 2026' },
  { id: "h6J2QGZ-Tyo", title: "Who Do You Trust More in GTA? Best Friend or Girlfriend", creatorId: 'doodle', niche: 'gta', views: 128239, length: '16:25', likes: 1980, published: 'Jun 2026' },
  { id: "1CIohMUMx8U", title: "I Secretly Hired PRO DRIVER To Race My Friend in GTA 5..", creatorId: 'doodle', niche: 'gta', views: 122344, length: '8:58', likes: 1888, published: 'Jul 2026' },
  { id: "ZQJELQAvjEo", title: "SNIPER vs ACROBATICS in GTA 5!", creatorId: 'doodle', niche: 'gta', views: 91776, length: '17:39', likes: 1307, published: 'May 2026' },
  { id: "wh6YuVNw33E", title: "EXTREME Cars vs Runners Tightrope in GTA 5..", creatorId: 'doodle', niche: 'gta', views: 83914, length: '15:09', likes: 1254, published: 'May 2026' },
  { id: "g2qjuV8N7cQ", title: "Meccha Chameleon But It’s On The GTA 5 Map..", creatorId: 'doodle', niche: 'gta', views: 81388, length: '10:12', likes: 1106, published: 'Jul 2026' },
  { id: "Xi1x_fsIVeA", title: "GIANT ROLLERCOASTER RACE In GTA 5..", creatorId: 'doodle', niche: 'gta', views: 74338, length: '14:03', likes: 1117, published: 'Jun 2026' },
  { id: "8RUXMcXe1RE", title: "Craziest SNIPERS vs CARS Shot In GTA 5...", creatorId: 'doodle', niche: 'gta', views: 74148, length: '15:46', likes: 982, published: 'May 2026' },
  { id: "ckMI_udI7DI", title: "BMX vs GIANT PLANES in GTA 5..", creatorId: 'doodle', niche: 'gta', views: 61406, length: '11:16', likes: 896, published: 'May 2026' },
  { id: "QNRH3auA-sY", title: "YOU Become A STALKER To Troll Arkey in GTA 5!", creatorId: 'doodle', niche: 'gta', views: 61396, length: '13:40', likes: 1086, published: 'Jun 2026' },
  { id: "hbrOQRLRL_E", title: "I Busted 21 Myths in Rivals SUMMER UPDATE!", creatorId: 'miloblox', niche: 'roblox', views: 513735, length: '9:50', likes: 5614, published: 'Jun 2026' },
  { id: "36uGaOO0BPY", title: "I Busted 19 Myths in Roblox Rivals UPDATE!", creatorId: 'miloblox', niche: 'roblox', views: 432657, length: '11:17', likes: 3922, published: 'Sep 2026' },
  { id: "wzddwfI10ZY", title: "I Secretly Rigged A $1,000 Rivals Tournament", creatorId: 'miloblox', niche: 'roblox', views: 105257, length: '22:52', likes: 1635, published: 'Aug 2026' },
  { id: "Jpvv2qtCwOI", title: "Slowly SHRINKING My Friend Until He Notices...", creatorId: 'miloblox', niche: 'roblox', views: 84788, length: '16:02', likes: 1445, published: 'Jul 2026' },
  { id: "70zfEc6Ncg4", title: "Rivals, But SUMMER SKIN CASES Pick Your Loadout!", creatorId: 'miloblox', niche: 'roblox', views: 54688, length: '23:23', likes: 762, published: 'Jul 2026' },
  { id: "poqx6LL7iiw", title: "I Rigged a NOOB vs PRO Rivals Tournament..", creatorId: 'miloblox', niche: 'roblox', views: 51415, length: '22:05', likes: 1097, published: 'Sep 2026' },
  { id: "I7xN1RP9zKw", title: "MY NEW AVATAR...", creatorId: 'ktg', niche: 'roblox', views: 268588, length: '14:26', likes: 4954, published: 'Oct 2026' },
  { id: "H0CWcs_pUK8", title: "$0 to A TRILLION in Roblox Plants vs Brainrots!", creatorId: 'mia', niche: 'roblox', views: 28862, length: '17:45', likes: 595, published: 'Oct 2025' },
  { id: "zHvWvIpMsZA", title: "Steal A Brainrot, But The BRAINROT TRADER is OVERPOWERED..", creatorId: 'kwil', niche: 'roblox', views: 810751, length: '20:04', likes: 11139, published: 'Nov 2025' },
  { id: "_PYRIWOaBpc", title: "I Unlocked Brand New LOS MEOWLITOS Ritual in Steal A Brainrot!", creatorId: 'kwil', niche: 'roblox', views: 41398, length: '12:51', likes: 549, published: 'Nov 2025' },
  { id: "Z5IkrpwLtHU", title: "$0 to $100 Trillion But My Brainrots GROW UP!", creatorId: 'beckblox', niche: 'roblox', views: 3357797, length: '18:06', likes: 26296, published: 'Oct 2025' },
  { id: "brd95v_7SMs", title: "I Spent 1000 DAYS In Steal a Brainrot!", creatorId: 'beckblox', niche: 'roblox', views: 2181213, length: '20:47', likes: 15927, published: 'Nov 2025' },
  { id: "cXDtGlm8qas", title: "I Spent $25,000 On Steal A Brainrot Accounts!", creatorId: 'beckblox', niche: 'roblox', views: 1385646, length: '18:40', likes: 10757, published: 'Nov 2025' },
  { id: "q5rYj619eMY", title: "$0 to $100 Trillion But I Unlock OWNER Powers!", creatorId: 'beckblox', niche: 'roblox', views: 947680, length: '18:55', likes: 8790, published: 'Nov 2025' },
  { id: "o6F4sUDN1RM", title: "Starting Over But You Can BUY Admin Items!", creatorId: 'beckblox', niche: 'roblox', views: 558676, length: '17:15', likes: 4085, published: 'Oct 2025' },
  { id: "VAOBEH_iIJA", title: "I Spent $50,000 On Steal A Brainrot Accounts!", creatorId: 'beckblox', niche: 'roblox', views: 191683, length: '20:47', likes: 1360, published: 'Dec 2025' },
  { id: "q8t87Ft4eYc", title: "$0 to $100 Trillion But I Unlock OWNER Upgrades!", creatorId: 'beckblox', niche: 'roblox', views: 123362, length: '19:18', likes: 1628, published: 'Jan 2026' },
  { id: "wWHqjCgNnB0", title: "YOUNGEST PRO CLAN vs YOUTUBER CLAN in Roblox Rivals!", creatorId: 'sharktactics', niche: 'roblox', views: 490733, length: '11:13', likes: 4491, published: 'Aug 2026' },
  { id: "BOGMsRh2SJQ", title: "I Snuck onto MiniBloxia’s Song...", creatorId: 'sharktactics', niche: 'roblox', views: 470902, length: '12:03', likes: 5639, published: 'Sep 2026' },
  { id: "BWGGJZ-ev4k", title: "I Found The YOUNGEST KNIFE PRO in Roblox Rivals!", creatorId: 'sharktactics', niche: 'roblox', views: 469783, length: '13:20', likes: 4332, published: 'Aug 2026' },
  { id: "yzDdP_SaV9g", title: "2 Pros vs EVERY Rank At Once!", creatorId: 'sharktactics', niche: 'roblox', views: 128436, length: '13:44', likes: 1666, published: 'Sep 2026' },
  { id: "0MNaB56PKho", title: "$0 to $1 Trillion, But I Have SECRET ADMIN SHOP!", creatorId: 'daltyn', niche: 'roblox', views: 35092, length: '10:11', likes: 446, published: 'Oct 2025' },
];

export const videosFor = (niche: Niche) => VIDEOS.filter((v) => v.niche === niche);

/** The four videos shown for each niche on the home page, in this order. */
const HOME_PICKS: Record<Niche, string[]> = {
  gta: ['rJdJbEmO-ko', 'Azr4fHfz0vY', 'ul-omdsGBMI', 'g2qjuV8N7cQ'],
  roblox: ['36uGaOO0BPY', 'poqx6LL7iiw', 'wzddwfI10ZY', 'I7xN1RP9zKw']
};
export const homeVideos = (niche: Niche) => HOME_PICKS[niche].map((id) => VIDEOS.find((v) => v.id === id)!);

/** 468767 → "469K", 1203000 → "1.2M" */
export function compact(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1).replace(/\.0$/, '')}M`;
  if (n >= 1_000) return `${Math.round(n / 1_000)}K`;
  return String(n);
}

/** Like compact() but for likes, keeps one decimal under 10K: 5508 → "5.5K" */
export function compactLikes(n: number): string {
  if (n >= 10_000) return compact(n);
  if (n >= 1_000) return `${(n / 1_000).toFixed(1).replace(/\.0$/, '')}K`;
  return String(n);
}

export const thumb = (id: string, size: 'hq' | 'max' = 'hq') =>
  `https://i.ytimg.com/vi/${id}/${size === 'max' ? 'maxresdefault' : 'hqdefault'}.jpg`;


export const STATS = [
  { value: '100+', label: 'Videos edited and delivered' },
  { value: '50M+', label: 'Views on videos I’ve edited' },
  { value: '20+', label: 'Creators I’ve worked with in GTA and Roblox' }
];

export const NICHES: Record<
  Niche,
  { name: string; path: string; headline: string; intro: string; description: string; formats: string[]; faqs: { q: string; a: string }[] }
> = {
  gta: {
    name: 'GTA',
    path: '/work/gta',
    headline: 'GTA video editing',
    description: 'Long-form GTA 5 video editing: challenges, storyline and roleplay videos. See 24 edits for Doodle Arkey Plays and book a call.',
    intro: 'Challenges, survival and roleplay vids for Doodle Arkey Plays.',
    formats: ['Challenges', 'Storyline', 'Roleplay'],
    faqs: [
      { q: 'What kind of GTA videos do you edit?', a: 'Long-form challenges, roleplay-style story videos and regular storyline videos, like the ones on this page for Doodle Arkey Plays.' },
      { q: 'How long does a video take?', a: '24 to 48 hours. Harder videos can take up to 72 hours.' },
      { q: 'Can you match my existing style?', a: 'Yes. Send me two or three of your videos that you like and I’ll match the pacing, captions and sound.' },
      { q: 'How does pricing work?', a: 'It depends on video length and how much raw footage there is. We’ll go through it on a call and I’ll quote you per video. I only take on retainer clients.' }
    ]
  },
  roblox: {
    name: 'Roblox',
    path: '/work/roblox',
    headline: 'Roblox video editing',
    description: 'Long-form Roblox video editing for Rivals, Steal a Brainrot and more. See edits for MiloBlox, KTG Gaming, Mia, Kwil and BeckBlox.',
    intro: 'Rivals, Steal a Brainrot and more for MiloBlox, KTG Gaming, Mia and Kwil.',
    formats: ['Rivals', 'Challenges', 'Tournaments'],
    faqs: [
      { q: 'Which Roblox games have you edited?', a: 'Rivals, Steal a Brainrot and more, for MiloBlox, KTG Gaming, Mia and Kwil. I can edit other games too.' },
      { q: 'How long does a video take?', a: '24 to 48 hours.' },
      { q: 'Can you match my existing style?', a: 'Yes. Send me two or three of your videos that you like and I’ll match the pacing, captions and sound.' },
      { q: 'How does pricing work?', a: 'It depends on video length and how much raw footage there is. We’ll go through it on a call and I’ll quote you per video. I only take on retainer clients.' }
    ]
  }
};

export interface Testimonial {
  creatorId: string;
  quote: string;
}

export const TESTIMONIALS: Testimonial[] = [
  { creatorId: 'rageelixir', quote: 'Bro genuinely cooked with this edit.' },
  { creatorId: 'mia', quote: 'Honestly one of the best editors I’ve worked with.' },
  { creatorId: 'kwil', quote: 'Bro’s editing is actually crazy.' },
  { creatorId: 'miloblox', quote: 'Not even gonna lie, this dude is underrated.' },
  { creatorId: 'sharktactics', quote: 'Yo this looks so good bro, you actually cooked with this one.' },
  { creatorId: 'daltyn', quote: 'Nah this edit is crazy. The pacing and visuals are actually so good.' },
  { creatorId: 'doodle', quote: 'You did an insane job on this. Everything looks so clean.' },
  { creatorId: 'beckblox', quote: 'This is so much better than I expected. You cooked.' }
];

export const quoteFor = (creatorId: string) => TESTIMONIALS.find((t) => t.creatorId === creatorId);

export interface CaseStudy {
  slug: string;
  creatorId: string;
  niche: Niche;
  headline: string;
  summary: string;
  videoIds: string[];
  /** Channel views per month, from the creator's YouTube Studio. Only numbers you can prove. */
  months?: { label: string; value: string }[];
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: 'doodle-arkey-plays',
    creatorId: 'doodle',
    niche: 'gta',
    headline: 'Doodle Arkey Plays: 900K → 2M views a month',
    summary:
      'Hours of gameplay with 2–3 POVs, cut to 10–20 minutes.',
    videoIds: ['rJdJbEmO-ko', 'Azr4fHfz0vY', 'ul-omdsGBMI', 'g2qjuV8N7cQ'],
    months: [
      { label: 'Month 1', value: '900K' },
      { label: 'Month 2', value: '2M' },
      { label: 'Month 3 (first 15 days)', value: '1.1M' }
    ]
  },
  {
    slug: 'miloblox',
    creatorId: 'miloblox',
    niche: 'roblox',
    headline: 'MiloBlox: competitive Roblox games',
    summary: 'Challenges and update videos for competitive Roblox games like Rivals.',
    videoIds: ['hbrOQRLRL_E', '36uGaOO0BPY', 'wzddwfI10ZY', 'poqx6LL7iiw']
  },
  {
    slug: 'beckblox',
    creatorId: 'beckblox',
    niche: 'roblox',
    headline: 'BeckBlox: 200–300K views → 3M+ on our first video',
    summary:
      'His videos were getting 200–300K views when he came to me. Our first video together hit almost 3M, and the ones after it popped too. It’s a kids’ channel, so the edits lean flashy.',
    videoIds: ['Z5IkrpwLtHU', 'brd95v_7SMs', 'cXDtGlm8qas', 'q5rYj619eMY']
  },
  {
    slug: 'ktg-gaming',
    creatorId: 'ktg',
    niche: 'roblox',
    headline: 'KTG Gaming: one video, delivered in 12 hours',
    summary: 'He needed one video and he needed it fast, so I turned it around in 12 hours.',
    videoIds: ['I7xN1RP9zKw']
  },
  {
    slug: 'kwil',
    creatorId: 'kwil',
    niche: 'roblox',
    headline: 'Steal a Brainrot videos for Kwil',
    summary: 'A 20-minute trading challenge built around an overpowered trader, plus a ritual unlock video.',
    videoIds: ['zHvWvIpMsZA', '_PYRIWOaBpc']
  }
];

export function caseStats(cs: CaseStudy) {
  const vids = cs.videoIds.map((id) => VIDEOS.find((v) => v.id === id)!);
  const views = vids.reduce((s, v) => s + v.views, 0);
  const likes = vids.reduce((s, v) => s + v.likes, 0);
  return { vids, views, likes };
}
