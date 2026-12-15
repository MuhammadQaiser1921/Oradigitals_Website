const {
  caseStudiesData,
  getCaseStudy,
  getAllCaseStudies,
  generateCaseStudyPage,
} = require('./case-studies-data')
const { shareImage } = require('./share-images')
const { pageHeroes } = require('./page-heroes')

// Listing cards are built from the case study registry so they always match the full case study pages
function caseStudyCards() {
  return caseStudiesData.map(({ slug, categoryKey, category, client, clientLogo, title, summary, challenge, solution, metrics, techStack }) => ({
    slug,
    categoryKey,
    category,
    client,
    clientLogo,
    title,
    summary,
    challenge,
    solution,
    metrics,
    techStack,
  }))
}

// Case studies whose project used a service (each case study lists its `services`), shown on that service's page
function relatedCaseStudies(serviceSlug) {
  const slugs = caseStudiesData
    .filter((cs) => (cs.services || []).some((slug) => slug === serviceSlug || slug.startsWith(`${serviceSlug}/`)))
    .map((cs) => cs.slug)
  return caseStudyCards().filter((card) => slugs.includes(card.slug))
}

// Home case study showcase: one wide card per case study with tags, three figures, logo and technologies
// slugs: which case studies to show, in that order (all of them when left out)
function caseStudyShowcase(slugs) {
  const list = slugs ? slugs.map((slug) => caseStudiesData.find((cs) => cs.slug === slug)).filter(Boolean) : caseStudiesData
  return list.map((cs) => ({
    client: cs.client,
    href: `/customers/case-studies/${cs.slug}`,
    tags: [cs.category, cs.industry.split(/,| & | and /)[0].trim()],
    text: cs.subtitle,
    figures: (cs.metrics || cs.highlights || []).slice(0, 3).map(({ value, label }) => ({ value, label })),
    logo: cs.clientLogo,
    screenshot: cs.screenshot || null,
    tech: (cs.techStack || []).slice(0, 4),
  }))
}

// Screens from software we've built, shown as two drifting rows of window frames in the Home hero (as on
// PixelPK). Screenshots go in public/images/work/; `image` stays null until a real one is supplied. Frames without
// one are left out of the hero row. Only frames with a
// screenshot are shown, and the wall is left out until at least three have one, so it never repeats one image.
const softwareScreens = [
  {
    title: 'Vacuum Forming Quality Prediction',
    client: 'Machine-learning app',
    href: '/services/app-development',
    image: '/public/images/work/vacuum-forming-quality.png',
    imageAlt: 'Vacuum Forming Quality Prediction System: machine settings, a predicted quality score and a trend chart',
    // The screenshot is wider than the frame, so the frame shows its left side (title and control panel)
    imagePosition: 'left top',
    icon: 'chart',
  },
  {
    title: 'Order Management System',
    client: 'Treet Corporation',
    href: '/customers/case-studies/treet-corporation',
    image: '/public/images/work/treet-oms-dashboard.jpg',
    imageAlt: 'OMS dashboard: order, sale and pending FBR, dispatch and verification totals above the orders summary',
    imagePosition: 'left top',
    placeholder: 'OMS order dashboard',
    icon: 'monitor',
  },
  {
    title: 'Prep Center ERP',
    client: 'PrepSaas',
    href: '/customers/case-studies/prepsaas',
    image: '/public/images/work/prepsaas-dashboard.jpg',
    imageAlt: 'PrepSaas prep center dashboard: monthly and yearly earnings, what needs attention and work in progress',
    imagePosition: 'left top',
    placeholder: 'prep center dashboard',
    icon: 'monitor',
  },
  {
    title: 'Daraz Marketplace Orders',
    client: 'Treet Corporation',
    href: '/customers/case-studies/treet-daraz-integration',
    image: null,
    placeholder: 'Daraz orders in the OMS',
    icon: 'shopping',
  },
  {
    title: 'Store, Stock & Courier Sync',
    client: 'Primmeshiper',
    href: '/customers/case-studies/primmeshiper',
    image: null,
    placeholder: 'order and courier screen',
    icon: 'truck',
  },
  {
    title: 'UAE VAT & Bank Reconciliation',
    client: 'InvestMenter Dubai',
    href: '/customers/case-studies/investmenter-dubai',
    image: null,
    placeholder: 'VAT return or reconciliation screen',
    icon: 'chart',
  },
  {
    title: 'EastFTP',
    client: 'OraDigitals product',
    href: '/products/eastftp',
    image: null,
    placeholder: 'EastFTP main window',
    icon: 'desktop',
  },
  {
    title: 'Pimidrome',
    client: 'OraDigitals product',
    href: '/products/pimidrome',
    image: null,
    placeholder: 'Pimidrome mapping screen',
    icon: 'refresh',
  },
]
// Only frames with a real screenshot are shown (locally too), and the row is left out until there are three
const heroScreens = (() => {
  const withImages = softwareScreens.filter((item) => item.image)
  return withImages.length >= 3 ? withImages : []
})()

// How we connect Oracle to other systems (Home): one Oracle box (E-Business Suite and Fusion Cloud, since either can
// connect to every system) on the left, the middleware in the centre, the systems the data reaches on the right.
// Every 5 seconds one route ([middleware, system]) lights up with an orange signal from EBS or Fusion, picked at random;
// a `twoWay` middleware (the OMS) also sends data back to Oracle, so some of its signals run from it to Oracle.
// Logos are the brands' own files in public/images/integrations/: Oracle, PTC, ZATCA, Boomi, Shopify, WooCommerce, Daraz,
// Amazon, eBay, MCB and Bank Alfalah
// from Wikipedia / Wikimedia Commons; FBR, FTA, Haball, TCS, Leopards and Flick from their own websites; DHL from
// Simple Icons. Each connected system shows as a round logo badge with its `short` name (or `name`) underneath.
const integrationMap = {
  columns: [
    { id: 'oracle', label: 'Oracle ERP' },
    { id: 'middleware', label: 'Middleware' },
    { id: 'targets', label: 'Connected systems' },
  ],
  oracleLogo: '/public/images/integrations/oracle.svg',
  sources: [
    { id: 'ebs', name: 'E-Business Suite' },
    { id: 'fusion', name: 'Fusion Cloud' },
  ],
  middleware: [
    { id: 'haball', name: 'Haball', note: 'FBR digital invoicing', logo: '/public/images/integrations/haball.png', logoClass: 'imap-logo-haball' },
    { id: 'flick', name: 'Flick', note: 'ZATCA and UAE e-invoicing', logo: '/public/images/integrations/flick.svg', logoClass: 'imap-logo-flick' },
    { id: 'oms', name: 'Custom OMS', note: 'Order management', icon: 'layers', row: '4 / span 3', twoWay: true },
    { id: 'boomi', name: 'Dell Boomi', note: 'Integration platform (iPaaS)', logo: '/public/images/integrations/boomi.svg', logoClass: 'imap-logo-boomi', row: '7' },
  ],
  // Systems the data reaches, in clusters grouped by kind; `col: 2` puts a cluster in the right-hand column
  targets: [
    {
      id: 'tax-pk',
      label: 'Tax authorities: Pakistan',
      icon: 'tax',
      items: [
        { id: 'fbr', name: 'FBR, Federal Board of Revenue', short: 'FBR', logo: '/public/images/integrations/fbr.png', logoClass: 'imap-logo-fbr' },
        { id: 'pra', name: 'Punjab Revenue Authority', short: 'PRA', logo: '/public/images/integrations/pra.png', logoClass: 'imap-logo-pra' },
      ],
    },
    {
      id: 'tax-gulf',
      col: 2,
      label: 'Tax authorities: Saudi Arabia and UAE',
      icon: 'tax',
      items: [
        { id: 'zatca', name: 'ZATCA, Saudi Arabia', short: 'ZATCA', logo: '/public/images/integrations/zatca-emblem.png', logoClass: 'imap-logo-zatca' },
        { id: 'fta', name: 'Federal Tax Authority, UAE', short: 'FTA (UAE)', logo: '/public/images/integrations/fta.png', logoClass: 'imap-logo-fta' },
      ],
    },
    {
      id: 'couriers',
      label: 'Couriers',
      icon: 'truck',
      items: [
        { id: 'tcs', name: 'TCS', logo: '/public/images/integrations/tcs.png', logoClass: 'imap-logo-tcs' },
        { id: 'leopards', name: 'Leopards Courier', short: 'Leopards', logo: '/public/images/integrations/leopards.png', logoClass: 'imap-logo-leopards' },
        { id: 'dhl', name: 'DHL', logo: '/public/images/integrations/dhl.svg', logoClass: 'imap-logo-dhl' },
      ],
    },
    {
      id: 'stores',
      col: 2,
      label: 'Online stores and marketplaces',
      icon: 'shopping',
      items: [
        { id: 'shopify', name: 'Shopify', logo: '/public/images/integrations/shopify.svg', logoClass: 'imap-logo-shopify' },
        { id: 'woocommerce', name: 'WooCommerce', logo: '/public/images/integrations/woocommerce.svg', logoClass: 'imap-logo-woo' },
        { id: 'daraz', name: 'Daraz', logo: '/public/images/integrations/daraz.png', logoClass: 'imap-logo-daraz' },
        { id: 'amazon', name: 'Amazon', logo: '/public/images/integrations/amazon.svg', logoClass: 'imap-logo-amazon' },
        { id: 'ebay', name: 'eBay', logo: '/public/images/integrations/ebay.svg', logoClass: 'imap-logo-ebay' },
      ],
    },
    {
      id: 'banks',
      col: 2,
      label: 'Banks',
      icon: 'bank',
      items: [
        { id: 'mcb', name: 'MCB Bank', logo: '/public/images/integrations/mcb.svg', logoClass: 'imap-logo-mcb' },
        { id: 'alfalah', name: 'Bank Alfalah', logo: '/public/images/integrations/alfalah.png', logoClass: 'imap-logo-alfalah' },
        { id: 'bank', name: 'Other banks', icon: 'bank' },
      ],
    },
    {
      id: 'plm',
      label: 'Product lifecycle (PLM)',
      icon: 'layers',
      items: [{ id: 'plm', name: 'Windchill PLM', logo: '/public/images/integrations/ptc.svg', logoClass: 'imap-logo-ptc' }],
    },
  ],
  routes: [
    ['haball', 'fbr'],
    ['haball', 'pra'],
    ['flick', 'zatca'],
    ['flick', 'fta'],
    ['oms', 'tcs'],
    ['oms', 'leopards'],
    ['oms', 'dhl'],
    ['oms', 'shopify'],
    ['oms', 'woocommerce'],
    ['oms', 'daraz'],
    ['oms', 'amazon'],
    ['oms', 'ebay'],
    ['oms', 'mcb'],
    ['oms', 'alfalah'],
    ['oms', 'bank'],
    ['boomi', 'plm'],
  ],
}

// Client reviews, quoted word for word. `rating` is only set when the client actually gave a star rating
// with the review. No country names (owner, 1 Dec 2026). The case-study quotes for Primmeshiper and
// InvestMenter were removed on 1 Dec 2026 as untrue; add a client's quote here only once they have given it.
const clientReviews = [
  {
    author: 'D-Translation Ltd',
    role: 'Herwig Rogaar, Director',
    quote: 'Thank you for doing a great job. For sure I will contact you again.',
    rating: 5,
    logo: '/public/images/dtranslation-logo.png',
  },
  // Two separate projects; capitalisation added and an emoji left out, wording otherwise as written
  {
    author: 'Primmeshiper',
    role: 'Ertan',
    quote: 'Very accommodating and professional, understands me despite my poor English and helps. He is very good at English and programming.',
    rating: 5,
    logo: '/public/images/primmeshiper-logo.png',
  },
  {
    author: 'Primmeshiper',
    role: 'Ertan',
    quote: 'Very understanding and very patient, very grateful for your support and professional work, thank you once again.',
    rating: 5,
    logo: '/public/images/primmeshiper-logo.png',
  },
  // Individual clients, no company given
  {
    author: 'Hakan',
    quote: 'Great guy and team he works with. Good quality service.',
    rating: 5,
  },
  {
    author: 'Ann',
    // Large featured review on the Home page (owner, 1 Dec 2026)
    featured: true,
    quote: 'Faisal and his team went above and beyond to provide what I wanted. The communication was great, and they did accommodate a lot of revisions. I will work with Faisal again and again and again. Thank you!',
    rating: 5,
  },
  {
    author: 'Martin Barbenik',
    quote: 'Perfect service, they do all the things like I wanted.',
    rating: 5,
  },
]

// Filter buttons above the case study cards (Customers and Case Studies pages)
const caseStudyCategories = [
  { key: 'all', label: 'All Case Studies' },
  { key: 'erp', label: 'Oracle ERP & SCM' },
  { key: 'commerce', label: 'Commerce & Logistics' },
  { key: 'fintech', label: 'FinTech & Corporate Tax' },
]

function clientTestimonials() {
  return clientReviews
}

// Leadership & Team page. Names, roles and the directors' photos are confirmed.
// Team members show their initials until an `image` path (e.g. /public/images/team/<name>.jpg) is added.
const founder = {
  name: 'Muhammad Faisal',
  role: 'CEO & Founder',
  email: 'muhammadfaisal@oradigitals.com',
  image: '/public/images/team/muhammad-faisal.jpg',
  intro: [
    'Muhammad Faisal founded OraDigitals to give businesses that run on Oracle ERP one partner for the systems around it: tax authority e-invoicing, bank and courier APIs, online stores, and custom applications.',
    'As CEO, Muhammad leads client delivery and the engineering team, from scoping new integrations to overseeing projects such as the custom order management system built for Treet Corporation.',
  ],
}

const teamMembers = [
  { name: 'Muhammad Zeeshan Shafi', role: 'ERP Functional Consultant' },
  { name: 'Tahir Sardar', role: 'Oracle EBS Developer' },
  { name: 'Zohaib Ahmad', role: 'Oracle EBS Developer', image: '/public/images/team/zohaib-ahmad.jpg' },
  { name: 'Awais Rasheed', role: 'IT Administrator', image: '/public/images/team/awais-rasheed.jpg' },
  { name: 'Muhammad Abdullah', role: 'Oracle EBS Developer', image: '/public/images/team/muhammad-abdullah.jpg' },
  { name: 'Hammad Hadi', role: 'Oracle EBS Developer' },
  { name: 'Muhammad Rizwan', role: 'OIC Developer' },
  { name: 'Uzair Farooq', role: 'OIC Developer', image: '/public/images/team/uzair-farooq.jpg' },
  { name: 'Muhammad Zain', role: 'Oracle EBS Developer' },
  { name: 'Muhammad Qaiser', role: 'Oracle EBS Developer', image: '/public/images/team/muhammad-qaiser.jpg' },
]

// Directors as registered with SECP (Compliance page)
const directors = [
  { name: 'Muhammad Faisal', role: 'Director · CEO & Founder', email: 'muhammadfaisal@oradigitals.com', phone: '+92 335 5546497', image: founder.image },
  { name: 'Muhammad Qaiser', role: 'Director', email: 'qaiser@oradigitals.com', phone: '+92 314 8634682', image: '/public/images/team/muhammad-qaiser.jpg' },
]

// Principal line of business, word for word from the SECP-registered Memorandum of Association (Compliance page)
const registeredObjects = [
  {
    clause: '(a)',
    heading: 'Software consultancy and IT services',
    text: 'The principal line of business of the company shall be to establish the business of consultancy in the field of software development and to provide services of project management, IT requirements management, system analysis and design, programming, software testing, software quality assurance, outsourcing of IT and telecommunication services, IT consultancy and IT process development services to the international or domestic markets and to obtain and sustain the latest technology for the purpose of business and to carry on research and development in the field of Computer Sciences.',
  },
  {
    clause: '(b)',
    heading: 'Computer products, system integration and bureau services',
    text: 'The principal business of the Company to carryon business of consultancy, suppliers and dealers in products and services of all kinds of computers their accessories and software, hardware, system integration, multimedia computer bureau services and all kinds of data entries, information technology computer comprising or constituting components of or being associated with or for use in or in connection with and suppliers services, in relation to hardware, software, information technology, computer technology, bureau services system, design system in relation to services of all distribution relating to all such services technologies products which can conveniently be developed programmed supplied or dealt in by the company and to provide all support or services connected therewith by whatever name called.',
  },
  {
    clause: '(c)',
    heading: 'Data processing, software development centres and training',
    text: 'The principal line of business of the company shall be to establish and run data processing centers, computer centers, software development centers, offices and to provide consultancy and data processing software development services, both application packages and operating systems and other services, and to impart training of electronic data processing, computer software and hardware to customers and others and to buy, sell, export, import of software, hardware and establishment of incidental infrastructural facilities, subject to permission of relevant authorities.',
  },
]

// Product registry: drives the Products menu, the /products cards and each /products/:slug page
const products = [
  {
    slug: 'eastftp',
    icon: 'folder',
    name: 'EastFTP',
    tagline: 'Desktop Scheduled FTPS Sync Client',
    text: 'JavaFX desktop software for scheduled, encrypted FTPS downloads, with files delivered automatically to folders on your local servers.',
    features: [
      'Scheduled background multi-threaded FTPS downloads',
      'Configurable polling intervals and retry queues',
      'Local folder directory structure mirroring',
      'Secure credential vaulting and detailed audit logging',
    ],
    // Product page: what it does (cards), who it is for, questions
    capabilities: [
      { icon: 'speed', title: 'Scheduled downloads', text: 'Downloads run in the background on the schedule you set, using several threads so large batches finish sooner.' },
      { icon: 'lock', title: 'Encrypted transfers', text: 'Files move over FTPS, so data is encrypted between the remote server and your network.' },
      { icon: 'refresh', title: 'Polling and retries', text: 'Set how often each source is checked; failed transfers go into a retry queue instead of being lost.' },
      { icon: 'folder', title: 'Folder mirroring', text: 'The remote folder structure is copied to your local folders, so files land exactly where your systems expect them.' },
      { icon: 'shield', title: 'Stored credentials', text: 'Server logins are kept in a secure credential store rather than in plain configuration files.' },
      { icon: 'document', title: 'Audit log', text: 'Every connection and file transfer is logged, so you can show what arrived and when.' },
    ],
    audience: [
      { icon: 'building', title: 'Finance and operations teams', text: 'Teams that receive bank statements, reports or partner files on an FTPS server every day.' },
      { icon: 'desktop', title: 'IT administrators', text: 'Admins who want a scheduled desktop client instead of scripts that are hard to monitor.' },
      { icon: 'layers', title: 'ERP integrations', text: 'Businesses whose ERP imports files from a local folder that needs to be filled on time.' },
    ],
    faq: [
      { question: 'Where does EastFTP run?', answer: 'EastFTP is a JavaFX desktop application installed on a computer or server in your network, on-premise or in your private cloud.' },
      { question: 'Can we try it before buying?', answer: 'Yes. Request a demo and we will show EastFTP working with a setup like yours and discuss licensing.' },
      { question: 'Can it be customised for our servers?', answer: 'Tell us about your servers, folders and schedule in the demo request, and we will confirm what fits as it is and what we would need to adjust.' },
    ],
  },
  {
    slug: 'pimidrome',
    icon: 'refresh',
    name: 'Pimidrome',
    tagline: 'Multi-Format Data Migration Engine',
    text: 'Enterprise data migration and conversion suite for cross-platform legacy format transformations and recurring scheduled batch operations.',
    features: [
      'Structured data extraction from legacy flat files & databases',
      'Configurable column mapping and validation logic',
      'Automated XML, CSV, and JSON data transformations',
      'Built-in error logging and recovery checkpoints',
    ],
    capabilities: [
      { icon: 'database', title: 'Legacy extraction', text: 'Pulls structured data out of legacy flat files and databases, ready to move to a new platform.' },
      { icon: 'layers', title: 'Column mapping', text: 'Map source columns to target fields in configuration, without writing a new script for every file.' },
      { icon: 'shield', title: 'Validation rules', text: 'Check records against your rules during conversion, so bad data is caught before it reaches the new system.' },
      { icon: 'file', title: 'XML, CSV and JSON', text: 'Convert between XML, CSV and JSON as part of the same migration run.' },
      { icon: 'sync', title: 'Scheduled batches', text: 'Run recurring conversions on a schedule, not just a one-off migration.' },
      { icon: 'document', title: 'Error log and checkpoints', text: 'Errors are logged and checkpoints let a stopped run continue from where it stopped instead of starting again.' },
    ],
    audience: [
      { icon: 'refresh', title: 'System replacements', text: 'Companies moving from an old system to a new ERP that need their history carried over cleanly.' },
      { icon: 'api', title: 'Recurring data feeds', text: 'Teams that receive files from partners in one format and need them in another, every day or week.' },
      { icon: 'users', title: 'IT and data teams', text: 'Teams that want mapping and validation in configuration rather than one-off scripts.' },
    ],
    faq: [
      { question: 'Is Pimidrome only for one-off migrations?', answer: 'No. It handles one-off migrations and recurring scheduled conversions, such as a daily partner file in a different format.' },
      { question: 'Can we try it before buying?', answer: 'Yes. Request a demo with a sample of your data format, and we will show the mapping and validation working on it.' },
      { question: 'Where does Pimidrome run?', answer: 'It is deployed on-premise or in your private cloud, so your data stays in your environment.' },
    ],
  },
]

function productCards() {
  return products.map((product) => ({
    id: product.slug,
    icon: product.icon,
    title: product.name,
    subtitle: product.tagline,
    text: product.text,
    list: product.features,
    link: { href: `/products/${product.slug}`, label: `Explore ${product.name}` },
  }))
}

function productPage(product) {
  const demo = { label: `Request ${product.name} Demo`, href: `/contact?product=${product.name}` }
  return {
    title: `${product.name} - ${product.tagline} - OraDigitals`,
    description: product.text,
    image: shareImage(`product-${product.slug}`),
    sections: [
      {
        component: 'cards',
        props: {
          id: 'capabilities',
          titleMain: `What ${product.name} does`,
          titleSub: 'features built for daily operations',
          description: product.text,
          columns: 3,
          cards: product.capabilities,
        },
      },
      {
        component: 'cards',
        props: {
          id: 'who-its-for',
          titleMain: 'Who it is for',
          titleSub: `teams that use ${product.name}`,
          columns: 3,
          cards: product.audience,
        },
      },
      {
        component: 'split',
        props: {
          title: 'Deployment and licensing',
          titleSub: 'on-premise or private cloud',
          text: 'Available for on-premise and private cloud deployment. Request a demo to see it with a setup like yours and to discuss licensing for your environment.',
          actions: [{ ...demo, style: 'primary' }],
          actionsAfterText: true,
          list: product.features,
        },
      },
      {
        component: 'faq',
        props: {
          id: 'product-faq',
          titleMain: 'Questions about ' + product.name,
          titleSub: 'before you request a demo',
          items: product.faq,
        },
      },
      {
        component: 'cta',
        props: {
          title: `Interested in ${product.name}?`,
          text: 'Request a demo or inquire about licensing for on-premise and private cloud deployment.',
          actions: [{ ...demo, style: 'primary' }],
        },
      },
    ],
  }
}

const site = {
  name: 'OraDigitals',
  legalName: 'ORADIGITALS (PRIVATE) LIMITED',
  tagline: 'Enterprise Digital Systems, Oracle ERP & Compliance Integrations',
  // Inboxes (owner, 2 Dec 2026): general enquiries and the contact form, job applications, internships.
  // Form emails go to these (src/mailer.js).
  email: 'info@oradigitals.com',
  careersEmail: 'hr@oradigitals.com',
  internshipEmail: 'internship@oradigitals.com',
  supportEmail: 'support@oradigitals.com',
  // Trustpilot profile and the free "Review Collector" TrustBox (ids from the owner's Trustpilot account)
  trustpilot: {
    url: 'https://www.trustpilot.com/review/oradigitals.com',
    businessUnitId: '69d07f2eb7e382150d9a6d83',
    collectorTemplateId: '56278e9abfbbba0bdcd568bc',
  },
  phone: '+92 335 5546497',
  phoneRaw: '+923355546497',
  phone2: '+92 309 1235777',
  phone2Raw: '+923091235777',
  address: 'Building No. 59, Street No. 1, Latifabad, Okara',
  cityAddress: 'Fateh Town, Okara, Pakistan',
  mapLink: 'https://maps.app.goo.gl/WTutNSjnZ2KM4qfB6',
  mapEmbed:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d428.2979914227311!2d73.45983337150201!3d30.819906556031672!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3922a7604f87bc7d%3A0x7c09f01c5c018f8b!2sOraDigitals%20Consultant!5e0!3m2!1sen!2s!4v1775035383138!5m2!1sen!2s',
  coordinates: '30.819985, 73.459976',
  secpNumber: '0298255',
  psebNumber: 'Z-25-17706/25',
  fbrNumber: 'G905514',
  praNumber: 'G905514-6',
  // Dun & Bradstreet D-U-N-S number (owner, 2 Dec 2026)
  dunsNumber: '775332506',
  secpVerificationLink: 'https://leap.secp.gov.pk/#/verify-company-info/0298255',
  // The footer lists only these main services, then links to the Services page for the rest
  footerServices: [
    { label: 'Oracle ERP Implementation', href: '/services/oracle-erp' },
    { label: 'Tax & E-Invoicing Integration', href: '/services/tax-e-invoicing' },
    { label: 'System Integration', href: '/services/system-integration' },
    { label: 'E-Commerce Solutions', href: '/services/ecommerce-solutions' },
    { label: 'App Development', href: '/services/app-development' },
  ],
  nav: [
    {
      label: 'Services',
      href: '/services',
      isMega: true,
      groups: [
        {
          heading: 'ERP, Apps & Data',
          items: [
            { label: 'Oracle ERP Implementation', href: '/services/oracle-erp', icon: 'oracle', desc: 'Oracle Fusion Cloud & EBS rollout' },
            { label: 'Custom ERP Solutions', href: '/services/custom-erp', icon: 'layers', desc: 'Tailored enterprise ERP workflows' },
            { label: 'App Development', href: '/services/app-development', icon: 'mobile', desc: 'Mobile, web & desktop apps' },
            { label: 'Oracle APEX Applications', href: '/services/oracle-apex', icon: 'code', desc: 'Rapid low-code database applications' },
            { label: 'System Upgrade & Migration', href: '/services/system-upgrade-migration', icon: 'refresh', desc: 'EBS, database & legacy system moves' },
            { label: 'Data Analytics & BI', href: '/services/data-analytics', icon: 'chart', desc: 'Dashboards, pipelines & forecasting' },
          ],
        },
        {
          // The heading links to the overview page; the items are its sub-services
          heading: 'Tax & E-Invoicing Integration',
          href: '/services/tax-e-invoicing',
          items: [
            { label: 'FBR Integration (Pakistan)', href: '/services/tax-e-invoicing/fbr-integration', icon: 'fbr', desc: 'Digital Invoicing & POS fiscalization' },
            { label: 'ZATCA Integration (Saudi Arabia)', href: '/services/tax-e-invoicing/zatca-integration', icon: 'zatca', desc: 'Fatoora Phase 1 & 2 e-Invoicing' },
            { label: 'Dubai FTA Integration (UAE)', href: '/services/tax-e-invoicing/dubai-fta-integration', icon: 'fta', desc: 'VAT & Corporate Tax compliance' },
          ],
        },
        {
          heading: 'System Integration',
          href: '/services/system-integration',
          items: [
            { label: 'Bank API Integration', href: '/services/system-integration/bank-integration', icon: 'bank', desc: 'Automated reconciliations & H2H' },
            { label: 'Courier & Logistics Integration', href: '/services/system-integration/courier-integration', icon: 'truck', desc: 'TCS, DHL, Leopard automated dispatch' },
          ],
        },
        {
          heading: 'E-Commerce Solutions',
          href: '/services/ecommerce-solutions',
          items: [
            { label: 'Shopify Plus Solutions', href: '/services/ecommerce-solutions/shopify-solutions', icon: 'shopify', desc: 'Custom apps & bi-directional sync' },
            { label: 'WordPress & WooCommerce', href: '/services/ecommerce-solutions/wordpress-woocommerce', icon: 'ecommerce', desc: 'Stores, custom plugins & scaling' },
            { label: 'E-Commerce Integration', href: '/services/ecommerce-solutions/ecommerce-integration', icon: 'api', desc: 'Store linked to ERP, payments & couriers' },
          ],
        },
      ],
    },
    {
      label: 'Products',
      href: '/products',
      submenu: products.map((product) => ({ label: product.name, href: `/products/${product.slug}`, desc: product.tagline })),
    },
    {
      label: 'Customers',
      href: '/customers',
      isMega: true,
      groups: [
        {
          heading: 'Client Ecosystem',
          items: [
            { label: 'Client Overview', href: '/customers', desc: 'Our customers and the work we did' },
            { label: 'Industry Verticals', href: '/customers#case-studies', desc: 'Manufacturing, logistics, retail & fintech' },
            { label: 'Client Testimonials', href: '/customers#testimonials', desc: 'What our clients say' },
          ],
        },
        {
          heading: 'Featured Clients',
          items: [
            { label: 'Treet Corporation', href: '/customers/case-studies/treet-corporation', desc: 'E-commerce OMS & Oracle EBS integration' },
            { label: 'Primmeshiper', href: '/customers/case-studies/primmeshiper', desc: 'Shopify, ERP & courier integration' },
            { label: 'PrepSaas', href: '/customers/case-studies/prepsaas', desc: 'Multi-tenant ERP for Amazon prep centers' },
            { label: 'AgileCentral', href: '/customers', desc: 'Modern cloud applications & web platforms' },
            { label: 'InvestMenter Dubai', href: '/customers/case-studies/investmenter-dubai', desc: 'German-UAE fintech & automated tax' },
          ],
        },
        {
          heading: 'Case Studies',
          items: [
            { label: 'All Case Studies Hub', href: '/customers/case-studies', desc: 'Every project write-up' },
            { label: 'Custom OMS & E-Commerce', href: '/customers/case-studies/treet-corporation', desc: 'Treet Corp WooCommerce & Oracle EBS OMS' },
            { label: 'Shopify Plus & Logistics Sync', href: '/customers/case-studies/primmeshiper', desc: 'Primmeshiper store, stock & courier sync' },
            { label: 'Prep Center ERP (SaaS)', href: '/customers/case-studies/prepsaas', desc: 'PrepSaas multi-tenant warehouse & billing' },
            { label: 'Tax & Bank Automation', href: '/customers/case-studies/investmenter-dubai', desc: 'InvestMenter UAE tax returns & bank feeds' },
          ],
        },
        {
          heading: 'Project Highlights',
          items: [
            { label: 'Marketplace Orders in Oracle', href: '/customers/case-studies/treet-daraz-integration', desc: 'Treet Daraz orders through the OMS' },
            { label: 'Automated Order Fulfillment', href: '/customers/case-studies/treet-corporation', desc: 'Centralized OMS, bank & courier workflows' },
            { label: 'Automated Courier Booking', href: '/customers/case-studies/primmeshiper', desc: 'Airway bills booked from the order' },
          ],
        },
      ],
    },
    {
      label: 'About',
      href: '/about',
    },
    {
      label: 'Career',
      href: '/career',
    },
  ],
}

// Contact form service choices follow the Services menu (overview pages, then their sub-services), so the form
// always offers the services the site describes
function serviceOptions() {
  return site.nav
    .find((item) => item.href === '/services')
    .groups.flatMap((group) => [...(group.href ? [group.heading] : []), ...group.items.map((item) => item.label)])
}

// HTML sitemap: built from the menu and the registries, so new services, products and case studies appear automatically
function sitemapCards() {
  const serviceLinks = site.nav
    .find((item) => item.href === '/services')
    .groups.flatMap((group) => [...(group.href ? [{ label: group.heading, href: group.href }] : []), ...group.items])
    .map(({ label, href }) => ({ label, href }))

  return [
    {
      title: `Services (${serviceLinks.length})`,
      list: [{ label: 'All Services', href: '/services' }, ...serviceLinks],
    },
    {
      title: 'Customers & Case Studies',
      list: [
        { label: 'Customers', href: '/customers' },
        { label: 'All Case Studies', href: '/customers/case-studies' },
        ...caseStudiesData.map((cs) => ({ label: cs.client, href: `/customers/case-studies/${cs.slug}` })),
      ],
    },
    {
      title: 'Products',
      list: [
        { label: 'All Products', href: '/products' },
        ...products.map((product) => ({ label: product.name, href: `/products/${product.slug}` })),
      ],
    },
    {
      title: 'Company & Careers',
      list: [
        { label: 'About OraDigitals', href: '/about' },
        { label: 'Compliance & Legal', href: '/compliance' },
        { label: 'Contact Us', href: '/contact' },
        { label: 'Career', href: '/career' },
        { label: 'Internship Program', href: '/career#internship' },
        { label: 'Life at OraDigitals', href: '/about#life' },
        { label: 'XML Sitemap', href: '/sitemap.xml' },
      ],
    },
  ]
}

// "How we work" steps and "Ways to work with us" cards: on Home and the Services overview
const howWeWorkSection = {
    component: 'process',
    props: {
      id: 'how-we-work',
      eyebrow: 'How We Work',
      titleMain: 'From first call to go-live',
      titleSub: 'four clear steps',
      steps: [
        { title: 'Discover', text: 'A free call to understand your systems, users and goals, followed by a written scope and estimate.' },
        { title: 'Design', text: 'We map your processes, data and integrations, and agree the plan and milestones with your team.' },
        { title: 'Build', text: 'Configuration and development in short cycles, with demos and testing on your own data.' },
        { title: 'Go-live & Support', text: 'Data migration, user training and launch, then ongoing support and improvements.' },
      ],
    },
  }

const engagementModelsSection = {
    component: 'cards',
    props: {
      id: 'engagement-models',
      eyebrow: 'Work With Us',
      titleMain: 'Ways to work with us',
      titleSub: 'choose what fits your project',
      columns: 3,
      cards: [
        {
          icon: 'layers',
          title: 'Fixed-Scope Project',
          text: 'A defined deliverable, such as an ERP rollout, an e-invoicing integration or a custom app, with an agreed scope, timeline and price.',
          list: ['Written scope and milestones', 'Fixed price or phased payments', 'Handover and documentation'],
          link: { href: '/contact#send-message', label: 'Discuss this model' },
        },
        {
          icon: 'code',
          title: 'Dedicated Team',
          text: 'Oracle, APEX or Node.js engineers who work as part of your team, on your priorities, for as long as you need them.',
          list: ['Monthly engagement', 'Your tools and processes', 'Scale up or down'],
          link: { href: '/contact#send-message', label: 'Discuss this model' },
        },
        {
          icon: 'refresh',
          title: 'Support & Maintenance',
          text: 'Ongoing support for systems already live: fixes, patches, small changes and help for your users.',
          list: ['Monthly support hours', 'Agreed response times', 'Upgrades and improvements'],
          link: { href: '/contact#send-message', label: 'Discuss this model' },
        },
      ],
    },
  }

// Life at OraDigitals photos: on About and Career
const lifeGallerySection = {
    component: 'gallery',
    props: {
      id: 'life',
      eyebrow: 'Life at OraDigitals',
      titleMain: 'Life at OraDigitals',
      titleSub: 'how we work, learn and celebrate together',
      image: '/public/images/life-independence-day.jpg',
      imageAlt: 'The OraDigitals team celebrating Independence Day at the office',
      // Four cards, two per row
      columns: 2,
      items: [
        { category: 'Workplace', title: 'Our Office', text: 'One open office where consultants and developers work side by side.', image: '/public/images/about-team-office.jpg', imageAlt: 'The OraDigitals team at work in the Okara office' },
        { category: 'Knowledge Sharing', title: 'Learning Together', text: 'Developers share new tools and techniques with the rest of the team.', image: '/public/images/life-knowledge-sharing.jpg', imageAlt: 'OraDigitals engineers discussing work around the office table' },
        { category: 'Team Bonding', title: 'Team Dinners', text: 'Regular team dinners to celebrate project milestones together.', image: '/public/images/life-team-dinner.jpg', imageAlt: 'The OraDigitals team at a team dinner' },
        { category: 'Team Bonding', title: 'Team Trips', text: 'Trips away from the office, with time to unwind together as a team.', image: '/public/images/life-team-trip.jpg', imageAlt: 'The OraDigitals team on a team trip' },
      ],
    },
  }

const pages = {
  '': {
    title: 'OraDigitals - Enterprise Oracle ERP, Compliance & Integrations',
    description:
      'Oracle ERP, FBR, ZATCA & UAE FTA e-invoicing, bank and courier API integration, e-commerce and custom apps, from OraDigitals in Okara, Pakistan.',
    sections: [
      {
        component: 'hero',
        props: {
          dark: true,
          centered: true,
          heading: 'Oracle ERP, apps and integrations for growing businesses',
          subheading: 'Built, connected and supported by one team: Oracle Fusion Cloud & EBS, FBR, ZATCA and UAE FTA e-invoicing, bank and courier APIs, and custom business applications.',
          text: 'We connect your ERP to tax authorities, banks, couriers and online stores, so orders, invoices and payments move between systems without being typed in twice.',
          actions: [
            { label: 'Book a Free Consultation', href: '/contact', style: 'primary' },
            { label: 'See our work', href: '#case-studies', style: 'outline' },
          ],
          screens: heroScreens,
          // "Trusted by" row under the buttons: clients from the Customers page
          logosLabel: 'Trusted by',
          logos: [
            { name: 'Treet Corporation', src: '/public/images/treet-logo.png' },
            { name: 'PrepSaas', src: '/public/images/prepsaas-logo.svg' },
            { name: 'InvestMenter', src: '/public/images/investmenter-logo.svg' },
            { name: 'NeoFurniture', src: '/public/images/neofurniture-logo.png' },
            { name: 'Agile Central', src: '/public/images/agilecentral-logo.svg' },
          ],
          // Figures the site already supports (Team page, Services page, client countries, About timeline); the
          // service count is confirmed, the others still need confirming before launch
          stats: [
            { value: '10+', label: 'Team members' },
            { value: '9', label: 'Enterprise services' },
            { value: '3', label: 'Countries served' },
            { value: '5+', label: 'Years in business' },
          ],
        },
      },
      {
        component: 'split',
        props: {
          id: 'who-we-are',
          eyebrow: 'Who We Are',
          titleMain: 'We turn complex business operations',
          titleSub: 'into simple, connected systems',
          text: 'From Oracle ERP and tax e-invoicing to bank, courier and e-commerce integrations, one team in Okara builds, connects and supports the systems your business runs on.',
          image: '/public/images/about-team-office.jpg',
          imageAlt: 'The OraDigitals team at work in the Okara office',
          actions: [{ label: 'More About OraDigitals', href: '/about', style: 'outline' }],
        },
      },
      {
        component: 'cards',
        props: {
          eyebrow: 'Services',
          badge: 'Services',
          title: 'Our Services',
          titleMain: 'Our Services',
          titleSub: 'from ERP and tax e-invoicing to online stores and apps',
          subtitle: 'Implementation, tax e-invoicing and integration work, from the first scoping call to support after go-live.',
          description: 'Implementation, tax e-invoicing and integration work, from the first scoping call to support after go-live.',
          columns: 4,
          compact: true,
          footerLink: {
            label: 'Explore our services',
            href: '/services',
          },
          cards: [
            {
              icon: 'oracle',
              badge: 'Flagship ERP',
              title: 'Oracle ERP Implementation',
              subtitle: 'Oracle Fusion & EBS',
              text: 'End-to-end implementation, configuration, and support for Oracle Fusion Cloud ERP, Oracle EBS, Financials, SCM, and OIC middleware.',
              featured: true,
              tags: ['Fusion Cloud', 'Oracle EBS', 'Financials & SCM', 'OIC'],
              link: { href: '/services/oracle-erp', label: 'View Oracle ERP Details' },
            },
            {
              icon: 'tax',
              badge: 'Tax Compliance',
              title: 'Tax & E-Invoicing Integration',
              subtitle: 'FBR, ZATCA & UAE FTA',
              text: 'E-invoicing and tax reporting for FBR in Pakistan, ZATCA in Saudi Arabia and the UAE Federal Tax Authority, sent straight from your ERP or POS.',
              short: 'FBR, ZATCA and UAE FTA e-invoicing and tax reporting, straight from your ERP or POS.',
              link: { href: '/services/tax-e-invoicing', label: 'View Tax & E-Invoicing' },
            },
            {
              icon: 'api',
              badge: 'Integration',
              title: 'System Integration',
              subtitle: 'Banks, Couriers & APIs',
              text: 'Middleware and APIs that connect your ERP to banks, couriers, CRMs and online stores, with host-to-host payments and live shipment tracking.',
              short: 'Your ERP connected to banks, couriers, CRMs and online stores through APIs.',
              link: { href: '/services/system-integration', label: 'View System Integration' },
            },
            {
              icon: 'layers',
              badge: 'Custom ERP',
              title: 'Custom ERP Solutions',
              subtitle: 'Built Around Your Operation',
              text: 'Manufacturing, inventory, finance and sales modules built around your processes, with web and mobile access.',
              short: 'ERP modules built around your processes, with web and mobile access.',
              link: { href: '/services/custom-erp', label: 'View Custom ERP' },
            },
            {
              icon: 'refresh',
              badge: 'Upgrades',
              title: 'System Upgrade & Migration',
              subtitle: 'EBS, Database & Legacy Moves',
              text: 'Oracle EBS and database upgrades, patching, EBS to Fusion Cloud moves and legacy data migration.',
              short: 'Oracle EBS and database upgrades, Fusion Cloud moves and data migration.',
              link: { href: '/services/system-upgrade-migration', label: 'View Upgrade & Migration' },
            },
            {
              icon: 'shopping',
              badge: 'E-Commerce',
              title: 'E-Commerce Solutions',
              subtitle: 'Shopify, WordPress & Integration',
              text: 'Shopify Plus and WordPress / WooCommerce stores, connected to your ERP, payment gateways and couriers.',
              short: 'Shopify and WooCommerce stores, connected to your ERP, payments and couriers.',
              link: { href: '/services/ecommerce-solutions', label: 'View E-Commerce Solutions' },
            },
            {
              icon: 'code',
              badge: 'Low-Code',
              title: 'Oracle APEX Applications',
              subtitle: 'Web Apps on Oracle Database',
              text: 'Business web applications, forms and dashboards built on Oracle Database with Oracle APEX.',
              short: 'Business web apps and dashboards built on Oracle Database with Oracle APEX.',
              link: { href: '/services/oracle-apex', label: 'View Oracle APEX Details' },
            },
            {
              icon: 'chart',
              badge: 'Intelligence',
              title: 'Data Analytics & BI',
              subtitle: 'Dashboards & ETL Pipelines',
              text: 'Power BI dashboards, data warehousing and automated management reports built from your ERP and sales data.',
              short: 'Power BI dashboards, data warehousing and automated management reports.',
              link: { href: '/services/data-analytics', label: 'View Data Analytics' },
            },
            {
              icon: 'mobile',
              badge: 'Apps',
              title: 'App Development',
              subtitle: 'Mobile, Web & Desktop',
              text: 'Flutter mobile apps, Oracle APEX web apps and JavaFX desktop apps on Java Spring Boot APIs, connected to your ERP and business systems.',
              short: 'Mobile, web and desktop apps connected to your ERP and business systems.',
              link: { href: '/services/app-development', label: 'View App Development' },
            },
          ],
        },
      },
      {
        component: 'integration-map',
        props: {
          titleMain: 'How we connect Oracle',
          titleSub: 'to tax authorities, couriers, stores and banks',
          description: 'Oracle sends data through middleware we set up or build, and each connected system gets it without anyone typing it in again.',
          ...integrationMap,
          // 3D clusters on a flat board, wide screens only (false = the flat diagram)
          view3d: true,
        },
      },
      {
        component: 'customers',
        props: {
          eyebrow: 'Customers',
          titleMain: 'Companies we work with',
          titleSub: 'from manufacturing and retail to finance and real estate',
          description:
            'Manufacturers, online retailers, real estate and finance firms, software companies and others whose systems we have built or connected.',
          ctaLabel: 'Meet our customers',
        },
      },
      {
        component: 'case-study-showcase',
        props: {
          eyebrow: 'Case Studies',
          titleMain: 'Case Studies',
          titleSub: 'real projects for manufacturing, commerce and finance',
          allLink: { href: '/customers/case-studies', label: 'All case studies' },
          // Wide screens: the cards stack on top of each other as the visitor scrolls (a slider elsewhere)
          stack: true,
          // Three on Home; the full list is on the Case Studies page
          items: caseStudyShowcase(['treet-corporation', 'prepsaas', 'investmenter-dubai']),
        },
      },
      howWeWorkSection,
      {
        component: 'tech-stack',
        props: {
          id: 'tech-stack',
          titleMain: 'Our technology stack',
          titleSub: 'the platforms and tools we build with',
          groups: [
            {
              title: 'Oracle',
              items: [
                { name: 'Oracle EBS', logo: 'oracle' },
                { name: 'Fusion Cloud ERP', logo: 'oracle' },
                { name: 'Oracle APEX', logo: 'oracle' },
                { name: 'Integration Cloud (OIC)', logo: 'oracle' },
                { name: 'Oracle Database', icon: 'database' },
                { name: 'Oracle Cloud (OCI)', icon: 'globe' },
              ],
            },
            {
              title: 'Backend & Integration',
              items: [
                { name: 'Node.js', logo: 'nodedotjs' },
                { name: 'Java & Spring Boot', logo: 'springboot' },
                { name: 'Boomi', icon: 'integration' },
                { name: 'PostgreSQL', logo: 'postgresql' },
                { name: 'Redis', logo: 'redis' },
                { name: 'Nginx', logo: 'nginx' },
              ],
            },
            {
              title: 'Apps & Commerce',
              items: [
                { name: 'Flutter', logo: 'flutter' },
                { name: 'JavaFX', logo: 'openjdk' },
                { name: 'Shopify', logo: 'shopify' },
                { name: 'WordPress', logo: 'wordpress' },
                { name: 'WooCommerce', icon: 'ecommerce' },
              ],
            },
            {
              title: 'Data & Cloud',
              items: [
                { name: 'Power BI', icon: 'chart' },
                { name: 'Python', logo: 'python' },
                { name: 'AWS', logo: 'amazonwebservices' },
                { name: 'Docker', logo: 'docker' },
              ],
            },
          ],
        },
      },
      engagementModelsSection,
      {
        component: 'reviews',
        props: {
          eyebrow: 'Testimonials',
          titleMain: 'What our clients say',
          titleSub: 'about working with OraDigitals',
          items: clientTestimonials(),
          // Google Maps listing rating, confirmed 5 Nov 2026
          google: { rating: '5.0' },
        },
      },
      {
        component: 'faq',
        props: {
          id: 'faq',
          titleMain: 'Questions buyers ask us',
          titleSub: 'before the first call',
          items: [
            {
              question: 'How long does a project take?',
              answer: 'It depends on scope. A single integration, such as FBR e-invoicing or one courier, usually takes a few weeks. A full ERP rollout takes a few months, and we can go live in phases so day-to-day work carries on. After the first call we send a plan with dates.',
            },
            {
              question: 'Which Oracle versions do you work with?',
              answer: 'Oracle E-Business Suite (EBS) and Oracle Fusion Cloud, plus Oracle APEX and Oracle Database. We also connect Oracle to other systems through middleware such as Dell Boomi, or through our own integration layer.',
            },
            {
              question: 'Can you connect our ERP to FBR, ZATCA or the UAE FTA?',
              answer: 'Yes. We connect Oracle and other ERPs to FBR and PRA in Pakistan, ZATCA in Saudi Arabia and the FTA in the UAE, so invoices are reported from the ERP without being typed in twice.',
            },
            {
              question: 'We do not use Oracle. Can you still help?',
              answer: 'Yes. We build custom ERP and business applications, online stores on Shopify and WooCommerce, and integrations with banks, couriers and marketplaces such as Daraz and Amazon, whatever system you run today.',
            },
            {
              question: 'How do you price a project?',
              answer: 'After a free 30-minute call and a short look at your systems, we send a written proposal with the scope, timeline and cost, so you know the price before any work starts.',
            },
            {
              question: 'What happens after go-live?',
              answer: 'The same team that built your system supports it. You raise issues through our Support Desk, and we can agree ongoing support for fixes, changes and new features.',
            },
            {
              question: 'Where are you based, and do you work with clients abroad?',
              answer: 'Our office is in Okara, Pakistan. We work with clients in Pakistan, Saudi Arabia and the UAE, mostly remotely, with calls and screen-sharing at times that suit your working hours.',
            },
          ],
        },
      },
      {
        component: 'cta',
        props: {
          title: 'Tell Us What You Need to Connect',
          text: 'Book a free 30-minute call with our team. We will look at the systems you use today and suggest a plan for your ERP, tax and integration work. We reply within one working day.',
          actions: [
            { label: 'Book a Free Consultation', href: '/contact', style: 'primary' },
          ],
        },
      },
    ],
  },

  // DEDICATED SERVICE PAGES
  'services/oracle-erp': {
    title: 'Oracle ERP Implementation & Cloud Consulting - OraDigitals',
    description:
      'Oracle Fusion Cloud and Oracle E-Business Suite (EBS) implementation, financials, SCM and OIC integration services.',
    sections: [
      {
        component: 'cards',
        props: {
          title: 'Oracle ERP Implementation Modules',
          subtitle: 'The Oracle modules we implement, configured around how your business works.',
          columns: 3,
          cards: [
            {
              icon: 'corporate',
              title: 'Oracle Financials Cloud',
              text: 'General Ledger, Accounts Payable, Accounts Receivable, Fixed Assets, and multi-currency Cash Management with automated consolidation.',
            },
            {
              icon: 'layers',
              title: 'Oracle SCM & Procurement',
              text: 'Demand planning, strategic sourcing, supplier lifecycle management, inventory optimization, and automated purchase order dispatch.',
            },
            {
              icon: 'refresh',
              title: 'Oracle Integration Cloud (OIC)',
              text: 'Connect Oracle Cloud with on-premise legacy systems, third-party payment gateways, bank APIs, and regional tax authorities.',
            },
            {
              icon: 'users',
              title: 'Oracle HCM Cloud',
              text: 'Core HR, talent acquisition, payroll automation, compensation modeling, and employee self-service portals.',
            },
            {
              icon: 'speed',
              title: 'EBS to Fusion Cloud Migration',
              text: 'A planned move from EBS to Fusion Cloud, with structured data extraction, validation and rollback points.',
            },
            {
              icon: 'shield',
              title: 'Oracle Managed Support',
              text: 'Incident handling under an agreed service level, patch testing, performance tuning and audit support.',
            },
          ],
        },
      },
      {
        component: 'faq',
        props: {
          badge: 'Frequently Asked Questions',
          title: 'Oracle ERP Implementation FAQs',
          items: [
            {
              question: 'How long does a typical Oracle Fusion Cloud implementation take?',
              answer: 'Standard implementations range between 3 to 6 months depending on the number of modules, custom integrations, and data migration complexity. We can roll out in phases so day-to-day work carries on.',
            },
            {
              question: 'Can you integrate Oracle Cloud with our local bank and tax authority?',
              answer: 'Yes. Our middleware connects Oracle ERP to the tax authorities (FBR, ZATCA, Dubai FTA) and to corporate banking channels.',
            },
          ],
        },
      },
      {
        component: 'cta',
        props: {
          title: 'Planning an Oracle ERP Project?',
          text: 'Tell us which modules and systems are involved, and we will set up a scoping session.',
          actions: [{ label: 'Inquire About Oracle ERP', href: '/contact', style: 'primary' }],
        },
      },
    ],
  },

  'services/custom-erp': {
    title: 'Custom ERP Software Development - OraDigitals',
    description:
      'ERP software built around your processes for manufacturing, distribution and trading businesses, with web and mobile access.',
    sections: [
      {
        component: 'cards',
        props: {
          title: 'Custom ERP Core Building Blocks',
          subtitle: 'Choose the modules you need now and add more later.',
          columns: 3,
          cards: [
            { icon: 'building', title: 'Manufacturing & BOM', text: 'Bill of materials, shop floor tracking, machine capacity, and raw material allocations.' },
            { icon: 'layers', title: 'Inventory & Warehousing', text: 'Multi-warehouse batch tracking, barcode scanning, bin locations, and minimum threshold alerts.' },
            { icon: 'bank', title: 'Financials & Double-Entry', text: 'Chart of accounts, journals, balance sheets, profit & loss, and audit trail compliance.' },
            { icon: 'users', title: 'Sales & CRM Integration', text: 'Lead pipelines, quotation approvals, customer credit limits, and automated dispatch triggers.' },
            { icon: 'code', title: 'Mobile Field Access', text: 'Progressive web apps allowing warehouse personnel and field agents to interact in real time.' },
            { icon: 'lock', title: 'Role-Based Security', text: 'Granular permissions, two-factor authentication, and immutable audit logs for compliance.' },
          ],
        },
      },
      {
        component: 'cta',
        props: {
          title: 'Build Your Custom ERP With OraDigitals',
          text: 'You own the source code, with no per-user licence fees.',
          actions: [{ label: 'Discuss Your Requirements', href: '/contact', style: 'primary' }],
        },
      },
    ],
  },

  'services/app-development': {
    title: 'App Development: Flutter, Oracle APEX, JavaFX - OraDigitals',
    description:
      'Flutter mobile apps, Oracle APEX web apps and JavaFX desktop apps on Java Spring Boot APIs, connected to your ERP, payments and business systems.',
    sections: [
      {
        component: 'cards',
        props: {
          title: 'App Development Capabilities',
          subtitle: 'Mobile, web and desktop apps, and the systems behind them.',
          columns: 3,
          cards: [
            { icon: 'mobile', title: 'Mobile Apps with Flutter', subtitle: 'Android & iOS', text: 'Flutter apps for Android and iOS from one codebase, published to Google Play and the App Store.' },
            { icon: 'code', title: 'Web Apps with Oracle APEX', subtitle: 'Portals & Dashboards', text: 'Customer portals, dashboards and internal tools on your Oracle Database that run in any browser.', link: { href: '/services/oracle-apex', label: 'More on Oracle APEX' } },
            { icon: 'desktop', title: 'Desktop Apps with JavaFX', subtitle: 'Windows, macOS & Linux', text: 'Desktop software for work that runs on the PC, like our own EastFTP scheduled file-transfer client.', link: { href: '/products/eastftp', label: 'See EastFTP' } },
            { icon: 'api', title: 'Backend & APIs with Spring Boot', subtitle: 'Java Spring Boot', text: 'Secure Java Spring Boot APIs with sign-in, role-based access and audit logs behind every app.' },
            { icon: 'oracle', title: 'ERP-Connected Apps', text: 'Field sales, warehouse and approval apps that read and write directly to Oracle or your custom ERP.' },
            { icon: 'layers', title: 'UI & UX Design', text: 'Wireframes, prototypes and screen designs agreed with your users before development starts.' },
          ],
        },
      },
      {
        component: 'cards',
        props: {
          title: 'How We Build Your App',
          subtitle: 'Short steps, with a working version to try at each one.',
          columns: 4,
          cards: [
            { icon: 'search', title: '1. Discover & Design', text: 'We agree the features, users and systems involved, and design the screens with you.' },
            { icon: 'code', title: '2. Build in Sprints', text: 'Features are built in short sprints, with a test version you can try after each one.' },
            { icon: 'shield', title: '3. Test & Launch', text: 'Testing on real devices and data, then release to the app stores or your servers.' },
            { icon: 'refresh', title: '4. Support & Improve', text: 'Updates, fixes and new features after launch, as your business changes.' },
          ],
        },
      },
      {
        component: 'cta',
        props: {
          title: 'Have an App in Mind?',
          text: 'Tell us who will use it and what it needs to do, and we will plan the build with you.',
          actions: [{ label: 'Discuss Your App', href: '/contact', style: 'primary' }],
        },
      },
    ],
  },

  'services/tax-e-invoicing': {
    title: 'Tax & E-Invoicing Integration: FBR, ZATCA, FTA - OraDigitals',
    description:
      'E-invoicing and tax integration for Pakistan FBR, Saudi ZATCA and the UAE Federal Tax Authority, connected directly to your ERP or POS.',
    sections: [
      {
        component: 'cards',
        props: {
          title: 'Choose Your Tax Authority',
          subtitle: 'One integration approach for Pakistan, Saudi Arabia and the UAE.',
          columns: 3,
          cards: [
            { icon: 'tax', title: 'FBR Integration (Pakistan)', subtitle: 'Digital Invoicing & POS', text: 'Real-time FBR invoice numbers and QR codes for every sale, from your ERP or POS, with offline queueing and Annexure-C reconciliation.', link: { href: '/services/tax-e-invoicing/fbr-integration', label: 'Explore FBR Integration' } },
            { icon: 'shield', title: 'ZATCA Integration (Saudi Arabia)', subtitle: 'Fatoora Phase 1 & 2', text: 'UBL 2.1 XML invoices, cryptographic stamps and QR codes, cleared and reported to ZATCA, with portal onboarding handled for you.', link: { href: '/services/tax-e-invoicing/zatca-integration', label: 'Explore ZATCA Integration' } },
            { icon: 'building', title: 'Dubai FTA Integration (UAE)', subtitle: 'VAT & Corporate Tax', text: 'VAT 201 returns, corporate tax computation and FTA audit files prepared from your books, ready for UAE e-invoicing.', link: { href: '/services/tax-e-invoicing/dubai-fta-integration', label: 'Explore Dubai FTA Integration' } },
          ],
        },
      },
      {
        component: 'cards',
        props: {
          title: 'Included in Every Tax Integration',
          subtitle: 'Whichever authority you report to, the integration works the same way.',
          columns: 3,
          cards: [
            { icon: 'refresh', title: 'Straight From Your ERP or POS', text: 'Invoices are sent from Oracle EBS, Fusion, SAP, Odoo, custom systems or POS counters, with no re-keying.' },
            { icon: 'search', title: 'Validation Before Submission', text: 'Tax rates, buyer details and invoice fields are checked before anything reaches the tax authority.' },
            { icon: 'shield', title: 'Queues & Automatic Retries', text: 'If the connection drops, invoices wait in a queue and are sent as soon as it is back.' },
            { icon: 'lock', title: 'Certificates & Onboarding', text: 'Registration, keys and certificates with the tax authority are set up and renewed for you.' },
            { icon: 'file', title: 'Audit Logs & Reports', text: 'Every submission, response and error is logged, with reports your finance team can check.' },
            { icon: 'speed', title: 'Rule Changes Kept Current', text: 'Rate, schema and rule changes from FBR, ZATCA and the FTA are applied as they are announced.' },
          ],
        },
      },
      {
        component: 'cta',
        props: {
          title: 'Get Your Invoicing Compliant',
          text: 'Tell us which tax authority you report to and which systems you use, and we will plan the integration.',
          actions: [{ label: 'Talk to a Tax Integration Specialist', href: '/contact', style: 'primary' }],
        },
      },
    ],
  },

  'services/tax-e-invoicing/fbr-integration': {
    title: 'FBR Digital Invoicing & POS Integration - Pakistan - OraDigitals',
    description:
      'FBR digital invoicing and Point of Sale (POS) integration for Tier-1 retailers and corporate taxpayers across Pakistan.',
    sections: [
      {
        component: 'cards',
        props: {
          title: 'FBR Integration Capabilities',
          subtitle: 'For retail chains, distributors and corporate taxpayers.',
          columns: 3,
          cards: [
            { icon: 'code', title: 'Real-Time QR & FBR Invoice No', text: 'Generates authenticated FBR invoice numbers and verifiable QR codes in under 150 milliseconds.' },
            { icon: 'refresh', title: 'ERP Connectors', text: 'Ready-to-deploy connectors for Oracle EBS, Fusion, SAP, Odoo, custom SQL engines, and POS hardware.' },
            { icon: 'shield', title: 'Offline Queueing & Sync', text: 'Never lose sales during internet outages; transactions queue locally and sync automatically when connection resumes.' },
            { icon: 'chart', title: 'Annexure-C Auto Filing', text: 'Automated sales ledger reconciliation matching sales tax returns directly with FBR records.' },
            { icon: 'search', title: 'Tax Rate & SRO Management', text: 'Centralized management of standard, reduced, and zero-rated sales tax rates according to current FBR SROs.' },
            { icon: 'file', title: 'Audit Verification Portal', text: 'Internal administrative dashboard to inspect transmission statuses, errors, and verification logs.' },
          ],
        },
      },
      {
        component: 'faq',
        props: {
          badge: 'FBR FAQs',
          title: 'Common Questions on FBR Integration',
          items: [
            {
              question: 'Who is required to integrate with the FBR Digital Invoicing System?',
              answer: 'Tier-1 Retailers, manufacturers, registered distributors, and notified corporate taxpayers in Pakistan are legally required to integrate their POS/ERP systems.',
            },
            {
              question: 'Does the system handle internet interruptions?',
              answer: 'Yes. Our middleware features local secure queue storage that holds invoices safely and flushes them to FBR servers immediately once the internet is restored.',
            },
          ],
        },
      },
      {
        component: 'cta',
        props: {
          title: 'Connect Your Billing to FBR',
          text: 'Our team will review your billing system and connect it to FBR digital invoicing.',
          actions: [{ label: 'Contact FBR Integration Specialists', href: '/contact', style: 'primary' }],
        },
      },
    ],
  },

  'services/tax-e-invoicing/zatca-integration': {
    title: 'Saudi ZATCA E-Invoicing Phase 1 & 2 Integration - OraDigitals',
    description:
      'ZATCA Fatoora Phase 1 & Phase 2 integration for Saudi businesses: UBL 2.1 XML, cryptographic stamps, UUIDs and clearance.',
    sections: [
      {
        component: 'cards',
        props: {
          title: 'ZATCA Phase 2 Integration',
          subtitle: 'Built and tested for both B2B (standard) and B2C (simplified) invoices.',
          columns: 3,
          cards: [
            { icon: 'lock', title: 'Cryptographic Stamp (CSID)', text: 'Automated Cryptographic Stamp Identifier generation, compliance checks, and secure private key vaulting.' },
            { icon: 'file', title: 'UBL 2.1 XML Generator', text: 'Converts invoice data from Oracle, SAP, or custom databases into fully compliant ZATCA XML schemas.' },
            { icon: 'code', title: 'Clearance & Reporting API', text: 'Clearance for standard tax invoices and reporting for simplified tax invoices.' },
            { icon: 'code', title: 'Phase 2 TLV QR Codes', text: 'Generates Base64 encoded TLV QR codes containing ECDSA digital signatures and invoice hashes.' },
            { icon: 'api', title: 'Hash Chaining', text: 'Ensures strict sequential invoice hashing preventing backdated entries or tamper violations.' },
            { icon: 'code', title: 'ZATCA Portal Onboarding', text: 'Complete technical assistance with OTP verification, production CSID issuance, and renewal.' },
          ],
        },
      },
      {
        component: 'cta',
        props: {
          title: 'Get Ready for ZATCA Phase 2',
          text: 'Tell us which system issues your invoices, and we will plan the ZATCA Fatoora integration.',
          actions: [{ label: 'Get Started with ZATCA Integration', href: '/contact', style: 'primary' }],
        },
      },
    ],
  },

  'services/tax-e-invoicing/dubai-fta-integration': {
    title: 'Dubai & UAE FTA Corporate Tax & VAT Integration - OraDigitals',
    description:
      'UAE Federal Tax Authority (FTA) integration for corporate tax, VAT return filings, and forthcoming UAE national e-invoicing framework.',
    sections: [
      {
        component: 'cards',
        props: {
          title: 'UAE FTA Integration Capabilities',
          subtitle: 'Designed for mainland entities, free zone corporations, and multi-branch groups.',
          columns: 3,
          cards: [
            { icon: 'building', title: 'UAE Corporate Tax Engine', text: 'Automated taxable income adjustments, relief calculations, and statutory 9% corporate tax computation.' },
            { icon: 'chart', title: 'VAT 201 Audit Trail', text: 'Zero-rated, standard-rated, and exempt supply tracking with automated Emaratax return preparations.' },
            { icon: 'building', title: 'Free Zone Qualification', text: 'Track qualifying vs non-qualifying revenue streams to safeguard 0% Free Zone tax status.' },
            { icon: 'speed', title: 'Upcoming UAE E-Invoicing', text: 'Early integration with the UAE National E-Invoicing Framework (Peppol based) for B2B and B2G billing.' },
            { icon: 'bank', title: 'Multi-Currency Conversion', text: 'Compliant Central Bank of UAE exchange rate feeds for multi-currency transactions.' },
            { icon: 'file', title: 'FTA FAF Audit File', text: 'FTA Audit Files (FAF) generated from your books when the tax authority asks for them.' },
          ],
        },
      },
      {
        component: 'cta',
        props: {
          title: 'Prepare Your UAE VAT & Corporate Tax',
          text: 'Talk to our UAE tax integration team about your VAT returns and corporate tax.',
          actions: [{ label: 'Book UAE Tax Consultation', href: '/contact', style: 'primary' }],
        },
      },
    ],
  },

  'services/system-integration': {
    title: 'Enterprise System Integration & Middleware - OraDigitals',
    description:
      'Middleware and REST, SOAP and GraphQL APIs that connect your ERP, CRM, databases, banks and couriers.',
    sections: [
      {
        component: 'cards',
        props: {
          title: 'Integration Services',
          subtitle: 'Specialised integrations we build and support as part of System Integration.',
          columns: 2,
          cards: [
            { icon: 'bank', title: 'Bank API Integration', subtitle: 'H2H & Reconciliations', text: 'Host-to-host bank channels, MT940 and CAMT.053 statement parsing, Raast and 1Link transfers, and maker-checker approvals.', link: { href: '/services/system-integration/bank-integration', label: 'Explore Bank API Integration' } },
            { icon: 'truck', title: 'Courier & Logistics Integration', subtitle: 'TCS, Leopard, Trax, DHL & FedEx', text: 'Automatic courier booking, label and CN printing, tracking updates and COD reconciliation from your store or ERP.', link: { href: '/services/system-integration/courier-integration', label: 'Explore Courier Integration' } },
          ],
        },
      },
      {
        component: 'cards',
        props: {
          title: 'Other Integrations We Build',
          subtitle: 'Connections between your ERP and the other systems your business uses.',
          columns: 3,
          cards: [
            { icon: 'api', title: 'ERP to CRM Connectors', text: 'Bi-directional synchronization between Oracle/SAP and Salesforce, HubSpot, or Microsoft Dynamics.' },
            { icon: 'code', title: 'Event-Driven Queues', text: 'Message queues (RabbitMQ, Apache Kafka, AWS SQS) so busy periods are processed in order without overloading your systems.' },
            { icon: 'lock', title: 'Secure API Gateways', text: 'Rate limiting, OAuth2 authentication, payload encryption, and API lifecycle monitoring.' },
            { icon: 'refresh', title: 'ETL Data Pipelines', text: 'Scheduled and real-time extraction, transformation, and ingestion into corporate data warehouses.' },
            { icon: 'api', title: 'Legacy Database Adapters', text: 'Connect older AS400, FoxPro, Oracle or SQL Server systems without replacing them.' },
            { icon: 'chart', title: 'Health & Telemetry Dashboards', text: 'Dashboards showing API response times, volumes and errors, with alerts when something fails.' },
          ],
        },
      },
      {
        component: 'cta',
        props: {
          title: 'Connect Your Systems',
          text: 'Stop typing the same data into two systems. Tell us which systems need to share data.',
          actions: [{ label: 'Talk to an Integration Engineer', href: '/contact', style: 'primary' }],
        },
      },
    ],
  },

  'services/system-upgrade-migration': {
    title: 'System Upgrade & Migration Services - OraDigitals',
    description:
      'Oracle EBS and database upgrades, patching, EBS to Fusion Cloud moves, and migration of legacy systems and data, rehearsed and reconciled before go-live.',
    sections: [
      {
        component: 'cards',
        props: {
          eyebrow: 'Upgrades & Migration',
          titleMain: 'System Upgrade & Migration',
          titleSub: 'from ageing systems to supported, current platforms',
          description: 'We upgrade the systems you run today and move your applications and data to new versions, servers or platforms, planned and tested so daily operations carry on.',
          columns: 3,
          cards: [
            { icon: 'oracle', title: 'Oracle EBS Upgrades', text: 'Upgrades from older Oracle E-Business Suite releases to 12.2, with every customisation, report and integration reviewed and updated for the new version.' },
            { icon: 'database', title: 'Database Upgrades', text: 'Oracle Database upgrades from older releases such as 11g and 12c to supported versions such as 19c, with performance checked before and after.' },
            { icon: 'shield', title: 'Patching & Release Updates', text: 'Oracle patches and release updates applied on a regular schedule, tested on a copy of your system before they reach production.' },
            { icon: 'speed', title: 'EBS to Fusion Cloud Migration', text: 'Moving from Oracle EBS to Oracle Fusion Cloud ERP: data mapping, conversion, and reconciliation of balances and open transactions.' },
            { icon: 'refresh', title: 'Legacy System & Data Migration', text: 'Moving data from older applications, spreadsheets and databases into Oracle or a custom ERP, cleaned and validated on the way.' },
            { icon: 'layers', title: 'Server & Cloud Moves', text: 'Moving applications and databases to new servers, a private cloud or Oracle Cloud Infrastructure in a planned cut-over window.' },
          ],
        },
      },
      {
        component: 'split',
        props: {
          eyebrow: 'Our Approach',
          titleMain: 'How an Upgrade or Migration Runs',
          titleSub: 'the same tested steps every time',
          text: 'Your team knows what changes, when it changes, and how it is checked.',
          list: [
            'Assessment: current versions, customisations, integrations and data volumes',
            'Plan: target platform, cut-over window and rollback plan agreed with your team',
            'Trial runs: the upgrade or migration rehearsed on a copy of your system',
            'Reconciliation: record counts and balances compared between the old and new systems',
            'Go-live and support: cut-over in the agreed window, then a period of close support',
          ],
          sideTitle: 'Data Migration with Pimidrome',
          sideText: 'For data held in flat files and older databases, our Pimidrome migration engine handles column mapping, validation, XML, CSV and JSON conversion, and error recovery.',
          actions: [{ label: 'About Pimidrome', href: '/products/pimidrome', style: 'outline' }],
        },
      },
      {
        component: 'faq',
        props: {
          eyebrow: 'Frequently Asked Questions',
          titleMain: 'Upgrade & Migration FAQs',
          items: [
            {
              question: 'Will our system be unavailable during the upgrade?',
              answer: 'Only during the agreed cut-over window. The upgrade is rehearsed on a copy of your system first, so the time it needs is known in advance and can be scheduled outside business hours.',
            },
            {
              question: 'Will our customisations and integrations still work?',
              answer: 'Each customisation, report and integration is listed during the assessment, then tested and, where needed, updated for the new version before go-live.',
            },
            {
              question: 'What happens if something goes wrong at go-live?',
              answer: 'Every go-live has a rollback plan agreed in advance, so the previous system can be restored if the checks after cut-over do not pass.',
            },
          ],
        },
      },
      {
        component: 'cta',
        props: {
          title: 'Planning an Upgrade or Migration?',
          text: 'Tell us what you run today and where you want to move, and we will assess it and propose a plan.',
          actions: [{ label: 'Discuss Your Upgrade', href: '/contact', style: 'primary' }],
        },
      },
    ],
  },

  'services/ecommerce-solutions/shopify-solutions': {
    title: 'Shopify Plus Solutions & Custom Apps - OraDigitals',
    description:
      'Custom Shopify Plus apps, two-way ERP sync, checkout extensions and B2B wholesale setups for busy online stores.',
    sections: [
      {
        component: 'cards',
        props: {
          title: 'Shopify Plus Capabilities',
          subtitle: 'For retailers and wholesalers with large catalogues and busy order days.',
          columns: 3,
          cards: [
            { icon: 'shopping', title: 'Custom Private Shopify Apps', text: 'Backend apps built with Node.js and GraphQL for business rules Shopify does not cover out of the box.' },
            { icon: 'refresh', title: 'Oracle / SAP Inventory Sync', text: 'Live multi-location stock synchronization preventing overselling across retail and online channels.' },
            { icon: 'bank', title: 'Custom Checkout Extensions', text: 'Custom validation rules, custom payment options, and tax calculation rules at checkout.' },
            { icon: 'building', title: 'Shopify B2B & Wholesale', text: 'Tiered wholesale pricing, customer credit limits, automated purchase order creation, and tax exempt setups.' },
            { icon: 'layers', title: 'Fulfillment & Logistics Sync', text: 'Automated order dispatching directly to warehouse management systems and courier APIs.' },
            { icon: 'code', title: 'Theme Speed Work', text: 'Faster page loads, Core Web Vitals fixes and a responsive mobile storefront.' },
          ],
        },
      },
      {
        component: 'cta',
        props: {
          title: 'Planning a Shopify Plus Project?',
          text: 'Tell us about your store and the systems behind it, and our Shopify team will plan the work.',
          actions: [{ label: 'Start Shopify Project', href: '/contact', style: 'primary' }],
        },
      },
    ],
  },

  'services/ecommerce-solutions': {
    title: 'E-Commerce Solutions: Shopify, WordPress & Integration - OraDigitals',
    description:
      'Shopify Plus and WordPress / WooCommerce stores, and e-commerce integration with your ERP, payment gateways, couriers and tax systems.',
    sections: [
      {
        component: 'cards',
        props: {
          title: 'Our E-Commerce Services',
          subtitle: 'Build the store on the platform that suits you, then connect it to the rest of your business.',
          columns: 3,
          cards: [
            { icon: 'shopping', title: 'Shopify Plus Solutions', subtitle: 'Apps, Checkout & B2B', text: 'Custom private Shopify apps, checkout extensions, B2B wholesale and live stock sync for high-volume Shopify Plus stores.', link: { href: '/services/ecommerce-solutions/shopify-solutions', label: 'Explore Shopify Plus' } },
            { icon: 'code', title: 'WordPress & WooCommerce', subtitle: 'Stores & Custom Plugins', text: 'WooCommerce stores on WordPress with custom themes and plugins, built to handle large catalogues and busy checkouts.', link: { href: '/services/ecommerce-solutions/wordpress-woocommerce', label: 'Explore WordPress & WooCommerce' } },
            { icon: 'api', title: 'E-Commerce Integration', subtitle: 'ERP, Payments & Couriers', text: 'Your store connected to your ERP, payment gateways, couriers, tax e-invoicing and customer messaging, so orders run without re-keying.', link: { href: '/services/ecommerce-solutions/ecommerce-integration', label: 'Explore E-Commerce Integration' } },
          ],
        },
      },
      {
        component: 'cards',
        props: {
          title: 'Included in Every Store',
          subtitle: 'Whichever platform you choose.',
          columns: 3,
          cards: [
            { icon: 'code', title: 'Mobile-First Checkout', text: 'A short, simple checkout designed for buyers on phones.' },
            { icon: 'speed', title: 'Fast Storefronts', text: 'Optimised themes, images and queries for quick page loads and good Core Web Vitals.' },
            { icon: 'lock', title: 'Security Basics', text: 'HTTPS, regular platform updates and limited admin access on every store we build.' },
            { icon: 'bank', title: 'Payment Gateways', text: 'Visa, Mastercard, Stripe, Paymob, 2Checkout and local payment gateways.' },
            { icon: 'chart', title: 'Real-Time Inventory', text: 'One stock view across online stores, POS counters and warehouses.' },
            { icon: 'layers', title: 'Headless When You Need It', text: 'Decoupled frontends on modern web frameworks, connected to the commerce platform through its APIs.' },
          ],
        },
      },
      {
        component: 'cta',
        props: {
          title: 'Planning an Online Store?',
          text: 'Tell us what you sell and which systems you use, and we will suggest the right platform.',
          actions: [{ label: 'Get in Touch', href: '/contact', style: 'primary' }],
        },
      },
    ],
  },

  'services/ecommerce-solutions/wordpress-woocommerce': {
    title: 'WordPress & WooCommerce Development - OraDigitals',
    description:
      'WooCommerce stores on WordPress with custom themes and plugins, built for large catalogues and connected to your ERP, payments and couriers.',
    sections: [
      {
        component: 'cards',
        props: {
          title: 'WordPress & WooCommerce Capabilities',
          subtitle: 'From a new store to scaling and connecting the one you already run.',
          columns: 3,
          cards: [
            { icon: 'shopping', title: 'WooCommerce Store Development', text: 'New WooCommerce stores on WordPress with custom themes, product catalogues and checkout set up for your business.' },
            { icon: 'database', title: 'WooCommerce Scaling', text: 'Enterprise WooCommerce setups engineered for 100,000+ SKUs with database query optimization.' },
            { icon: 'code', title: 'Custom Plugins', text: 'Plugins for your own pricing, checkout, shipping and approval rules, without editing WordPress or WooCommerce core.' },
            { icon: 'bank', title: 'Payment Gateways', text: 'Local and international gateways added to checkout, with payments matched back to orders.' },
            { icon: 'refresh', title: 'ERP, Courier & Tax Sync', text: 'Orders, stock, courier bookings and FBR invoices synced with your back office, as we did for Treet with Oracle EBS.' },
            { icon: 'shield', title: 'Speed, Security & Updates', text: 'Caching, hardening, backups and tested WordPress and plugin updates to keep the store fast and safe.' },
          ],
        },
      },
      {
        component: 'cta',
        props: {
          title: 'Build or Scale Your WooCommerce Store',
          text: 'Tell us about your store and catalogue, and we will plan the build or the upgrade.',
          actions: [{ label: 'Start a WooCommerce Project', href: '/contact', style: 'primary' }],
        },
      },
    ],
  },

  'services/ecommerce-solutions/ecommerce-integration': {
    title: 'E-Commerce Integration: ERP, Payments & Couriers - OraDigitals',
    description:
      'Connect Shopify, WooCommerce or custom online stores to your ERP, payment gateways, couriers, FBR e-invoicing and customer messaging.',
    sections: [
      {
        component: 'cards',
        props: {
          title: 'What We Connect Your Store To',
          subtitle: 'Shopify, WooCommerce or a custom store, linked to the systems that fulfil and account for each order.',
          columns: 3,
          cards: [
            { icon: 'oracle', title: 'ERP Orders & Inventory', text: 'Orders flow into Oracle EBS, Fusion, SAP or a custom ERP, and stock flows back to the store, so nothing is keyed twice.' },
            { icon: 'bank', title: 'Payments & Reconciliation', text: 'Gateway and bank payments matched to orders and posted to your accounts, with fees deducted automatically.' },
            { icon: 'truck', title: 'Courier Booking & Tracking', text: 'Courier booked, label printed and tracking sent to the customer as soon as an order is packed.' },
            { icon: 'tax', title: 'Tax E-Invoicing', text: 'An FBR digital invoice for every online order, issued from the same flow.' },
            { icon: 'users', title: 'Customer Messaging', text: 'Order confirmations and delivery updates sent to customers by WhatsApp, SMS or email.' },
            { icon: 'chart', title: 'One Stock View', text: 'One stock figure across online stores, POS counters and warehouses.' },
          ],
        },
      },
      {
        component: 'cta',
        props: {
          title: 'Connect Your Store to Your Business',
          text: 'Tell us which store and back-office systems you use, and we will map the integration.',
          actions: [{ label: 'Talk to an Integration Engineer', href: '/contact', style: 'primary' }],
        },
      },
    ],
  },

  'services/system-integration/bank-integration': {
    title: 'Corporate Bank API & Payment Gateway Integration - OraDigitals',
    description:
      'Corporate banking Host-to-Host (H2H) integrations, automated MT940 statement parsing, Raast, 1Link, and direct ERP disbursements.',
    sections: [
      {
        component: 'cards',
        props: {
          title: 'Bank Integration Features',
          subtitle: 'Connecting your ERP and finance team to your banks.',
          columns: 3,
          cards: [
            { icon: 'bank', title: 'Host-to-Host (H2H) SFTP/API', text: 'Encrypted direct channels for automated bulk vendor payments, utility payments, and payroll transfers.' },
            { icon: 'file', title: 'MT940 / CAMT.053 Statement Parsing', text: 'Automated ingestion and reconciliation of electronic bank statements directly into your general ledger.' },
            { icon: 'code', title: 'Raast & 1Link Instant Transfers', text: 'Raast and 1Link instant transfers between Pakistani bank accounts, started from your ERP.' },
            { icon: 'bank', title: 'Multi-Gateway Reconciliation', text: 'Consolidate multiple payment gateways into unified accounting journals with automatic fee deductions.' },
            { icon: 'lock', title: 'Dual-Approval Security Workflows', text: 'Enforce maker-checker authorization protocols before payment instructions leave your ERP.' },
            { icon: 'building', title: 'GCC Banking Connectors', text: 'Integrations with Emirates NBD, FAB, Al Rajhi, and regional GCC banking institutions.' },
          ],
        },
      },
      {
        component: 'cta',
        props: {
          title: 'Connect Your ERP to Your Bank',
          text: 'Tell us which banks you use, and we will plan the connection, approvals and security with you.',
          actions: [{ label: 'Schedule Banking Call', href: '/contact', style: 'primary' }],
        },
      },
    ],
  },

  'services/system-integration/courier-integration': {
    title: 'Automated Courier & Logistics Integration - OraDigitals',
    description:
      'Courier booking middleware for TCS, Leopard, Trax, DHL, FedEx and Aramex, with automatic CN generation and live tracking.',
    sections: [
      {
        component: 'cards',
        props: {
          title: 'Courier Integration Features',
          subtitle: 'Connections to local and international courier companies.',
          columns: 3,
          cards: [
            { icon: 'truck', title: 'Multi-Carrier Routing Engine', text: 'Automatically assign orders to TCS, Leopard, Trax, DHL, or FedEx based on cheapest rate or fastest delivery route.' },
            { icon: 'file', title: 'Automated Label Printing', text: 'One-click thermal shipping label and consignment note (CN) generation directly from the warehouse pack screen.' },
            { icon: 'api', title: 'Real-Time Tracking Webhooks', text: 'Automate delivery notifications to customers via SMS and email as courier status updates.' },
            { icon: 'bank', title: 'COD Cash Reconciliation', text: 'Reconcile Cash-on-Delivery collections and courier bank deposits against outstanding receivables.' },
            { icon: 'refresh', title: 'Reverse Logistics & Returns', text: 'Return requests (RMA) and return pickups booked automatically.' },
            { icon: 'chart', title: 'Delivery Performance Analytics', text: 'Measure courier SLA compliance, transit durations, and return-to-origin (RTO) ratios across carriers.' },
          ],
        },
      },
      {
        component: 'cta',
        props: {
          title: 'Connect Your Couriers',
          text: 'Tell us which couriers you use, and we will connect them to your ERP or online store.',
          actions: [{ label: 'Integrate Couriers Now', href: '/contact', style: 'primary' }],
        },
      },
    ],
  },

  'services/oracle-apex': {
    title: 'Oracle APEX Application Development - OraDigitals',
    description:
      'Low-code business applications, portals and dashboards built on Oracle Database with Oracle APEX.',
    sections: [
      {
        component: 'cards',
        props: {
          title: 'Oracle APEX Solution Areas',
          subtitle: 'What we build with Oracle APEX.',
          columns: 3,
          cards: [
            { icon: 'code', title: 'Legacy Modernization', text: 'Oracle Forms, Reports and MS Access systems rebuilt as web applications.' },
            { icon: 'chart', title: 'Executive Data Portals', text: 'Interactive grids, faceted search, Gantt charts, and drill-down KPI dashboards over millions of records.' },
            { icon: 'code', title: 'Progressive Web Apps (PWA)', text: 'Installable responsive mobile applications with camera barcode scanning and offline capability.' },
            { icon: 'api', title: 'Oracle ERP Extensions', text: 'Extend Oracle Fusion Cloud or EBS functionality with custom APEX pages without modifying core code.' },
            { icon: 'shield', title: 'Enterprise SSO & Role Security', text: 'Integration with Azure AD, Okta, Oracle Identity Cloud, and fine-grained database authorization.' },
            { icon: 'database', title: 'Oracle Autonomous Database', text: 'Deploy on Oracle Cloud Infrastructure (OCI) Autonomous Database with self-tuning and auto-scaling.' },
          ],
        },
      },
      {
        component: 'cta',
        props: {
          title: 'Planning an Oracle APEX App?',
          text: 'Book a discovery session with our Oracle APEX team.',
          actions: [{ label: 'Get Started with APEX', href: '/contact', style: 'primary' }],
        },
      },
    ],
  },

  'services/data-analytics': {
    title: 'Data Analytics & Business Intelligence - OraDigitals',
    description:
      'Power BI dashboards, data warehouses and automated reports built from your ERP, POS and sales data.',
    sections: [
      {
        component: 'cards',
        props: {
          title: 'Data & Reporting Services',
          subtitle: 'From collecting the data to the reports your managers read.',
          columns: 3,
          cards: [
            { icon: 'chart', title: 'Interactive Power BI Dashboards', text: 'Executive KPI scorecards, sales velocity charts, and financial profitability breakdowns.' },
            { icon: 'database', title: 'Cloud Data Warehousing', text: 'Snowflake, Google BigQuery, and Oracle Autonomous Data Warehouse modeling for speed.' },
            { icon: 'refresh', title: 'Automated ETL/ELT Pipelines', text: 'Scheduled automated extraction from ERPs, POS machines, and advertising channels, so reports no longer need manual cleanup.' },
            { icon: 'chart', title: 'Inventory Demand Forecasting', text: 'Predictive models forecasting inventory replenishment needs based on seasonality and sales trends.' },
            { icon: 'search', title: 'Financial Audit & Variance Reports', text: 'Automated detection of transactional anomalies, budget variances, and margin leakages.' },
            { icon: 'shield', title: 'Access Control', text: 'Role-based access, so each person sees only the figures they are allowed to see.' },
          ],
        },
      },
      {
        component: 'cta',
        props: {
          title: 'Turn Your ERP Data into Reports',
          text: 'Tell us which reports you need and where the data is kept, and we will plan the dashboards.',
          actions: [{ label: 'Consult Analytics Team', href: '/contact', style: 'primary' }],
        },
      },
    ],
  },

  // SERVICES OVERVIEW PAGE
  services: {
    title: 'Enterprise IT & Compliance Services - OraDigitals',
    description:
      'Our enterprise services: Oracle ERP, Custom ERP, FBR & ZATCA e-invoicing, Dubai FTA tax, system upgrades & migration, Bank APIs, and Analytics.',
    sections: [
      {
        component: 'cards',
        props: {
          title: 'All Enterprise Services',
          subtitle: 'Choose a service to see what it covers.',
          columns: 3,
          cards: [
            { icon: 'oracle', title: 'Oracle ERP Implementation', subtitle: 'Fusion Cloud & EBS', text: 'Implementation and managed services for Oracle Cloud Financials, SCM and OIC.', link: { href: '/services/oracle-erp', label: 'Explore Oracle ERP' } },
            { icon: 'layers', title: 'Custom ERP Solutions', subtitle: 'Built Around Your Operation', text: 'ERP modules built around your manufacturing, inventory and sales processes.', link: { href: '/services/custom-erp', label: 'Explore Custom ERP' } },
            { icon: 'mobile', title: 'App Development', subtitle: 'Flutter, APEX, JavaFX & Spring Boot', text: 'Mobile, web and desktop apps on Java Spring Boot APIs, connected to your ERP and business systems.', link: { href: '/services/app-development', label: 'Explore App Development' } },
            {
              icon: 'tax',
              title: 'Tax & E-Invoicing Integration',
              subtitle: 'FBR, ZATCA & UAE FTA',
              text: 'E-invoicing and tax reporting sent to the tax authority straight from your ERP or POS.',
              list: [
                { label: 'FBR Integration (Pakistan)', href: '/services/tax-e-invoicing/fbr-integration' },
                { label: 'ZATCA Integration (Saudi Arabia)', href: '/services/tax-e-invoicing/zatca-integration' },
                { label: 'Dubai FTA Integration (UAE)', href: '/services/tax-e-invoicing/dubai-fta-integration' },
              ],
              link: { href: '/services/tax-e-invoicing', label: 'Explore Tax & E-Invoicing' },
            },
            {
              icon: 'api',
              title: 'System Integration',
              subtitle: 'Middleware, Banks & Couriers',
              text: 'ERPs, CRMs, banks, couriers and other services connected through middleware and APIs.',
              list: [
                { label: 'Bank API Integration', href: '/services/system-integration/bank-integration' },
                { label: 'Courier & Logistics Integration', href: '/services/system-integration/courier-integration' },
              ],
              link: { href: '/services/system-integration', label: 'Explore System Integration' },
            },
            {
              icon: 'shopping',
              title: 'E-Commerce Solutions',
              subtitle: 'Shopify, WordPress & Integration',
              text: 'Online stores built on Shopify Plus or WordPress and WooCommerce, connected to the systems behind them.',
              list: [
                { label: 'Shopify Plus Solutions', href: '/services/ecommerce-solutions/shopify-solutions' },
                { label: 'WordPress & WooCommerce', href: '/services/ecommerce-solutions/wordpress-woocommerce' },
                { label: 'E-Commerce Integration', href: '/services/ecommerce-solutions/ecommerce-integration' },
              ],
              link: { href: '/services/ecommerce-solutions', label: 'Explore E-Commerce' },
            },
            { icon: 'code', title: 'Oracle APEX Applications', subtitle: 'Low-Code Web Apps', text: 'Business web apps, portals and dashboards built on Oracle Database.', link: { href: '/services/oracle-apex', label: 'Explore Oracle APEX' } },
            { icon: 'refresh', title: 'System Upgrade & Migration', subtitle: 'Upgrades & Data Migration', text: 'Oracle EBS and database upgrades, patching, and moving legacy systems and data to new platforms.', link: { href: '/services/system-upgrade-migration', label: 'Explore Upgrade & Migration' } },
            { icon: 'chart', title: 'Data Analytics & BI', subtitle: 'Power BI & Pipelines', text: 'Cloud data warehousing, executive KPI dashboards, and automated variance reporting.', link: { href: '/services/data-analytics', label: 'Explore Data Analytics' } },
          ],
        },
      },
      howWeWorkSection,
      engagementModelsSection,
      {
        component: 'cta',
        props: {
          title: 'Need More Than One Service?',
          text: 'Tell us about the whole project, and we will send one proposal covering every system involved.',
          actions: [{ label: 'Book a Free Consultation', href: '/contact', style: 'primary' }],
        },
      },
    ],
  },

  // HTML SITEMAP PAGE
  sitemap: {
    title: 'Sitemap - OraDigitals',
    description:
      'Complete HTML sitemap directory of OraDigitals. Navigate directly to all enterprise services, software products, team, and compliance resources.',
    sections: [
      {
        component: 'cards',
        props: {
          title: 'All Website Sections',
          subtitle: 'Direct clickable links to every active page in our web application.',
          columns: 4,
          cards: sitemapCards(),
        },
      },
    ],
  },

  // ABOUT PAGE
  // About and the team in one page (the Team page was merged in on 11 Dec 2026; /team redirects to /about#team)
  about: {
    title: 'About Us & Our Team - OraDigitals',
    description:
      'OraDigitals is an Oracle ERP, tax compliance and system integration firm in Okara. Meet our founder and the consultants and developers behind every project.',
    sections: [
      {
        component: 'split',
        props: {
          id: 'introduction',
          titleMain: 'Introduction',
          titleSub: 'who we are and what we do',
          text: 'OraDigitals is a software and consulting company in Okara, Pakistan. Since 2021 we have grown from Oracle database consulting into a full range of services: Oracle EBS and Fusion Cloud, FBR, ZATCA and UAE FTA e-invoicing, bank, courier and online store integrations, and custom applications for clients in Pakistan, Saudi Arabia and the UAE.',
          image: '/public/images/team-at-work.jpg',
          imageAlt: 'OraDigitals consultants and engineers working together',
          list: [
            'Founded in 2021, incorporated as ORADIGITALS (PRIVATE) LIMITED in 2023',
            'Clients in Pakistan, Saudi Arabia and the UAE',
            'One team that builds, connects and supports your systems',
          ],
        },
      },
      {
        component: 'cards',
        props: {
          id: 'values',
          titleMain: 'What we stand for',
          titleSub: 'how we treat every project',
          columns: 4,
          cards: [
            { icon: 'users', title: 'One team, start to finish', text: 'The people who scope your project are the ones who build and support it, so nothing is lost in handovers.' },
            { icon: 'document', title: 'Clear scope, no surprises', text: 'You get a written scope, timeline and estimate before work starts, and we tell you early if anything changes.' },
            { icon: 'shield', title: 'Built to be supported', text: 'Documented, tested work that your team, or ours, can keep running and improve after go-live.' },
            { icon: 'globe', title: 'Local team, regional reach', text: 'An office in Okara and clients in Pakistan, Saudi Arabia and the UAE, worked with mostly remotely.' },
          ],
        },
      },
      {
        component: 'credentials',
        props: {
          id: 'registrations',
          titleMain: 'Registered and verified',
          titleSub: 'a company you can check',
          items: [
            { icon: 'building', name: 'SECP', what: 'Company registration', number: site.secpNumber },
            { icon: 'code', name: 'PSEB', what: 'Software export registration', number: site.psebNumber },
            { icon: 'tax', name: 'FBR', what: 'National Tax Number', number: site.fbrNumber },
            { icon: 'document', name: 'PRA', what: 'Punjab Revenue Authority', number: site.praNumber },
            { icon: 'globe', name: 'D-U-N-S', what: 'Dun & Bradstreet number', number: site.dunsNumber },
          ],
        },
      },
      {
        component: 'leader-profile',
        props: {
          eyebrow: 'Leadership',
          ...founder,
        },
      },
      {
        component: 'team-carousel',
        props: {
          eyebrow: 'Our Team',
          titleMain: 'The People Behind Every Delivery',
          titleSub: 'consultants and engineers who build and support your systems',
          description: 'ERP functional consultants and Oracle EBS and OIC developers who deliver, integrate, and support every project.',
          members: teamMembers,
        },
      },
      lifeGallerySection,
      {
        component: 'map',
        props: {
          id: 'office',
          titleMain: 'Our Office',
          titleSub: 'office in Okara, Pakistan',
        },
      },
      {
        component: 'cta',
        props: {
          title: 'Work With Us',
          text: 'Tell us about your project, and we will explain how we would approach it.',
          actions: [{ label: 'Get in Touch', href: '/contact', style: 'primary' }],
        },
      },
    ],
  },

  // CAREER PAGE
  career: {
    title: 'Career Opportunities - OraDigitals',
    description: 'Open roles at OraDigitals in Oracle ERP consulting, backend engineering and Oracle APEX development, in Okara or hybrid.',
    sections: [
      {
        component: 'jobs',
        props: {
          id: 'openings',
          title: 'Open Positions',
          subtitle: 'Explore current full-time and remote-friendly career opportunities.',
          items: [
            {
              title: 'Senior Oracle ERP Consultant',
              department: 'Enterprise Practice',
              location: 'Okara / Hybrid',
              type: 'Full-time',
              description: 'Lead client discovery, configuration, and go-live for Oracle Fusion Cloud Financials and SCM modules.',
              requirements: [
                '3+ years hands-on experience in Oracle EBS or Fusion Cloud',
                'Demonstrated track record of full lifecycle ERP implementations',
                'Strong communication and client relationship management skills',
              ],
            },
            {
              title: 'Backend Node.js & API Engineer',
              department: 'Software Engineering',
              location: 'Okara / Hybrid',
              type: 'Full-time',
              description: 'Build and maintain the middleware that sends invoices to FBR, ZATCA and the UAE FTA.',
              requirements: [
                'Proficiency in Node.js, Express, TypeScript, and REST/SOAP APIs',
                'Experience with cryptographic algorithms (SHA256, ECDSA) is a plus',
                'Familiarity with SQL databases and message queues',
              ],
            },
            {
              title: 'Oracle APEX Developer',
              department: 'Database Applications',
              location: 'Okara / Remote',
              type: 'Full-time',
              description: 'Build business applications and dashboards with Oracle APEX and PL/SQL.',
              requirements: [
                'Solid experience writing complex SQL and PL/SQL packages',
                'Proven portfolio of deployed Oracle APEX applications',
                'Understanding of responsive UI and RESTful web services in APEX',
              ],
            },
          ],
        },
      },
      {
        component: 'split',
        props: {
          id: 'internship',
          titleMain: 'Internship Program',
          titleSub: 'work on production systems from day one',
          text: 'Interns are mentored by our engineers and work on real client projects, learning version control, testing, API integration and Oracle database work along the way.',
          image: '/public/images/internship-team.jpg',
          imageAlt: 'OraDigitals engineers working together in the office',
          list: [
            'Regular mentoring from our engineers',
            'Hands-on experience with Node.js, Express, Oracle SQL, and REST APIs',
            'Code reviews on real client work',
            'Strong interns can be offered a full-time role',
          ],
        },
      },
      {
        component: 'cards',
        props: {
          titleMain: 'What Interns Learn',
          subtitle: 'Core skills interns build during the program.',
          columns: 3,
          cards: [
            { icon: 'code', title: 'Backend & API Engineering', text: 'Building REST APIs and webhook handlers in Node.js and Express.' },
            { icon: 'database', title: 'Database Internals', text: 'Relational database schema design, indexing, performance tuning, and PL/SQL procedures in Oracle.' },
            { icon: 'lock', title: 'Security & Encryption', text: 'Cryptographic hashing, digital signatures (ECDSA/RSA), and secure token authentication.' },
          ],
        },
      },
      {
        component: 'cards',
        props: {
          id: 'why-join',
          titleMain: 'Why work with us',
          titleSub: 'what you get from a role here',
          columns: 3,
          cards: [
            { icon: 'oracle', title: 'Real enterprise projects', text: 'Oracle ERP, tax e-invoicing and integration work for manufacturers, retailers and finance companies.' },
            { icon: 'users', title: 'Learn from the team', text: 'Work next to experienced Oracle and integration developers who review your work and share what they know.' },
            { icon: 'rocket', title: 'Room to grow', text: 'Take on more responsibility as you are ready for it, from your first tasks to owning parts of a project.' },
          ],
        },
      },
      {
        component: 'process',
        props: {
          id: 'hiring-process',
          titleMain: 'How hiring works',
          titleSub: 'from application to offer',
          steps: [
            { title: 'Apply', text: 'Send the form below with a link to your GitHub or portfolio. We read every application.' },
            { title: 'Interview', text: 'A conversation about your experience, what you want to learn and the role.' },
            { title: 'Technical task', text: 'A short practical task or discussion, related to the work you would do.' },
            { title: 'Offer', text: 'If it is a fit on both sides, we send an offer and agree a start date.' },
          ],
        },
      },
      lifeGallerySection,
      {
        component: 'contact-form',
        props: {
          id: 'apply',
          title: 'Apply to OraDigitals',
          subtitle: 'Apply for an open role or the internship program, or send an open application.',
          emailNote: { text: 'Prefer email? Send your CV to', email: site.careersEmail },
          type: 'career',
          fields: [
            { name: 'name', label: 'Full Name', required: true },
            { name: 'email', label: 'Email Address', type: 'email', required: true },
            { name: 'phone', label: 'Phone / WhatsApp Number', type: 'tel', required: true },
            { name: 'position', label: 'Applying For', type: 'select', required: true, options: ['Senior Oracle ERP Consultant', 'Backend Node.js & API Engineer', 'Oracle APEX Developer', 'Internship Program', 'Open Application'] },
            { name: 'experience', label: 'Years of Experience', inputmode: 'numeric' },
            { name: 'university', label: 'University / Institute (interns)' },
            { name: 'degree', label: 'Degree & Graduation Year (interns)' },
            { name: 'github', label: 'GitHub Profile or Portfolio Link', inputmode: 'url', autocomplete: 'url', placeholder: 'https://github.com/your-name' },
            { name: 'message', label: 'Cover Letter / Why OraDigitals?', type: 'textarea', required: true },
          ],
          submitLabel: 'Submit Application',
        },
      },
    ],
  },

  // CLIENTS PAGE
  customers: {
    title: 'Our Clients & Success Stories - OraDigitals',
    description: 'Our customers in manufacturing, e-commerce, logistics, real estate, software and investment, in Pakistan, the UAE and beyond.',
    sections: [
      {
        component: 'customers',
        props: {
          eyebrow: 'Customers',
          titleMain: 'Our Customers',
          titleSub: 'the companies whose systems we build and integrate',
          description: 'Manufacturing, e-commerce fulfilment, office furniture, jewellery retail, real estate, software, translation and investment firms in Pakistan, Saudi Arabia, the UAE and beyond.',
          ctaLabel: false,
        },
      },
      {
        component: 'cards',
        props: {
          id: 'industries',
          titleMain: 'Industries we work in',
          titleSub: 'different businesses, the same kind of problem',
          description: 'Each of these companies had systems that did not talk to each other. We built or connected them so orders, invoices and payments flow without being typed in twice.',
          columns: 3,
          cards: [
            { icon: 'building', title: 'Manufacturing', text: 'Treet Corporation (Oracle EBS, order management and FBR e-invoicing) and NeoFurniture.' },
            { icon: 'truck', title: 'E-commerce and fulfilment', text: 'Courier booking for Primmeshiper and a prep-center ERP with customer and platform portals for PrepSaas.' },
            { icon: 'shopping', title: 'Retail', text: 'House of Bangles, a jewellery retailer.' },
            { icon: 'corporate', title: 'Real estate and investment', text: 'InvestMenter (UAE VAT and corporate tax automation) and Asgard Real Estate.' },
            { icon: 'code', title: 'Software and services', text: 'Flick, D-Translation and Agile Central.' },
            { icon: 'globe', title: 'Pakistan, Saudi Arabia and the UAE', text: 'Tax rules differ in each country. We connect ERPs to FBR and PRA, ZATCA and the UAE FTA.' },
          ],
        },
      },
      {
        component: 'case-studies',
        props: {
          compact: true,
          id: 'featured-case-studies',
          titleMain: 'Featured case studies',
          titleSub: 'how we solved it for three of them',
          // One case study each for three different clients
          items: ['Treet Corporation', 'PrepSaas', 'InvestMenter Dubai'].map((client) => caseStudyCards().find((card) => card.client === client)).filter(Boolean),
        },
      },
      {
        component: 'testimonials',
        props: {
          title: 'Client Reviews',
          subtitle: 'What the companies and people we have worked with say about us.',
          items: clientTestimonials(),
        },
      },
      {
        component: 'cta',
        props: {
          title: 'Start a Project With Us',
          text: 'Tell us what you need, and we will plan it with you.',
          actions: [{ label: 'Book a Free Consultation', href: '/contact', style: 'primary' }],
        },
      },
    ],
  },

  // DEDICATED FULL CASE STUDIES PAGE
  'customers/case-studies': {
    title: 'Case Studies: Oracle ERP, E-Commerce & Tax - OraDigitals',
    description: 'Full case studies of Oracle ERP, e-commerce, courier logistics and UAE tax automation projects in Pakistan and the UAE.',
    sections: [
      {
        component: 'case-studies',
        props: {
          compact: false,
          badge: 'Complete Implementation Deep-Dives',
          title: 'Client Projects in Detail',
          subtitle: 'The problem, what we built, the technology used and the outcome, for each project.',
          categories: caseStudyCategories,
          items: caseStudyCards(),
          footerCta: {
            title: 'Have an integration or compliance problem?',
            text: 'Tell us about your systems, and we will suggest a plan.',
            buttonLabel: 'Book a Free Consultation',
            href: '/contact',
          },
        },
      },
      {
        component: 'cta',
        props: {
          title: 'Tell Us What You Need to Connect',
          text: 'Book a free 30-minute call with our team. We will look at the systems you use today and suggest a plan for your ERP, tax and integration work. We reply within one working day.',
          actions: [{ label: 'Book a Free Consultation', href: '/contact', style: 'primary' }],
        },
      },
    ],
  },

  // PRODUCTS PAGE
  products: {
    title: 'Software Products - OraDigitals',
    description: 'In-house specialized software products including EastFTP secure scheduled file transfer and Pimidrome data engine.',
    sections: [
      {
        component: 'cards',
        props: {
          title: 'Our Product Suite',
          titleSub: 'ready-made tools for data and file transfer',
          subtitle: 'Available for enterprise on-premise and private cloud deployment.',
          columns: 2,
          cards: productCards(),
        },
      },
      {
        component: 'cta',
        props: {
          title: 'Need Custom Software?',
          text: 'We can also build custom desktop or server software for your workflow.',
          actions: [{ label: 'Discuss Custom Product', href: '/contact', style: 'primary' }],
        },
      },
    ],
  },

  // DEDICATED PRODUCT PAGES: /products/:slug
  ...Object.fromEntries(products.map((product) => [`products/${product.slug}`, productPage(product)])),

  // COMPLIANCE PAGE
  compliance: {
    title: 'Legal & Regulatory Compliance - OraDigitals',
    description:
      'Corporate governance, SECP registration, FBR, and PRA compliance information for ORADIGITALS (PRIVATE) LIMITED.',
    sections: [
      {
        component: 'split',
        props: {
          title: 'Statutory Registrations & Corporate Identifiers',
          titleSub: 'government of Pakistan records',
          text: 'Official records registered with the government of Pakistan:',
          list: [
            `Company Legal Name: ${site.legalName}`,
            `SECP Registration Number: ${site.secpNumber}`,
            `Pakistan Software Export Board (PSEB) Reg: ${site.psebNumber}`,
            `Federal Board of Revenue (FBR) NTN: ${site.fbrNumber}`,
            `Punjab Revenue Authority (PRA) STRN: ${site.praNumber}`,
            `Dun & Bradstreet D-U-N-S Number: ${site.dunsNumber}`,
            `Registered Corporate Office: ${site.address}, ${site.cityAddress}`,
            `Authorized Verification Portal: ${site.secpVerificationLink}`,
          ],
          sideTitle: 'Corporate Governance Commitment',
          sideText: 'We sign non-disclosure agreements (NDAs) covering client data, and our accounts are audited by a third party every year.',
        },
      },
      {
        component: 'people-grid',
        props: {
          id: 'directors',
          eyebrow: 'Board of Directors',
          titleMain: 'Company Directors',
          titleSub: 'as registered with SECP',
          description: `${site.legalName} is registered with the Securities and Exchange Commission of Pakistan with the following directors.`,
          columns: 2,
          photoStyle: 'portrait',
          members: directors,
        },
      },
      {
        component: 'cards',
        props: {
          id: 'business-activities',
          eyebrow: 'Registered Business Activities',
          titleMain: 'What OraDigitals Is Registered To Do',
          titleSub: 'principal lines of business filed with SECP',
          description: 'A plain-language summary of the objects in our Memorandum of Association. The full registered wording follows below.',
          columns: 3,
          cards: [
            { icon: 'code', badge: 'Clause (a)', title: 'Software Development & IT Consultancy', text: 'Consultancy in software development, IT consultancy and IT process development for domestic and international markets, with research and development in computer sciences.' },
            { icon: 'layers', badge: 'Clause (a)', title: 'Project Management & System Design', text: 'Project management, IT requirements management, system analysis and design, and programming.' },
            { icon: 'shield', badge: 'Clause (a)', title: 'Software Testing & Quality Assurance', text: 'Software testing and software quality assurance services.' },
            { icon: 'globe', badge: 'Clause (a)', title: 'IT & Telecom Outsourcing', text: 'Outsourcing of IT and telecommunication services.' },
            { icon: 'api', badge: 'Clause (b)', title: 'Hardware, Software & System Integration', text: 'Supplying and dealing in computers, accessories, software and hardware, system integration, data entry and computer bureau services, with related support.' },
            { icon: 'database', badge: 'Clause (c)', title: 'Data Processing, Development Centres & Training', text: 'Running data processing, computer and software development centres, training in computer software and hardware, and buying, selling, importing and exporting software and hardware, subject to the relevant permissions.' },
          ],
        },
      },
      {
        component: 'faq',
        props: {
          id: 'memorandum',
          eyebrow: 'Memorandum of Association',
          titleMain: 'Principal Line of Business',
          titleSub: 'registered wording',
          description: `Reproduced from the Memorandum of Association of ${site.legalName} as filed with SECP.`,
          items: registeredObjects.map((object) => ({ question: `Clause ${object.clause}: ${object.heading}`, answer: object.text })),
        },
      },
      {
        component: 'map',
        props: {
          title: 'Registered Office',
          titleSub: 'our corporate address',
          subtitle: 'Physical corporate location of ORADIGITALS (PRIVATE) LIMITED.',
        },
      },
      {
        component: 'cta',
        props: {
          title: 'Request Corporate Documentation',
          text: 'For vendor onboarding, compliance certificates, or tax exemption forms, contact our legal team.',
          actions: [{ label: `Email ${site.email}`, href: `mailto:${site.email}`, style: 'primary' }],
        },
      },
    ],
  },

  // CONTACT PAGE (with embedded interactive Google Map)
  contact: {
    title: 'Contact Us - OraDigitals',
    description:
      'Get in touch with OraDigitals for enterprise Oracle ERP, custom ERP, FBR/ZATCA/FTA compliance, and API integrations.',
    sections: [
      {
        component: 'contact-form',
        props: {
          id: 'send-message',
          title: 'Tell us about your project',
          titleSub: 'we reply within one working day',
          type: 'contact',
          // Two columns on wide screens so the whole form fits on one screen; one column on phones
          compact: true,
          fields: [
            { name: 'name', label: 'Full Name', required: true },
            { name: 'email', label: 'Work Email', type: 'email', required: true },
            { name: 'phone', label: 'Phone / WhatsApp', type: 'tel', required: true },
            {
              name: 'service',
              label: 'Service',
              type: 'select',
              required: true,
              options: [...serviceOptions(), 'General Consulting Inquiry'],
            },
            { name: 'message', label: 'Your systems, requirements and timeline', type: 'textarea', required: true, wide: true, rows: 4 },
            {
              name: 'budget',
              label: 'Estimated Budget',
              type: 'select',
              options: ['Under $5,000', '$5,000 - $15,000', '$15,000 - $50,000', 'Over $50,000', 'Not sure yet'],
            },
            { name: 'nda', label: 'I would like an NDA signed first', type: 'checkbox' },
          ],
          submitLabel: 'Send Inquiry',
        },
      },
      {
        component: 'split',
        props: {
          title: 'Direct Channels & Operational Hours',
          titleSub: 'phone, email and working hours',
          text: 'Connect with our team through the most convenient channel for you.',
          list: [
            `Office Location: ${site.address}, ${site.cityAddress}`,
            `Direct Phone: ${site.phone} / ${site.phone2}`,
            `General Inquiries: ${site.email}`,
            `Client Support Desk: ${site.supportEmail}`,
            'Business Hours: Monday - Friday 9:00 AM - 6:00 PM (PKT / GST)',
            `SECP: ${site.secpNumber} | PSEB: ${site.psebNumber} | FBR: ${site.fbrNumber} | PRA: ${site.praNumber} | D-U-N-S: ${site.dunsNumber}`,
          ],
          sideTitle: 'Fast Project Estimates',
          sideText: 'Share your system architecture, user counts, and target go-live date in the contact form to receive an expedited technical proposal and budgetary estimate.',
        },
      },
      {
        component: 'process',
        props: {
          id: 'what-happens-next',
          titleMain: 'What happens next',
          titleSub: 'after you send the form',
          steps: [
            { title: 'We reply', text: 'A solutions lead reads your request and replies within one working day, with any questions we have.' },
            { title: 'Free 30-minute call', text: 'We talk through your systems, goals and timeline, on a video call or at our office.' },
            { title: 'Written proposal', text: 'You receive a written scope, timeline and estimate, so you can decide with the full picture.' },
          ],
        },
      },
      {
        component: 'cards',
        props: {
          id: 'talk-directly',
          titleMain: 'Prefer to talk directly?',
          titleSub: 'reach the team without the form',
          columns: 3,
          cards: [
            {
              icon: 'phone',
              title: 'WhatsApp',
              text: `Message us on WhatsApp at ${site.phone} for a quick question or to arrange a call.`,
              link: { href: `https://wa.me/${site.phoneRaw.replace(/\D/g, '')}`, label: 'Chat on WhatsApp' },
            },
            {
              icon: 'mail',
              title: 'Email',
              text: `Send your requirements or documents to ${site.email}. Existing clients can write to ${site.supportEmail}.`,
              link: { href: `mailto:${site.email}`, label: 'Send an email' },
            },
            {
              icon: 'phone',
              title: 'Phone',
              text: `Call ${site.phone} or ${site.phone2}, Monday to Friday, 9:00 AM to 6:00 PM (PKT).`,
              link: { href: `tel:${site.phoneRaw}`, label: 'Call us' },
            },
          ],
        },
      },
      {
        component: 'faq',
        props: {
          id: 'contact-faq',
          titleMain: 'Before you get in touch',
          titleSub: 'common questions',
          items: [
            { question: 'Will you sign an NDA before we share details?', answer: 'Yes. Tick the NDA box in the form, or mention it in your message, and we will send or sign an NDA before you share anything confidential.' },
            { question: 'What should I include in my message?', answer: 'The systems you use today, what you want to change or connect, roughly how many users, and your target date. A short description is enough to start; we will ask for the rest on the call.' },
            { question: 'Do you work with clients outside Pakistan?', answer: 'Yes. We work with clients in Pakistan, Saudi Arabia and the UAE, mostly over video calls, at times that suit your working hours.' },
            { question: 'Is the first consultation really free?', answer: 'Yes. The first call and the written proposal are free, and there is no obligation to go ahead.' },
          ],
        },
      },
      {
        component: 'map',
        props: {
          badge: 'Global Delivery & Local Presence',
          title: 'Visit our office',
          titleSub: 'meet the team in person',
          subtitle: 'Conveniently located with dedicated consulting and development wings.',
          cardTitle: 'OraDigitals (Private) Limited',
        },
      },
    ],
  },
}

// Each service page links to the case studies that used the service, just before its closing call to action
Object.keys(pages)
  .filter((slug) => slug.startsWith('services/'))
  .forEach((slug) => {
    const items = relatedCaseStudies(slug.slice('services/'.length))
    if (!items.length) return
    const sections = pages[slug].sections
    const ctaIndex = sections.map((section) => section.component).lastIndexOf('cta')
    sections.splice(ctaIndex === -1 ? sections.length : ctaIndex, 0, {
      component: 'case-studies',
      props: {
        compact: true,
        id: 'related-case-studies',
        eyebrow: 'Case Studies',
        titleMain: items.length > 1 ? 'Related Case Studies' : 'Related Case Study',
        titleSub: 'projects where we delivered this service',
        items,
      },
    })
  })

// Every inner page opens with its own hero (the landing page already has one)
Object.entries(pageHeroes({ site, pages, products, caseStudies: caseStudiesData })).forEach(([slug, props]) => {
  pages[slug].sections.unshift({ component: 'page-hero', props })
})

const componentCatalog = {
  hero: { description: 'Home banner: headline, actions, a drifting row of screenshots of software we built, and figures.' },
  'integration-map': { description: 'Home: Oracle, middleware and connected systems joined by dotted lines; every 5 s one route lights up with an orange signal.' },
  'page-hero': { description: 'Inner page hero: two-part heading, actions, facts and a page-specific picture.' },
  customers: { description: 'Customer logo grid (the confirmed customers only).' },
  'case-study-showcase': { description: 'Home case studies: wide cards that move on their own, with counter and arrows.' },
  reviews: { description: 'Home reviews: featured quote beside a column of review cards and the Google rating.' },
  'case-studies': { description: 'Enterprise case studies showcase with client badges, challenges, solutions, ROI metrics, and tech stacks.' },
  'case-study-single': { description: 'Dedicated single case study breakdown with metrics, challenges, solutions, and testimonial.' },
  'leader-profile': { description: 'Founder / leader spotlight with portrait, name, title, and short intro.' },
  'team-carousel': { description: 'Team member cards in a carousel showing three at a time, with previous / next arrows.' },
  'people-grid': { description: 'Static grid of person cards (photo or initials, name, role), e.g. company directors.' },
  stats: { description: 'Grid of compact value/metric tiles.' },
  cards: { description: 'Reusable card grid for service, product, and team sections.' },
  split: { description: 'Two-column information section with image or side panel.' },
  timeline: { description: 'Chronological journey timeline.' },
  testimonials: { description: 'Client/team testimonial cards with ratings.' },
  jobs: { description: 'Role listings with requirements and application CTA.' },
  gallery: { description: 'Simple gallery cards with categories.' },
  'contact-form': { description: 'API-integrated inquiry and application form.' },
  map: { description: 'Interactive Google Maps embed with office card.' },
  faq: { description: 'Collapsible accordion for service and compliance FAQs.' },
  cta: { description: 'Call-to-action block with buttons.' },
}

// Labels come from the main menu so breadcrumbs always match what the visitor clicked.
// Top-level items win over submenu entries that reuse the same href.
function navLabel(href) {
  const top = site.nav.find((item) => item.href === href)
  if (top) return top.label
  for (const item of site.nav) {
    const children = item.groups
      ? item.groups.flatMap((group) => [...(group.href ? [{ label: group.heading, href: group.href }] : []), ...group.items])
      : item.submenu || []
    const child = children.find((entry) => entry.href === href)
    if (child) return child.label
  }
  return null
}

function titleCase(slug) {
  return slug.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())
}

// Pages that are not in the menu, or whose menu entry reads poorly as a breadcrumb
const pageLabels = {
  'customers/case-studies': 'Case Studies',
  compliance: 'Compliance & Legal',
  contact: 'Contact Us',
  sitemap: 'Sitemap',
}

// Parent page for sub-pages whose URL does not already show it, mirroring where they sit in the main menu.
// Nested URLs such as /services/:slug fall under the URL one level up.
const parentPaths = {}

// Case studies live under Customers: /customers/case-studies/:slug
const CASE_STUDY_PREFIX = 'customers/case-studies/'

function getBreadcrumbs(rawPath = '/') {
  const slug = normalizeSlug(rawPath)
  if (!slug) return null

  const crumbFor = (path) => {
    const pathSlug = normalizeSlug(path)
    const cs = pathSlug.startsWith(CASE_STUDY_PREFIX) && getCaseStudy(pathSlug.slice(CASE_STUDY_PREFIX.length))
    const label = cs ? cs.client : pageLabels[pathSlug] || navLabel(path) || titleCase(pathSlug.split('/').pop())
    return { label, href: path }
  }
  const trail = (path) => {
    const pathSlug = normalizeSlug(path)
    const parent = parentPaths[pathSlug] || (pathSlug.includes('/') ? `/${pathSlug.replace(/\/[^/]+$/, '')}` : null)
    return [...(parent ? trail(parent) : []), crumbFor(path)]
  }

  return [{ label: 'Home', href: '/' }, ...trail(`/${slug}`)]
}

function normalizeSlug(rawPath = '/') {
  if (!rawPath || rawPath === '/') return ''
  return rawPath.replace(/^\/+|\/+$/g, '')
}

function getPageBySlug(slug = '') {
  const normalized = normalizeSlug(slug)
  if (pages[normalized]) {
    return pages[normalized]
  }
  if (normalized.startsWith(CASE_STUDY_PREFIX)) {
    const page = generateCaseStudyPage(normalized.slice(CASE_STUDY_PREFIX.length))
    // Link the case study to the service pages for the services it used, labelled as in the Services menu
    const article = page && page.sections.find((section) => section.component === 'case-study-single')
    if (article) {
      article.props.relatedServices = (article.props.caseStudy.services || []).map((serviceSlug) => ({
        label: navLabel(`/services/${serviceSlug}`) || titleCase(serviceSlug),
        href: `/services/${serviceSlug}`,
      }))
    }
    return page
  }
  return null
}

function getPageByPath(pathname) {
  return getPageBySlug(pathname)
}

function getSite() {
  return site
}

function getComponents() {
  return componentCatalog
}

function getProducts() {
  return products
}

function getAllRoutes() {
  const coreRoutes = Object.keys(pages)
  const csRoutes = caseStudiesData.map((cs) => `${CASE_STUDY_PREFIX}${cs.slug}`)
  return Array.from(new Set([...coreRoutes, ...csRoutes]))
}

module.exports = {
  getSite,
  getComponents,
  getPageByPath,
  getPageBySlug,
  getAllRoutes,
  getProducts,
  getCaseStudy,
  getAllCaseStudies,
  getBreadcrumbs,
}
