/**
 * Goldeneye: demo Home page (slug "home" = the website's "/") made of the reusable page
 * blocks, plus the "Site visit request" form. Text from the 01 · Home design.
 */
import { img, l } from './seed-data'

type Ids = { greenValley: number; riviera: number; bay: number }

export const VISIT_FORM_TITLE = 'Site visit request'

/** Enquiry form of the home page ("Book a site visit"): staff call the visitor back. */
export const visitForm = {
  title: VISIT_FORM_TITLE,
  submitButtonLabel: 'Confirm my visit',
  confirmation: 'Thank you — we will call you within 2 hours to confirm.',
  fields: [
    { blockType: 'text', name: 'name', label: 'Full name', required: true, width: 50 },
    { blockType: 'text', name: 'phone', label: 'Phone', required: true, width: 50 },
    { blockType: 'email', name: 'email', label: 'Email (optional)', required: false, width: 50 },
    { blockType: 'text', name: 'property', label: 'Project', required: false, width: 50 },
    {
      blockType: 'select',
      name: 'visitType',
      label: 'Visit type',
      required: false,
      width: 100,
      options: [
        { label: 'On-site visit (Free pickup in Dhaka)', value: 'On-site visit' },
        { label: 'Video tour (Live on WhatsApp)', value: 'Video tour' },
      ],
    },
    { blockType: 'text', name: 'date', label: 'Date', required: false, width: 100 },
    {
      blockType: 'select',
      name: 'time',
      label: 'Time',
      required: false,
      width: 100,
      options: ['10:00 am', '11:30 am', '2:00 pm', '3:30 pm', '5:00 pm'].map((t) => ({
        label: t,
        value: t,
      })),
    },
    {
      blockType: 'checkbox',
      name: 'consent',
      label: 'I agree to be contacted by Pushpo Homes about this visit by phone or WhatsApp.',
      required: true,
      defaultValue: false,
      width: 100,
    },
  ],
}

const pairs = (rows: string[][]) =>
  rows.map(([t, tb, x, xb]) => ({ title: l(t, tb), text: l(x, xb) }))

export const homePage = (ids: Ids, _visitFormId: number | null) => ({
  title: 'Home',
  slug: 'home',
  hero: { type: 'none' },
  meta: {
    title: 'Pushpo Homes — The Art of Living | Flats in Dhaka',
    description:
      'Pushpo Homes Ltd.: RAJUK-approved apartments in Dhaka — ready, under construction and upcoming — with every document, price and construction photo out in the open.',
  },
  // Pushpo (Phase 2): same order as the approved "wine + red" home design
  layout: [
    {
      blockType: 'geHomeHero',
      image: img('tower'),
      eyebrow: l('Apartments in Dhaka · since 2009', 'ঢাকায় অ্যাপার্টমেন্ট · ২০০৯ থেকে'),
      heading: l('Home, and the *art* of living in it.', 'বাড়ি, আর তাতে বাঁচার *শিল্প*।'),
      text: l(
        'RAJUK-approved apartments in Bashundhara, Purbachal and Uttara — ready to move in, under construction and launching soon. Every price and paper out in the open.',
        'বসুন্ধরা, পূর্বাচল ও উত্তরায় রাজউক অনুমোদিত অ্যাপার্টমেন্ট — রেডি, নির্মাণাধীন ও শিগগিরই আসছে। প্রতিটি দাম ও কাগজ সবার সামনে।',
      ),
      buttons: [
        { label: l('See our projects', 'আমাদের প্রকল্প দেখুন'), url: '/projects', style: 'gold' },
        {
          label: l('Ready flats', 'রেডি ফ্ল্যাট'),
          url: '/projects?status=ready',
          style: 'outline',
        },
      ],
      showSearch: false, // owner: search hidden on the home page for now
      locations: [
        ['Bashundhara', 'বসুন্ধরা'],
        ['Purbachal', 'পূর্বাচল'],
        ['Uttara', 'উত্তরা'],
      ].map(([en, bn]) => ({ label: l(en, bn) })),
      budgets: (
        [
          ['Up to ৳1 Crore', '৳১ কোটি পর্যন্ত', 10_000_000],
          ['Up to ৳1.5 Crore', '৳১.৫ কোটি পর্যন্ত', 15_000_000],
          ['Up to ৳2.5 Crore', '৳২.৫ কোটি পর্যন্ত', 25_000_000],
        ] as [string, string, number][]
      ).map(([en, bn, max]) => ({ label: l(en, bn), max })),
      searchLabel: l('Search', 'খুঁজুন'),
      featured: ids.riviera,
      featuredLabel: l('Now building', 'নির্মাণ চলছে'),
      featuredNote: l('Purbachal · lakeside apartments', 'পূর্বাচল · লেকের পাশে অ্যাপার্টমেন্ট'),
    },
    {
      blockType: 'geStats',
      style: 'dark',
      items: [
        ['17', '১৭', '', 'Years building in Dhaka', 'বছর ধরে ঢাকায় নির্মাণ'],
        ['12', '১২', '', 'Projects handed over', 'প্রকল্প হস্তান্তর'],
        ['2,500', '২,৫০০', '+', 'Families at home', 'পরিবার বাড়িতে'],
        ['3.1', '৩.১', 'M', 'Square feet delivered', 'বর্গফুট হস্তান্তর'],
        ['100', '১০০', '%', 'RAJUK-approved buildings', 'রাজউক অনুমোদিত ভবন'],
      ].map(([v, vb, s, t, tb]) => ({ value: l(v, vb), suffix: l(s, s), label: l(t, tb) })),
    },
    {
      blockType: 'geProjects',
      eyebrow: l('Our projects', 'আমাদের প্রকল্প'),
      heading: l('Three ways to come *home*.', 'বাড়ি ফেরার *তিনটি* পথ।'),
      link: { label: l('See all projects', 'সব প্রকল্প দেখুন'), url: '/projects' },
      properties: [ids.greenValley, ids.riviera, ids.bay], // the three main projects
      count: 6,
      showTypeFilter: false,
    },
    {
      blockType: 'geEmi',
      eyebrow: l('EMI & payment plan', 'ইএমআই ও কিস্তি'),
      heading: l('Know your *monthly* number first.', 'আগেই জেনে নিন *মাসিক* কিস্তি।'),
      text: l(
        'Move the slider to your budget and see the down payment and the monthly instalment — before you call anyone.',
        'বাজেট অনুযায়ী স্লাইডার সরান, দেখুন ডাউন পেমেন্ট ও মাসিক কিস্তি — কাউকে ফোন করার আগেই।',
      ),
      points: [
        ['10% booking, 20% down payment', '১০% বুকিং, ২০% ডাউন পেমেন্ট'],
        ['Up to 48 months interest-free from us', 'আমাদের কাছে ৪৮ মাস পর্যন্ত সুদমুক্ত'],
        ['Home loans from partner banks up to 20 years', 'অংশীদার ব্যাংকে ২০ বছর পর্যন্ত গৃহঋণ'],
        ['Fixed price, written into the deed', 'নির্দিষ্ট দাম, দলিলে লেখা'],
      ].map(([en, bn]) => ({ text: l(en, bn) })),
      price: 12_000_000,
      down: 20,
      years: 15,
      rate: 10,
      note: l(
        'Indicative only. Partner bank home-loan rates are now 9.0–11.5%.',
        'শুধু ধারণার জন্য। অংশীদার ব্যাংকের গৃহঋণের সুদ এখন ৯.০–১১.৫%।',
      ),
      link: {
        label: l('Send me a price sheet', 'আমাকে প্রাইস শিট পাঠান'),
        url: '/contact',
      },
    },
    {
      blockType: 'geFlatSizes',
      eyebrow: l('Flat sizes', 'ফ্ল্যাটের মাপ'),
      heading: l('Choose the size of your *life*.', 'বেছে নিন আপনার *জীবনের* মাপ।'),
      text: l(
        'From a first family home to a duplex with its own roof terrace. Every size has cross-ventilation and a south-facing living room.',
        'প্রথম পারিবারিক বাড়ি থেকে নিজস্ব ছাদ-বারান্দাসহ ডুপ্লেক্স। প্রতিটি মাপে আড়াআড়ি বাতাস আর দক্ষিণমুখী বসার ঘর।',
      ),
      sizes: (
        [
          ['1,200', 'First family home', 'প্রথম পারিবারিক বাড়ি', '1', 3, 3, '৳96L', false],
          ['1,500', 'Most chosen', 'সবচেয়ে পছন্দের', '2', 3, 4, '৳1.2Cr', true],
          ['1,800', 'Room for parents', 'বাবা-মায়ের জন্যও জায়গা', '3', 4, 4, '৳1.53Cr', false],
          ['2,400', 'Duplex · roof terrace', 'ডুপ্লেক্স · ছাদ-বারান্দা', '4', 4, 5, '৳2.28Cr', false],
        ] as [string, string, string, string, number, number, string, boolean][]
      ).map(([size, tag, tagBn, plan, beds, baths, price, highlight]) => ({
        size,
        unit: l('sqft', 'বর্গফুট'),
        tag: l(tag, tagBn),
        plan,
        beds,
        baths,
        price,
        highlight,
        url: '/projects',
      })),
      perks: [
        ['Own parking with every flat', 'প্রতিটি ফ্ল্যাটে নিজস্ব পার্কিং'],
        ['Generator for every flat & lift', 'প্রতিটি ফ্ল্যাট ও লিফটে জেনারেটর'],
        ['Rooftop garden', 'ছাদবাগান'],
        ['Owners’ association at handover', 'হস্তান্তরে মালিক সমিতি'],
      ].map(([en, bn]) => ({ text: l(en, bn) })),
    },
    {
      blockType: 'geSteps',
      style: 'promise',
      background: 'white',
      image: img('family'),
      badgeValue: l('11 of 12', '১২টির ১১টি'),
      badgeText: l('projects handed over on time', 'প্রকল্প সময়মতো হস্তান্তর'),
      eyebrow: l('The Pushpo promise', 'পুষ্পের প্রতিশ্রুতি'),
      heading: l(
        'Four things you can check *before* you pay.',
        'টাকা দেওয়ার *আগেই* যে চারটি জিনিস যাচাই করবেন।',
      ),
      steps: pairs([
        [
          'RAJUK-approved designs',
          'রাজউক অনুমোদিত নকশা',
          'The approval number and the sanctioned drawings are on every project page.',
          'অনুমোদন নম্বর ও অনুমোদিত নকশা প্রতিটি প্রকল্পের পাতায়।',
        ],
        [
          'Clear land documents',
          'পরিষ্কার জমির কাগজ',
          'Khatian, mutation and the 25-year title chain — shared with your lawyer before booking.',
          'খতিয়ান, নামজারি ও ২৫ বছরের মালিকানা — বুকিংয়ের আগে আপনার আইনজীবীর কাছে।',
        ],
        [
          'On-time handover',
          'সময়মতো হস্তান্তর',
          'A written date, a 6-month grace period, then monthly rent compensation.',
          'লিখিত তারিখ, ৬ মাস বাড়তি সময়, তারপর মাসিক ভাড়ার ক্ষতিপূরণ।',
        ],
        [
          'After-sales that answers',
          'যে সেবা ফোন ধরে',
          '2 years on fittings, 10 years on structure, a named service engineer.',
          'ফিটিংসে ২ বছর, কাঠামোতে ১০ বছর, নির্দিষ্ট সার্ভিস ইঞ্জিনিয়ার।',
        ],
      ]),
    },
    {
      blockType: 'geTracker',
      style: 'strip',
      eyebrow: l('Live construction tracker', 'নির্মাণের সরাসরি আপডেট'),
      heading: l('Made for *family* evenings.', '*পরিবারের* সন্ধ্যার জন্য তৈরি।'),
      text: l(
        'Bright living rooms, wide balconies and kitchens you can talk across. Visit a show flat any day of the week.',
        'আলো-ভরা বসার ঘর, চওড়া বারান্দা আর খোলা রান্নাঘর। সপ্তাহের যেকোনো দিন শো ফ্ল্যাট দেখে যান।',
      ),
      properties: [ids.riviera], // Pushpo: only the building under construction
      photos: (
        [
          ['living', 'Living room', 'বসার ঘর'],
          ['showflat', 'Show flat', 'শো ফ্ল্যাট'],
          ['villa', 'Evening at the entrance', 'সন্ধ্যায় প্রবেশপথ'],
          ['towers', 'Rooftop garden', 'ছাদবাগান'],
        ] as ['living' | 'showflat' | 'villa' | 'towers', string, string][]
      ).map(([key, en, bn]) => ({ image: img(key), caption: l(en, bn) })),
      quote: l(
        'I booked from Toronto and watched my building rise in the monthly photo reports.',
        'টরন্টো থেকে বুক করেছি, মাসিক ছবির রিপোর্টে আমার ভবন উঠতে দেখেছি।',
      ),
      quoteBy: l('Shahidul Haque · Riviera owner', 'শহিদুল হক · রিভিয়েরার মালিক'),
    },
    {
      blockType: 'geCtaBand',
      style: 'banner',
      image: img('interior'),
      eyebrow: l('Come and see it', 'এসে দেখে যান'),
      heading: l('Walk through a show flat *this week*.', 'এই *সপ্তাহেই* শো ফ্ল্যাট ঘুরে দেখুন।'),
      text: l(
        'Pick a day, we pick you up. See the flat, the papers and the price sheet — no pressure, no payment.',
        'দিন বেছে নিন, আমরা নিয়ে যাব। ফ্ল্যাট, কাগজ ও প্রাইস শিট দেখুন — কোনো চাপ নেই, কোনো টাকা নেই।',
      ),
      links: [
        { label: l('Book a site visit', 'সাইট ভিজিট বুক করুন'), url: '/book-a-visit', style: 'gold' },
        {
          label: l('Call +880 1700-000000', 'কল করুন +৮৮০ ১৭০০-০০০০০০'),
          url: 'tel:+8801700000000',
          style: 'outline',
        },
      ],
    },
  ],
})
