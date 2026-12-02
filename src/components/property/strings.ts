/**
 * Goldeneye: fixed labels of the property page (English).
 * The word for one box follows the base type: plot (land), apartment (flat), room (hotel).
 * Kept in one place so the Bangla front end can add a `bn` copy later.
 */
import type { BaseType } from '@/lib/property/constants'

const UNIT: Record<BaseType, { one: string; many: string }> = {
  land: { one: 'plot', many: 'plots' },
  flat: { one: 'apartment', many: 'apartments' },
  hotel: { one: 'room', many: 'rooms' },
}

const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1)

export const getPropertyStrings = (baseType: BaseType | null | undefined) => {
  const u = UNIT[baseType || 'flat'] // Pushpo: flats only
  const One = cap(u.one)
  const Many = cap(u.many)
  return {
    unit: u.one,
    units: u.many,
    home: 'Home',
    projects: 'Projects',
    explorePlots: `Explore ${u.many}`,
    requestCallback: 'Request a callback',
    startingPrice: 'Starting price',
    plotSizes: `${One} sizes`,
    availability: 'Availability',
    ofPlots: (total: number) => ` of ${total} ${u.many}`,
    plotHandover: 'Handover',
    nav: {
      overview: 'Overview',
      plots: Many,
      calc: 'Calculator',
      masterPlan: 'Master plan',
      plotLayouts: 'Layouts',
      gallery: 'Gallery',
      constructionProgress: 'Progress',
      location: 'Location',
      paperwork: 'Documents',
      paymentPlans: 'Payment',
      faq: 'FAQ',
    } as Record<string, string>,
    amenities: 'Amenities',
    plotExplorer: `${One} explorer`,
    pickYourPlot: `Pick your ${u.one}.`,
    availableIn: (tab: string) => ` available in ${tab}`,
    all: 'All',
    road: 'Road',
    status: { available: 'Available', reserved: 'Reserved', sold: 'Sold' },
    selected: 'Selected',
    corner: 'Corner',
    cornerPlus: (pct: number) => `Corner (+${pct}%)`,
    selectedPlot: `Selected ${u.one}`,
    size: 'Size',
    facing: 'Facing',
    roadWidth: 'Road',
    plotPrice: `${One} price`,
    bookingMoney: (amount: string, pct: number) => `Booking money ${amount} (${pct}%)`,
    enquire: 'Enquire',
    instalments: 'Instalments',
    priceAndInstalments: 'Price & instalments',
    paidYourWay: (code: string) => `${One} ${code}, paid your way.`,
    plotSize: `${One} size`,
    cornerPremium: 'Corner premium',
    downPayment: 'Down payment',
    instalmentPeriod: 'Instalment period',
    months: (n: number) => `${n} months`,
    calcNote:
      'Interest-free developer instalments. Registration and stamp duty are paid separately to the government.',
    monthlyInstalment: 'Monthly instalment',
    totalPrice: 'Total price',
    bookingAtSigning: (pct: number) => `Booking (${pct}%, at signing)`,
    downWithin30: 'Down payment (within 30 days)',
    balanceOver: (n: number) => `Balance over ${n} months`,
    priceOnRequest: 'Price on request',

    /* enquiry card */
    interested: `Interested in ${u.one === 'apartment' ? 'an' : 'a'} ${u.one}?`,
    interestedText: 'A relationship manager will call within 2 hours.',
    soldLeft: (sold: number, total: number, left: number) =>
      `${sold} of ${total} ${u.many} sold · ${left} left`,
    fullName: 'Full name',
    yourName: 'Your name',
    phone: 'Phone',
    phonePlaceholder: '01XXX-XXXXXX',
    message: 'Message',
    optional: '(optional)',
    enquiryMessage: (code: string, title: string) =>
      `I’m interested in ${u.one} ${code}${title ? ` (${title})` : ''}.`,
    enquiryThanks: (code: string) =>
      code
        ? `Thank you — we’ll call you about ${u.one} ${code} shortly.`
        : 'Thank you — we’ll call you shortly.',
    call: 'Call',
    whatsapp: 'WhatsApp',
    bookVisit: 'Prefer a site visit? Book one →',
    sending: 'Sending…',
    formError: 'Sorry, something went wrong. Please call or WhatsApp us.',
    phoneError: 'Please enter a valid Bangladeshi mobile number (01XXX-XXXXXX).',
    nameError: 'Please enter your name.',

    /* sections */
    zoomIn: 'Zoom in',
    zoomOut: 'Zoom out',
    area: 'Area',
    typicalHome: 'Typical home',
    farCoverage: 'FAR / ground coverage',
    availableNow: 'Available now',
    countUnits: (n: number) => `${n} ${n === 1 ? u.one : u.many}`,
    buildableArea: 'Buildable area',
    openPhoto: (alt: string) => `Open photo: ${alt}`,
    photoViewer: 'Photo viewer',
    close: 'Close',
    previous: 'Previous',
    next: 'Next',
    watchFilm: 'Watch film',
    tour360: '360° tour',
    complete: 'complete',
    now: 'Now',
    target: 'Target',
    latestUpdates: 'Latest site updates',
    getDirections: 'Get directions ↗',
    view: 'View',
    paperworkStatus: {
      verified: '✓ Verified',
      inProcess: '… In process',
      notAvailable: '— Not available',
    } as Record<string, string>,
    remain: (n: number) => `Only ${n} ${n === 1 ? u.one : u.many} remain`,
    hold: (code: string) => (code ? `Hold ${code}` : `Hold a ${u.one}`),
    holdThanks: (code: string, hours: number) =>
      `Thanks — ${code ? `${u.one} ${code}` : `your ${u.one}`} is on hold for ${hours} hours. We’ll call you shortly.`,
    name: 'Name',
    brochureTitle: (title: string) => `Get the ${title} brochure`,
    brochureFallback:
      'Master plan, price list, documents and payment plans. We’ll send it to your WhatsApp too.',
    phoneWhatsapp: 'Phone / WhatsApp',
    downloadPdf: 'Download PDF',
    brochureThanks: 'Thank you! Your download is starting.',
    brochureThanksNoFile: 'Thank you! We’ll send the brochure to your WhatsApp shortly.',
    from: 'From',
  }
}

export type PropertyStrings = ReturnType<typeof getPropertyStrings>

/** English labels for land (kept for places that do not know the base type). */
export const propertyStrings = getPropertyStrings('flat')
