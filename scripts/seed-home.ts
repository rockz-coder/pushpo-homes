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

export const homePage = (ids: Ids, visitFormId: number | null) => ({
  title: 'Home',
  slug: 'home',
  hero: { type: 'none' },
  meta: {
    title: 'Pushpo Homes — The Art of Living | Flats in Dhaka',
    description:
      'Pushpo Homes Ltd.: RAJUK-approved apartments in Dhaka — ready, under construction and upcoming — with every document, price and construction photo out in the open.',
  },
  layout: [
    {
      blockType: 'geHomeHero',
      image: img('tower'),
      eyebrow: l('Since 2009 · 12 projects handed over', '২০০৯ থেকে · ১২টি প্রকল্প হস্তান্তর'),
      heading: l(
        'Homes built\non *proof*,\nnot promises.',
        'প্রতিশ্রুতি নয়,\n*প্রমাণের* উপর\nগড়া বাড়ি।',
      ),
      text: l(
        'RAJUK-approved apartments across Dhaka — with every land document, price and construction photo out in the open.',
        'ঢাকা জুড়ে রাজউক অনুমোদিত অ্যাপার্টমেন্ট — প্রতিটি জমির কাগজ, দাম ও নির্মাণের ছবি সবার সামনে।',
      ),
      showSearch: false, // owner: search hidden on the home page for now
      locations: [
        ['Bashundhara', 'বসুন্ধরা'],
        ['Purbachal', 'পূর্বাচল'],
        ['Uttara', 'উত্তরা'],
        ['Tejgaon', 'তেজগাঁও'],
        ['Mirpur', 'মিরপুর'],
      ].map(([en, bn]) => ({ label: l(en, bn) })),
      budgets: (
        [
          ['Up to ৳75 Lakh', '৳৭৫ লাখ পর্যন্ত', 7_500_000],
          ['Up to ৳1.5 Crore', '৳১.৫ কোটি পর্যন্ত', 15_000_000],
          ['Up to ৳3 Crore', '৳৩ কোটি পর্যন্ত', 30_000_000],
          ['Up to ৳5 Crore', '৳৫ কোটি পর্যন্ত', 50_000_000],
        ] as [string, string, number][]
      ).map(([en, bn, max]) => ({ label: l(en, bn), max })),
      searchLabel: l('Search', 'খুঁজুন'),
      featured: ids.riviera,
      featuredLabel: l('Now building', 'নির্মাণ চলছে'),
      featuredNote: l('Purbachal · Floor 11 of 18 cast', 'পূর্বাচল · ১৮ তলার ১১ তলা ঢালাই'),
    },
    {
      blockType: 'geSteps',
      style: 'ledger',
      background: 'paper',
      heading: l(
        'Four things you can check before you pay a single taka.',
        'এক টাকা দেওয়ার আগেই যে চারটি জিনিস যাচাই করতে পারবেন।',
      ),
      link: {
        label: l('How we verify every project →', 'আমরা কীভাবে প্রতিটি প্রকল্প যাচাই করি →'),
        url: '/about',
      },
      steps: pairs([
        [
          'RAJUK-approved designs',
          'রাজউক অনুমোদিত নকশা',
          'The approval number and sanctioned drawings sit on every project page — not just “approved”.',
          'অনুমোদন নম্বর ও অনুমোদিত নকশা প্রতিটি প্রকল্পের পাতায় — শুধু “অনুমোদিত” লেখা নয়।',
        ],
        [
          'Clear land documents',
          'পরিষ্কার জমির কাগজ',
          'CS, SA, RS and BS khatian, mutation and 25-year title chain — shared with your lawyer before booking.',
          'সিএস, এসএ, আরএস ও বিএস খতিয়ান, নামজারি ও ২৫ বছরের মালিকানা — বুকিংয়ের আগে আপনার আইনজীবীর কাছে।',
        ],
        [
          'On-time handover',
          'সময়মতো হস্তান্তর',
          '11 of our 12 projects handed over on or before the contract date. The twelfth paid rent compensation.',
          '১২টির মধ্যে ১১টি প্রকল্প চুক্তির তারিখে বা আগে হস্তান্তর। বাকিটিতে ভাড়ার ক্ষতিপূরণ দেওয়া হয়েছে।',
        ],
        [
          'After-sales that answers',
          'যে সেবা ফোন ধরে',
          'Two-year structural and fittings warranty, with a named service engineer for each building.',
          'দুই বছরের কাঠামো ও ফিটিংস ওয়ারেন্টি, প্রতিটি ভবনে নির্দিষ্ট সার্ভিস ইঞ্জিনিয়ার।',
        ],
      ]),
    },
    {
      blockType: 'geProjects',
      eyebrow: l('Flagship projects', 'প্রধান প্রকল্পসমূহ'),
      heading: l('Addresses across Dhaka and beyond', 'ঢাকা ও তার বাইরে আমাদের ঠিকানা'),
      link: { label: l('All properties →', 'সব প্রপার্টি →'), url: '/projects' },
      count: 5,
      showTypeFilter: true,
    },
    {
      blockType: 'geImageText',
      image: img('interior'),
      image2: img('family'),
      badgeValue: l('40%', '৪০%'),
      badgeText: l(
        'of every site kept as open, planted ground',
        'প্রতিটি সাইটের জায়গা খোলা ও সবুজ রাখা হয়',
      ),
      imagePosition: 'left',
      eyebrow: l('Who we are', 'আমরা কারা'),
      heading: l('More than buildings. We build neighbourhoods.', 'শুধু ভবন নয়। আমরা গড়ি প্রতিবেশ।'),
      text: l(
        'Pushpo Homes started in 2009 with one six-storey building in Mirpur. Seventeen years later, 2,500 families live in homes we planned around light, cross-ventilation and the people next door — and most of them came to us through a neighbour.',
        '২০০৯ সালে মিরপুরের একটি ছয়তলা ভবন দিয়ে পুষ্প হোমসের যাত্রা। সতেরো বছর পর ২,৫০০ পরিবার এমন বাড়িতে থাকে যা আলো, বাতাস ও প্রতিবেশীর কথা ভেবে পরিকল্পিত — আর তাদের বেশিরভাগ এসেছেন একজন প্রতিবেশীর মাধ্যমে।',
      ),
      checklist: [
        ['BNBC 2020 earthquake-resistant design', 'বিএনবিসি ২০২০ ভূমিকম্প সহনশীল নকশা'],
        ['Third-party tested steel and concrete', 'তৃতীয় পক্ষের পরীক্ষিত রড ও কংক্রিট'],
        ['Fixed price, written into the deed', 'নির্দিষ্ট দাম, দলিলে লেখা'],
        ['Owners’ association set up at handover', 'হস্তান্তরের সময় মালিক সমিতি গঠন'],
      ].map(([en, bn]) => ({ text: l(en, bn) })),
      link: { label: l('Our story', 'আমাদের গল্প'), url: '/about' },
    },
    {
      blockType: 'geStats',
      style: 'big',
      items: [
        ['17', '১৭', '', 'Years building in Dhaka', 'বছর ধরে ঢাকায় নির্মাণ'],
        ['12', '১২', '', 'Projects handed over', 'প্রকল্প হস্তান্তর'],
        ['2,500', '২,৫০০', '+', 'Families living in a Pushpo Homes home', 'পরিবার পুষ্প হোমসের বাড়িতে'],
        ['3.1', '৩.১', 'M', 'Square feet delivered', 'বর্গফুট হস্তান্তর'],
      ].map(([v, vb, s, t, tb]) => ({ value: l(v, vb), suffix: l(s, s), label: l(t, tb) })),
    },
    {
      blockType: 'geBento',
      heading: l('Everything you need, a lift ride away.', 'যা দরকার সব, শুধু এক লিফট দূরে।'),
      text: l(
        'Shared spaces are planned with the building, not added later — and handed to the owners’ association with a maintenance fund.',
        'সাধারণ জায়গা ভবনের সাথেই পরিকল্পিত, পরে যোগ করা নয় — রক্ষণাবেক্ষণ তহবিলসহ মালিক সমিতির কাছে হস্তান্তর।',
      ),
      tiles: [
        {
          title: l('Rooftop & lakeside pools', 'ছাদ ও লেকের পাশে সুইমিং পুল'),
          text: l(
            'Heated, lifeguarded, with separate family and ladies’ hours.',
            'গরম পানি, লাইফগার্ড, পরিবার ও নারীদের আলাদা সময়।',
          ),
          size: 'big',
          color: 'navy',
          image: img('towers'),
          icon: 'water',
        },
        {
          title: l('Fitness centre', 'ফিটনেস সেন্টার'),
          text: l(
            'Cardio, free weights and a yoga studio, open 5am – 11pm.',
            'কার্ডিও, ফ্রি ওয়েট ও যোগব্যায়াম কক্ষ, ভোর ৫টা – রাত ১১টা।',
          ),
          size: 'normal',
          color: 'white',
          icon: 'dumbbell',
        },
        {
          title: l('24/7 security', '২৪/৭ নিরাপত্তা'),
          text: l(
            'Trained guards, 120+ CCTV cameras and access-card lifts.',
            'প্রশিক্ষিত গার্ড, ১২০+ সিসিটিভি ক্যামেরা ও কার্ড-লিফট।',
          ),
          size: 'normal',
          color: 'sand',
          icon: 'shield',
        },
        {
          title: l('Landscaped parks', 'সাজানো পার্ক'),
          text: l(
            'A 3-acre central lake park with jogging track.',
            'জগিং ট্র্যাকসহ ৩ একরের কেন্দ্রীয় লেক পার্ক।',
          ),
          size: 'tall',
          color: 'navy',
          image: img('villa'),
          icon: 'tree',
        },
        {
          title: l('Full backup power', 'পূর্ণ ব্যাকআপ বিদ্যুৎ'),
          text: l(
            'Generator for every flat, lift and pump, plus rooftop solar.',
            'প্রতিটি ফ্ল্যাট, লিফট ও পাম্পে জেনারেটর, সাথে ছাদে সোলার।',
          ),
          size: 'normal',
          color: 'navy',
          icon: 'bolt',
        },
        {
          title: l('Covered parking', 'ঢাকা পার্কিং'),
          text: l(
            'One dedicated bay per flat, EV-ready wiring.',
            'প্রতি ফ্ল্যাটে একটি নির্দিষ্ট জায়গা, ইভি-রেডি ওয়্যারিং।',
          ),
          size: 'normal',
          color: 'white',
          icon: 'car',
        },
        {
          title: l('Community hall', 'কমিউনিটি হল'),
          text: l(
            'For milad, wedding holud and AGMs — 250 guests.',
            'মিলাদ, গায়ে হলুদ ও সভার জন্য — ২৫০ জন অতিথি।',
          ),
          size: 'normal',
          color: 'white',
          icon: 'home',
        },
        {
          title: l('Kids’ play zone', 'শিশুদের খেলার জায়গা'),
          text: l(
            'Soft-floored, shaded and in view of the lobby.',
            'নরম মেঝে, ছায়াযুক্ত ও লবি থেকে দেখা যায়।',
          ),
          size: 'normal',
          color: 'white',
          icon: 'child',
        },
      ],
    },
    {
      blockType: 'geMasterPlan',
      property: ids.riviera,
      eyebrow: l('Site plan · Riviera', 'সাইট প্ল্যান · রিভিয়েরা'),
      heading: l(
        'Every flat planned around light and air.',
        'প্রতিটি ফ্ল্যাট আলো-বাতাস ঘিরে পরিকল্পিত।',
      ),
      text: l(
        'Two apartments per floor beside the Purbachal lake, a landscaped garden and covered parking for every family — all on the RAJUK-approved drawings.',
        'পূর্বাচলের লেকের পাশে প্রতি তলায় দুটি অ্যাপার্টমেন্ট, সাজানো বাগান আর প্রতিটি পরিবারের জন্য পার্কিং — সবই রাজউক অনুমোদিত নকশায়।',
      ),
      extraLabel: l('Floors', 'তলা'),
      extraValue: '10',
      buttons: [
        {
          label: l('Explore flats', 'ফ্ল্যাট দেখুন'),
          url: '/projects/pushpo-riviera#plots',
          style: 'solid',
        },
        {
          label: l('See the property', 'প্রপার্টি দেখুন'),
          url: '/projects/pushpo-riviera',
          style: 'outline',
        },
      ],
    },
    {
      blockType: 'geVideo',
      image: img('interior'),
      eyebrow: l('Virtual tour · 4 min', 'ভার্চুয়াল ট্যুর · ৪ মিনিট'),
      heading: l(
        'Walk through your future home before it’s built.',
        'তৈরির আগেই ঘুরে দেখুন আপনার ভবিষ্যৎ বাড়ি।',
      ),
      chips: [
        ['Living', 'বসার ঘর'],
        ['Kitchen', 'রান্নাঘর'],
        ['Master bed', 'মাস্টার বেড'],
        ['Balcony', 'বারান্দা'],
      ].map(([en, bn]) => ({ text: l(en, bn) })),
      link: { label: l('See the show flat', 'শো ফ্ল্যাট দেখুন'), url: '/projects/pushpo-riviera' },
    },
    {
      blockType: 'geTracker',
      eyebrow: l('Live construction tracker', 'নির্মাণের সরাসরি আপডেট'),
      heading: l('See exactly where your home stands.', 'দেখুন আপনার বাড়ি এখন কোন পর্যায়ে।'),
      properties: [ids.riviera], // Pushpo: only the building under construction
      note: l(
        'Site engineer’s report and test certificates are emailed to buyers on the 1st of every month.',
        'প্রতি মাসের ১ তারিখে সাইট ইঞ্জিনিয়ারের রিপোর্ট ও টেস্ট সনদ ক্রেতাদের ইমেইলে পাঠানো হয়।',
      ),
    },
    {
      blockType: 'geEmi',
      eyebrow: l('EMI & payment plan', 'ইএমআই ও কিস্তি'),
      heading: l('Know your monthly number before you visit.', 'আসার আগেই জেনে নিন মাসিক কিস্তি।'),
      price: 11_500_000,
      down: 20,
      years: 15,
      rate: 10,
      note: l(
        'Indicative only. Rates from our partner banks currently range 9.0–11.5% for home loans.',
        'শুধু ধারণার জন্য। অংশীদার ব্যাংকগুলোর গৃহঋণের সুদ এখন ৯.০–১১.৫%।',
      ),
      link: {
        label: l('Get a detailed payment plan', 'বিস্তারিত পেমেন্ট প্ল্যান নিন'),
        url: '#visit',
      },
    },
    {
      blockType: 'geSteps',
      style: 'journey',
      background: 'paper',
      heading: l(
        'From first visit to keys in hand, in four steps.',
        'প্রথম ভিজিট থেকে চাবি হাতে — চার ধাপে।',
      ),
      steps: pairs([
        [
          'Explore & shortlist',
          'দেখুন ও বাছাই করুন',
          'Compare projects, floor plans and real prices online.',
          'অনলাইনে প্রকল্প, ফ্লোর প্ল্যান ও আসল দাম তুলনা করুন।',
        ],
        [
          'Visit & verify',
          'ভিজিট ও যাচাই',
          'Free pickup for site visits. Bring your lawyer — we hand over the full document file.',
          'সাইট ভিজিটে ফ্রি পিকআপ। আইনজীবী সাথে আনুন — পুরো কাগজের ফাইল দেওয়া হয়।',
        ],
        [
          'Book & sign',
          'বুকিং ও স্বাক্ষর',
          'Pay 10% booking money, sign a fixed-price agreement and get a payment schedule.',
          '১০% বুকিং মানি দিন, নির্দিষ্ট দামের চুক্তি করুন ও কিস্তির তালিকা নিন।',
        ],
        [
          'Move in',
          'বাসায় উঠুন',
          'A 140-point handover inspection, registration support and two years of warranty.',
          '১৪০ পয়েন্টের হস্তান্তর পরিদর্শন, রেজিস্ট্রেশনে সহায়তা ও দুই বছরের ওয়ারেন্টি।',
        ],
      ]),
    },
    {
      blockType: 'geFeaturePanel',
      eyebrow: l('NRB desk', 'এনআরবি ডেস্ক'),
      heading: l(
        'Buying from abroad? Your home, without the flight.',
        'বিদেশ থেকে কিনছেন? প্লেনে না চড়েই আপনার বাড়ি।',
      ),
      image: img('family'),
      imagePosition: 'left',
      imageBadge: l('Buyers in 23 countries', '২৩টি দেশে ক্রেতা'),
      features: pairs([
        [
          'Video site visits',
          'ভিডিও সাইট ভিজিট',
          'Live walk-throughs on WhatsApp in your time zone.',
          'আপনার সময় অনুযায়ী হোয়াটসঅ্যাপে লাইভ ঘুরে দেখা।',
        ],
        [
          'Digital documents',
          'ডিজিটাল কাগজপত্র',
          'Review and e-sign the agreement from anywhere.',
          'যেকোনো জায়গা থেকে চুক্তি দেখে ই-স্বাক্ষর করুন।',
        ],
        [
          'Remittance-friendly plans',
          'রেমিট্যান্স-বান্ধব কিস্তি',
          'Instalments timed to your salary cycle, in BDT via banking channels.',
          'বেতনের সময় মিলিয়ে কিস্তি, ব্যাংকিং চ্যানেলে টাকায়।',
        ],
        [
          'Power of attorney help',
          'পাওয়ার অব অ্যাটর্নি সহায়তা',
          'Templates and embassy guidance for registration.',
          'রেজিস্ট্রেশনের জন্য টেমপ্লেট ও দূতাবাস নির্দেশনা।',
        ],
      ]),
      buttons: [
        { label: l('Visit the NRB desk', 'এনআরবি ডেস্কে যান'), url: '/contact', style: 'white' },
        {
          label: l('WhatsApp us', 'হোয়াটসঅ্যাপ করুন'),
          url: 'https://wa.me/8801700000000',
          style: 'green',
        },
      ],
    },
    {
      blockType: 'geCompare',
      eyebrow: l('The Pushpo Homes promise', 'পুষ্প হোমসের প্রতিশ্রুতি'),
      heading: l('What’s in writing, not in the brochure.', 'যা লিখিত, শুধু ব্রোশিউরে নয়।'),
      text: l(
        'Every line on the right is a clause in your sale agreement. Ask any developer for the same.',
        'ডান পাশের প্রতিটি লাইন আপনার বিক্রয় চুক্তির একটি শর্ত। যেকোনো ডেভেলপারের কাছে একই জিনিস চেয়ে দেখুন।',
      ),
      colA: l('Typical market practice', 'বাজারের সাধারণ চর্চা'),
      colB: l('Pushpo Homes', 'পুষ্প হোমস'),
      rows: [
        [
          'Price',
          'দাম',
          'Escalation clauses for materials',
          'উপকরণের দাম বাড়লে দাম বাড়ানোর শর্ত',
          'Fixed at booking, no escalation',
          'বুকিংয়ের সময় নির্দিষ্ট, বাড়বে না',
        ],
        [
          'Delay',
          'দেরি',
          '“Force majeure”, open-ended',
          '“ফোর্স মেজার”, সীমাহীন',
          'Monthly rent paid after 6-month grace',
          '৬ মাস পরে মাসিক ভাড়া দেওয়া হয়',
        ],
        [
          'Documents',
          'কাগজপত্র',
          'Shown after booking',
          'বুকিংয়ের পরে দেখানো হয়',
          'Full title chain before booking',
          'বুকিংয়ের আগেই পূর্ণ মালিকানার কাগজ',
        ],
        [
          'Extra charges',
          'বাড়তি খরচ',
          'Utility and parking added later',
          'ইউটিলিটি ও পার্কিং পরে যোগ হয়',
          'All-inclusive, itemised upfront',
          'সব খরচ শুরুতেই লেখা',
        ],
        [
          'After handover',
          'হস্তান্তরের পরে',
          '6 months, fittings only',
          '৬ মাস, শুধু ফিটিংস',
          '2 years fittings, 10 years structure',
          'ফিটিংসে ২ বছর, কাঠামোতে ১০ বছর',
        ],
      ].map(([a, ab, b, bb, c, cb]) => ({ label: l(a, ab), a: l(b, bb), b: l(c, cb) })),
    },
    {
      blockType: 'geTestimonials',
      heading: l('What our homeowners say', 'আমাদের বাড়ির মালিকেরা যা বলেন'),
      items: [
        [
          'They showed us every land paper before we paid a taka. Two years after moving in, the service engineer still answers on the first ring.',
          'এক টাকা দেওয়ার আগেই তারা জমির সব কাগজ দেখিয়েছে। উঠার দুই বছর পরেও সার্ভিস ইঞ্জিনিয়ার প্রথম রিংয়েই ফোন ধরেন।',
          'Farhana & Rezaul Karim',
          'Bashundhara',
        ],
        [
          'I booked by video call from Canada and watched my tower rise in the monthly photo reports. My parents moved in without me lifting a finger.',
          'কানাডা থেকে ভিডিও কলে বুক করেছি, মাসিক ছবির রিপোর্টে ভবন উঠতে দেখেছি। আমি কিছু না করেই বাবা-মা উঠে গেছেন।',
          'Shahidul Haque',
          'NRB buyer from Toronto · Riviera',
        ],
        [
          'We moved into a ready flat the week we signed. Gas, lifts and generator all worked from day one — no waiting, no surprises.',
          'চুক্তির সপ্তাহেই রেডি ফ্ল্যাটে উঠেছি। গ্যাস, লিফট, জেনারেটর প্রথম দিন থেকেই চালু — কোনো অপেক্ষা, কোনো চমক নেই।',
          'Dr. Nasreen Akter',
          'Green Valley · 1,800 sqft',
        ],
        [
          'The price in the agreement is the price we paid. No “utility charge” surprises at handover — I compared three developers.',
          'চুক্তিতে যে দাম, সেটাই দিয়েছি। হস্তান্তরে কোনো “ইউটিলিটি চার্জের” চমক নেই — তিনটি ডেভেলপার তুলনা করেছি।',
          'Mahbub Islam',
          'Uttara',
        ],
      ].map(([q, qb, n, m]) => ({ quote: l(q, qb), name: l(n, n), meta: l(m, m) })),
    },
    {
      blockType: 'geMarquee',
      items: (
        [
          ['Dhaka Property Awards 2025 — Best Residential Project', true],
          ['REHAB Member [No. 0000]', false],
          ['ISO 9001:2015 Quality Management', false],
          ['Northbridge Bank · Home loan partner', false],
          ['Delta Home Finance · Approved project', false],
          ['Riverline Bank · NRB mortgages', false],
          ['Green Building Council — Silver pre-certification', true],
          ['As featured in Dhaka Business Review', false],
        ] as [string, boolean][]
      ).map(([t, star]) => ({ text: l(t, t), star })),
    },
    {
      blockType: 'geVisitForm',
      form: visitFormId,
      anchor: 'visit',
      eyebrow: l('Schedule a visit', 'ভিজিটের সময় ঠিক করুন'),
      heading: l('See it in person. We’ll pick you up.', 'নিজের চোখে দেখুন। আমরা নিয়ে যাব।'),
      points: pairs([
        [
          'Confirmed within 2 hours',
          '২ ঘণ্টার মধ্যে নিশ্চিত',
          'A relationship manager calls to confirm.',
          'একজন রিলেশনশিপ ম্যানেজার কল করে নিশ্চিত করবেন।',
        ],
        [
          'Free pickup inside Dhaka',
          'ঢাকার ভেতরে ফ্রি পিকআপ',
          'Car from your home to the site and back.',
          'বাসা থেকে সাইটে গাড়িতে আনা-নেওয়া।',
        ],
        [
          'No obligation',
          'কোনো বাধ্যবাধকতা নেই',
          'No booking pressure. Bring family and your lawyer.',
          'বুকিংয়ের চাপ নেই। পরিবার ও আইনজীবী সাথে আনুন।',
        ],
      ]),
      phoneLabel: l('Rather talk now?', 'এখনই কথা বলতে চান?'),
      phone: '+880 1700-000000',
      phoneNote: l('Sat–Thu, 10am–7pm', 'শনি–বৃহস্পতি, সকাল ১০টা–সন্ধ্যা ৭টা'),
      submitLabel: l('Confirm my visit', 'ভিজিট নিশ্চিত করুন'),
      successTitle: l('Visit requested, {name}.', 'ভিজিটের অনুরোধ পেয়েছি, {name}।'),
      successText: l(
        'Your relationship manager will call you within 2 hours to confirm. A WhatsApp confirmation follows.',
        'আপনার রিলেশনশিপ ম্যানেজার ২ ঘণ্টার মধ্যে কল করে নিশ্চিত করবেন। হোয়াটসঅ্যাপেও জানানো হবে।',
      ),
    },
    {
      blockType: 'geNews',
      heading: l('Latest from Pushpo Homes', 'পুষ্প হোমসের সর্বশেষ খবর'),
      link: { label: l('All news →', 'সব খবর →'), url: '/posts' },
      count: 3,
    },
    {
      blockType: 'geAccordion',
      heading: l('Questions buyers ask us first', 'ক্রেতারা প্রথমে যা জিজ্ঞেস করেন'),
      intro: l(
        'Can’t find yours? Ask a relationship manager on the **Contact** page.',
        'আপনার প্রশ্ন পাননি? **যোগাযোগ** পাতায় একজন রিলেশনশিপ ম্যানেজারকে জিজ্ঞেস করুন।',
      ),
      numbered: false,
      openFirst: true,
      background: 'white',
      items: pairs([
        [
          'How do I know the land title is clean?',
          'জমির মালিকানা পরিষ্কার কিনা কীভাবে বুঝব?',
          'Before booking we give you the full document file: CS, SA, RS and BS khatian, mutation records, DCR, the 25-year title chain and the RAJUK approval letter. Your lawyer can verify them at the land office; we’ll arrange copies.',
          'বুকিংয়ের আগে পুরো কাগজের ফাইল দেওয়া হয়: সিএস, এসএ, আরএস ও বিএস খতিয়ান, নামজারি, ডিসিআর, ২৫ বছরের মালিকানা ও রাজউক অনুমোদনপত্র। আপনার আইনজীবী ভূমি অফিসে যাচাই করতে পারবেন।',
        ],
        [
          'What happens if handover is delayed?',
          'হস্তান্তরে দেরি হলে কী হবে?',
          'After a 6-month grace period, we pay monthly rent compensation at the rate written in your agreement until keys are handed over.',
          '৬ মাসের পর থেকে চাবি হস্তান্তর পর্যন্ত চুক্তিতে লেখা হারে মাসিক ভাড়ার ক্ষতিপূরণ দেওয়া হয়।',
        ],
        [
          'Are there hidden charges at handover?',
          'হস্তান্তরের সময় কি গোপন খরচ আছে?',
          'No. Utility connections, parking and common-area costs are itemised in the price sheet. Only government registration fees and stamp duty are paid separately, and we show you the estimate upfront.',
          'না। ইউটিলিটি, পার্কিং ও সাধারণ জায়গার খরচ প্রাইস শিটে লেখা। শুধু সরকারি রেজিস্ট্রেশন ফি ও স্ট্যাম্প ডিউটি আলাদা, যার হিসাব শুরুতেই দেখানো হয়।',
        ],
        [
          'Can I buy from abroad as an NRB?',
          'প্রবাসী হিসেবে কি বিদেশ থেকে কিনতে পারব?',
          'Yes. Book by video call, sign digitally, pay through banking channels and appoint a family member by power of attorney for registration.',
          'হ্যাঁ। ভিডিও কলে বুক করুন, ডিজিটালি স্বাক্ষর করুন, ব্যাংকিং চ্যানেলে টাকা দিন ও রেজিস্ট্রেশনের জন্য পাওয়ার অব অ্যাটর্নি দিন।',
        ],
        [
          'Which banks give loans for your projects?',
          'কোন ব্যাংক আপনাদের প্রকল্পে ঋণ দেয়?',
          'Our projects are pre-approved with several partner banks and housing finance companies, so loan processing is faster. We share the current list and rates when you enquire.',
          'আমাদের প্রকল্পগুলো কয়েকটি অংশীদার ব্যাংক ও গৃহঋণ প্রতিষ্ঠানে আগেই অনুমোদিত, তাই ঋণ দ্রুত হয়। যোগাযোগ করলে তালিকা ও সুদের হার জানানো হয়।',
        ],
      ]),
    },
    {
      blockType: 'geCtaBand',
      style: 'banner',
      image: img('tower'),
      heading: l('Ready to find your *home*?', 'আপনার *বাড়ি* খুঁজতে প্রস্তুত?'),
      text: l(
        'Talk to a relationship manager today. No pressure, just honest answers.',
        'আজই একজন রিলেশনশিপ ম্যানেজারের সাথে কথা বলুন। কোনো চাপ নেই, শুধু সৎ উত্তর।',
      ),
      links: [
        { label: l('Book a site visit', 'সাইট ভিজিট বুক করুন'), url: '#visit', style: 'gold' },
        {
          label: l('Call +880 1700-000000', 'কল করুন +৮৮০ ১৭০০-০০০০০০'),
          url: 'tel:+8801700000000',
          style: 'outline',
        },
      ],
    },
  ],
})
