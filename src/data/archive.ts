export type PageId = 'catalogue' | 'heritage' | 'compare';

export type Complication =
  | 'Chronograph'
  | 'Perpetual Calendar'
  | 'Chronometer'
  | 'Time-Only';

export type MovementType = 'Manual Winding' | 'Automatic' | 'Micro-Rotor';

export type EraLabel = '1940s–1950s' | '1960s–1970s' | 'Contemporary Indie';

export type CollectionName =
  | 'Observatory Trials'
  | 'Mid-Century Chronographs'
  | 'Architectural & Independent';

export type SizeBucket = '<=35' | '36-38' | '39+';

export interface WatchReference {
  id: string;
  maker: string;
  model: string;
  ref: string;
  year: number;
  era: EraLabel;
  collection: CollectionName;
  complication: Complication;
  movement: MovementType;
  caliber: string;
  diameter: number;
  lugToLug: number;
  thickness: number;
  frequency: string;
  vph: number;
  hz: string;
  powerReserve: number;
  escapement: string;
  hairspring: string;
  balance: string;
  jewels: string;
  finish: string;
  caseMaterial: string;
  estimate: number;
  image: string;
  notes: string;
  caliberNotes: string;
}

export interface PresetComparison {
  id: string;
  label: string;
  ids: [string, string, string];
}

export interface Milestone {
  year: string;
  era: 'observatory' | 'founding' | 'modern';
  tag: string;
  title: string;
  body: string;
}

export interface Curator {
  name: string;
  meta: string;
  role: string;
  image: string;
  alt: string;
}

export const HERO_OBSERVATORY_IMAGE =
  'https://lh3.googleusercontent.com/aida/ALJJyrCURQDniis5KCfwHonuoAeyuk-N3wE3c-k-Awa5-p8gEIiLMb4Z3hWYxkinaBABOCQb0a_9FTp2PDZEgZj-rrOcOOzoTcd6DCuf8y1jamhjtl-m9qZet30tVeYQMteaMzrNHrk_GtpRa7ScUn8n2dzctLtCsGdZXMD_BJYdV2tREz1tdg3Tz9qPpg7pz4W1PTsFfh9gKWwcTlOWkM5y8Soad5eGKd9K2G4LWa_5rxIVR91LxSYaz6oXQBdpoNyEg8v35Q';

export const HERITAGE_IMAGES = {
  workbench:
    'https://lh3.googleusercontent.com/aida/ALJJyrDc1iXRK4XmLSv_wgWzyX35VTFr7vqTlxZZq4Pcd7H-pZOG6RybGjGSx-Q8dhmCXsF4Si9S84p527CTxjp4tK-oGnyyKw4pn74CMcaVt3sBNyeV1ezCXp3FF2ASmOSpanH5vyoe6oWkbcYoOlpLtcOaQ-SEFZU9zkwLopy-Gy2lULymgSx9MB_9sN2Xwzxm2Ug-m4Jw4zlFtXNQBkPc2Pod39xC787MrxTTJreLSGXF6eYhoEN8KSPb2E4o-vUUJFL6_8x3',
  ledger:
    'https://lh3.googleusercontent.com/aida/ALJJyrBFEKveWz7_Aj7NuCNjEKvQHTlocKbu5upTn2XjxXRK0lNWbVJbjmBiOZ-WQzMDd1EfsVEcJiVMufLAkOClDaVBUexiqU-Zp2nR7qKaObguRerN9PPdvVJcEHcSKkOxzm9arJQRIxdabFwFstMdzJ9czljHJbGBUzs-9x0t6UgYZ2TGASzve8uenAsKeFlU2YEHPNx7yOppFWajiJEYV9Ej8qsD9aw7ABfyFZdS6t1zzG4nqeSlaf6xNZeydDsIJSs',
  loupe:
    'https://lh3.googleusercontent.com/aida/ALJJyrDzklrnZgU2UXzJr7ky0OaRC-C-87hmMd2Guj5-LWErVKb3VjttUsl_b3Rhl5PNdLTU0IrmZGxoYKjTEKi-h1DYQwrhzFwrK8vwqR7O4lLg-GloHjEyW8C5QlEsN4awQ4Tnst3ZBEBsWczy5WSpef4wzPqjdAyCc-_Ns9llo4-Rt7sJiVr5kgi5NV3_-vnvuWLfdnm0fFOyLEAy6iyqtE4Sag1d1ayZxZb-IEWYuSXgQBTl4HXWQ-eUuzTXCtjaRfWA9Ss',
};

export const WATCHES: WatchReference[] = [
  {
    id: 'pp-1518',
    maker: 'Patek Philippe',
    model: 'Perpetual Calendar Chronograph',
    ref: 'Ref. 1518',
    year: 1948,
    era: '1940s–1950s',
    collection: 'Mid-Century Chronographs',
    complication: 'Perpetual Calendar',
    movement: 'Manual Winding',
    caliber: 'Cal. 13-130 Q',
    diameter: 35.0,
    lugToLug: 42.5,
    thickness: 12.8,
    frequency: '18,000 vph · 48h',
    vph: 18000,
    hz: '2.5 Hz',
    powerReserve: 48,
    escapement: 'Swiss Lever',
    hairspring: 'Breguet Overcoil',
    balance: 'Bimetallic Guillaume',
    jewels: '23 Jewels',
    finish: 'Geneva Stripes & Anglage',
    caseMaterial: '18k Rose Gold',
    estimate: 1450000,
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrDnwvHq_mLPMGK5yJs9amsvHscJzTrCD6uQgJ6B4xeOr4VcHqpzCuREBmWbe7ecy5c5h-jwYFugBZEpcelF2bNmBgLIaD1PjwXsCAfwQZUElj0aSegMw8TZRh96NuZSKiOZ-BKgeHYjLd9Ow6rSzck8vDE_KdQNlPHqu5qOsBZgHm8ndVsYXSFI-9V23UMSkebxDyHB0CAdhqXqdARPYxBzJp6TJyti_crITOns9-8J41jhMOcodKsUdYU',
    notes:
      "The world's first serially produced perpetual calendar chronograph, pairing a Valjoux-derived column-wheel architecture with day-date apertures and moonphase.",
    caliberNotes:
      'Valjoux-based ebauche heavily reworked in-house with a perpetual calendar module, column wheel, and horizontal clutch.',
  },
  {
    id: 'vc-6087',
    maker: 'Vacheron Constantin',
    model: 'Cornes de Vache Chronograph',
    ref: 'Ref. 6087',
    year: 1955,
    era: '1940s–1950s',
    collection: 'Mid-Century Chronographs',
    complication: 'Chronograph',
    movement: 'Manual Winding',
    caliber: 'Cal. 492',
    diameter: 35.0,
    lugToLug: 43.0,
    thickness: 11.4,
    frequency: '18,000 vph · 45h',
    vph: 18000,
    hz: '2.5 Hz',
    powerReserve: 45,
    escapement: 'Swiss Lever',
    hairspring: 'Breguet Overcoil',
    balance: 'Monometallic Screw',
    jewels: '19 Jewels',
    finish: 'Côtes de Genève',
    caseMaterial: '18k Yellow Gold',
    estimate: 185000,
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrDTAurgEU0jK37Iej3Qb_CWgFLtlpupqlPZC4eRTsmIEBgeZTxxbOX6Y5LXQdKdvoj3i_qkKcmQO1GV6yyoQhbQqw-Y__RqfAF0FotdMdsc02YrcsFkHW0r1VoU8a5aM1_aGLZ674HeQz6sxOjngyIeGtInGmk_0GiV9sudteJ6SjuDfcHBjeA4qWbUA6QVEHDG7fq-fP6tqmAF06JkJ_ThywMd1TgT2HMLYSDS-OleEGDk03lT7w',
    notes:
      'One of only 36 examples produced with sculpted teardrop lugs and an antimagnetic soft-iron inner cap.',
    caliberNotes:
      'Valjoux 23-derived column-wheel caliber shielded by a soft-iron antimagnetic inner cap.',
  },
  {
    id: 'ug-polerouter',
    maker: 'Universal Genève',
    model: 'Polerouter Sector Dial',
    ref: 'Ref. 204610',
    year: 1958,
    era: '1940s–1950s',
    collection: 'Observatory Trials',
    complication: 'Chronometer',
    movement: 'Micro-Rotor',
    caliber: 'Cal. 215-2',
    diameter: 35.5,
    lugToLug: 43.2,
    thickness: 9.8,
    frequency: '18,000 vph · 57h',
    vph: 18000,
    hz: '2.5 Hz',
    powerReserve: 57,
    escapement: 'Swiss Lever',
    hairspring: 'Flat Nivarox',
    balance: 'Glucydur Balance',
    jewels: '28 Jewels',
    finish: 'Circular Graining',
    caseMaterial: 'Stainless Steel',
    estimate: 6800,
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrBhwfWsnBD3wZTSDXEP3bGW85uH9k38ZMI-_VG0igZsuNCMtVWu0qBGgV6wPHSM4g6JCkZ7pTWh9VW49zZIuf8sKgrffM5BM1O1yY6Soa5JbFzmcjzhN5I7CjYCEgkieeS1metFG8gpxHHH0f4_5qR7t022L8HZOTkUTtA5tKKMcCOsMnO6yYAMT9IvLipPspsfxQ28dTrqyi43UfAiWAXSliy53SPn1o53F2a6sU7j515o6aZ6ERykMT_hnQ',
    notes:
      "Designed by a young Gérald Genta for SAS transpolar flights, powered by Universal Genève's patented micro-rotor automatic caliber.",
    caliberNotes:
      'Patented planetary micro-rotor recessed flush into the mainplate, allowing a slender 4.1 mm movement height.',
  },
  {
    id: 'omega-constellation',
    maker: 'Omega',
    model: 'Constellation Pie-Pan',
    ref: 'Ref. 168.005',
    year: 1964,
    era: '1960s–1970s',
    collection: 'Observatory Trials',
    complication: 'Chronometer',
    movement: 'Automatic',
    caliber: 'Cal. 561',
    diameter: 34.5,
    lugToLug: 42.0,
    thickness: 10.6,
    frequency: '19,800 vph · 50h',
    vph: 19800,
    hz: '2.75 Hz',
    powerReserve: 50,
    escapement: 'Swiss Lever',
    hairspring: 'Flat Nivarox',
    balance: 'Swan-Neck Regulator',
    jewels: '24 Jewels',
    finish: 'Copper-Gilt Plated',
    caseMaterial: '18k Yellow Gold',
    estimate: 9400,
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrBWVsHd23ZxNMlYWGM4Ei3N-lxrDtrx_r5-prRYXixlhWX4eoS-RyjnhEOE5T1Kl_u1PDK6JwvdXJfI2Xm7M5x-Z0aDDdhYUUpvwLmIrMOkQUPKMCoxJ9u_4QMsoiUAVZ3bDpZDR9wvA9qq7JUEMoOOelgpG7TnRdqOfo46bEoARlDb41KYHDhOwiSy-U0ZzdET3TyQFm7yRmXRdwKMjKMznMf4qmR6mWEbd8fj4Xas37zrulyHMgfDI-_K9CK9eCEG0to',
    notes:
      'Dog-leg lug geometry framing a twelve-sided champagne pie-pan dial with onyx-inlaid indices and Observatory medallion caseback.',
    caliberNotes:
      'COSC-certified observatory chronometer with rose-copper galvanic bridge finish and swan-neck micrometric regulator.',
  },
  {
    id: 'rolex-6263',
    maker: 'Rolex',
    model: 'Cosmograph Daytona',
    ref: 'Ref. 6263',
    year: 1971,
    era: '1960s–1970s',
    collection: 'Mid-Century Chronographs',
    complication: 'Chronograph',
    movement: 'Manual Winding',
    caliber: 'Cal. 727',
    diameter: 37.0,
    lugToLug: 44.5,
    thickness: 13.4,
    frequency: '21,600 vph · 48h',
    vph: 21600,
    hz: '3.0 Hz',
    powerReserve: 48,
    escapement: 'Swiss Lever',
    hairspring: 'Breguet Overcoil',
    balance: 'Microstella Free-Sprung',
    jewels: '17 Jewels',
    finish: 'Industrial Brushed',
    caseMaterial: 'Stainless Steel',
    estimate: 92000,
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrB6sJaS29Kf0gEVTfva2ApG7yovpR5-m9U35Oa4N1bavzlhSgRp1ldH-JGL8VPklXG8nanWywPBjlT3pUUgoKFMaxDj47v-63NCkDBm7KbQA1d64PPRQfb1NCsJR4B3Z8PivfOISPcim7WEKITJhh9C7z6MBA5DOx5b9b6Ll4hMAy5zmt5kRx5-kxzWYYzTD2HZmOmZ93Z76WgXzhR2A9zubyrV-KspPggxSIgo6v4XNU_aDaAh2t7AKac',
    notes:
      'Screw-down chronograph pushers and black acrylic tachymeter bezel paired with a silvered sunburst dial and high-beat Valjoux 727.',
    caliberNotes:
      'Upgraded Valjoux 72 architecture tuned to 21,600 vph with a free-sprung Microstella balance and Kif shock protection.',
  },
  {
    id: 'ap-5402',
    maker: 'Audemars Piguet',
    model: "Royal Oak 'A-Series'",
    ref: 'Ref. 5402ST',
    year: 1972,
    era: '1960s–1970s',
    collection: 'Architectural & Independent',
    complication: 'Time-Only',
    movement: 'Automatic',
    caliber: 'Cal. 2121',
    diameter: 39.0,
    lugToLug: 48.0,
    thickness: 7.2,
    frequency: '19,800 vph · 40h',
    vph: 19800,
    hz: '2.75 Hz',
    powerReserve: 40,
    escapement: 'Swiss Lever',
    hairspring: 'Flat Nivarox',
    balance: 'Gyromax Free-Sprung',
    jewels: '36 Jewels',
    finish: '21k Gold Rotor Rim',
    caseMaterial: 'Stainless Steel',
    estimate: 118000,
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrDMr2i6ndsTnC5Rj6ppuBt-w-HPzkWdSsYIn-GNfJbAjaWjrOj4Zv-510_nX_mNTBsJQRaJUfMPZzzMgoGHPLuuo-gwSjFWTopoflP6dwLGRUosw0phRyePOGnYuh2ZFD7SZkv7c8qHHnhQcHJGyIHfPsFZXR6DaCS5UK1ENYvUhCRML4EQNKfkDpsNZSJIyjis9zCuk9XTljtdiyAbSxLROutduNrJ6IeNUgBx8_1TlRzJeMNKsQ',
    notes:
      'Monobloc octagonal case with exposed hexagonal white-gold bezel bolts and ultra-thin full-rotor movement.',
    caliberNotes:
      'Ultra-thin 3.05 mm full-rotor caliber using a beryllium-bronze rail ring to guide the 21k gold oscillating weight.',
  },
  {
    id: 'breguet-souscription',
    maker: 'Breguet',
    model: 'Tradition & Souscription',
    ref: 'Ref. 1998',
    year: 1952,
    era: '1940s–1950s',
    collection: 'Observatory Trials',
    complication: 'Time-Only',
    movement: 'Manual Winding',
    caliber: 'Cal. 505',
    diameter: 38.0,
    lugToLug: 45.2,
    thickness: 9.4,
    frequency: '18,000 vph · 50h',
    vph: 18000,
    hz: '2.5 Hz',
    powerReserve: 50,
    escapement: 'Inverted Lever',
    hairspring: 'Breguet Overcoil',
    balance: 'Pare-Chute Shock',
    jewels: '21 Jewels',
    finish: 'Frosted Gilt Brass',
    caseMaterial: '18k Rose Gold',
    estimate: 42500,
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrBBO8fpTYTPylfVVwwOHjGiyJPGIkOpegZxjS0HqqtOhX2iV6LH2OMsuL5cxJyu_dqiKKZhjtRYUsSXvMjbKM2lSyx6VIK6RwunK29GfKL_0WFRfDHCFIG2JpA9aKPUqm0GzOQUETqvk7v7XdVezRO27m25FJtnimumktTPPXrHEbKHl_BD3nigY3BMA4D9pTK5h0rJbqTpowdMHSBi1hdeftW5BkuCsKvFxPNj4s84tbp47VsE5I1Q3xiQT3hZc8QaxMqB',
    notes:
      'Grand feu white enamel dial with secret signature and a single hand-flamed steel pointer indicating five-minute intervals.',
    caliberNotes:
      "Single-hand gear train driven by a central barrel, echoing Abraham-Louis Breguet's 1797 Souscription pocket calibers.",
  },
  {
    id: 'lange-1815',
    maker: 'A. Lange & Söhne',
    model: '1815 Chronograph',
    ref: 'Ref. 414.026',
    year: 2019,
    era: 'Contemporary Indie',
    collection: 'Mid-Century Chronographs',
    complication: 'Chronograph',
    movement: 'Manual Winding',
    caliber: 'Cal. L951.5',
    diameter: 39.5,
    lugToLug: 46.8,
    thickness: 11.0,
    frequency: '18,000 vph · 60h',
    vph: 18000,
    hz: '2.5 Hz',
    powerReserve: 60,
    escapement: 'Swiss Lever',
    hairspring: 'In-House Free-Sprung',
    balance: 'Eccentric Poising',
    jewels: '34 Jewels',
    finish: 'Untreated German Silver',
    caseMaterial: '950 Platinum',
    estimate: 64000,
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrCUeswK5Kqd4ks_F3xeYJkDaL___vjSecACwu2QtkRbiAbtfBdYymIS2c6SMdOSAArTc0zhQ47qwfnzICc79BAQV1_NLGfn2sThxkKuwRt1oWkwUrW7nr1KSOnkzzYNj7peHsS6C3SgEkWfiHPbnSZOPYNIinxPdbgS9EKW9_nEm2ZJvZgA5aFhpJqPFbulsN4dJAZPrIAQO8QvRPL7Rgqic_Lye9Y2ND8WA7jF3zl5ZQ4iOnxyWWvD30w',
    notes:
      'Untreated German silver three-quarter bridges, hand-engraved balance cock, and flyback column-wheel chronograph with jumping minute counter.',
    caliberNotes:
      'Flyback column-wheel chronograph with jumping minute counter and hand-engraved German silver balance cock.',
  },
  {
    id: 'journe-bleu',
    maker: 'F.P. Journe',
    model: 'Chronomètre Bleu',
    ref: 'Ref. CB-TA',
    year: 2022,
    era: 'Contemporary Indie',
    collection: 'Architectural & Independent',
    complication: 'Chronometer',
    movement: 'Micro-Rotor',
    caliber: 'Cal. 1304',
    diameter: 39.0,
    lugToLug: 46.0,
    thickness: 8.6,
    frequency: '21,600 vph · 56h',
    vph: 21600,
    hz: '3.0 Hz',
    powerReserve: 56,
    escapement: 'Swiss Lever',
    hairspring: 'Flat Anachron',
    balance: '4-Arm Inertia',
    jewels: '22 Jewels',
    finish: '18k Rose Gold Bridges',
    caseMaterial: 'Tantalum',
    estimate: 96000,
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrDrhWY7r7UptItNFU0s-wxHPSXXPfj3O3zidatzK_DGUBZVQMma-vh64Cz65FHNc86uQMYeaaP0U-jJGvfbzZeNRnCBni-PbMjdNBpVmp55RTthSLZHtARtHNUG4P6dIOsv4f3ajNA7EDagTEcog4bHLWINP8AXCtYK6Bdya8klZEKO-qowmpeU_TRpEuxfVFpVQnDN-E9YNaz3QTVRJHR48SYBPHazNuzSBNCnMzwtoZm-xv3ey1iRMWUG',
    notes:
      'Dense blue-grey tantalum case housing an 18k rose gold twin-barrel movement and multi-layer chrome-blue lacquer dial.',
    caliberNotes:
      'Twin-barrel parallel torque architecture crafted in solid 18k rose gold bridges, delivering isochronous amplitude.',
  },
];

export const COMPLICATIONS: Complication[] = [
  'Chronograph',
  'Perpetual Calendar',
  'Chronometer',
  'Time-Only',
];

export const MOVEMENTS: MovementType[] = [
  'Manual Winding',
  'Automatic',
  'Micro-Rotor',
];

export const ERAS: EraLabel[] = [
  '1940s–1950s',
  '1960s–1970s',
  'Contemporary Indie',
];

export const SIZE_BUCKETS: { key: SizeBucket; label: string }[] = [
  { key: '<=35', label: '≤ 35 mm' },
  { key: '36-38', label: '36–38 mm' },
  { key: '39+', label: '39+ mm' },
];

export const PRESET_COMPARISONS: PresetComparison[] = [
  {
    id: 'chronographs',
    label: 'Column-Wheel Chronographs',
    ids: ['pp-1518', 'rolex-6263', 'lange-1815'],
  },
  {
    id: 'rotors',
    label: 'Micro-Rotor vs Full-Rotor',
    ids: ['ug-polerouter', 'ap-5402', 'journe-bleu'],
  },
  {
    id: 'observatory',
    label: 'Observatory Chronometers',
    ids: ['ug-polerouter', 'omega-constellation', 'journe-bleu'],
  },
];

export const MILESTONES: Milestone[] = [
  {
    year: '1948',
    era: 'observatory',
    tag: 'Horological Milestone',
    title: 'The Post-War Perpetual Chronograph',
    body: 'Patek Philippe Ref. 1518 enters series production in Geneva, establishing the benchmark for complicated wristwatches that later anchors our first archive ledger.',
  },
  {
    year: '1964',
    era: 'observatory',
    tag: 'Observatory Trials',
    title: 'Zenith of Mechanical Chronometry',
    body: 'Geneva and Neuchâtel observatory trials record unprecedented precision from manual and automatic chronometer calibers prior to the quartz transition.',
  },
  {
    year: '1984',
    era: 'founding',
    tag: 'Archive Founding',
    title: 'First Ledger on Rue du Rhône',
    body: 'Henri Delacroix opens Caliber & Co. as a private reference library, indexing serial numbers, case hallmarks, and original dial typography.',
  },
  {
    year: '1998',
    era: 'founding',
    tag: 'Independent Atelier',
    title: 'Documenting the Independent Revival',
    body: 'The archive expands to track early contemporary masters—cataloguing small-batch movements in German silver, tantalum, and grand feu enamel.',
  },
  {
    year: '2016',
    era: 'modern',
    tag: 'Zurich Integration',
    title: 'Unified European Auction Lineage',
    body: 'Merging Geneva workshop notes with Zurich sale records creates a continuous provenance chain across four decades of collector auctions.',
  },
  {
    year: '2026',
    era: 'modern',
    tag: 'Open Index',
    title: 'Edition 2026.4 Public Catalogue',
    body: 'Caliber Archive opens its digital monograph and specification filter index to collectors, researchers, and curators worldwide.',
  },
];

export const CURATORS: Curator[] = [
  {
    name: 'Henri Delacroix',
    meta: 'Geneva · Est. 1984',
    role: 'Founder & Chief Horologist. Former department head specializing in mid-century perpetual calendars.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrCddsyXgN_2QzJyvHgGA2sGi321m2LDrwOUFRkyQxVcZwmfnB0BNjbDjHnOFHKDU_0c6fsA_WFY682GpCsNm1xTwgW-J3mmFRaoXTBgDtvsCCYEuLTV8X1yXZY92-LkvIJKuHan6Rn39PvRs_6EaR44jGNY2ywXyfC_7TgSnUXoOi9RDfZdyQdfUD-2Z6hBdPs4RcKS1dSfofCKs2pTW3Xx-P_OE1uPLEgjGhuclGn9qGFzYyMBxw',
    alt: 'Portrait of Henri Delacroix, Founder and Chief Horologist',
  },
  {
    name: 'Clara Vaucher',
    meta: 'Zurich · Provenance',
    role: 'Director of Provenance & Auction Records. Oversees manufacture extract verification and sale lineage.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrCZ31XIDpn0QBO7McKtw3Pc7CWCGX4nXNPe-QTmO2CTJSLtNHtUb4hJcKJDpT9sxp3gs0bHUVxMfDzqfjWVoY1bQKLwi_mfgTGM9KJQm65YGfzOlYdDgvDmUUPeaADSiocsePm1YOYTo-Qqm3Pjhfu9gBfhA3dSVciejeZ90X9OSzJ59pBdRdHX1S_2biiNF9LlwtUtOeYYSvKo8sHS4EE85ABnTqFg7PLaBEJyj5ctSFjJyus3IQ',
    alt: 'Portrait of Clara Vaucher, Director of Provenance',
  },
  {
    name: 'Matteo Bellini',
    meta: 'Neuchâtel · Calibers',
    role: 'Lead Movement Archivist. Documents observatory chronometers, escapement geometry, and independent makers.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrAkfEkoreCExNkIaBejotWvzSvvjQy994ViNruAsaloypr73WJRKKSHMWnZsL6HYJkT9IuWFzmH3aoMEDdgml54WJi-r_ghJ7ZnWNLfcOUEBwBKeXIqQFxXp0dGlYhlJeKeMdFWcRC0mqGVrO8i27t-lJSN0pJdMUympT3OLINweDMsM5v0LbvVepa1N20Zwod_rA6k0T01rpVFxfV_voMs3y0OyV7SZL2NqRWXYuy1W0tl1bqumE8',
    alt: 'Portrait of Matteo Bellini, Lead Movement Archivist',
  },
];

export interface DossierArticle {
  slug: string;
  number: string;
  collection: CollectionName;
  period: string;
  title: string;
  excerpt: string;
  author: string;
  authorRole: string;
  publishedDate: string;
  readTime: string;
  image: string;
  imageAlt: string;
  variant: 'feature-banner' | 'broadsheet-essay' | 'gallery-split';
  paragraphs: string[];
  highlights: { label: string; value: string }[];
  featuredWatchIds: string[];
}

export const DOSSIERS: DossierArticle[] = [
  {
    slug: 'geneva-observatory-trials',
    number: 'Dossier No. 04',
    collection: 'Observatory Trials',
    period: '1945–1967',
    title: 'Geneva Observatory Trials (1945–1967)',
    excerpt:
      'Before quartz reshaped chronometry, Geneva and Neuchâtel trials pushed manual-winding calibers to sub-second tolerances with Breguet overcoils and Guillaume balances.',
    author: 'Matteo Bellini',
    authorRole: 'Lead Movement Archivist, Neuchâtel',
    publishedDate: '2026-10-12',
    readTime: '6 min read',
    image: HERO_OBSERVATORY_IMAGE,
    imageAlt:
      'Macro view of a vintage 1950s Swiss mechanical observatory movement with brass bridges and blued steel screws',
    variant: 'feature-banner',
    paragraphs: [
      'Each autumn between 1945 and 1967, Swiss manufactures submitted specially regulated movements to the Geneva and Neuchâtel observatories for 45 days of merciless positional and thermal trials. Unlike commercial chronometer certificates, observatory competitions rewarded fractional gains measured in hundredths of a second per day.',
      'To survive swings from 4 °C to 36 °C across six orientations, master régleurs relied on bimetallic Guillaume balances, hand-shaped Breguet overcoil hairsprings, and mirror-finished steel escapement wheels. Many prize-winning calibers were never cased for retail sale, yet their metallurgy directly shaped mid-century wristwatches like the Universal Genève Polerouter and Omega Constellation Pie-Pan.',
      'When quartz oscillators finally ended mechanical observatory supremacy at the close of the 1960s, the archived timing bulletins became a permanent benchmark of human adjustment skill—proving that a mechanical spring-and-balance watch could approach atomic discipline.',
    ],
    highlights: [
      { label: 'Trial Duration', value: '45 days · 6 positions' },
      { label: 'Thermal Window', value: '4 °C to 36 °C' },
      { label: 'Core Innovation', value: 'Breguet overcoil & Guillaume balance' },
    ],
    featuredWatchIds: ['ug-polerouter', 'omega-constellation', 'breguet-souscription'],
  },
  {
    slug: 'mid-century-chronographs',
    number: 'Dossier No. 05',
    collection: 'Mid-Century Chronographs',
    period: '1941–1971',
    title: 'Mid-Century Column-Wheel Chronographs',
    excerpt:
      'Valjoux 72, Calibre 13ZN, and Lemania-based architecture paired with tachymeter scales and sculpted lugs.',
    author: 'Henri Delacroix',
    authorRole: 'Founder & Chief Horologist, Geneva',
    publishedDate: '2026-11-04',
    readTime: '5 min read',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrDnwvHq_mLPMGK5yJs9amsvHscJzTrCD6uQgJ6B4xeOr4VcHqpzCuREBmWbe7ecy5c5h-jwYFugBZEpcelF2bNmBgLIaD1PjwXsCAfwQZUElj0aSegMw8TZRh96NuZSKiOZ-BKgeHYjLd9Ow6rSzck8vDE_KdQNlPHqu5qOsBZgHm8ndVsYXSFI-9V23UMSkebxDyHB0CAdhqXqdARPYxBzJp6TJyti_crITOns9-8J41jhMOcodKsUdYU',
    imageAlt:
      'Vintage Patek Philippe Ref. 1518 perpetual calendar chronograph in rose gold with column-wheel movement heritage',
    variant: 'broadsheet-essay',
    paragraphs: [
      'The golden era of the manual-winding chronograph rested on shared Vallée de Joux ébauches elevated by Geneva finishers. Houses such as Patek Philippe and Vacheron Constantin took raw Valjoux blanks, beveled every steel lever by hand, and replaced functional bridges with sweeping Côtes de Genève.',
      'Central to every great mid-century chronograph is the column wheel: a turned steel turret whose notched pillars choreograph start, stop, and reset impulses with a crisp tactile snap. Unlike stamped cam systems introduced later for mass production, column wheels remain immediately legible to the eye through a display back.',
      'By 1971, high-beat refinements like Rolex’s Cal. 727 pushed the Valjoux 72 family to 21,600 vph, laying the conceptual blueprint for modern flyback icons such as the A. Lange & Söhne 1815 Chronograph.',
    ],
    highlights: [
      { label: 'Key Ébauches', value: 'Valjoux 23, 72 & 727' },
      { label: 'Actuation', value: 'Column wheel & horizontal clutch' },
      { label: 'Defining Cases', value: '35–39.5 mm sculpted lugs' },
    ],
    featuredWatchIds: ['pp-1518', 'vc-6087', 'rolex-6263', 'lange-1815'],
  },
  {
    slug: 'architectural-independent',
    number: 'Dossier No. 06',
    collection: 'Architectural & Independent',
    period: '1972–2024',
    title: 'Architectural & Independent Horology',
    excerpt:
      'Integrated steel icons and contemporary independent ateliers working in tantalum, grand feu enamel, and German silver.',
    author: 'Clara Vaucher',
    authorRole: 'Director of Provenance, Zurich',
    publishedDate: '2026-12-01',
    readTime: '7 min read',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrDMr2i6ndsTnC5Rj6ppuBt-w-HPzkWdSsYIn-GNfJbAjaWjrOj4Zv-510_nX_mNTBsJQRaJUfMPZzzMgoGHPLuuo-gwSjFWTopoflP6dwLGRUosw0phRyePOGnYuh2ZFD7SZkv7c8qHHnhQcHJGyIHfPsFZXR6DaCS5UK1ENYvUhCRML4EQNKfkDpsNZSJIyjis9zCuk9XTljtdiyAbSxLROutduNrJ6IeNUgBx8_1TlRzJeMNKsQ',
    imageAlt:
      'Audemars Piguet Royal Oak A-Series Ref. 5402ST stainless steel octagonal integrated sports watch',
    variant: 'gallery-split',
    paragraphs: [
      'When Audemars Piguet unveiled the Royal Oak Ref. 5402ST in 1972, it shattered the unwritten hierarchy between precious metals and stainless steel. Designed overnight with exposed hexagonal bezel bolts and an ultra-thin 3.05 mm Cal. 2121, the watch treated case architecture as industrial sculpture.',
      'A generation later, independent watchmakers extended that architectural freedom inward to the movement itself. F.P. Journe paired dense, blue-grey tantalum cases with twin-barrel calibers executed entirely in solid 18k rose gold, balancing visual austerity on the dial against lavish engineering behind it.',
      'Across both lineages, collectors prize proportion over excess: crisp bevel transitions, honest case materials that age gracefully, and low production volumes documented cleanly from atelier bench to auction room.',
    ],
    highlights: [
      { label: 'Signature Metals', value: '316L Steel, Tantalum & German Silver' },
      { label: 'Thinness Record', value: '3.05 mm (Cal. 2121)' },
      { label: 'Production Ethos', value: 'Small-batch hand-finished ateliers' },
    ],
    featuredWatchIds: ['ap-5402', 'journe-bleu'],
  },
];

export function formatCurrency(value: number): string {
  return '$' + value.toLocaleString('en-US');
}

export function matchesSizeBucket(diameter: number, bucket: SizeBucket): boolean {
  if (bucket === '<=35') return diameter <= 35.5;
  if (bucket === '36-38') return diameter > 35.5 && diameter <= 38.5;
  return diameter > 38.5;
}
