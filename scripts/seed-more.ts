/**
 * Goldeneye: more demo pages for Pushpo Homes (Phase 11), all made of the reusable page blocks:
 * Book a site visit, EMI calculator, Buyer's guide, After-sales service, Homeowner stories,
 * Privacy policy and Terms & conditions — plus the "Service request" form.
 * Texts are a starting point: the owner edits them in the admin.
 */
import { img, l } from './seed-data'

export const SERVICE_FORM_TITLE = 'Service request'

/** After-sales form: homeowners report a problem, the service team calls back. */
export const serviceForm = {
  title: SERVICE_FORM_TITLE,
  submitButtonLabel: 'Send request',
  confirmation: 'Thank you — the service team will call you within 48 hours.',
  fields: [
    { blockType: 'text', name: 'name', label: 'Full name', required: true, width: 50 },
    { blockType: 'text', name: 'phone', label: 'Phone', required: true, width: 50 },
    { blockType: 'text', name: 'property', label: 'Project', required: false, width: 50 },
    { blockType: 'text', name: 'unit', label: 'Flat number', required: false, width: 50 },
    {
      blockType: 'select',
      name: 'issue',
      label: 'What needs fixing?',
      required: false,
      width: 100,
      options: [
        'Plumbing',
        'Electrical',
        'Doors & windows',
        'Leak / damp',
        'Lift / generator',
        'Something else',
      ].map((v) => ({ label: v, value: v })),
    },
    {
      blockType: 'select',
      name: 'urgency',
      label: 'How urgent is it?',
      required: false,
      width: 100,
      options: [
        { label: 'Urgent (Within 24 hours)', value: 'Urgent' },
        { label: 'Normal (Within 48 hours)', value: 'Normal' },
        { label: 'Can wait (This week)', value: 'Can wait' },
      ],
    },
    {
      blockType: 'textarea',
      name: 'message',
      label: 'Describe the problem',
      required: true,
      width: 100,
    },
  ],
}

const pairs = (rows: string[][]) =>
  rows.map(([t, tb, x, xb]) => ({ title: l(t, tb), text: l(x, xb) }))

/* ------------------------------------------------------------------ */
/* Rich text (Lexical) helpers for the policy pages                     */
/* ------------------------------------------------------------------ */

const text = (t: string, bold = false) => ({
  type: 'text',
  text: t,
  format: bold ? 1 : 0,
  style: '',
  mode: 'normal',
  detail: 0,
  version: 1,
})
const base = { format: '', indent: 0, version: 1, direction: 'ltr' }
const P = (t: string) => ({ type: 'paragraph', textFormat: 0, ...base, children: [text(t)] })
const H = (t: string) => ({ type: 'heading', tag: 'h2', ...base, children: [text(t)] })
const UL = (items: string[]) => ({
  type: 'list',
  listType: 'bullet',
  tag: 'ul',
  start: 1,
  ...base,
  children: items.map((t, i) => ({ type: 'listitem', value: i + 1, ...base, children: [text(t)] })),
})
const doc = (nodes: unknown[]) => ({ root: { type: 'root', ...base, children: nodes } })

/** English text; the Bangla version starts with a short note and shows the English text. */
const legal = (nodes: unknown[]) =>
  l(
    doc(nodes) as never,
    doc([P('বাংলা সংস্করণ শিগগিরই আসছে। ততক্ষণ নিচের ইংরেজি সংস্করণটি প্রযোজ্য।'), ...nodes]) as never,
  )

type Ids = { greenValley: number; riviera: number; bay: number }
type Forms = { visit: number | null; service: number | null }

/* ------------------------------------------------------------------ */
/* Book a site visit                                                    */
/* ------------------------------------------------------------------ */

const bookVisitPage = (forms: Forms) => ({
  title: 'Book a site visit',
  slug: 'book-a-visit',
  hero: { type: 'none' },
  meta: {
    title: 'Book a site visit',
    description:
      'Book a free site visit with pickup inside Dhaka, or a live video tour on WhatsApp. A relationship manager confirms within 2 hours.',
  },
  layout: [
    {
      blockType: 'geHero',
      breadcrumb: l('Book a visit', 'ভিজিট বুক করুন'),
      heading: l('See it in person.\nWe’ll *pick you up*.', 'নিজের চোখে দেখুন।\nআমরা *নিয়ে যাব*।'),
      text: l(
        'Free pickup inside Dhaka, or a live video tour on WhatsApp. **No booking pressure** — bring your family and your lawyer.',
        'ঢাকার ভেতরে ফ্রি পিকআপ, অথবা হোয়াটসঅ্যাপে লাইভ ভিডিও ট্যুর। **বুকিংয়ের কোনো চাপ নেই** — পরিবার ও আইনজীবী সাথে আনুন।',
      ),
    },
    {
      blockType: 'geVisitForm',
      form: forms.visit,
      anchor: 'visit',
      eyebrow: l('Schedule a visit', 'ভিজিটের সময় ঠিক করুন'),
      heading: l('Pick a day. We do the rest.', 'একটি দিন বেছে নিন। বাকিটা আমাদের।'),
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
          'Video tour from abroad',
          'বিদেশ থেকে ভিডিও ট্যুর',
          'Live on WhatsApp, in your time zone.',
          'আপনার সময় অনুযায়ী হোয়াটসঅ্যাপে লাইভ।',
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
      blockType: 'geSteps',
      style: 'cards',
      background: 'paper',
      heading: l('What happens on the day', 'ভিজিটের দিন যা হয়'),
      steps: pairs([
        [
          'We pick you up',
          'আমরা আপনাকে নিয়ে যাই',
          'A car comes to your home at the time you chose — inside Dhaka, at no cost.',
          'আপনার বেছে নেওয়া সময়ে গাড়ি আপনার বাসায় যায় — ঢাকার ভেতরে, বিনা খরচে।',
        ],
        [
          'You see everything',
          'আপনি সব দেখেন',
          'The site, the show flat, the building and the neighbourhood — at your own pace.',
          'সাইট, শো ফ্ল্যাট, ভবন ও এলাকা — নিজের মতো করে।',
        ],
        [
          'You get the papers',
          'আপনি কাগজ পান',
          'Price sheet and the land document file to take home and check with your lawyer.',
          'দামের তালিকা ও জমির কাগজের ফাইল — বাসায় নিয়ে আইনজীবীর সাথে যাচাই করুন।',
        ],
      ]),
    },
    {
      blockType: 'geProjects',
      eyebrow: l('You can visit', 'যা দেখতে পারেন'),
      heading: l('Our projects', 'আমাদের প্রকল্পসমূহ'),
      link: { label: l('All properties →', 'সব প্রপার্টি →'), url: '/projects' },
      count: 6,
      showTypeFilter: false,
    },
    {
      blockType: 'geAccordion',
      heading: l('Before your visit', 'ভিজিটের আগে'),
      numbered: false,
      openFirst: true,
      background: 'white',
      items: pairs([
        [
          'Is the pickup really free?',
          'পিকআপ কি সত্যিই ফ্রি?',
          'Yes. Pickup and drop inside Dhaka are free, and there is no obligation to book.',
          'হ্যাঁ। ঢাকার ভেতরে আনা-নেওয়া ফ্রি, বুকিংয়ের কোনো বাধ্যবাধকতা নেই।',
        ],
        [
          'Can I visit on Friday?',
          'শুক্রবার কি ভিজিট করা যায়?',
          'Site galleries are open on Fridays from 3pm to 8pm by appointment.',
          'অ্যাপয়েন্টমেন্টে শুক্রবার বিকেল ৩টা থেকে রাত ৮টা সাইট গ্যালারি খোলা।',
        ],
        [
          'How long does a visit take?',
          'একটি ভিজিটে কত সময় লাগে?',
          'Plan for about two hours, including travel inside Dhaka.',
          'ঢাকার ভেতরে যাতায়াতসহ প্রায় দুই ঘণ্টা ধরে রাখুন।',
        ],
        [
          'I live abroad. Can I still “visit”?',
          'আমি বিদেশে থাকি। কি “ভিজিট” করতে পারব?',
          'Yes — choose “Video tour”. We walk the site live on WhatsApp at a time that suits you.',
          'হ্যাঁ — “ভিডিও ট্যুর” বেছে নিন। আপনার সুবিধামতো সময়ে হোয়াটসঅ্যাপে লাইভ সাইট দেখানো হবে।',
        ],
      ]),
    },
  ],
})

/* ------------------------------------------------------------------ */
/* EMI calculator                                                       */
/* ------------------------------------------------------------------ */

const emiPage = () => ({
  title: 'EMI calculator',
  slug: 'emi-calculator',
  hero: { type: 'none' },
  meta: {
    title: 'EMI calculator',
    description:
      'Work out the monthly instalment of a home loan for a Pushpo Homes apartment. Indicative rates from partner banks.',
  },
  layout: [
    {
      blockType: 'geHero',
      breadcrumb: l('EMI calculator', 'ইএমআই ক্যালকুলেটর'),
      heading: l('Know your\n*monthly number*.', 'জেনে নিন আপনার\n*মাসিক কিস্তি*।'),
      text: l(
        'Move the sliders to see the instalment for a home loan. The numbers are an estimate — your bank confirms the final rate.',
        'স্লাইডার সরিয়ে গৃহঋণের কিস্তি দেখুন। এটি একটি আনুমানিক হিসাব — চূড়ান্ত সুদের হার ব্যাংক নিশ্চিত করবে।',
      ),
    },
    {
      blockType: 'geEmi',
      eyebrow: l('Home loan', 'গৃহঋণ'),
      heading: l('Work out your instalment.', 'আপনার কিস্তি হিসাব করুন।'),
      price: 11_500_000,
      down: 20,
      years: 15,
      rate: 10,
      note: l(
        'Indicative only. Rates from our partner banks currently range 9.0–11.5% for home loans.',
        'শুধু ধারণার জন্য। অংশীদার ব্যাংকগুলোর গৃহঋণের সুদ এখন ৯.০–১১.৫%।',
      ),
      link: { label: l('Get a payment plan', 'পেমেন্ট প্ল্যান নিন'), url: '/book-a-visit' },
    },
    {
      blockType: 'geSteps',
      style: 'line',
      background: 'grey',
      heading: l('How a home loan works with us', 'আমাদের সাথে গৃহঋণ যেভাবে হয়'),
      text: l(
        'Our projects are pre-approved with partner banks, so the loan file moves faster.',
        'আমাদের প্রকল্পগুলো অংশীদার ব্যাংকে আগেই অনুমোদিত, তাই ঋণের কাজ দ্রুত হয়।',
      ),
      steps: pairs([
        [
          'Book your home',
          'বাড়ি বুক করুন',
          'Pay the booking money and sign the fixed-price agreement.',
          'বুকিং মানি দিন ও নির্দিষ্ট দামের চুক্তি করুন।',
        ],
        [
          'Choose a bank',
          'ব্যাংক বেছে নিন',
          'We share the current partner list and rates.',
          'আমরা অংশীদার ব্যাংকের তালিকা ও সুদের হার জানাই।',
        ],
        [
          'We send the papers',
          'আমরা কাগজ পাঠাই',
          'Approval, title and price documents go straight to the bank.',
          'অনুমোদন, মালিকানা ও দামের কাগজ সরাসরি ব্যাংকে যায়।',
        ],
        [
          'The bank pays us',
          'ব্যাংক আমাদের পরিশোধ করে',
          'Instalments go to the bank; we hand over on schedule.',
          'কিস্তি ব্যাংকে যায়; আমরা সময়মতো হস্তান্তর করি।',
        ],
      ]),
    },
    {
      blockType: 'geRecognition',
      heading: l('Banks that finance our projects', 'যে ব্যাংকগুলো আমাদের প্রকল্পে ঋণ দেয়'),
      partnersHeading: l(
        'Partner banks & housing finance (placeholder names)',
        'অংশীদার ব্যাংক ও গৃহঋণ প্রতিষ্ঠান (নমুনা নাম)',
      ),
      partners: [
        'Northbridge Bank',
        'Delta Home Finance',
        'Riverline Bank',
        'Coastal Commerce',
        'Ashar Housing Finance',
      ].map((n) => ({ name: l(n, n) })),
    },
    {
      blockType: 'geAccordion',
      heading: l('Loan questions', 'ঋণ নিয়ে প্রশ্ন'),
      numbered: false,
      openFirst: true,
      background: 'white',
      items: pairs([
        [
          'How much can I borrow?',
          'কত টাকা ঋণ পাব?',
          'Banks usually lend up to 70% of the price, depending on your income and the bank’s rules.',
          'সাধারণত দামের ৭০% পর্যন্ত, আপনার আয় ও ব্যাংকের নিয়মের উপর নির্ভর করে।',
        ],
        [
          'Can NRBs get a home loan?',
          'প্রবাসীরা কি গৃহঋণ পান?',
          'Yes, several banks offer NRB home loans. Our NRB desk helps with the papers.',
          'হ্যাঁ, কয়েকটি ব্যাংক প্রবাসীদের গৃহঋণ দেয়। আমাদের এনআরবি ডেস্ক কাগজপত্রে সাহায্য করে।',
        ],
        [
          'Is there a developer instalment plan too?',
          'ডেভেলপারের কিস্তির সুবিধাও কি আছে?',
          'Yes. Each property page shows interest-free developer instalments during construction.',
          'হ্যাঁ। প্রতিটি প্রপার্টির পাতায় নির্মাণকালীন সুদমুক্ত কিস্তি দেখানো আছে।',
        ],
      ]),
    },
    {
      blockType: 'geCtaBand',
      style: 'gold',
      heading: l('Want a payment plan made for you?', 'আপনার জন্য একটি পেমেন্ট প্ল্যান চান?'),
      text: l(
        'Tell us your budget. A relationship manager prepares a plan with booking, instalments and loan.',
        'আপনার বাজেট জানান। একজন রিলেশনশিপ ম্যানেজার বুকিং, কিস্তি ও ঋণসহ একটি প্ল্যান বানিয়ে দেবেন।',
      ),
      links: [
        {
          label: l('Book a site visit', 'সাইট ভিজিট বুক করুন'),
          url: '/book-a-visit',
          style: 'solid',
        },
        { label: l('Contact us', 'যোগাযোগ করুন'), url: '/contact', style: 'outline' },
      ],
    },
  ],
})

/* ------------------------------------------------------------------ */
/* Buyer's guide                                                        */
/* ------------------------------------------------------------------ */

const buyersGuidePage = () => ({
  title: 'Buyer’s guide',
  slug: 'buyers-guide',
  hero: { type: 'none' },
  meta: {
    title: 'Buyer’s guide — buying property in Dhaka',
    description:
      'The steps, the land documents to check and the costs besides the price when you buy an apartment in Dhaka.',
  },
  layout: [
    {
      blockType: 'geHero',
      breadcrumb: l('Buyer’s guide', 'ক্রেতার গাইড'),
      heading: l('Buying property in Dhaka,\n*step by step*.', 'ঢাকায় প্রপার্টি কেনা,\n*ধাপে ধাপে*।'),
      text: l(
        'What to check, what to sign and what to pay — in plain words. Keep this page open when you talk to any developer, including us.',
        'কী যাচাই করবেন, কী সই করবেন, কী দেবেন — সহজ কথায়। যেকোনো ডেভেলপারের সাথে কথা বলার সময় এই পাতাটি খোলা রাখুন, আমাদের সাথেও।',
      ),
    },
    {
      blockType: 'geSteps',
      style: 'line',
      background: 'grey',
      heading: l('The buying steps', 'কেনার ধাপগুলো'),
      steps: pairs([
        [
          'Shortlist',
          'বাছাই',
          'Compare projects, sizes and real prices online.',
          'অনলাইনে প্রকল্প, আকার ও আসল দাম তুলনা করুন।',
        ],
        [
          'Visit',
          'ভিজিট',
          'See the site and the neighbourhood with your family.',
          'পরিবারের সাথে সাইট ও এলাকা দেখুন।',
        ],
        [
          'Check papers',
          'কাগজ যাচাই',
          'Your lawyer checks the land documents before you pay.',
          'টাকা দেওয়ার আগে আপনার আইনজীবী জমির কাগজ যাচাই করেন।',
        ],
        [
          'Book',
          'বুকিং',
          'Pay booking money and sign a fixed-price agreement.',
          'বুকিং মানি দিন ও নির্দিষ্ট দামের চুক্তি করুন।',
        ],
        [
          'Pay instalments',
          'কিস্তি',
          'Follow the payment schedule; get a receipt for every payment.',
          'কিস্তির তালিকা মেনে চলুন; প্রতিটি টাকার রসিদ নিন।',
        ],
        [
          'Handover & registry',
          'হস্তান্তর ও রেজিস্ট্রি',
          'Inspection, keys, then the deed is registered in your name.',
          'পরিদর্শন, চাবি, তারপর আপনার নামে দলিল রেজিস্ট্রি।',
        ],
      ]),
    },
    {
      blockType: 'geAccordion',
      heading: l('Documents to check before you pay', 'টাকা দেওয়ার আগে যে কাগজ যাচাই করবেন'),
      intro: l(
        'Ask for copies of all of these. A good developer shares them before booking.',
        'এগুলোর সব কপি চেয়ে নিন। ভালো ডেভেলপার বুকিংয়ের আগেই দেখায়।',
      ),
      numbered: true,
      openFirst: true,
      background: 'paper',
      items: pairs([
        [
          'Khatian (CS, SA, RS, BS)',
          'খতিয়ান (সিএস, এসএ, আরএস, বিএস)',
          'The record-of-rights from each land survey. The owner’s name should follow a clear line from survey to survey.',
          'প্রতিটি জরিপের মালিকানার রেকর্ড। এক জরিপ থেকে আরেক জরিপে মালিকের নাম পরিষ্কারভাবে মিলতে হবে।',
        ],
        [
          'Title deeds (dolil) and chain',
          'দলিল ও মালিকানার ধারাবাহিকতা',
          'All past sale deeds, ideally covering 25 years, showing how the land came to the current owner.',
          'আগের সব বিক্রয় দলিল, সম্ভব হলে ২৫ বছরের, যাতে দেখা যায় জমি কীভাবে বর্তমান মালিকের কাছে এসেছে।',
        ],
        [
          'Mutation (namjari) and DCR',
          'নামজারি ও ডিসিআর',
          'Proof that the land office recorded the current owner, with the fee receipt (DCR).',
          'ভূমি অফিস বর্তমান মালিকের নাম রেকর্ড করেছে তার প্রমাণ, ফি-র রসিদসহ (ডিসিআর)।',
        ],
        [
          'Land development tax receipts',
          'ভূমি উন্নয়ন কর রসিদ',
          'Up-to-date tax receipts show there are no unpaid dues on the land.',
          'হালনাগাদ রসিদ দেখায় জমির কোনো বকেয়া কর নেই।',
        ],
        [
          'RAJUK approval and drawings',
          'রাজউক অনুমোদন ও নকশা',
          'The approval letter and sanctioned plan. The building should match the approved floors and layout.',
          'অনুমোদনপত্র ও অনুমোদিত নকশা। ভবন অনুমোদিত তলা ও লে-আউটের সাথে মিলতে হবে।',
        ],
        [
          'Non-encumbrance certificate',
          'দায়মুক্তি সনদ',
          'Shows the land is not mortgaged or under a court case.',
          'দেখায় জমি বন্ধক বা মামলার আওতায় নেই।',
        ],
      ]),
    },
    {
      blockType: 'geFeaturePanel',
      eyebrow: l('Costs besides the price', 'দামের বাইরের খরচ'),
      heading: l('Know every cost before you sign.', 'সই করার আগে সব খরচ জেনে নিন।'),
      image: img('aerial'),
      imagePosition: 'right',
      rows: [
        [
          'Registration fee & stamp duty',
          'রেজিস্ট্রেশন ফি ও স্ট্যাম্প ডিউটি',
          'Set by the government',
          'সরকার নির্ধারিত',
        ],
        [
          'Local government & source tax',
          'স্থানীয় সরকার ও উৎস কর',
          'Set by the government',
          'সরকার নির্ধারিত',
        ],
        ['Mutation (namjari) fee', 'নামজারি ফি', 'Paid at the land office', 'ভূমি অফিসে দিতে হয়'],
        [
          'Utility connections & parking',
          'ইউটিলিটি সংযোগ ও পার্কিং',
          'Should be in the price sheet',
          'প্রাইস শিটে থাকা উচিত',
        ],
        [
          'Maintenance fund',
          'রক্ষণাবেক্ষণ তহবিল',
          'Paid to the owners’ association',
          'মালিক সমিতিকে দিতে হয়',
        ],
      ].map(([a, ab, b, bb]) => ({ label: l(a, ab), value: l(b, bb) })),
    },
    {
      blockType: 'geAccordion',
      heading: l('Words you will hear', 'যে শব্দগুলো শুনবেন'),
      numbered: false,
      openFirst: false,
      background: 'white',
      items: pairs([
        [
          'Mouza and dag number',
          'মৌজা ও দাগ নম্বর',
          'The survey area (mouza) and the plot number (dag) that identify a piece of land on the map.',
          'জরিপ এলাকা (মৌজা) ও প্লট নম্বর (দাগ), যা দিয়ে নকশায় জমি চেনা যায়।',
        ],
        [
          'Porcha',
          'পর্চা',
          'A certified copy of a khatian, issued by the land office.',
          'ভূমি অফিস থেকে দেওয়া খতিয়ানের সত্যায়িত কপি।',
        ],
        [
          'Power of attorney',
          'পাওয়ার অব অ্যাটর্নি',
          'A document that lets someone sign for you — common for buyers living abroad.',
          'যে কাগজে অন্য কেউ আপনার হয়ে সই করতে পারেন — বিদেশে থাকা ক্রেতাদের জন্য প্রচলিত।',
        ],
        [
          'Joint venture (JV)',
          'জয়েন্ট ভেঞ্চার',
          'A landowner gives land, the developer builds, and both share the flats.',
          'জমির মালিক জমি দেন, ডেভেলপার ভবন বানান, দুজন ফ্ল্যাট ভাগ করেন।',
        ],
        [
          'REHAB',
          'রিহ্যাব',
          'Real Estate & Housing Association of Bangladesh, the developers’ trade body.',
          'রিয়েল এস্টেট অ্যান্ড হাউজিং অ্যাসোসিয়েশন অব বাংলাদেশ, ডেভেলপারদের সংগঠন।',
        ],
      ]),
    },
    {
      blockType: 'geCtaBand',
      style: 'navy',
      heading: l('Questions about a document?', 'কোনো কাগজ নিয়ে প্রশ্ন আছে?'),
      text: l(
        'Our legal team explains any paper in our files, in Bangla or English.',
        'আমাদের আইন বিভাগ আমাদের ফাইলের যেকোনো কাগজ বাংলা বা ইংরেজিতে বুঝিয়ে দেয়।',
      ),
      links: [{ label: l('Ask us', 'জিজ্ঞেস করুন'), url: '/contact', style: 'gold' }],
    },
  ],
})

/* ------------------------------------------------------------------ */
/* After-sales service                                                  */
/* ------------------------------------------------------------------ */

const afterSalesPage = (forms: Forms) => ({
  title: 'After-sales service',
  slug: 'after-sales',
  hero: { type: 'none' },
  meta: {
    title: 'After-sales service',
    description:
      'Pushpo Homes homeowners: report a repair, check your warranty and reach the service team. Most requests are solved within 48 hours.',
  },
  layout: [
    {
      blockType: 'geHero',
      breadcrumb: l('After-sales', 'বিক্রয়-পরবর্তী সেবা'),
      heading: l(
        'Already a homeowner?\nWe’re *still here*.',
        'ইতিমধ্যে বাড়ির মালিক?\nআমরা *এখনও পাশে আছি*।',
      ),
      text: l(
        '**2 years** on fittings, **10 years** on the structure, and a named service engineer for every building.',
        'ফিটিংসে **২ বছর**, কাঠামোতে **১০ বছর**, আর প্রতিটি ভবনে নির্দিষ্ট সার্ভিস ইঞ্জিনিয়ার।',
      ),
    },
    {
      blockType: 'geContactCards',
      mobileBar: false,
      cards: [
        {
          style: 'navy',
          icon: 'phone',
          label: l('Call after-sales', 'বিক্রয়-পরবর্তী সেবায় কল'),
          value: l('+880 1700-000002', '+৮৮০ ১৭০০-০০০০০২'),
          url: 'tel:+8801700000002',
        },
        {
          style: 'green',
          icon: 'whatsapp',
          label: l('WhatsApp', 'হোয়াটসঅ্যাপ'),
          value: l('Send a photo', 'ছবি পাঠান'),
          url: 'https://wa.me/8801700000002',
        },
        {
          style: 'white',
          icon: 'email',
          label: l('Email', 'ইমেইল'),
          value: l('care@pushpohomes.com', 'care@pushpohomes.com'),
          url: 'mailto:care@pushpohomes.com',
        },
      ],
    },
    {
      blockType: 'geVisitForm',
      form: forms.service,
      anchor: 'request',
      eyebrow: l('Service request', 'সার্ভিস অনুরোধ'),
      heading: l('Tell us what needs fixing.', 'কী ঠিক করতে হবে জানান।'),
      points: pairs([
        [
          'A call within 48 hours',
          '৪৮ ঘণ্টার মধ্যে কল',
          'Urgent leaks and power problems: within 24 hours.',
          'জরুরি লিক ও বিদ্যুতের সমস্যা: ২৪ ঘণ্টার মধ্যে।',
        ],
        [
          'A named engineer',
          'নির্দিষ্ট ইঞ্জিনিয়ার',
          'The same engineer follows your request to the end.',
          'একই ইঞ্জিনিয়ার শেষ পর্যন্ত আপনার অনুরোধ দেখেন।',
        ],
        [
          'Free under warranty',
          'ওয়ারেন্টিতে ফ্রি',
          'You sign off when the work is done.',
          'কাজ শেষ হলে আপনি সই করে নিশ্চিত করেন।',
        ],
      ]),
      phoneLabel: l('Emergency?', 'জরুরি?'),
      phone: '+880 1700-000002',
      phoneNote: l('Every day, 8am–10pm', 'প্রতিদিন, সকাল ৮টা–রাত ১০টা'),
      submitLabel: l('Send request', 'অনুরোধ পাঠান'),
      successTitle: l('Request received, {name}.', 'অনুরোধ পেয়েছি, {name}।'),
      successText: l(
        'The service team will call you to fix a time. Keep your reference number.',
        'সার্ভিস টিম সময় ঠিক করতে আপনাকে কল করবে। রেফারেন্স নম্বরটি রেখে দিন।',
      ),
    },
    {
      blockType: 'geCompare',
      eyebrow: l('Warranty', 'ওয়ারেন্টি'),
      heading: l('What the warranty covers.', 'ওয়ারেন্টিতে যা থাকে।'),
      text: l(
        'Counted from the handover date written on your handover letter.',
        'আপনার হস্তান্তরপত্রে লেখা তারিখ থেকে গণনা।',
      ),
      colA: l('What is covered', 'যা থাকে'),
      colB: l('For how long', 'কত দিন'),
      rows: [
        [
          'Structure',
          'কাঠামো',
          'Columns, beams, slabs, foundation',
          'কলাম, বিম, স্ল্যাব, ফাউন্ডেশন',
          '10 years',
          '১০ বছর',
        ],
        [
          'Waterproofing',
          'ওয়াটারপ্রুফিং',
          'Roof, bathrooms, balconies',
          'ছাদ, বাথরুম, বারান্দা',
          '2 years',
          '২ বছর',
        ],
        [
          'Fittings',
          'ফিটিংস',
          'Doors, windows, sanitary, electrical points',
          'দরজা, জানালা, স্যানিটারি, বৈদ্যুতিক পয়েন্ট',
          '2 years',
          '২ বছর',
        ],
        [
          'Common equipment',
          'সাধারণ যন্ত্রপাতি',
          'Lift, generator, pumps (with the makers’ warranty)',
          'লিফট, জেনারেটর, পাম্প (নির্মাতার ওয়ারেন্টিসহ)',
          'As per maker',
          'নির্মাতা অনুযায়ী',
        ],
      ].map(([a, ab, b, bb, c, cb]) => ({ label: l(a, ab), a: l(b, bb), b: l(c, cb) })),
    },
    {
      blockType: 'geSteps',
      style: 'cards',
      background: 'paper',
      heading: l('How a request is handled', 'অনুরোধ যেভাবে সমাধান হয়'),
      steps: pairs([
        [
          'You report it',
          'আপনি জানান',
          'Use the form, WhatsApp a photo or call after-sales.',
          'ফর্ম পূরণ করুন, হোয়াটসঅ্যাপে ছবি পাঠান বা কল করুন।',
        ],
        [
          'An engineer visits',
          'ইঞ্জিনিয়ার আসেন',
          'At a time that suits you, to check and plan the repair.',
          'আপনার সুবিধামতো সময়ে, দেখে মেরামতের পরিকল্পনা করেন।',
        ],
        [
          'Fixed and signed off',
          'মেরামত ও স্বাক্ষর',
          'You check the work and sign the job sheet.',
          'আপনি কাজ দেখে জব শিটে সই করেন।',
        ],
      ]),
    },
    {
      blockType: 'geAccordion',
      heading: l('Homeowner questions', 'বাড়ির মালিকদের প্রশ্ন'),
      numbered: false,
      openFirst: true,
      background: 'white',
      items: pairs([
        [
          'My warranty has ended. Can you still help?',
          'ওয়ারেন্টি শেষ। তবুও কি সাহায্য পাব?',
          'Yes. We repair at cost and can recommend trusted contractors.',
          'হ্যাঁ। খরচে মেরামত করি এবং বিশ্বস্ত ঠিকাদারের পরামর্শ দিই।',
        ],
        [
          'Who looks after the common areas?',
          'সাধারণ জায়গা কে দেখে?',
          'The owners’ association, with our support for the first year after handover.',
          'মালিক সমিতি, হস্তান্তরের পর প্রথম বছর আমাদের সহায়তায়।',
        ],
        [
          'Can I change the layout of my flat?',
          'ফ্ল্যাটের লে-আউট কি বদলাতে পারি?',
          'Talk to us first: walls and columns that carry load must never be cut.',
          'আগে আমাদের সাথে কথা বলুন: ভারবহনকারী দেয়াল ও কলাম কখনো কাটা যাবে না।',
        ],
      ]),
    },
  ],
})

/* ------------------------------------------------------------------ */
/* Homeowner stories                                                    */
/* ------------------------------------------------------------------ */

const storiesPage = () => ({
  title: 'Homeowner stories',
  slug: 'homeowner-stories',
  hero: { type: 'none' },
  meta: {
    title: 'Homeowner stories',
    description: 'Families who bought a Pushpo Homes apartment, in their own words.',
  },
  layout: [
    {
      blockType: 'geHero',
      breadcrumb: l('Homeowner stories', 'বাড়ির মালিকদের গল্প'),
      heading: l('2,500 families.\nHere are *a few*.', '২,৫০০ পরিবার।\nতাদের *কয়েকজন*।'),
      text: l(
        'Buyers from Dhaka and from 23 countries abroad — in their own words.',
        'ঢাকা ও বিদেশের ২৩টি দেশের ক্রেতা — তাদের নিজেদের কথায়।',
      ),
      image: img('family'),
      sideImage: img('interior'),
    },
    {
      blockType: 'geTestimonials',
      heading: l('In their words', 'তাদের কথায়'),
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
      blockType: 'geStats',
      style: 'light',
      items: [
        ['2,500', '২,৫০০', '+', 'families housed', 'পরিবারের আবাস'],
        ['23', '২৩', '', 'countries our buyers live in', 'দেশে আমাদের ক্রেতারা থাকেন'],
        ['11 / 12', '১১ / ১২', '', 'projects handed over on time', 'প্রকল্প সময়মতো হস্তান্তর'],
        ['94', '৯৪', '%', 'service requests solved in 48 hours', 'সার্ভিস অনুরোধ ৪৮ ঘণ্টায় সমাধান'],
      ].map(([v, vb, s, t, tb]) => ({ value: l(v, vb), suffix: l(s, s), label: l(t, tb) })),
    },
    {
      blockType: 'geImageText',
      image: img('interior'),
      imagePosition: 'left',
      eyebrow: l('Handover day · Bashundhara', 'হস্তান্তরের দিন · বসুন্ধরা'),
      heading: l(
        '“We walked 140 points with the engineer.”',
        '“ইঞ্জিনিয়ারের সাথে ১৪০টি পয়েন্ট দেখেছি।”',
      ),
      text: l(
        'The Karims checked every tap, socket and window before taking the keys. Two small fixes were done the same week — and the owners’ association was set up before they moved in.',
        'চাবি নেওয়ার আগে করিম পরিবার প্রতিটি কল, সকেট ও জানালা দেখেছেন। দুটি ছোট মেরামত সেই সপ্তাহেই হয়েছে — আর উঠার আগেই মালিক সমিতি গঠন হয়েছে।',
      ),
    },
    {
      blockType: 'geImageText',
      image: img('towers'),
      imagePosition: 'right',
      eyebrow: l('Bought from Toronto · Riviera', 'টরন্টো থেকে কেনা · রিভিয়েরা'),
      heading: l('“I never had to fly home.”', '“একবারও দেশে আসতে হয়নি।”'),
      text: l(
        'Shahidul booked by video call, signed digitally and gave his brother power of attorney for the registry. Monthly photo reports showed every floor going up.',
        'শহিদুল ভিডিও কলে বুক করেছেন, ডিজিটালি সই করেছেন এবং রেজিস্ট্রির জন্য ভাইকে পাওয়ার অব অ্যাটর্নি দিয়েছেন। মাসিক ছবির রিপোর্টে প্রতিটি তলা ওঠা দেখেছেন।',
      ),
    },
    {
      blockType: 'geCtaBand',
      style: 'gold',
      heading: l('Become our next story.', 'আমাদের পরের গল্প হোন।'),
      text: l(
        'See a project in person — we pick you up for free inside Dhaka.',
        'নিজের চোখে একটি প্রকল্প দেখুন — ঢাকার ভেতরে বিনা খরচে নিয়ে যাই।',
      ),
      links: [
        {
          label: l('Book a site visit', 'সাইট ভিজিট বুক করুন'),
          url: '/book-a-visit',
          style: 'solid',
        },
      ],
    },
  ],
})

/* ------------------------------------------------------------------ */
/* Privacy policy and Terms                                             */
/* ------------------------------------------------------------------ */

const legalHero = (crumbEn: string, crumbBn: string, en: string, bn: string) => ({
  blockType: 'geHero',
  breadcrumb: l(crumbEn, crumbBn),
  heading: l(crumbEn, crumbBn),
  text: l(en, bn),
})

const privacyPage = () => ({
  title: 'Privacy policy',
  slug: 'privacy-policy',
  hero: { type: 'none' },
  meta: {
    title: 'Privacy policy',
    description: 'How Pushpo Homes collects, uses and protects the information you share with us.',
  },
  layout: [
    legalHero(
      'Privacy policy',
      'গোপনীয়তা নীতি',
      'How we collect, use and protect the information you share with us.',
      'আপনি যে তথ্য দেন তা আমরা কীভাবে সংগ্রহ, ব্যবহার ও সুরক্ষা করি।',
    ),
    {
      blockType: 'geText',
      note: l('Last updated: 23 November 2026', 'সর্বশেষ হালনাগাদ: ২৩ নভেম্বর ২০২৬'),
      content: legal([
        P(
          'This policy explains what information Pushpo Homes (“we”, “us”) collects through this website and how we use it. Please read it together with our Terms & conditions.',
        ),
        H('What we collect'),
        UL([
          'Details you type into our forms: your name, phone number, email, the project you are interested in and your message.',
          'Visit and service requests: the date, time and type of visit, your flat number and the problem you report.',
          'Basic technical data from your browser, such as pages visited, used to keep the site working and secure.',
        ]),
        H('How we use it'),
        UL([
          'To call, message or email you about your enquiry, visit or service request.',
          'To prepare price sheets, payment plans and documents you ask for.',
          'To improve the website and our service.',
        ]),
        P(
          'We do not sell your information. We never share your number with other companies for their marketing.',
        ),
        H('Who can see it'),
        P(
          'Only our staff who handle sales, after-sales and customer care, and the service providers who host this website for us. If the law requires it, we may share information with the authorities.',
        ),
        H('How long we keep it'),
        P(
          'We keep enquiries for as long as we need them to serve you, and buyer records for as long as the law requires.',
        ),
        H('Your choices'),
        UL([
          'Ask us what information we hold about you.',
          'Ask us to correct or delete your details.',
          'Ask us to stop calling or messaging you.',
        ]),
        P('Write to info@pushpohomes.com or call +880 1700-000000.'),
        H('Changes'),
        P('We may update this policy. The date at the top shows the latest version.'),
      ]),
    },
  ],
})

const termsPage = () => ({
  title: 'Terms & conditions',
  slug: 'terms',
  hero: { type: 'none' },
  meta: {
    title: 'Terms & conditions',
    description: 'The terms for using the Pushpo Homes website.',
  },
  layout: [
    legalHero(
      'Terms & conditions',
      'শর্তাবলি',
      'The rules for using this website. Your purchase itself is governed by your sale agreement.',
      'এই ওয়েবসাইট ব্যবহারের নিয়ম। আপনার কেনাকাটা নিজে বিক্রয় চুক্তি অনুযায়ী পরিচালিত হয়।',
    ),
    {
      blockType: 'geText',
      note: l('Last updated: 23 November 2026', 'সর্বশেষ হালনাগাদ: ২৩ নভেম্বর ২০২৬'),
      content: legal([
        P(
          'By using this website you agree to these terms. If you do not agree, please do not use the site.',
        ),
        H('Information on this website'),
        UL([
          'Prices, availability, sizes, handover dates and images are shown in good faith but can change without notice.',
          'Images and 3D views may be artist’s impressions. The approved drawings and your sale agreement are the final reference.',
          'Calculators (EMI, instalments) give estimates only. Your bank and your agreement decide the actual amounts.',
        ]),
        H('Bookings and payments'),
        P(
          'Nothing on this website is a binding offer. A flat is only reserved when you sign a booking form and pay the booking money at our office or through our official bank account. We never ask for payments to personal accounts.',
        ),
        H('Holding a flat online'),
        P(
          'A “hold” request made on this website asks us to keep a unit for you for a short time. It becomes valid only when our team confirms it to you.',
        ),
        H('Your use of the website'),
        UL([
          'Give true information in our forms.',
          'Do not copy our content, images or documents for commercial use without our written permission.',
          'Do not try to break, overload or misuse the website.',
        ]),
        H('Links to other websites'),
        P('We are not responsible for the content of websites we link to, such as maps or banks.'),
        H('Law'),
        P('These terms are governed by the laws of Bangladesh. Courts in Dhaka have jurisdiction.'),
        H('Contact'),
        P('Questions about these terms: info@pushpohomes.com, +880 1700-000000.'),
      ]),
    },
  ],
})

export const morePages = (_ids: Ids, forms: Forms) => [
  bookVisitPage(forms),
  emiPage(),
  buyersGuidePage(),
  afterSalesPage(forms),
  storiesPage(),
  privacyPage(),
  termsPage(),
]
