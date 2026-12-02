/**
 * Pushpo: demo content for `npm run seed` (English + Bangla). Pushpo Homes sells
 * flats only, so there is one template (Flat) and three demo apartment projects.
 * `l(en, bn)` marks a translated text; the seed writes English first, then Bangla.
 */

export type L = { __l: true; en: string; bn: string }
export const l = (en: string, bn: string): L => ({ __l: true, en, bn })

/**
 * Demo images. `file` is looked for in `.seed-images/` (design photos, git-ignored);
 * if it is missing, `fallback` from the template's own seed images is used.
 */
export const demoImages = {
  aerial: {
    file: 'aerial.jpg',
    fallback: 'image-hero1.webp',
    alt: 'Demo · aerial view of the site',
  },
  masterplan: {
    file: 'masterplan.jpg',
    fallback: 'image-post2.webp',
    alt: 'Demo · site plan',
  },
  towers: {
    file: 'towers.jpg',
    fallback: 'image-post1.webp',
    alt: 'Demo · lakeside apartment towers',
  },
  villa: { file: 'villa.jpg', fallback: 'image-post3.webp', alt: 'Demo · villa at dusk' },
  interior: {
    file: 'interior.jpg',
    fallback: 'image-post2.webp',
    alt: 'Demo · apartment interior',
  },
  tower: { file: 'tower.jpg', fallback: 'image-post1.webp', alt: 'Demo · tower at sunset' },
  family: { file: 'family.jpg', fallback: 'image-post3.webp', alt: 'Demo · a family at home' },
} as const
export type ImageKey = keyof typeof demoImages

type Img = { __img: ImageKey }
export const img = (key: ImageKey): Img => ({ __img: key })
/** A reference to a demo gallery tag, replaced by its id when seeding. */
export const tagRef = (key: string) => ({ __tag: key })
/** The demo PDF (used for paperwork View buttons and checklists). */
export const demoPdf = { __pdf: true }

export const demoGalleryTags = [
  { key: 'aerial', title: l('Aerial', 'আকাশ থেকে'), sortOrder: 10 },
  { key: 'exterior', title: l('Exterior', 'বাইরের দৃশ্য'), sortOrder: 20 },
  { key: 'interior', title: l('Interior', 'ভেতরের দৃশ্য'), sortOrder: 30 },
  { key: 'construction', title: l('Construction', 'নির্মাণ'), sortOrder: 40 },
  { key: 'handover', title: l('Handover', 'হস্তান্তর'), sortOrder: 50 },
] as const

/** A reference to a demo category, replaced by its id when seeding. */
export const catRef = (key: string) => ({ __cat: key })

/* ------------------------------------------------------------------ */
/* Categories                                                          */
/* ------------------------------------------------------------------ */

export const demoCategories = [
  {
    key: 'flat-1200',
    baseType: 'flat',
    title: l('1200 sqft Apartment', '১২০০ বর্গফুট অ্যাপার্টমেন্ট'),
    chipLabel: l('1200', '১২০০'),
    sizeSq: 1200,
    facing: l('South', 'দক্ষিণ'),
    price: 9600000,
    bedrooms: 3,
    bathrooms: 3,
    status: 'available',
  },
  {
    key: 'flat-1500',
    baseType: 'flat',
    title: l('1500 sqft Apartment', '১৫০০ বর্গফুট অ্যাপার্টমেন্ট'),
    chipLabel: l('1500', '১৫০০'),
    sizeSq: 1500,
    facing: l('North', 'উত্তর'),
    price: 12000000,
    bedrooms: 3,
    bathrooms: 4,
    status: 'available',
  },
  {
    key: 'flat-1800',
    baseType: 'flat',
    title: l('1800 sqft Apartment', '১৮০০ বর্গফুট অ্যাপার্টমেন্ট'),
    chipLabel: l('1800', '১৮০০'),
    sizeSq: 1800,
    facing: l('South-East', 'দক্ষিণ-পূর্ব'),
    price: 15300000,
    bedrooms: 4,
    bathrooms: 4,
    status: 'available',
  },
  {
    key: 'flat-2400',
    baseType: 'flat',
    title: l('2400 sqft Duplex', '২৪০০ বর্গফুট ডুপ্লেক্স'),
    chipLabel: l('2400', '২৪০০'),
    sizeSq: 2400,
    facing: l('South', 'দক্ষিণ'),
    price: 22800000,
    bedrooms: 4,
    bathrooms: 5,
    status: 'available',
  },
] as const
export type CategoryKey = (typeof demoCategories)[number]['key']

/* ------------------------------------------------------------------ */
/* Shared bits                                                         */
/* ------------------------------------------------------------------ */

const paperworkItems = () => [
  {
    title: l('RAJUK building approval', 'রাজউক ভবন নকশা অনুমোদন'),
    description: l('Ref [____]', 'রেফ [____]'),
    status: 'verified',
    file: demoPdf,
  },
  {
    title: l('CS · SA · RS · BS khatian', 'সিএস · এসএ · আরএস · বিএস খতিয়ান'),
    status: 'verified',
    file: demoPdf,
  },
  {
    title: l('25-year title chain', '২৫ বছরের মালিকানা ধারাবাহিকতা'),
    description: l('Verified by [Law firm]', '[আইন প্রতিষ্ঠান] কর্তৃক যাচাইকৃত'),
    status: 'verified',
    file: demoPdf,
  },
  { title: l('Mutation & DCR', 'নামজারি ও ডিসিআর'), status: 'verified', file: demoPdf },
  {
    title: l('Structural design (BNBC)', 'কাঠামোগত নকশা (বিএনবিসি)'),
    description: l('Signed by the structural engineer', 'কাঠামো প্রকৌশলীর স্বাক্ষরসহ'),
    status: 'verified',
    file: demoPdf,
  },
  {
    title: l('Non-encumbrance certificate', 'দায়মুক্তি সনদ'),
    description: l('No liens or loans', 'কোনো দায় বা ঋণ নেই'),
    status: 'verified',
    file: demoPdf,
  },
]

const paymentPlans = (unit: string, unitBn: string) => [
  {
    label: l('One-time payment', 'এককালীন পরিশোধ'),
    title: l('5% discount', '৫% ছাড়'),
    months: 2,
    bookingPercent: 10,
    adjustment: 'discount',
    adjustmentPercent: 5,
    description: l(
      'Full payment within 60 days of booking.',
      'বুকিংয়ের ৬০ দিনের মধ্যে সম্পূর্ণ পরিশোধ।',
    ),
  },
  {
    label: l('Most chosen', 'সবচেয়ে জনপ্রিয়'),
    title: l('24 months', '২৪ মাস'),
    months: 24,
    bookingPercent: 10,
    adjustment: 'none',
    highlighted: true,
    description: l(
      `10% booking, 20% down, the rest of the ${unit} price in 24 interest-free instalments.`,
      `১০% বুকিং, ২০% ডাউন পেমেন্ট, ${unitBn}র বাকি দাম ২৪টি সুদমুক্ত কিস্তিতে।`,
    ),
  },
  {
    label: l('NRB flexi plan', 'প্রবাসী ফ্লেক্সি প্ল্যান'),
    title: l('48 months', '৪৮ মাস'),
    months: 48,
    bookingPercent: 10,
    adjustment: 'extra',
    adjustmentPercent: 5,
    description: l(
      'Quarterly payments timed to your remittance cycle.',
      'আপনার রেমিট্যান্সের সময় অনুযায়ী ত্রৈমাসিক কিস্তি।',
    ),
  },
]

const stats = [
  { value: '17', label: l('years', 'বছর') },
  { value: '12', label: l('handed over', 'হস্তান্তরিত') },
  { value: '2,500+', label: l('families', 'পরিবার') },
]

/* ------------------------------------------------------------------ */
/* FLAT template                                                       */
/* ------------------------------------------------------------------ */

export const flatSections = [
  {
    blockType: 'masterPlan',
    enabled: true,
    heading: l('Site plan', 'সাইট প্ল্যান'),
    image: img('masterplan'),
    caption: l(
      'Site plan: two towers, lake garden and parking',
      'সাইট প্ল্যান: দুটি টাওয়ার, লেক গার্ডেন ও পার্কিং',
    ),
    hotspots: [
      {
        marker: '1',
        label: l('Tower 1 · lake side', 'টাওয়ার ১ · লেকের পাশে'),
        x: 34,
        y: 30,
        note: l(
          '10 floors, two apartments per floor, lake view from every living room.',
          '১০ তলা, প্রতি তলায় দুটি অ্যাপার্টমেন্ট, প্রতিটি লিভিং রুম থেকে লেক ভিউ।',
        ),
      },
      {
        marker: '2',
        label: l('Lake garden', 'লেক গার্ডেন'),
        x: 52,
        y: 55,
        note: l(
          'Landscaped garden with a walking path and kids’ corner.',
          'হাঁটার পথ ও শিশুদের কর্নারসহ বাগান।',
        ),
      },
      {
        marker: 'P',
        label: l('Basement parking', 'বেসমেন্ট পার্কিং'),
        x: 72,
        y: 70,
        note: l(
          'One covered parking space for every apartment.',
          'প্রতিটি অ্যাপার্টমেন্টের জন্য একটি পার্কিং।',
        ),
      },
    ],
    brochureLabel: l('Download brochure (PDF)', 'ব্রোশিওর ডাউনলোড (পিডিএফ)'),
    brochureText: l(
      'Floor plans, specifications, price list and payment plans.',
      'ফ্লোর প্ল্যান, স্পেসিফিকেশন, মূল্যতালিকা ও পেমেন্ট প্ল্যান।',
    ),
  },
  {
    blockType: 'plotLayouts',
    enabled: true,
    heading: l('Apartment layouts', 'অ্যাপার্টমেন্ট লে-আউট'),
    items: [
      {
        tabLabel: l('1,200 sqft', '১,২০০ বর্গফুট'),
        title: l('3 bed · 3 bath · 2 balconies', '৩ বেড · ৩ বাথ · ২ বারান্দা'),
        image: img('interior'),
        size: l('1,200 sqft', '১,২০০ বর্গফুট'),
        home: l('South facing, open kitchen', 'দক্ষিণমুখী, খোলা রান্নাঘর'),
        far: l('Floors 2–10', '২–১০ তলা'),
        category: catRef('flat-1200'),
      },
      {
        tabLabel: l('1,500 sqft', '১,৫০০ বর্গফুট'),
        title: l('3 bed · 4 bath · family living', '৩ বেড · ৪ বাথ · ফ্যামিলি লিভিং'),
        image: img('interior'),
        size: l('1,500 sqft', '১,৫০০ বর্গফুট'),
        home: l('Corner unit with lake view', 'লেক ভিউসহ কর্নার ইউনিট'),
        far: l('Floors 2–10', '২–১০ তলা'),
        category: catRef('flat-1500'),
      },
      {
        tabLabel: l('1,800 sqft', '১,৮০০ বর্গফুট'),
        title: l('4 bed · 4 bath · servant room', '৪ বেড · ৪ বাথ · সার্ভেন্ট রুম'),
        image: img('interior'),
        size: l('1,800 sqft', '১,৮০০ বর্গফুট'),
        home: l('South-east corner, wide balcony', 'দক্ষিণ-পূর্ব কর্নার, চওড়া বারান্দা'),
        far: l('Floors 3–10', '৩–১০ তলা'),
        category: catRef('flat-1800'),
      },
      {
        tabLabel: l('2,400 sqft', '২,৪০০ বর্গফুট'),
        title: l('4 bed duplex · roof terrace', '৪ বেড ডুপ্লেক্স · ছাদ টেরেস'),
        image: img('villa'),
        size: l('2,400 sqft', '২,৪০০ বর্গফুট'),
        home: l('Top two floors, private terrace', 'উপরের দুই তলা, নিজস্ব টেরেস'),
        far: l('Floors 9–10', '৯–১০ তলা'),
        category: catRef('flat-2400'),
      },
    ],
  },
  {
    blockType: 'gallery',
    enabled: true,
    heading: l('Gallery', 'গ্যালারি'),
    images: [
      {
        image: img('towers'),
        caption: l('Towers beside the lake', 'লেকের পাশে টাওয়ার'),
        tag: tagRef('exterior'),
        size: 'large',
      },
      {
        image: img('interior'),
        caption: l('Living room (sample)', 'লিভিং রুম (নমুনা)'),
        tag: tagRef('interior'),
        size: 'normal',
      },
      {
        image: img('tower'),
        caption: l('Evening view', 'সন্ধ্যার দৃশ্য'),
        tag: tagRef('exterior'),
        size: 'normal',
      },
      {
        image: img('aerial'),
        caption: l('Site from above', 'উপর থেকে সাইট'),
        tag: tagRef('aerial'),
        size: 'wide',
      },
    ],
    videoTitle: l('Walk through a sample apartment', 'নমুনা অ্যাপার্টমেন্ট ঘুরে দেখুন'),
    videoText: l(
      'A 2-minute video of the 1,500 sqft sample unit.',
      '১,৫০০ বর্গফুট নমুনা ইউনিটের ২ মিনিটের ভিডিও।',
    ),
    videoUrl: 'https://www.youtube.com/',
    videoPoster: img('interior'),
  },
  {
    blockType: 'constructionProgress',
    enabled: true,
    heading: l('Construction progress', 'নির্মাণ অগ্রগতি'),
    overallPercent: 62,
    statusNote: l('on schedule', 'নির্ধারিত সময়ে'),
    stages: [
      {
        title: l('Structure up to 7th floor', '৭ তলা পর্যন্ত কাঠামো'),
        status: 'inProgress',
        date: '2026-10-01T00:00:00.000Z',
        text: l(
          'Casting of the 7th-floor slab finished; brick work up to the 4th floor.',
          '৭ তলার ছাদ ঢালাই সম্পন্ন; ৪ তলা পর্যন্ত ইটের কাজ।',
        ),
        photo: img('towers'),
      },
      {
        title: l('Basement & foundation', 'বেসমেন্ট ও ফাউন্ডেশন'),
        status: 'done',
        date: '2025-12-01T00:00:00.000Z',
        text: l(
          'Pile foundation and basement parking completed.',
          'পাইল ফাউন্ডেশন ও বেসমেন্ট পার্কিং সম্পন্ন।',
        ),
      },
      {
        title: l('Handover', 'হস্তান্তর'),
        status: 'upcoming',
        date: '2027-12-01T00:00:00.000Z',
        text: l(
          'Keys, registration and the owners’ association meeting.',
          'চাবি, রেজিস্ট্রেশন ও মালিক সমিতির সভা।',
        ),
      },
    ],
  },
  {
    blockType: 'location',
    enabled: true,
    heading: l('Location & neighbourhood', 'অবস্থান ও আশপাশ'),
    address: l('Sector 2, Purbachal New Town, Dhaka', 'সেক্টর ২, পূর্বাচল নতুন শহর, ঢাকা'),
    latitude: 23.8465,
    longitude: 90.4986,
    nearbyPlaces: [
      {
        name: l('300-ft Expressway', '৩০০ ফুট এক্সপ্রেসওয়ে'),
        distance: l('0.9 km', '০.৯ কিমি'),
        note: l('Road · 3 min drive', 'সড়ক · ৩ মিনিট'),
      },
      {
        name: l('Primary school', 'প্রাথমিক বিদ্যালয়'),
        distance: l('1.2 km', '১.২ কিমি'),
        note: l('Education · 4 min drive', 'শিক্ষা · ৪ মিনিট'),
      },
      {
        name: l('Hazrat Shahjalal Airport', 'হযরত শাহজালাল বিমানবন্দর'),
        distance: l('14 km', '১৪ কিমি'),
        note: l('Travel · 25 min drive', 'যাতায়াত · ২৫ মিনিট'),
      },
    ],
  },
  {
    blockType: 'paperwork',
    enabled: true,
    heading: l('The paperwork, out in the open.', 'সব কাগজপত্র, খোলামেলা।'),
    eyebrow: l('Specifications & legal', 'স্পেসিফিকেশন ও আইনি'),
    checklist: demoPdf,
    checklistLabel: l('Buyer’s checklist (PDF)', 'ক্রেতার চেকলিস্ট (পিডিএফ)'),
    items: paperworkItems(),
  },
  {
    blockType: 'paymentPlans',
    enabled: true,
    heading: l('Payment plans', 'পেমেন্ট প্ল্যান'),
    plans: paymentPlans('apartment', 'অ্যাপার্টমেন্ট'),
    note: l(
      'Home loans available from partner banks (placeholder partners).',
      'অংশীদার ব্যাংক থেকে গৃহঋণ পাওয়া যায় (উদাহরণ)।',
    ),
  },
  {
    blockType: 'whyBuy',
    enabled: true,
    heading: l('Why lakeside living', 'কেন লেকের পাশে বসবাস'),
    points: [
      {
        text: l(
          'Every living room faces the lake — light and air all day.',
          'প্রতিটি লিভিং রুম লেকমুখী — সারাদিন আলো-বাতাস।',
        ),
      },
      {
        text: l(
          'Two apartments per floor: privacy without a crowded lobby.',
          'প্রতি তলায় দুটি অ্যাপার্টমেন্ট: ভিড় ছাড়াই গোপনীয়তা।',
        ),
      },
      {
        text: l(
          'Generator, 2 lifts and rooftop garden included in the price.',
          'জেনারেটর, ২টি লিফট ও ছাদবাগান দামের মধ্যেই।',
        ),
      },
    ],
    testimonial: {
      label: l('From our owners', 'আমাদের মালিকদের কথা'),
      quote: l(
        'The building is being built exactly like the brochure, and the updates come every month.',
        'ভবনটি ঠিক ব্রোশিওরের মতোই তৈরি হচ্ছে, আর প্রতি মাসে আপডেট পাই।',
      ),
      name: l('Demo owner', 'ডেমো মালিক'),
      role: l('1,500 sqft, 6th floor', '১,৫০০ বর্গফুট, ৬ তলা'),
    },
    stats,
  },
  {
    blockType: 'holdPlot',
    enabled: true,
    heading: l(
      'Hold an apartment for 72 hours, free.',
      '৭২ ঘণ্টার জন্য অ্যাপার্টমেন্ট ধরে রাখুন, বিনামূল্যে।',
    ),
    text: l(
      'Leave your name and phone. We keep the apartment for you while you visit.',
      'নাম ও ফোন নম্বর দিন। আপনি দেখতে আসা পর্যন্ত অ্যাপার্টমেন্টটি রাখা হবে।',
    ),
    holdHours: 72,
    buttonLabel: l('Hold this apartment', 'অ্যাপার্টমেন্টটি ধরে রাখুন'),
  },
  {
    blockType: 'faq',
    enabled: true,
    heading: l('FAQ', 'সাধারণ প্রশ্ন'),
    items: [
      {
        question: l('When is handover?', 'হস্তান্তর কবে?'),
        answer: l(
          'Handover is planned for December 2027, with a 6-month grace period written in your agreement.',
          'ডিসেম্বর ২০২৭-এ হস্তান্তরের পরিকল্পনা, চুক্তিতে ৬ মাসের অতিরিক্ত সময় উল্লেখ আছে।',
        ),
      },
      {
        question: l('Is a parking space included?', 'পার্কিং কি অন্তর্ভুক্ত?'),
        answer: l(
          'Every apartment comes with one covered parking space in the basement.',
          'প্রতিটি অ্যাপার্টমেন্টের সঙ্গে বেসমেন্টে একটি পার্কিং স্পেস থাকছে।',
        ),
      },
      {
        question: l('Can I change the interior layout?', 'ভেতরের নকশা কি বদলানো যাবে?'),
        answer: l(
          'Small changes are possible until the brick work of your floor starts.',
          'আপনার ফ্লোরের ইটের কাজ শুরুর আগে ছোট পরিবর্তন সম্ভব।',
        ),
      },
      {
        question: l('What are the registration costs?', 'রেজিস্ট্রেশন খরচ কত?'),
        answer: l(
          'Registration fees, stamp duty and taxes are paid by the buyer. We give you a written estimate with your price sheet.',
          'রেজিস্ট্রেশন ফি, স্ট্যাম্প ডিউটি ও কর ক্রেতা দেন। মূল্যতালিকার সঙ্গে লিখিত হিসাব দেওয়া হয়।',
        ),
      },
    ],
  },
  {
    blockType: 'relatedProjects',
    enabled: true,
    heading: l('You may also like', 'আপনার আরও পছন্দ হতে পারে'),
    count: 3,
  },
]

export const demoTypes = [
  { slug: 'flat', title: l('Flat', 'ফ্ল্যাট'), baseType: 'flat', sections: flatSections },
] as const

/* ------------------------------------------------------------------ */
/* Properties                                                          */
/* ------------------------------------------------------------------ */

export const greenValleyDetails = {
  title: l('Pushpo Green Valley', 'পুষ্প গ্রিন ভ্যালি'),
  cardLabel: l('Green Valley · Ready apartments', 'গ্রিন ভ্যালি · রেডি অ্যাপার্টমেন্ট'),
  projectStatus: 'ready',
  location: l(
    'Block D, Bashundhara R/A · 5 min from the 300-ft road',
    'ব্লক ডি, বসুন্ধরা আ/এ · ৩০০ ফুট সড়ক থেকে ৫ মিনিট',
  ),
  startingPrice: l('৳1.02 Crore', '৳১.০২ কোটি'),
  plotSizes: l('1,200 · 1,500 · 1,800 sqft', '১,২০০ · ১,৫০০ · ১,৮০০ বর্গফুট'),
  plotHandover: l('Ready to move in', 'এখনই ওঠা যাবে'),
  heroBadges: [
    { text: l('Ready flats · move in now', 'রেডি ফ্ল্যাট · এখনই উঠুন') },
    { text: l('RAJUK-approved building', 'রাজউক অনুমোদিত ভবন') },
    { text: l('Apartments', 'অ্যাপার্টমেন্ট') },
  ],
  secondSection: {
    title: l(
      'Ready homes with a garden at the door — keys the day you sign.',
      'দরজার সামনে বাগানসহ রেডি বাড়ি — চুক্তির দিনেই চাবি।',
    ),
    text: l(
      'Green Valley is a finished 12-storey building in Bashundhara R/A with three apartments per floor, a landscaped front garden and a rooftop prayer and community space. The registration papers are ready, so you can move in as soon as the deed is signed.',
      'গ্রিন ভ্যালি বসুন্ধরা আ/এ-তে একটি সম্পূর্ণ ১২ তলা ভবন — প্রতি তলায় তিনটি অ্যাপার্টমেন্ট, সামনে সাজানো বাগান আর ছাদে নামাজ ও কমিউনিটির জায়গা। রেজিস্ট্রেশনের কাগজ প্রস্তুত, দলিল হলেই উঠে যেতে পারবেন।',
    ),
    facts: [
      { label: l('Floors', 'তলা'), value: l('12 + 2 basements', '১২ + ২ বেসমেন্ট') },
      { label: l('Apartments', 'অ্যাপার্টমেন্ট'), value: l('33 (3 per floor)', '৩৩টি (প্রতি তলায় ৩টি)') },
      { label: l('Lifts', 'লিফট'), value: l('2 + 1 service', '২ + ১ সার্ভিস') },
      { label: l('Land', 'জমি'), value: l('15 katha', '১৫ কাঠা') },
      { label: l('Parking', 'পার্কিং'), value: l('1 per apartment', 'প্রতি অ্যাপার্টমেন্টে ১টি') },
      { label: l('Approval', 'অনুমোদন'), value: l('RAJUK [No. ___]', 'রাজউক [নং ___]') },
    ],
    amenities: [
      l('Landscaped front garden', 'সাজানো সামনের বাগান'),
      l('Rooftop community space', 'ছাদে কমিউনিটি স্পেস'),
      l('Gym', 'জিম'),
      l('Prayer room', 'নামাজের ঘর'),
      l('Full generator backup', 'পূর্ণ জেনারেটর ব্যাকআপ'),
      l('Gas & water connected', 'গ্যাস ও পানি সংযোগ'),
      l('CCTV & 24/7 guards', 'সিসিটিভি ও ২৪/৭ নিরাপত্তা'),
      l('Kids’ play corner', 'শিশুদের খেলার জায়গা'),
    ].map((text) => ({ text })),
  },
}

/** Green Valley's own Gallery (replaces the Flat template gallery for this property only). */
export const greenValleyGallery = {
  blockType: 'gallery',
  enabled: true,
  heading: l('Green Valley gallery', 'গ্রিন ভ্যালি গ্যালারি'),
  images: [
    {
      image: img('tower'),
      caption: l('Green Valley at sunset', 'সূর্যাস্তে গ্রিন ভ্যালি'),
      tag: tagRef('exterior'),
      size: 'large',
    },
    {
      image: img('interior'),
      caption: l('Living room, 1,500 sqft', 'লিভিং রুম, ১,৫০০ বর্গফুট'),
      tag: tagRef('interior'),
      size: 'normal',
    },
    {
      image: img('towers'),
      caption: l('Front garden and entrance', 'সামনের বাগান ও প্রবেশপথ'),
      tag: tagRef('exterior'),
      size: 'normal',
    },
    {
      image: img('aerial'),
      caption: l('The block from above', 'উপর থেকে ব্লক'),
      tag: tagRef('aerial'),
      size: 'normal',
    },
    {
      image: img('family'),
      caption: l('First owners moving in', 'প্রথম মালিকদের নতুন বাড়িতে ওঠা'),
      tag: tagRef('handover'),
      size: 'normal',
    },
    {
      image: img('interior'),
      caption: l('Master bedroom (sample)', 'মাস্টার বেডরুম (নমুনা)'),
      tag: tagRef('interior'),
      size: 'wide',
    },
  ],
  videoTitle: l('Walk through Green Valley', 'গ্রিন ভ্যালি ঘুরে দেখুন'),
  videoText: l(
    'A 3-minute walk from the gate to a finished 1,800 sqft apartment.',
    'গেট থেকে একটি তৈরি ১,৮০০ বর্গফুট অ্যাপার্টমেন্ট পর্যন্ত ৩ মিনিটের ভিডিও।',
  ),
  videoUrl: 'https://www.youtube.com/',
  tourUrl: 'https://www.google.com/maps',
  videoPoster: img('tower'),
}

export const rivieraDetails = {
  title: l('Pushpo Riviera', 'পুষ্প রিভিয়েরা'),
  cardLabel: l('Riviera · Apartments', 'রিভিয়েরা · অ্যাপার্টমেন্ট'),
  projectStatus: 'construction',
  location: l('Purbachal · lakeside apartments', 'পূর্বাচল · লেকের পাশে অ্যাপার্টমেন্ট'),
  startingPrice: l('৳96 Lakh', '৳৯৬ লাখ'),
  plotSizes: l('1,200 · 1,500 sqft', '১,২০০ · ১,৫০০ বর্গফুট'),
  plotHandover: l('December 2027', 'ডিসেম্বর ২০২৭'),
  heroBadges: [
    { text: l('62% built', '৬২% নির্মিত') },
    { text: l('RAJUK-approved building', 'রাজউক অনুমোদিত ভবন') },
    { text: l('Apartments', 'অ্যাপার্টমেন্ট') },
  ],
  secondSection: {
    title: l('Lakeside apartments with room to breathe.', 'লেকের পাশে খোলামেলা অ্যাপার্টমেন্ট।'),
    text: l(
      'A 10-storey building with two apartments per floor, a rooftop garden and a lake-facing community hall. Every living room looks over the water.',
      'প্রতি তলায় দুটি অ্যাপার্টমেন্টসহ ১০ তলা ভবন, ছাদবাগান ও লেকমুখী কমিউনিটি হল। প্রতিটি লিভিং রুম থেকে লেক দেখা যায়।',
    ),
    facts: [
      { label: l('Floors', 'তলা'), value: l('10 + basement', '১০ + বেসমেন্ট') },
      {
        label: l('Apartments', 'অ্যাপার্টমেন্ট'),
        value: l('20 (2 per floor)', '২০টি (প্রতি তলায় ২টি)'),
      },
      { label: l('Lifts', 'লিফট'), value: l('2', '২') },
      { label: l('Parking', 'পার্কিং'), value: l('1 per apartment', 'প্রতি অ্যাপার্টমেন্টে ১টি') },
    ],
    amenities: [
      l('Rooftop garden', 'ছাদবাগান'),
      l('Gym', 'জিম'),
      l('Generator backup', 'জেনারেটর ব্যাকআপ'),
      l('2 lifts', '২টি লিফট'),
      l('Community hall', 'কমিউনিটি হল'),
      l('CCTV & reception', 'সিসিটিভি ও রিসেপশন'),
    ].map((text) => ({ text })),
  },
}

/** Third demo project: an upcoming building (export name kept from the old template). */
export const baySuitesDetails = {
  title: l('Pushpo Shapla', 'পুষ্প শাপলা'),
  cardLabel: l('Shapla · Upcoming apartments', 'শাপলা · আসন্ন অ্যাপার্টমেন্ট'),
  projectStatus: 'upcoming',
  location: l('Sector 15, Uttara · near the metro', 'সেক্টর ১৫, উত্তরা · মেট্রোর কাছে'),
  startingPrice: l('৳1.53 Crore', '৳১.৫৩ কোটি'),
  plotSizes: l('1,800 · 2,400 sqft', '১,৮০০ · ২,৪০০ বর্গফুট'),
  plotHandover: l('June 2029', 'জুন ২০২৯'),
  heroBadges: [
    { text: l('Launching price', 'উদ্বোধনী মূল্য') },
    { text: l('Pre-booking open', 'প্রি-বুকিং চলছে') },
    { text: l('Family apartments & duplexes', 'ফ্যামিলি অ্যাপার্টমেন্ট ও ডুপ্লেক্স') },
  ],
  secondSection: {
    title: l(
      'Big family homes, five minutes from the metro.',
      'মেট্রো থেকে পাঁচ মিনিটে বড় পরিবারের বাড়ি।',
    ),
    text: l(
      'A 10-storey building with two large apartments per floor and two duplexes on top. Book now at the launching price and choose your floor first.',
      'প্রতি তলায় দুটি বড় অ্যাপার্টমেন্ট ও উপরে দুটি ডুপ্লেক্সসহ ১০ তলা ভবন। উদ্বোধনী মূল্যে এখনই বুক করুন, আগে পছন্দের তলা বেছে নিন।',
    ),
    facts: [
      { label: l('Floors', 'তলা'), value: l('10 + basement', '১০ + বেসমেন্ট') },
      { label: l('Apartments', 'অ্যাপার্টমেন্ট'), value: l('18 + 2 duplexes', '১৮ + ২ ডুপ্লেক্স') },
      { label: l('To the metro', 'মেট্রো পর্যন্ত'), value: l('5 min walk', 'হেঁটে ৫ মিনিট') },
      { label: l('Parking', 'পার্কিং'), value: l('1–2 per apartment', 'প্রতি অ্যাপার্টমেন্টে ১–২টি') },
    ],
    amenities: [
      l('Rooftop pool', 'ছাদে সুইমিং পুল'),
      l('Gym', 'জিম'),
      l('Community hall', 'কমিউনিটি হল'),
      l('Generator backup', 'জেনারেটর ব্যাকআপ'),
      l('Kids’ play area', 'শিশুদের খেলার জায়গা'),
    ].map((text) => ({ text })),
  },
}
