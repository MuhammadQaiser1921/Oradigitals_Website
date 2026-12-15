// Heroes for the inner pages (the landing page has its own). Each one is written for its page: a short tag line,
// a two-part heading, a lead, two actions, three facts and a picture on the right (see components/page-hero.ejs).
// Facts only repeat what the page or a case study already states.

const SERVICES_CTA = { label: 'Book a Free Consultation', href: '/contact', style: 'primary' }
const ALL_SERVICES = { label: 'All services', href: '/services', style: 'outline' }
const caseStudyLink = (slug, client) => ({ label: `Read the ${client} case study`, href: `/customers/case-studies/${slug}`, style: 'outline' })
const TREET = caseStudyLink('treet-corporation', 'Treet')
const PRIMMESHIPER = caseStudyLink('primmeshiper', 'Primmeshiper')
const INVESTMENTER = caseStudyLink('investmenter-dubai', 'InvestMenter')
// Sub-service pages name their parent service in the tag line
const TAX = '/services/tax-e-invoicing'
const SI = '/services/system-integration'
const EC = '/services/ecommerce-solutions'

function pageHeroes({ site, pages, products, caseStudies }) {
  const jobs = pages.career.sections.find((section) => section.component === 'jobs').props.items
  const product = (slug) => products.find((item) => item.slug === slug)

  return {
    services: {
      titleMain: 'Our services',
      titleSub: 'Oracle ERP, tax e-invoicing and integrations, from one team',
      lead: 'Oracle ERP, tax e-invoicing, integrations and custom software,',
      leadAccent: 'built and supported by the same people.',
      text: 'We implement and support Oracle ERP, connect it to tax authorities, banks, couriers and online stores, and build the custom applications around it.',
      actions: [SERVICES_CTA, { label: 'See case studies', href: '/customers/case-studies', style: 'outline' }],
      facts: [
        { value: '9', label: 'core services' },
        { value: 'PK · KSA · UAE', label: 'tax authorities covered' },
        { value: '2021', label: 'delivering since' },
      ],
      visual: {
        type: 'panels',
        items: [
          { icon: 'oracle', eyebrow: 'ERP', title: 'Oracle ERP & Custom ERP', text: 'Fusion Cloud, EBS and ERP built to order', href: '/services/oracle-erp' },
          { icon: 'tax', eyebrow: 'Tax e-invoicing', title: 'FBR · ZATCA · UAE FTA', text: 'Invoices cleared straight from your ERP', href: TAX },
          { icon: 'integration', eyebrow: 'Integrations', title: 'Banks, couriers & online stores', text: 'Payments, shipments and orders in sync', href: '/services/system-integration' },
        ],
      },
    },

    'services/oracle-erp': {
      titleMain: 'Oracle ERP',
      titleSub: 'implementation & support',
      lead: 'Financials, supply chain, procurement and HR on Oracle,',
      leadAccent: 'set up the way you work.',
      text: 'We implement Oracle Fusion Cloud and Oracle EBS, connect them to the systems around them with Oracle Integration Cloud, and support them after go-live.',
      actions: [SERVICES_CTA, TREET],
      facts: [
        { value: 'Fusion · EBS', label: 'both platforms' },
        { value: 'OIC', label: 'Oracle Integration Cloud' },
        { value: 'Treet', label: 'Oracle EBS client' },
      ],
      visual: {
        type: 'panels',
        items: [
          { icon: 'corporate', eyebrow: 'Financials', title: 'Oracle Financials Cloud', text: 'Accounts, supplier bills, customer invoices, assets and cash' },
          { icon: 'layers', eyebrow: 'Supply chain', title: 'Supply chain & procurement', text: 'Sourcing, purchasing and inventory' },
          { icon: 'refresh', eyebrow: 'Integration', title: 'Oracle Integration Cloud', text: 'Banks, tax authorities and legacy systems' },
        ],
      },
    },

    'services/custom-erp': {
      titleMain: 'Custom ERP',
      titleSub: 'software built around your business',
      lead: 'When off-the-shelf ERP does not fit,',
      leadAccent: 'we build one that does.',
      text: 'Manufacturing, inventory, finance and sales modules designed around your processes, with web and mobile access. You own the source code, with no per-user licence fees.',
      actions: [SERVICES_CTA, TREET],
      facts: [
        { value: 'Modular', label: 'only the modules you need' },
        { value: 'Web + mobile', label: 'office and field access' },
        { value: 'Treet', label: 'custom OMS client' },
      ],
      visual: {
        type: 'panels',
        items: [
          { icon: 'building', eyebrow: 'Manufacturing', title: 'Manufacturing & BOM', text: 'Bills of materials, shop floor and capacity' },
          { icon: 'layers', eyebrow: 'Inventory', title: 'Inventory & warehousing', text: 'Batches, barcodes and bin locations' },
          { icon: 'bank', eyebrow: 'Finance', title: 'Financials & double-entry', text: 'Journals, balance sheet and profit & loss' },
        ],
      },
    },

    'services/app-development': {
      titleMain: 'App Development',
      titleSub: 'mobile, web and desktop apps for your business',
      lead: 'Apps your customers and teams use every day,',
      leadAccent: 'connected to the systems behind them.',
      text: 'We build Flutter mobile apps, Oracle APEX web apps and JavaFX desktop apps on Java Spring Boot APIs, and connect them to your ERP, payments and other business systems.',
      actions: [SERVICES_CTA, ALL_SERVICES],
      facts: [
        { value: 'Flutter', label: 'Android & iOS' },
        { value: 'Oracle APEX', label: 'web apps' },
        { value: 'JavaFX', label: 'desktop apps' },
      ],
      visual: {
        type: 'panels',
        items: [
          { icon: 'mobile', eyebrow: 'Mobile · Flutter', title: 'Android & iOS apps', text: 'One codebase, both app stores' },
          { icon: 'code', eyebrow: 'Web · Oracle APEX', title: 'Web apps & portals', text: 'Dashboards, portals and internal tools', href: '/services/oracle-apex' },
          { icon: 'desktop', eyebrow: 'Desktop · JavaFX', title: 'Desktop apps', text: 'Like our EastFTP file-transfer client', href: '/products/eastftp' },
        ],
      },
    },

    'services/tax-e-invoicing': {
      titleMain: 'Tax & E-Invoicing Integration',
      titleSub: 'FBR, ZATCA and UAE FTA from your ERP',
      lead: 'Invoices and returns sent to the tax authority',
      leadAccent: 'straight from the systems you already use.',
      text: 'We connect Oracle, custom ERPs and POS counters to FBR in Pakistan, ZATCA in Saudi Arabia and the Federal Tax Authority in the UAE.',
      actions: [SERVICES_CTA, { label: 'See case studies', href: '/customers/case-studies', style: 'outline' }],
      facts: [
        { value: 'FBR', label: 'Pakistan' },
        { value: 'ZATCA', label: 'Saudi Arabia' },
        { value: 'FTA', label: 'United Arab Emirates' },
      ],
      visual: {
        type: 'panels',
        items: [
          { icon: 'tax', eyebrow: 'Pakistan', title: 'FBR digital invoicing', text: 'Invoice numbers and QR codes in real time', href: `${TAX}/fbr-integration` },
          { icon: 'shield', eyebrow: 'Saudi Arabia', title: 'ZATCA Fatoora Phase 1 and 2', text: 'Invoices cleared or reported, onboarding done for you', href: `${TAX}/zatca-integration` },
          { icon: 'building', eyebrow: 'UAE', title: 'FTA VAT & corporate tax', text: 'Returns and audit files from your books', href: `${TAX}/dubai-fta-integration` },
        ],
      },
    },

    'services/tax-e-invoicing/fbr-integration': {
      titleMain: 'FBR Integration',
      titleSub: 'digital invoicing from your ERP or POS',
      lead: 'Every sale reported to FBR',
      leadAccent: 'with its invoice number and QR code.',
      text: 'We connect Oracle EBS, Fusion, custom systems and POS counters to FBR. If the internet drops, sales are saved and sent to FBR when it is back.',
      actions: [SERVICES_CTA, TREET],
      facts: [
        { value: 'Real time', label: 'invoice numbers & QR codes' },
        { value: 'Offline', label: 'sales sent when back online' },
        { value: 'Treet', label: 'FBR invoices from the OMS' },
      ],
      visual: {
        type: 'panels',
        items: [
          { icon: 'code', eyebrow: 'Every invoice', title: 'FBR invoice number & QR code', text: 'Issued as each sale is posted' },
          { icon: 'refresh', eyebrow: 'Connectors', title: 'Oracle, custom ERP & POS', text: 'Connected to the system you bill from' },
          { icon: 'chart', eyebrow: 'Returns', title: 'Annexure-C reconciliation', text: 'Sales ledger matched to FBR records' },
        ],
      },
    },

    'services/tax-e-invoicing/zatca-integration': {
      titleMain: 'ZATCA Integration',
      titleSub: 'e-invoicing for Saudi Arabia',
      lead: 'Phase 2 invoices cleared and reported',
      leadAccent: 'straight from your ERP.',
      text: 'We produce invoices in the XML format ZATCA requires, signed and with QR codes, from Oracle or custom systems, and register you on the ZATCA portal.',
      actions: [SERVICES_CTA, ALL_SERVICES],
      facts: [
        { value: 'Phase 1 and 2', label: 'both covered' },
        { value: 'UBL 2.1', label: 'XML invoice format' },
        { value: 'Onboarding', label: 'ZATCA certificate set up for you' },
      ],
      visual: {
        type: 'panels',
        items: [
          { icon: 'lock', eyebrow: 'Onboarding', title: 'ZATCA signing certificate', text: 'Issued, stored and renewed for you' },
          { icon: 'file', eyebrow: 'Invoices', title: 'Invoices in ZATCA XML', text: 'Built from Oracle or custom data' },
          { icon: 'code', eyebrow: 'Clearance', title: 'Clearance & reporting', text: 'B2B invoices cleared, B2C reported' },
        ],
      },
    },

    'services/tax-e-invoicing/dubai-fta-integration': {
      titleMain: 'UAE FTA Integration',
      titleSub: 'corporate tax & VAT in the UAE',
      lead: 'VAT returns, corporate tax and audit files',
      leadAccent: 'prepared from your books.',
      text: 'For mainland companies, free zone entities and multi-branch groups, and preparing for UAE e-invoicing.',
      actions: [SERVICES_CTA, INVESTMENTER],
      facts: [
        { value: '9%', label: 'corporate tax computed' },
        { value: 'VAT 201', label: 'return preparation' },
        { value: 'InvestMenter', label: 'Dubai client' },
      ],
      visual: {
        type: 'panels',
        items: [
          { icon: 'building', eyebrow: 'Corporate tax', title: 'UAE corporate tax', text: 'Adjustments, reliefs and the 9% computation' },
          { icon: 'chart', eyebrow: 'VAT', title: 'VAT 201 returns', text: 'Standard, zero-rated and exempt sales tracked' },
          { icon: 'file', eyebrow: 'Audits', title: 'FTA Audit File (FAF)', text: 'Produced from your books on request' },
        ],
      },
    },

    'services/system-integration': {
      titleMain: 'System Integration',
      titleSub: 'your ERP, banks, couriers and store sharing data',
      lead: 'Your ERP, CRM, store and databases',
      leadAccent: 'sharing the same data in real time.',
      text: 'We build the connecting software that links Oracle and custom systems to CRMs, banks, couriers and online stores.',
      actions: [SERVICES_CTA, { label: 'See case studies', href: '/customers/case-studies', style: 'outline' }],
      facts: [
        { value: 'Two-way', label: 'real-time sync' },
        { value: 'Treet', label: 'order management middleware' },
        { value: 'Primmeshiper', label: 'Shopify & courier sync' },
      ],
      visual: {
        type: 'panels',
        items: [
          { icon: 'bank', eyebrow: 'Banking', title: 'Bank API Integration', text: 'Host-to-host payments and statement matching', href: `${SI}/bank-integration` },
          { icon: 'truck', eyebrow: 'Logistics', title: 'Courier & Logistics Integration', text: 'Bookings, labels and tracking automated', href: `${SI}/courier-integration` },
          { icon: 'api', eyebrow: 'Middleware', title: 'ERP, CRM & other connections', text: 'Oracle and custom systems linked to your CRM and other tools' },
        ],
      },
    },

    'services/system-upgrade-migration': {
      titleMain: 'System Upgrade & Migration',
      titleSub: 'to supported, current platforms',
      lead: 'Upgrades and moves planned and rehearsed',
      leadAccent: 'so daily work carries on.',
      text: 'Oracle EBS and database upgrades, patching, EBS to Fusion Cloud moves and legacy data migration, with balances reconciled before go-live.',
      actions: [SERVICES_CTA, ALL_SERVICES],
      facts: [
        { value: '12.2', label: 'Oracle EBS upgrades' },
        { value: '19c', label: 'database upgrades' },
        { value: 'Reconciled', label: 'before go-live' },
      ],
      visual: {
        type: 'panels',
        items: [
          { icon: 'oracle', eyebrow: 'Oracle EBS', title: 'Upgrade to 12.2', text: 'Customisations and reports carried over' },
          { icon: 'database', eyebrow: 'Database', title: '11g / 12c to 19c', text: 'Performance checked before and after' },
          { icon: 'speed', eyebrow: 'Cloud', title: 'EBS to Fusion Cloud', text: 'Data mapped, converted and reconciled' },
        ],
      },
    },

    'services/ecommerce-solutions/shopify-solutions': {
      titleMain: 'Shopify Plus Solutions',
      titleSub: 'custom apps and ERP sync',
      lead: 'Your Shopify store and back office',
      leadAccent: 'working from the same stock and orders.',
      text: 'Private apps, checkout extensions, B2B wholesale and live stock sync with Oracle, your warehouse and your couriers.',
      actions: [SERVICES_CTA, PRIMMESHIPER],
      facts: [
        { value: 'Live', label: 'multi-location stock' },
        { value: 'B2B', label: 'wholesale pricing' },
        { value: 'Primmeshiper', label: 'Shopify Plus client' },
      ],
      visual: {
        type: 'panels',
        items: [
          { icon: 'shopping', eyebrow: 'Apps', title: 'Custom private apps', text: 'Built with Node.js and GraphQL' },
          { icon: 'refresh', eyebrow: 'Inventory', title: 'Oracle stock sync', text: 'No overselling across channels' },
          { icon: 'layers', eyebrow: 'Fulfilment', title: 'Warehouse & courier sync', text: 'Orders dispatched automatically' },
        ],
      },
    },

    'services/ecommerce-solutions': {
      titleMain: 'E-Commerce Solutions',
      titleSub: 'Shopify and WooCommerce stores connected to your ERP and couriers',
      lead: 'Shopify and WooCommerce stores',
      leadAccent: 'linked to your stock, payments and couriers.',
      text: 'We build on Shopify Plus or WordPress and WooCommerce, then connect the store to your ERP, payment gateways, couriers and tax e-invoicing.',
      actions: [SERVICES_CTA, { label: 'See case studies', href: '/customers/case-studies', style: 'outline' }],
      facts: [
        { value: 'Treet', label: 'WooCommerce + Oracle EBS' },
        { value: 'Primmeshiper', label: 'Shopify Plus client' },
        { value: 'Mobile-first', label: 'checkout' },
      ],
      visual: {
        type: 'panels',
        items: [
          { icon: 'shopping', eyebrow: 'Shopify', title: 'Shopify Plus Solutions', text: 'Custom apps, checkout and B2B', href: `${EC}/shopify-solutions` },
          { icon: 'code', eyebrow: 'WordPress', title: 'WordPress & WooCommerce', text: 'Stores and custom plugins', href: `${EC}/wordpress-woocommerce` },
          { icon: 'api', eyebrow: 'Integration', title: 'E-Commerce Integration', text: 'ERP, payments, couriers and tax', href: `${EC}/ecommerce-integration` },
        ],
      },
    },

    'services/ecommerce-solutions/wordpress-woocommerce': {
      titleMain: 'WordPress & WooCommerce',
      titleSub: 'WooCommerce stores linked to your back office',
      lead: 'WooCommerce stores built for your catalogue',
      leadAccent: 'and connected to your ERP, couriers and tax.',
      text: 'New stores, custom plugins and speed work for existing WooCommerce sites, with payment gateways, couriers and ERP sync built in.',
      actions: [SERVICES_CTA, TREET],
      facts: [
        { value: 'Large', label: 'catalogues' },
        { value: 'Custom', label: 'plugins & themes' },
        { value: 'Treet', label: 'WooCommerce + Oracle EBS' },
      ],
      visual: {
        type: 'panels',
        items: [
          { icon: 'shopping', eyebrow: 'Build', title: 'WooCommerce stores', text: 'Themes, catalogue and checkout' },
          { icon: 'code', eyebrow: 'Extend', title: 'Custom plugins', text: 'Your pricing, shipping and approval rules' },
          { icon: 'refresh', eyebrow: 'Connect', title: 'ERP, courier & tax sync', text: 'Orders and stock in step with your back office' },
        ],
      },
    },

    'services/ecommerce-solutions/ecommerce-integration': {
      titleMain: 'E-Commerce Integration',
      titleSub: 'your store connected to everything behind it',
      lead: 'Orders, stock, payments and deliveries',
      leadAccent: 'flowing without re-keying.',
      text: 'We connect Shopify, WooCommerce, custom stores and Daraz to your ERP, payment gateways, couriers, FBR e-invoicing and customer messaging.',
      actions: [SERVICES_CTA, TREET],
      facts: [
        { value: 'ERP', label: 'orders & stock in sync' },
        { value: 'Couriers', label: 'booked automatically' },
        { value: 'FBR', label: 'invoice per order' },
      ],
      visual: {
        type: 'panels',
        items: [
          { icon: 'oracle', eyebrow: 'ERP', title: 'Orders & inventory', text: 'Oracle or custom ERP' },
          { icon: 'bank', eyebrow: 'Payments', title: 'Gateways & reconciliation', text: 'Payments matched to orders' },
          { icon: 'truck', eyebrow: 'Delivery', title: 'Courier booking & tracking', text: 'Labels and updates sent automatically' },
        ],
      },
    },

    'services/system-integration/bank-integration': {
      titleMain: 'Bank API Integration',
      titleSub: 'payments and statements inside your ERP',
      lead: 'Pay vendors and reconcile statements',
      leadAccent: 'without leaving your ERP.',
      text: 'Direct bank connections for payments, bank statements read in and matched daily, Raast and 1Link transfers, and two-person approval, for Pakistani and GCC banks.',
      actions: [SERVICES_CTA, INVESTMENTER],
      facts: [
        { value: 'H2H', label: 'host-to-host channels' },
        { value: 'MT940', label: 'statements read in' },
        { value: 'PK + GCC', label: 'banks' },
      ],
      visual: {
        type: 'panels',
        items: [
          { icon: 'bank', eyebrow: 'Payments', title: 'Host-to-host transfers', text: 'Vendor payments and payroll in bulk' },
          { icon: 'file', eyebrow: 'Statements', title: 'MT940 / CAMT.053', text: 'Read in and matched to the ledger' },
          { icon: 'lock', eyebrow: 'Approvals', title: 'Maker-checker workflow', text: 'Two approvals before money leaves' },
        ],
      },
    },

    'services/system-integration/courier-integration': {
      titleMain: 'Courier & Logistics Integration',
      titleSub: 'bookings, labels and tracking automated',
      lead: 'Orders booked with the right courier',
      leadAccent: 'and tracked to the doorstep.',
      text: 'We connect your store or ERP to local and international couriers for automatic booking, label printing, tracking updates and COD reconciliation.',
      actions: [SERVICES_CTA, TREET],
      facts: [
        { value: 'Multi-courier', label: 'one booking screen' },
        { value: 'COD', label: 'cash reconciled' },
        { value: 'Treet', label: 'courier bookings & tracking' },
      ],
      visual: {
        type: 'panels',
        items: [
          { icon: 'truck', eyebrow: 'Routing', title: 'Courier choice per order', text: 'Pick the courier by rules you set' },
          { icon: 'file', eyebrow: 'Labels', title: 'Labels & consignment notes', text: 'Printed from the pack screen' },
          { icon: 'api', eyebrow: 'Tracking', title: 'Tracking updates', text: 'Customers updated by SMS and email' },
        ],
      },
    },

    'services/oracle-apex': {
      titleMain: 'Oracle APEX',
      titleSub: 'web apps on your Oracle data',
      lead: 'Replace old Forms, spreadsheets and Access databases',
      leadAccent: 'with secure web apps.',
      text: 'Portals, dashboards, mobile apps and Oracle ERP extensions built with Oracle APEX, on your own servers or on Oracle Cloud.',
      actions: [SERVICES_CTA, ALL_SERVICES],
      facts: [
        { value: 'Forms to web', label: 'legacy modernisation' },
        { value: 'PWA', label: 'installable mobile apps' },
        { value: 'SSO', label: 'sign in with your company account' },
      ],
      visual: {
        type: 'panels',
        items: [
          { icon: 'code', eyebrow: 'Modernise', title: 'Legacy modernisation', text: 'Oracle Forms and Access to the web' },
          { icon: 'chart', eyebrow: 'Insight', title: 'Executive data portals', text: 'Drill-down KPI dashboards' },
          { icon: 'api', eyebrow: 'ERP', title: 'Oracle ERP extensions', text: 'New pages without touching core code' },
        ],
      },
    },

    'services/data-analytics': {
      titleMain: 'Data Analytics & BI',
      titleSub: 'decisions from the data you already have',
      lead: 'ERP, POS and sales data',
      leadAccent: 'turned into dashboards your team uses.',
      text: 'Data warehouses, automated pipelines and Power BI dashboards for finance, sales and inventory, with forecasting where it helps.',
      actions: [SERVICES_CTA, ALL_SERVICES],
      facts: [
        { value: 'Power BI', label: 'dashboards' },
        { value: 'Automated', label: 'ETL pipelines' },
        { value: 'Forecasts', label: 'inventory demand' },
      ],
      visual: {
        type: 'panels',
        items: [
          { icon: 'chart', eyebrow: 'Dashboards', title: 'Power BI', text: 'KPI scorecards and profitability' },
          { icon: 'database', eyebrow: 'Warehouse', title: 'Data warehousing', text: 'Oracle Autonomous Data Warehouse or your own database' },
          { icon: 'refresh', eyebrow: 'Pipelines', title: 'Automated ETL / ELT', text: 'From ERP, POS and ad channels' },
        ],
      },
    },

    about: {
      titleMain: 'About OraDigitals',
      titleSub: 'Oracle ERP, compliance and integration specialists',
      lead: 'One team in Okara building and supporting',
      leadAccent: 'the systems businesses run on.',
      text: 'Since 2021 we have grown from Oracle database consulting into ERP, tax e-invoicing, integration and custom software work for clients in Pakistan, Saudi Arabia and the UAE.',
      actions: [{ label: 'Book a Free Consultation', href: '/contact', style: 'primary' }, { label: 'Meet the team', href: '#team', style: 'outline' }],
      facts: [
        { value: '2021', label: 'founded' },
        { value: '10+', label: 'team members' },
        { value: '3', label: 'countries served' },
      ],
      visual: {
        type: 'photos',
        items: [
          { src: '/public/images/office-workspace.jpg', alt: 'The OraDigitals office in Okara' },
          { src: '/public/images/life-knowledge-sharing.jpg', alt: 'OraDigitals engineers discussing work around the office table' },
          { src: '/public/images/life-team-trip.jpg', alt: 'The OraDigitals team on a team trip' },
        ],
      },
    },



    career: {
      titleMain: 'Careers at OraDigitals',
      titleSub: 'build the systems businesses run on',
      lead: 'Join a team working on Oracle ERP,',
      leadAccent: 'tax integrations and custom software.',
      text: 'We hire consultants and engineers who enjoy real client work and hard problems. Roles are based in Okara, with hybrid options.',
      actions: [{ label: 'View open positions', href: '#openings', style: 'primary' }, { label: 'Internship program', href: '#internship', style: 'outline' }],
      facts: [
        { value: 'Okara', label: 'hybrid roles' },
        { value: 'Internships', label: 'for students & graduates' },
        { value: 'Mentorship', label: 'from senior engineers' },
      ],
      visual: {
        type: 'photo-panels',
        image: '/public/images/office-workspace.jpg',
        imageAlt: 'The OraDigitals office in Okara',
        items: jobs.slice(0, 3).map((job) => ({
          icon: 'code',
          title: job.title,
          text: `${job.department} · ${job.location}`,
          href: '#openings',
        })),
      },
    },

    customers: {
      titleMain: 'Customers',
      titleSub: 'who trust us with their systems',
      lead: 'Manufacturers, retailers, real estate and finance firms',
      leadAccent: 'whose systems we build and connect.',
      text: 'From Oracle EBS and order management for Treet to UAE tax automation for InvestMenter, these are the companies we work with.',
      actions: [{ label: 'Read the case studies', href: '/customers/case-studies', style: 'primary' }, { label: 'Book a Free Consultation', href: '/contact', style: 'outline' }],
      facts: [
        { value: '10', label: 'customers' },
        { value: `${caseStudies.length}`, label: 'case studies' },
        { value: 'PK · KSA · UAE', label: 'countries' },
      ],
      visual: {
        type: 'logos',
        items: [
          { src: '/public/images/treet-logo.png', alt: 'Treet' },
          { src: '/public/images/primmeshiper-logo.png', alt: 'Primmeshiper' },
          { src: '/public/images/agilecentral-logo.svg', alt: 'AgileCentral' },
          { src: '/public/images/investmenter-logo.svg', alt: 'InvestMenter' },
          { src: '/public/images/neofurniture-logo.png', alt: 'Neo Furniture' },
          { src: '/public/images/asgard-logo.png', alt: 'Asgard Real Estate' },
          { src: '/public/images/flick-logo.svg', alt: 'Flick Network' },
          { src: '/public/images/dtranslation-logo.png', alt: 'D-Translation' },
          { src: '/public/images/houseofbangle-logo.svg', alt: 'House of Bangles' },
          { src: '/public/images/prepsaas-logo.svg', alt: 'PrepSaas' },
        ],
      },
    },

    'customers/case-studies': {
      titleMain: 'Case Studies',
      titleSub: 'real projects, explained',
      lead: 'The problem, the build and the stack',
      leadAccent: 'behind each project.',
      text: 'Order management and ERP integration for Treet, Shopify fulfilment for Primmeshiper and UAE tax automation for InvestMenter.',
      actions: [{ label: 'Discuss your project', href: '/contact', style: 'primary' }, { label: 'Our customers', href: '/customers', style: 'outline' }],
      facts: [
        { value: `${caseStudies.length}`, label: 'case studies' },
        { value: 'PK · KSA · UAE', label: 'clients' },
        { value: 'ERP · tax · commerce', label: 'projects' },
      ],
      visual: {
        type: 'panels',
        items: caseStudies.map((cs) => ({
          logo: cs.clientLogo,
          eyebrow: cs.category,
          title: cs.client,
          text: cs.industry,
          href: `/customers/case-studies/${cs.slug}`,
        })),
      },
    },

    products: {
      titleMain: 'Our Products',
      titleSub: 'software we build and maintain ourselves',
      lead: 'Tools for file transfer and data migration,',
      leadAccent: 'built for recurring back-office jobs.',
      text: 'EastFTP downloads files from FTPS servers on a schedule; Pimidrome converts and migrates data between formats in scheduled batches.',
      actions: [{ label: 'Request a demo', href: '/contact', style: 'primary' }, ALL_SERVICES],
      facts: [
        { value: `${products.length}`, label: 'products' },
        { value: 'FTPS', label: 'encrypted transfers' },
        { value: 'XML · CSV · JSON', label: 'data formats' },
      ],
      visual: {
        type: 'panels',
        items: products.map((item) => ({ icon: item.icon, eyebrow: 'Product', title: item.name, text: item.tagline, href: `/products/${item.slug}` })),
      },
    },

    'products/eastftp': {
      titleMain: 'EastFTP',
      titleSub: 'scheduled, encrypted file downloads',
      lead: 'Files fetched from FTPS servers on a schedule',
      leadAccent: 'and delivered where you need them.',
      text: product('eastftp').text,
      actions: [{ label: 'Request an EastFTP demo', href: '/contact?product=EastFTP', style: 'primary' }, { label: 'All products', href: '/products', style: 'outline' }],
      facts: [
        { value: 'FTPS', label: 'encrypted' },
        { value: 'Scheduled', label: 'background downloads' },
        { value: 'Audit log', label: 'for every transfer' },
      ],
      visual: {
        type: 'panels',
        items: [
          { icon: 'folder', eyebrow: 'Downloads', title: 'Scheduled FTPS downloads', text: 'Multi-threaded, in the background' },
          { icon: 'refresh', eyebrow: 'Reliability', title: 'Polling & retry queues', text: 'Intervals and retries you set' },
          { icon: 'lock', eyebrow: 'Security', title: 'Credential vault & audit log', text: 'Every transfer recorded' },
        ],
      },
    },

    'products/pimidrome': {
      titleMain: 'Pimidrome',
      titleSub: 'data migration and conversion',
      lead: 'Data moved out of legacy files and databases',
      leadAccent: 'cleanly, on a schedule.',
      text: product('pimidrome').text,
      actions: [{ label: 'Request a Pimidrome demo', href: '/contact?product=Pimidrome', style: 'primary' }, { label: 'All products', href: '/products', style: 'outline' }],
      facts: [
        { value: 'XML · CSV · JSON', label: 'formats' },
        { value: 'Mapping', label: 'and validation rules' },
        { value: 'Checkpoints', label: 'for error recovery' },
      ],
      visual: {
        type: 'panels',
        items: [
          { icon: 'database', eyebrow: 'Extract', title: 'Legacy files & databases', text: 'Structured data pulled out cleanly' },
          { icon: 'refresh', eyebrow: 'Transform', title: 'Column mapping & validation', text: 'Rules you configure' },
          { icon: 'shield', eyebrow: 'Recover', title: 'Error logs & checkpoints', text: 'Batches resume where they stopped' },
        ],
      },
    },

    compliance: {
      titleMain: 'Compliance',
      titleSub: 'registrations and governance',
      lead: 'A registered Pakistani company,',
      leadAccent: 'with records you can check.',
      text: `${site.legalName} is registered with SECP, PSEB, FBR and PRA, and listed with Dun & Bradstreet. Our registration numbers, directors and business activities are listed below.`,
      actions: [{ label: 'See our directors', href: '#directors', style: 'primary' }, { label: 'Contact us', href: '/contact', style: 'outline' }],
      facts: [
        { value: site.secpNumber, label: 'SECP registration' },
        { value: site.fbrNumber, label: 'FBR NTN' },
        { value: 'PSEB', label: 'registered exporter' },
      ],
      visual: {
        type: 'panels',
        items: [
          { icon: 'government', eyebrow: 'SECP', title: 'Company registration', text: site.secpNumber },
          { icon: 'building', eyebrow: 'PSEB', title: 'Pakistan Software Export Board', text: site.psebNumber },
          { icon: 'tax', eyebrow: 'FBR · PRA', title: `NTN ${site.fbrNumber}`, text: `PRA STRN ${site.praNumber}` },
        ],
      },
    },

    contact: {
      titleMain: 'Contact Us',
      titleSub: "let's talk about your project",
      lead: 'Tell us about',
      leadAccent: 'your project.',
      text: 'Questions, a project brief or a support request: send a message, call or WhatsApp us, and the right person on our team will reply.',
      actions: [{ label: 'Send a message', href: '#send-message', style: 'primary' }, { label: 'Get directions', href: site.mapLink, style: 'outline' }],
      visual: {
        type: 'panels',
        items: [
          { icon: 'mail', eyebrow: 'Email us', title: site.email, text: 'Projects, partnerships and general questions', href: `mailto:${site.email}` },
          { icon: 'phone', eyebrow: 'Call or WhatsApp', title: site.phone, text: 'Speak to our team in Okara', href: `tel:${site.phoneRaw}` },
          { icon: 'map', eyebrow: 'Visit us', title: 'Okara, Pakistan', text: site.address, href: site.mapLink },
        ],
      },
    },

    sitemap: {
      titleMain: 'Sitemap',
      titleSub: 'every page on the site',
      lead: 'Services, products, customers and company pages,',
      leadAccent: 'all in one place.',
    },
  }
}

// Hero for a case study page, built from its record
function caseStudyHero(cs) {
  return {
    titleMain: cs.client,
    titleSub: cs.title,
    text: cs.subtitle,
    actions: [
      { label: 'Discuss a similar project', href: '/contact', style: 'primary' },
      { label: 'All case studies', href: '/customers/case-studies', style: 'outline' },
    ],
    facts: (cs.metrics || cs.highlights || []).slice(0, 3).map(({ value, label }) => ({ value, label })),
    visual: {
      type: 'panels',
      items: [
        { logo: cs.clientLogo, eyebrow: 'Client', title: cs.client, text: cs.location },
        { icon: 'layers', eyebrow: 'Industry', title: cs.industry },
        { icon: 'code', eyebrow: 'Technology', title: (cs.techStack || []).slice(0, 4).join(' · ') },
      ],
    },
  }
}

module.exports = { pageHeroes, caseStudyHero }
