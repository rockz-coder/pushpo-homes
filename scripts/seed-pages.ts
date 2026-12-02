/**
 * Goldeneye: demo About and Contact pages (Pages collection), built only from the
 * reusable "ge…" page blocks. Text from the 04 · About and 05 · Contact designs.
 */
import { img, l } from './seed-data'

export const CONTACT_FORM_TITLE = 'Contact message'

type Ids = { greenValley: number; riviera: number; bay: number }

export const aboutPage = (ids: Ids) => ({
  title: 'About us',
  slug: 'about',
  hero: { type: 'none' },
  meta: {
    title: 'About us',
    description:
      'Seventeen years of RAJUK-approved apartments in Dhaka. Our story, values, team and portfolio.',
  },
  layout: [
    {
      blockType: 'geHero',
      breadcrumb: l('About', 'আমাদের কথা'),
      heading: l(
        'Seventeen years\nearning one word:\n*trust.*',
        'সতেরো বছর ধরে\nএকটি শব্দ অর্জন:\n*আস্থা।*',
      ),
      text: l(
        'Pushpo Homes is a Dhaka real estate company building RAJUK-approved apartments — The Art of Living. We’re a REHAB member, and we put every land document, price and site photo where buyers can see it.',
        'পুষ্প হোমস ঢাকার একটি রিয়েল এস্টেট কোম্পানি — রাজউক অনুমোদিত অ্যাপার্টমেন্ট তৈরি করে। আমরা রিহ্যাবের সদস্য, আর প্রতিটি জমির কাগজ, দাম ও সাইটের ছবি ক্রেতার চোখের সামনে রাখি।',
      ),
      image: img('tower'),
      sideImage: img('interior'),
    },
    {
      blockType: 'geTimeline',
      eyebrow: l('Our story', 'আমাদের গল্প'),
      heading: l(
        'From one building in Mirpur to five addresses across Dhaka.',
        'মিরপুরের একটি ভবন থেকে ঢাকা জুড়ে পাঁচটি ঠিকানা।',
      ),
      items: [
        {
          year: l('2009', '২০০৯'),
          title: l('Founded with one building', 'একটি ভবন দিয়ে যাত্রা শুরু'),
          text: l(
            'Pushpo Tower, a six-storey building in Mirpur 10, handed over 2 months early to 10 families.',
            'মিরপুর ১০-এ ছয়তলা পুষ্প টাওয়ার — ১০টি পরিবারকে ২ মাস আগেই হস্তান্তর।',
          ),
        },
        {
          year: l('2013', '২০১৩'),
          title: l('First RAJUK-approved high-rise', 'প্রথম রাজউক অনুমোদিত বহুতল'),
          text: l(
            'A 10-storey residence in Mohammadpur: our first project with lifts, generator and a rooftop garden.',
            'মোহাম্মদপুরে ১০ তলা আবাসন: লিফট, জেনারেটর ও ছাদবাগানসহ আমাদের প্রথম প্রকল্প।',
          ),
        },
        {
          year: l('2017', '২০১৭'),
          title: l('Joined REHAB, ISO process begins', 'রিহ্যাব সদস্যপদ, আইএসও প্রক্রিয়া শুরু'),
          text: l(
            'We wrote our handover checklist and began publishing land documents to buyers before booking.',
            'হস্তান্তর চেকলিস্ট তৈরি করি এবং বুকিংয়ের আগেই ক্রেতাদের জমির কাগজ দেখানো শুরু করি।',
          ),
        },
        {
          year: l('2020', '২০২০'),
          title: l('1,000 families', '১,০০০ পরিবার'),
          text: l(
            'Despite pandemic shutdowns, every project kept paying workers and none missed a handover by more than 6 weeks.',
            'মহামারির মধ্যেও প্রতিটি প্রকল্পে শ্রমিকদের বেতন চালু ছিল, কোনো হস্তান্তর ৬ সপ্তাহের বেশি দেরি হয়নি।',
          ),
        },
        {
          year: l('2024', '২০২৪'),
          title: l('Green Valley completed', 'গ্রিন ভ্যালি সম্পন্ন'),
          text: l(
            'Our biggest building yet: 33 family apartments in Bashundhara, finished with a garden at the door.',
            'আমাদের এখন পর্যন্ত সবচেয়ে বড় ভবন: বসুন্ধরায় ৩৩টি পারিবারিক অ্যাপার্টমেন্ট, দরজার সামনে বাগানসহ।',
          ),
        },
        {
          year: l('2026', '২০২৬'),
          title: l('Pushpo Heights handed over', 'পুষ্প হাইটস হস্তান্তর'),
          text: l(
            'Our 12th project and 2,500th family. Riviera and Orchid rising, Horizon in design.',
            'আমাদের ১২তম প্রকল্প ও ২,৫০০তম পরিবার। রিভিয়েরা ও অর্কিড নির্মাণাধীন, হরাইজন নকশায়।',
          ),
        },
      ],
    },
    {
      blockType: 'geCards',
      cards: [
        {
          label: l('Vision', 'ভিশন'),
          style: 'sand',
          text: l(
            'A Dhaka where buying a home is the safest decision a family makes.',
            'এমন এক ঢাকা, যেখানে বাড়ি কেনা একটি পরিবারের সবচেয়ে নিরাপদ সিদ্ধান্ত।',
          ),
        },
        {
          label: l('Mission', 'মিশন'),
          style: 'white',
          text: l(
            'Build well-planned, legally clean homes — and stand behind them long after handover.',
            'সুপরিকল্পিত, আইনগতভাবে পরিষ্কার বাড়ি বানানো — এবং হস্তান্তরের পরেও পাশে থাকা।',
          ),
        },
      ],
    },
    {
      blockType: 'geAccordion',
      heading: l('What we hold to', 'যা আমরা মেনে চলি'),
      numbered: true,
      openFirst: true,
      background: 'paper',
      items: [
        {
          title: l('Show the paper', 'কাগজ দেখান'),
          text: l(
            'If a buyer can’t verify it, we don’t say it. Documents first, sales talk second.',
            'ক্রেতা যাচাই করতে না পারলে আমরা তা বলি না। আগে কাগজ, পরে বিক্রির কথা।',
          ),
        },
        {
          title: l('Price is a promise', 'দাম একটি প্রতিশ্রুতি'),
          text: l(
            'The number on the agreement is the number you pay. No escalation clauses.',
            'চুক্তিতে যে দাম, আপনি সেটাই দেবেন। কোনো দাম বাড়ানোর শর্ত নেই।',
          ),
        },
        {
          title: l('Build for 50 years', '৫০ বছরের জন্য নির্মাণ'),
          text: l(
            'We spec for the building’s whole life, not for the handover photo.',
            'আমরা ভবনের পুরো জীবনের জন্য পরিকল্পনা করি, শুধু হস্তান্তরের ছবির জন্য নয়।',
          ),
        },
        {
          title: l('Answer the phone', 'ফোন ধরুন'),
          text: l(
            'Every buyer has a named relationship manager and a named service engineer.',
            'প্রত্যেক ক্রেতার জন্য নির্দিষ্ট রিলেশনশিপ ম্যানেজার ও সার্ভিস ইঞ্জিনিয়ার।',
          ),
        },
        {
          title: l('Leave the area better', 'এলাকাকে আরও ভালো রেখে যান'),
          text: l(
            'Open space, trees and safe sites — for neighbours as much as owners.',
            'খোলা জায়গা, গাছ ও নিরাপদ সাইট — মালিকদের মতোই প্রতিবেশীদের জন্যও।',
          ),
        },
      ],
    },
    {
      blockType: 'geStats',
      style: 'light',
      items: [
        { value: l('17', '১৭'), suffix: l('', ''), label: l('years in Dhaka', 'বছর ঢাকায়') },
        {
          value: l('12', '১২'),
          suffix: l('', ''),
          label: l('projects handed over', 'প্রকল্প হস্তান্তর'),
        },
        {
          value: l('2,500', '২,৫০০'),
          suffix: l('+', '+'),
          label: l('families housed', 'পরিবারের আবাস'),
        },
        {
          value: l('3.1', '৩.১'),
          suffix: l('M', 'মি.'),
          label: l('sq ft delivered', 'বর্গফুট হস্তান্তর'),
        },
        {
          value: l('0', '০'),
          suffix: l('', ''),
          label: l('title disputes, ever', 'মালিকানা বিরোধ, কখনো নয়'),
        },
      ],
    },
    {
      blockType: 'geTeam',
      eyebrow: l('Leadership', 'নেতৃত্ব'),
      leader: {
        name: l('Engr. Rafiqul Hasan', 'প্রকৌ. রফিকুল হাসান'),
        role: l(
          'Founder & Chairman · B.Sc. Civil Engineering, BUET',
          'প্রতিষ্ঠাতা ও চেয়ারম্যান · বিএসসি সিভিল ইঞ্জিনিয়ারিং, বুয়েট',
        ),
        quote: l(
          'A building outlives the person who sells it. We build as if we’ll be living next door.',
          'একটি ভবন তার বিক্রেতার চেয়ে বেশি দিন টেকে। আমরা এমনভাবে বানাই যেন পাশের বাসায় আমরাই থাকব।',
        ),
        text: l(
          'When I started Pushpo Homes, most buyers I met had one story in common: a relative who paid for a flat and waited years for it, or a building whose land turned out to have three owners. We decided the only way to be different was to be checkable. Every document open, every price written, every month photographed.',
          'পুষ্প হোমস শুরুর সময় বেশিরভাগ ক্রেতার একই গল্প ছিল: কোনো আত্মীয় ফ্ল্যাটের টাকা দিয়ে বছরের পর বছর অপেক্ষা করেছেন, অথবা ভবনের জমির তিনজন মালিক বেরিয়েছে। আমরা ঠিক করলাম আলাদা হওয়ার একমাত্র উপায় — যাচাইযোগ্য হওয়া। প্রতিটি কাগজ খোলা, প্রতিটি দাম লিখিত, প্রতি মাসের ছবি তোলা।',
        ),
        signature: true,
      },
      members: [
        [
          'Nusrat Jahan Chowdhury',
          'নুসরাত জাহান চৌধুরী',
          'Managing Director',
          'ব্যবস্থাপনা পরিচালক',
          'MBA, IBA Dhaka. Joined 2011; leads sales, finance and the NRB desk.',
          'এমবিএ, আইবিএ ঢাকা। ২০১১ থেকে; বিক্রয়, অর্থ ও এনআরবি ডেস্কের দায়িত্বে।',
        ],
        [
          'Ar. Tanvir Ahmed',
          'স্থপতি তানভীর আহমেদ',
          'Head of Design',
          'ডিজাইন প্রধান',
          'Architect, BUET. 15 years designing for light and cross-ventilation.',
          'স্থপতি, বুয়েট। ১৫ বছর ধরে আলো-বাতাসের নকশা করছেন।',
        ],
        [
          'Engr. Shamim Kabir',
          'প্রকৌ. শামীম কবির',
          'Director, Construction',
          'পরিচালক, নির্মাণ',
          'Structural engineer. Runs QA labs on every site since 2014.',
          'স্ট্রাকচারাল ইঞ্জিনিয়ার। ২০১৪ থেকে প্রতিটি সাইটে কিউএ ল্যাব চালান।',
        ],
        [
          'Adv. Farzana Islam',
          'অ্যাড. ফারজানা ইসলাম',
          'Head of Legal',
          'আইন বিভাগের প্রধান',
          'Supreme Court advocate. Owns title verification for every project.',
          'সুপ্রিম কোর্টের আইনজীবী। প্রতিটি প্রকল্পের মালিকানা যাচাইয়ের দায়িত্বে।',
        ],
        [
          'Mahmudur Rahman',
          'মাহমুদুর রহমান',
          'Head of After-Sales',
          'বিক্রয়-পরবর্তী সেবা প্রধান',
          'Leads the service team that answers 94% of tickets in 48 hours.',
          '৯৪% অনুরোধ ৪৮ ঘণ্টায় সমাধান করা সার্ভিস টিমের প্রধান।',
        ],
        [
          'Ayesha Siddiqua',
          'আয়েশা সিদ্দিকা',
          'Head of NRB Relations',
          'এনআরবি রিলেশনস প্রধান',
          'Former banker; has guided buyers from 23 countries through purchase.',
          'সাবেক ব্যাংকার; ২৩টি দেশের ক্রেতাকে কেনাকাটায় সহায়তা করেছেন।',
        ],
      ].map(([n, nb, r, rb, b, bb]) => ({ name: l(n, nb), role: l(r, rb), bio: l(b, bb) })),
    },
    {
      blockType: 'geSteps',
      heading: l('How we build, from land to keys', 'জমি থেকে চাবি — আমরা যেভাবে বানাই'),
      text: l(
        'Six gates. A project doesn’t move to the next one until it passes the last.',
        'ছয়টি ধাপ। আগের ধাপ পার না হলে প্রকল্প পরের ধাপে যায় না।',
      ),
      style: 'line',
      background: 'grey',
      steps: [
        [
          'Land acquisition',
          'জমি অধিগ্রহণ',
          'Only land with a single owner line and no pending cases.',
          'শুধু একক মালিকানার, মামলামুক্ত জমি।',
        ],
        [
          'Legal verification',
          'আইনি যাচাই',
          'An outside law firm audits 25 years of title.',
          'বাইরের ল ফার্ম ২৫ বছরের মালিকানা যাচাই করে।',
        ],
        [
          'Design & approval',
          'নকশা ও অনুমোদন',
          'BNBC-compliant design, RAJUK approval before launch.',
          'বিএনবিসি মেনে নকশা, চালুর আগে রাজউক অনুমোদন।',
        ],
        [
          'Construction QA',
          'নির্মাণ মান নিয়ন্ত্রণ',
          'Lab tests on every concrete pour and steel batch.',
          'প্রতিটি ঢালাই ও স্টিলের ব্যাচে ল্যাব টেস্ট।',
        ],
        [
          'Handover',
          'হস্তান্তর',
          '140-point inspection, walked with the owner.',
          'মালিকের সাথে ১৪০ পয়েন্টের পরিদর্শন।',
        ],
        [
          'After-sales',
          'বিক্রয়-পরবর্তী সেবা',
          'Named engineer, 2-year fittings, 10-year structure.',
          'নির্দিষ্ট ইঞ্জিনিয়ার, ফিটিংসে ২ বছর, কাঠামোতে ১০ বছর।',
        ],
      ].map(([t, tb, x, xb]) => ({ title: l(t, tb), text: l(x, xb) })),
    },
    {
      blockType: 'geFeaturePanel',
      eyebrow: l('Quality & safety', 'মান ও নিরাপত্তা'),
      heading: l(
        'Engineered for Dhaka’s ground, not a brochure.',
        'ঢাকার মাটির জন্য প্রকৌশল, ব্রোশিউরের জন্য নয়।',
      ),
      image: img('towers'),
      imagePosition: 'right',
      rows: [
        ['Seismic design', 'ভূমিকম্প সহনশীল নকশা', 'BNBC 2020, Zone 2', 'বিএনবিসি ২০২০, জোন ২'],
        ['Reinforcement steel', 'রড', '500W grade, mill-certified', '৫০০W গ্রেড, মিল সার্টিফায়েড'],
        [
          'Concrete',
          'কংক্রিট',
          'Ready-mix, cylinder-tested each pour',
          'রেডি-মিক্স, প্রতি ঢালাইয়ে সিলিন্ডার টেস্ট',
        ],
        [
          'Fire safety',
          'অগ্নি নিরাপত্তা',
          'Fire stairs, sprinklers, FSCD plan',
          'ফায়ার সিঁড়ি, স্প্রিংকলার, এফএসসিডি পরিকল্পনা',
        ],
        ['Certification', 'সনদ', 'ISO 9001:2015 [cert. no.]', 'আইএসও ৯০০১:২০১৫ [সনদ নং]'],
      ].map(([a, ab, b, bb]) => ({ label: l(a, ab), value: l(b, bb) })),
    },
    {
      blockType: 'gePortfolio',
      heading: l('Our portfolio', 'আমাদের প্রকল্পসমূহ'),
      showFilter: true,
      items: [
        { property: ids.riviera, status: 'ongoing', year: '2027' },
        { property: ids.greenValley, status: 'completed', year: '2025' },
        { property: ids.bay, status: 'upcoming', year: '2029' },
        {
          name: l('Pushpo Bokul', 'পুষ্প বকুল'),
          location: l('Dhanmondi', 'ধানমন্ডি'),
          status: 'completed',
          year: '2022',
        },
        {
          name: l('Pushpo Kadam', 'পুষ্প কদম'),
          location: l('Mohammadpur', 'মোহাম্মদপুর'),
          status: 'completed',
          year: '2019',
        },
        {
          name: l('Pushpo Tower', 'পুষ্প টাওয়ার'),
          location: l('Mirpur 10', 'মিরপুর ১০'),
          status: 'completed',
          year: '2010',
        },
      ],
    },
    {
      blockType: 'geRecognition',
      heading: l('Recognition & affiliations', 'স্বীকৃতি ও সদস্যপদ'),
      awards: [
        [
          'Best Residential Project — Pushpo Heights',
          'সেরা আবাসিক প্রকল্প — পুষ্প হাইটস',
          'Dhaka Property Awards · 2025',
          'ঢাকা প্রপার্টি অ্যাওয়ার্ডস · ২০২৫',
        ],
        [
          'Silver pre-certification — Pushpo Riviera',
          'সিলভার প্রি-সার্টিফিকেশন — পুষ্প রিভিয়েরা',
          'Green Building Council · 2024',
          'গ্রিন বিল্ডিং কাউন্সিল · ২০২৪',
        ],
        [
          'ISO 9001:2015 Quality Management',
          'আইএসও ৯০০১:২০১৫ মান ব্যবস্থাপনা',
          'Since 2019',
          '২০১৯ থেকে',
        ],
        ['REHAB member', 'রিহ্যাব সদস্য', 'Membership no. [0000]', 'সদস্য নং [০০০০]'],
      ].map(([t, tb, m, mb]) => ({ title: l(t, tb), meta: l(m, mb) })),
      partnersHeading: l('Partner banks & finance', 'অংশীদার ব্যাংক ও অর্থায়ন'),
      partners: [
        'Northbridge Bank',
        'Delta Home Finance',
        'Riverline Bank',
        'Coastal Commerce',
        'Ashar Housing Finance',
      ].map((n) => ({ name: l(n, n) })),
      quotes: [
        [
          'One of the few developers publishing full title documents online.',
          'অনলাইনে পূর্ণ মালিকানার কাগজ প্রকাশ করা হাতে গোনা ডেভেলপারদের একটি।',
          'Dhaka Business Review · 2025',
        ],
        [
          'Pushpo Homes proves a mid-size developer can hand over a garden, not just a car park.',
          'পুষ্প হোমস দেখায় মাঝারি ডেভেলপারও শুধু পার্কিং নয়, বাগানসহ ভবন হস্তান্তর করতে পারে।',
          'Property Times BD · 2026',
        ],
        [
          'Handovers on schedule in a market known for delays.',
          'দেরির জন্য পরিচিত বাজারে সময়মতো হস্তান্তর।',
          'The Daily Ledger · 2024',
        ],
      ].map(([q, qb, s]) => ({ quote: l(q, qb), source: l(s, s) })),
    },
    {
      blockType: 'geImageText',
      image: img('family'),
      imagePosition: 'left',
      eyebrow: l('Community impact', 'সমাজে আমাদের অবদান'),
      heading: l('Building beyond our boundary walls.', 'সীমানা প্রাচীরের বাইরেও নির্মাণ।'),
      stats: [
        [
          '1,200',
          '১,২০০',
          'site workers with health cover and safety training',
          'সাইট শ্রমিক স্বাস্থ্যবীমা ও নিরাপত্তা প্রশিক্ষণসহ',
        ],
        [
          '3',
          '৩',
          'primary schools renovated near our sites',
          'সাইটের কাছে প্রাথমিক বিদ্যালয় সংস্কার',
        ],
        ['8,000', '৮,০০০', 'trees planted across Purbachal', 'গাছ লাগানো হয়েছে পূর্বাচলে'],
        [
          'Free',
          'ফ্রি',
          'day-care for workers’ children on every site',
          'প্রতিটি সাইটে শ্রমিকদের শিশুদের ডে-কেয়ার',
        ],
      ].map(([v, vb, t, tb]) => ({ value: l(v, vb), label: l(t, tb) })),
    },
    {
      blockType: 'geCtaBand',
      style: 'gold',
      eyebrow: l('Careers', 'ক্যারিয়ার'),
      heading: l('Build the next five with us.', 'পরের পাঁচটি আমাদের সাথে গড়ুন।'),
      text: l(
        'Site engineers, architects, sales and NRB relationship managers — 6 open roles.',
        'সাইট ইঞ্জিনিয়ার, স্থপতি, বিক্রয় ও এনআরবি রিলেশনশিপ ম্যানেজার — ৬টি পদ খালি।',
      ),
      links: [{ label: l('See open roles', 'খালি পদ দেখুন'), url: '/careers', style: 'solid' }],
    },
  ],
})

export const contactPage = (formId: number | null) => ({
  title: 'Contact',
  slug: 'contact',
  hero: { type: 'none' },
  meta: {
    title: 'Contact us',
    description:
      'Call, WhatsApp or visit Pushpo Homes in Bashundhara, Dhaka. Sat–Thu, 10am to 7pm. Free pickup for site visits.',
  },
  layout: [
    {
      blockType: 'geHero',
      breadcrumb: l('Contact', 'যোগাযোগ'),
      heading: l('Talk to a\nreal person*.*', 'কথা বলুন\nএকজন মানুষের সাথে*।*'),
      text: l(
        'Sat–Thu, 10am to 7pm. Average reply time on WhatsApp: **11 minutes**.',
        'শনি–বৃহস্পতি, সকাল ১০টা থেকে সন্ধ্যা ৭টা। হোয়াটসঅ্যাপে গড় উত্তর: **১১ মিনিট**।',
      ),
    },
    {
      blockType: 'geContactCards',
      mobileBar: true,
      cards: [
        {
          style: 'navy',
          icon: 'phone',
          label: l('Call sales', 'বিক্রয়ে কল করুন'),
          value: l('+880 1700-000000', '+৮৮০ ১৭০০-০০০০০০'),
          url: 'tel:+8801700000000',
          barLabel: l('Call', 'কল'),
        },
        {
          style: 'green',
          icon: 'whatsapp',
          label: l('WhatsApp', 'হোয়াটসঅ্যাপ'),
          value: l('Chat now', 'এখনই চ্যাট করুন'),
          url: 'https://wa.me/8801700000000',
          barLabel: l('WhatsApp', 'হোয়াটসঅ্যাপ'),
        },
        {
          style: 'white',
          icon: 'email',
          label: l('Email', 'ইমেইল'),
          value: l('info@pushpohomes.com', 'info@pushpohomes.com'),
          url: 'mailto:info@pushpohomes.com',
        },
        {
          style: 'sand',
          icon: 'calendar',
          label: l('Free pickup', 'ফ্রি পিকআপ'),
          value: l('Book a site visit →', 'সাইট ভিজিট বুক করুন →'),
          url: '/projects',
          barLabel: l('Book visit', 'ভিজিট বুক'),
        },
      ],
    },
    {
      blockType: 'geContactForm',
      form: formId,
      heading: l('Send us a message', 'আমাদের বার্তা পাঠান'),
      submitLabel: l('Send message', 'বার্তা পাঠান'),
      note: l(
        'We never share your number. You can ask us to delete your details at any time.',
        'আমরা কখনো আপনার নম্বর শেয়ার করি না। যেকোনো সময় আপনার তথ্য মুছে ফেলতে বলতে পারেন।',
      ),
      successTitle: l('Message received.', 'বার্তা পেয়েছি।'),
      successText: l(
        'A relationship manager will contact you at the time you chose. You’ll get a WhatsApp confirmation too.',
        'আপনার বেছে নেওয়া সময়ে একজন রিলেশনশিপ ম্যানেজার যোগাযোগ করবেন। হোয়াটসঅ্যাপেও নিশ্চিতকরণ পাবেন।',
      ),
      offices: [
        {
          tab: l('Head office', 'প্রধান কার্যালয়'),
          name: l('Head office, Bashundhara', 'প্রধান কার্যালয়, বসুন্ধরা'),
          address: l(
            'House 42, Road 11, Block D, Bashundhara R/A, Dhaka 1229',
            'বাড়ি ৪২, রোড ১১, ব্লক ডি, বসুন্ধরা আ/এ, ঢাকা ১২২৯',
          ),
          hours: l('Sat–Thu, 10:00am – 7:00pm', 'শনি–বৃহস্পতি, সকাল ১০টা – সন্ধ্যা ৭টা'),
          phone: '+880 1700-000000',
          directionsUrl: 'https://maps.google.com/?q=Bashundhara+R%2FA+Dhaka',
        },
        {
          tab: l('Riviera gallery', 'রিভিয়েরা গ্যালারি'),
          name: l('Riviera sales gallery', 'রিভিয়েরা সেলস গ্যালারি'),
          address: l('Sector 15, Purbachal New Town, Dhaka', 'সেক্টর ১৫, পূর্বাচল নতুন শহর, ঢাকা'),
          hours: l('Daily, 10:00am – 8:00pm', 'প্রতিদিন, সকাল ১০টা – রাত ৮টা'),
          phone: '+880 1700-000003',
          directionsUrl: 'https://maps.google.com/?q=Purbachal+New+Town',
        },
        {
          tab: l('Uttara office', 'উত্তরা অফিস'),
          name: l('Shapla sales office', 'শাপলা বিক্রয় অফিস'),
          address: l(
            'Sector 15, Uttara, Dhaka (Pushpo Shapla site)',
            'সেক্টর ১৫, উত্তরা, ঢাকা (পুষ্প শাপলা সাইট)',
          ),
          hours: l('Daily, 9:00am – 6:00pm', 'প্রতিদিন, সকাল ৯টা – সন্ধ্যা ৬টা'),
          phone: '+880 1700-000004',
          directionsUrl: 'https://maps.google.com/?q=Sector+15+Uttara',
        },
      ],
    },
    {
      blockType: 'geDesks',
      heading: l('Reach the right desk directly', 'সরাসরি সঠিক ডেস্কে যোগাযোগ করুন'),
      desks: [
        {
          name: l('Sales', 'বিক্রয়'),
          text: l('Prices, availability, site visits', 'দাম, প্রাপ্যতা, সাইট ভিজিট'),
          phone: '+880 1700-000000',
          email: 'sales@pushpohomes.com',
        },
        {
          name: l('NRB desk', 'এনআরবি ডেস্ক'),
          text: l('Video visits, PoA, remittance', 'ভিডিও ভিজিট, পাওয়ার অব অ্যাটর্নি, রেমিট্যান্স'),
          phone: '+880 1700-000001',
          whatsapp: true,
          email: 'nrb@pushpohomes.com',
        },
        {
          name: l('After-sales', 'বিক্রয়-পরবর্তী সেবা'),
          text: l('Warranty & service requests', 'ওয়ারেন্টি ও সার্ভিস অনুরোধ'),
          phone: '+880 1700-000002',
          email: 'care@pushpohomes.com',
        },
        {
          name: l('Careers', 'ক্যারিয়ার'),
          text: l('Jobs & internships', 'চাকরি ও ইন্টার্নশিপ'),
          email: 'careers@pushpohomes.com',
        },
        {
          name: l('Press', 'গণমাধ্যম'),
          text: l('Media & interviews', 'মিডিয়া ও সাক্ষাৎকার'),
          email: 'press@pushpohomes.com',
        },
      ],
    },
    {
      blockType: 'geSteps',
      heading: l('What happens after you contact us', 'যোগাযোগের পর যা হয়'),
      style: 'cards',
      background: 'paper',
      steps: [
        [
          'A call within 2 hours',
          '২ ঘণ্টার মধ্যে কল',
          'Your named relationship manager calls to understand your budget, family and timeline.',
          'আপনার নির্দিষ্ট রিলেশনশিপ ম্যানেজার আপনার বাজেট, পরিবার ও সময় বুঝতে কল করবেন।',
        ],
        [
          'A shortlist and documents',
          'শর্টলিস্ট ও কাগজপত্র',
          'Within a day, you get 2–3 matching options with price sheets and land documents on WhatsApp.',
          'এক দিনের মধ্যে হোয়াটসঅ্যাপে ২–৩টি মানানসই অপশন, দামের তালিকা ও জমির কাগজ পাবেন।',
        ],
        [
          'A visit, on your terms',
          'আপনার সুবিধামতো ভিজিট',
          'On-site with free pickup or by live video. No booking pressure — ever.',
          'ফ্রি পিকআপসহ সাইটে অথবা লাইভ ভিডিওতে। বুকিংয়ের কোনো চাপ নেই — কখনোই।',
        ],
      ].map(([t, tb, x, xb]) => ({ title: l(t, tb), text: l(x, xb) })),
    },
    {
      blockType: 'geAccordion',
      heading: l('Before you reach out', 'যোগাযোগের আগে'),
      numbered: false,
      openFirst: false,
      background: 'white',
      items: [
        [
          'Do you charge for site visits or pickup?',
          'সাইট ভিজিট বা পিকআপের জন্য কি টাকা লাগে?',
          'No. Pickup inside Dhaka and the visit itself are free, with no obligation to book.',
          'না। ঢাকার ভেতরে পিকআপ ও ভিজিট দুটোই ফ্রি, বুকিংয়ের কোনো বাধ্যবাধকতা নেই।',
        ],
        [
          'Can I visit the head office on Friday?',
          'শুক্রবার কি প্রধান কার্যালয়ে আসা যায়?',
          'The head office is closed on Fridays, but site sales galleries open 3pm–8pm on Fridays by appointment.',
          'শুক্রবার প্রধান কার্যালয় বন্ধ, তবে অ্যাপয়েন্টমেন্টে সাইটের সেলস গ্যালারি বিকেল ৩টা–রাত ৮টা খোলা।',
        ],
        [
          'I’m abroad — what’s the best way to reach you?',
          'আমি বিদেশে — কীভাবে যোগাযোগ করব?',
          'WhatsApp the NRB desk. We schedule calls in your time zone, including weekends.',
          'এনআরবি ডেস্কে হোয়াটসঅ্যাপ করুন। আমরা আপনার সময় অনুযায়ী কল ঠিক করি, ছুটির দিনেও।',
        ],
        [
          'I already own a Pushpo Homes home and need a repair.',
          'আমার পুষ্প হোমস বাড়িতে মেরামত দরকার।',
          'Contact after-sales directly. Most tickets are resolved within 48 hours.',
          'সরাসরি বিক্রয়-পরবর্তী সেবায় যোগাযোগ করুন। বেশিরভাগ অনুরোধ ৪৮ ঘণ্টায় সমাধান হয়।',
        ],
      ].map(([t, tb, x, xb]) => ({ title: l(t, tb), text: l(x, xb) })),
    },
    {
      blockType: 'geCtaBand',
      style: 'plain',
      heading: l('Follow the build.', 'নির্মাণ দেখুন।'),
      text: l(
        'Weekly site videos and handover days on our channels.',
        'আমাদের চ্যানেলে প্রতি সপ্তাহের সাইট ভিডিও ও হস্তান্তরের দিন।',
      ),
      links: [
        { label: l('Facebook', 'ফেসবুক'), url: 'https://facebook.com', style: 'outline' },
        { label: l('YouTube', 'ইউটিউব'), url: 'https://youtube.com', style: 'outline' },
        { label: l('Instagram', 'ইনস্টাগ্রাম'), url: 'https://instagram.com', style: 'outline' },
        { label: l('Book a site visit', 'সাইট ভিজিট বুক করুন'), url: '/projects', style: 'gold' },
      ],
    },
  ],
})

/** The Form Builder form used by the contact page (created once, not demo content). */
export const contactForm = {
  title: CONTACT_FORM_TITLE,
  submitButtonLabel: 'Send message',
  confirmation: 'Thank you — we will contact you soon.',
  fields: [
    { blockType: 'text', name: 'name', label: 'Full name', required: true, width: 50 },
    { blockType: 'text', name: 'phone', label: 'Phone', required: true, width: 50 },
    { blockType: 'email', name: 'email', label: 'Email', required: false, width: 50 },
    { blockType: 'text', name: 'property', label: 'Project', required: false, width: 50 },
    {
      blockType: 'select',
      name: 'interest',
      label: 'I’m interested in',
      required: false,
      width: 100,
      options: ['Ready flat', 'Under-construction flat', 'Upcoming project', 'NRB purchase', 'After-sales'].map((v) => ({
        label: v,
        value: v,
      })),
    },
    {
      blockType: 'select',
      name: 'contactTime',
      label: 'Best time to contact you',
      required: false,
      width: 100,
      options: [
        ['Morning (10am – 1pm)', 'Morning'],
        ['Afternoon (1pm – 4pm)', 'Afternoon'],
        ['Evening (4pm – 7pm)', 'Evening'],
        ['WhatsApp only (No calls)', 'WhatsApp only'],
      ].map(([label, value]) => ({ label, value })),
    },
    { blockType: 'textarea', name: 'message', label: 'Message', required: false, width: 100 },
  ],
}
