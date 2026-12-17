/**
 * Dedicated Case Studies Data & Registry
 * Allows adding new case studies dynamically over time.
 * English-only Enterprise Edition.
 */

const { shareImage } = require('./share-images');
const { caseStudyHero } = require('./page-heroes');

const SITE_URL = 'https://oradigitals.com';

const caseStudiesData = [
  {
    slug: 'treet-corporation',
    categoryKey: 'erp',
    category: 'System Integration & ERP',
    client: 'Treet Corporation',
    clientLogo: '/public/images/treet-logo.png',
    // Shown in the case study's card on the Home page, in a window frame
    screenshot: { src: '/public/images/work/treet-oms-dashboard.jpg' },
    solution: 'Custom Order Management System (OMS) and Enterprise Integration Middleware',
    industry: 'Manufacturing and E-Commerce',
    technology: 'WooCommerce, Oracle E-Business Suite (EBS), Oracle Database, REST APIs, Courier APIs, Banking APIs, WhatsApp integration, and FBR integration',
    service: 'System Integration, Order Management Automation, ERP Integration, and Custom Application Development',
    title: 'A custom order management system linking Treet\'s online store to Oracle EBS',
    seoTitle: 'Treet Corporation OMS & Oracle EBS Case Study',
    metaDescription: 'How OraDigitals built a custom order management system linking Treet\'s WooCommerce store with Oracle EBS, couriers, banks, WhatsApp and FBR.',
    services: ['oracle-erp', 'custom-erp', 'system-integration', 'ecommerce-solutions/wordpress-woocommerce', 'ecommerce-solutions/ecommerce-integration', 'system-integration/courier-integration', 'system-integration/bank-integration', 'tax-e-invoicing/fbr-integration'],
    subtitle: 'Treet\'s online orders now flow into Oracle EBS, couriers, banks and FBR without being typed in twice.',
    highlights: [
      { value: 'Oracle EBS', label: 'orders & finance in sync' },
      { value: 'Couriers', label: 'bookings & tracking' },
      { value: 'FBR', label: 'digital invoicing' },
    ],
    summary: 'OraDigitals designed and developed a custom Order Management System (OMS) to serve as the integration layer between WooCommerce, Oracle E-Business Suite (EBS), courier partners, banking services, and other business systems.',
    challenge: 'Treet\'s online store, Oracle EBS, bank payments and courier bookings were separate systems, so keeping products, stock, orders and payments in step meant staff re-entering data by hand.',
    solutionSummary: 'OraDigitals developed and deployed a custom OMS middleware application, hosted on a Virtual Private Server (VPS), using the Oracle EBS database environment as its operational backend.',
    techStack: [
      'WooCommerce',
      'Oracle E-Business Suite (EBS)',
      'Oracle Database',
      'Custom OMS Middleware (VPS)',
      'Courier Partner APIs',
      'Banking APIs',
      'WhatsApp Business API',
      'FBR Digital Invoicing API'
    ],
    contentHtml: `
<div class="cs-article-section">
  <h2>Overview</h2>
  <p>Treet needed to connect its WooCommerce online store with Oracle EBS, its bank payment checks and its courier partners, so that online orders, inventory, payments, dispatch and customer messages were handled in one flow instead of across separate platforms.</p>
  <p>OraDigitals designed and developed a custom Order Management System (OMS) to serve as the integration layer between WooCommerce, Oracle E-Business Suite (EBS), courier partners, banking services, and other business systems.</p>
  <p>The solution gives Treet one place to process orders, linking online sales with Oracle order management, accounts receivable, couriers and customer notifications.</p>
</div>

<div class="cs-article-section">
  <h2>The challenge</h2>
  <p>Each step of an online order lived in a different system: the store, Oracle EBS, the banks, the couriers, WhatsApp and FBR.</p>

  <h3>Disconnected e-commerce and ERP operations</h3>
  <p>Product information, pricing, inventory, and online orders needed to remain consistent between WooCommerce and Oracle EBS. Without a link between them, keeping the two in step meant staff re-entering data by hand.</p>

  <h3>Complex order-to-cash processes</h3>
  <p>Online transactions needed to flow into Oracle Order Management, while payment verification and receipt creation needed to be coordinated with the relevant banking and Accounts Receivable processes.</p>

  <h3>Manual dispatch and delivery coordination</h3>
  <p>Order fulfilment required coordination between the e-commerce platform, Oracle EBS, and courier service providers. Shipment booking, dispatch tracking, and delivery status visibility needed to be integrated into a unified workflow.</p>

  <h3>No single view of orders</h3>
  <p>Operations teams needed one place to process orders, view e-commerce orders, monitor their processing status, manage dispatches, and access operational reports without relying on disconnected workflows.</p>

  <h3>Customer communication and compliance</h3>
  <p>The order lifecycle also required automated customer notifications through WhatsApp and integration with the FBR system for applicable e-invoicing and reporting requirements.</p>
</div>

<div class="cs-article-section">
  <h2>The solution: a custom order management system</h2>
  <p>OraDigitals developed and deployed a custom OMS middleware application, hosted on a Virtual Private Server (VPS), using the Oracle EBS database environment as its operational backend.</p>
  <p>The OMS acts as a central integration layer that coordinates communication between WooCommerce, Oracle EBS, courier partners, banking APIs, WhatsApp messaging services, and the FBR system.</p>
  <p>Rather than replacing Treet's existing enterprise systems, the solution connects them through defined integration workflows, enabling online transactions and operational data to move between the relevant platforms.</p>

  <h3>1. WooCommerce and Oracle EBS integration</h3>
  <p>OraDigitals implemented integration workflows to synchronise product catalogues, categories, pricing, inventory levels, and order information between WooCommerce and Oracle EBS.</p>
  <p>The solution also supports the initial upload of master data from Oracle EBS to WooCommerce, establishing a consistent foundation for e-commerce operations.</p>
  <p>Online transactions are processed through the OMS, enabling daily sales order creation in Oracle Order Management and supporting the associated order fulfilment and invoicing workflows.</p>

  <h3>2. Order management dashboard</h3>
  <p>The OMS gives the operations team one screen for monitoring e-commerce activities and coordinating backend processes.</p>
  <p>Key capabilities include:</p>
  <ul>
    <li>Visibility into order processing and status.</li>
    <li>Access to order and inventory information.</li>
    <li>Operational monitoring of integrated workflows.</li>
    <li>Order reporting and dispatch reporting.</li>
    <li>Support for payment verification and receipt processing.</li>
    <li>Coordination of order fulfilment across connected systems.</li>
  </ul>
  <p>The dashboard provides operations teams with a unified view of relevant e-commerce processes, reducing the need to manage each integration independently.</p>
  <figure class="cs-figure">
    <img src="/public/images/work/treet-oms-dashboard.jpg" alt="OMS dashboard showing total orders, sales and units sold, pending orders, dispatch, FBR, bank and customer verification counts, and the orders summary table" width="1506" height="719" loading="lazy" />
    <figcaption>The OMS dashboard: order and sales totals, pending dispatch, FBR, bank and customer verification counts, and the orders summary.</figcaption>
  </figure>

  <h3>3. Automated courier and dispatch integration</h3>
  <p>OraDigitals integrated the OMS with designated courier service providers through their APIs.</p>
  <p>The integration supports automated shipment booking, tracking information, and delivery status updates. These workflows connect order processing with logistics operations, improving visibility into the movement of orders from dispatch through delivery.</p>
  <p>Custom Oracle EBS forms were also developed to support e-commerce operations, including a Dispatch Order form for dispatch management and tracking.</p>
  <figure class="cs-figure">
    <img src="/public/images/work/treet-oms-dispatch-note.jpg" alt="OMS dispatch note form showing a dispatch number verified by the gate, with the orders, SKUs, product names and quantities it contains" width="1311" height="780" loading="lazy" />
    <figcaption>The dispatch note form: each dispatch is verified at the gate, with the orders, SKUs and quantities it carries.</figcaption>
  </figure>

  <h3>4. Banking integration and payment verification</h3>
  <p>To support payment validation, the OMS integrates with partner banking APIs to verify eligible transactions.</p>
  <p>The solution connects payment verification with downstream order processing and supports the creation of Oracle Accounts Receivable receipt transactions for relevant payment types, including cash and bank transfers.</p>
  <p>This integration helps coordinate the relationship between online orders, verified payments, and ERP financial records.</p>

  <h3>5. Oracle EBS operational forms and reporting</h3>
  <p>OraDigitals developed dedicated Oracle EBS forms to support day-to-day e-commerce operations:</p>
  <ul>
    <li><strong>View E-Com Orders:</strong> Provides access to WooCommerce orders, with functionality for viewing, printing, and cancelling orders.</li>
    <li><strong>Dispatch Order:</strong> Supports dispatch operations and access to shipment tracking information.</li>
    <li><strong>Cash Receipt Entry:</strong> Supports the entry and management of cash receipt transactions associated with e-commerce payments.</li>
  </ul>
  <p>In addition, the solution includes operational reporting capabilities, including order and dispatch reports, to support visibility across fulfilment and payment-related workflows.</p>

  <h3>6. WhatsApp and email notifications</h3>
  <p>The OMS integrates with messaging services to support automated customer communication throughout the order lifecycle.</p>
  <p>Using the relevant APIs, the solution supports WhatsApp order confirmations and delivery-status notifications, along with feedback collection and related customer communications.</p>
  <p>Email notifications are also incorporated into the broader order management workflow.</p>
  <p>The scope covers the integration and utilization of the relevant messaging APIs, rather than the creation of the WhatsApp API itself.</p>

  <h3>7. FBR integration</h3>
  <p>OraDigitals incorporated integration with the Federal Board of Revenue (FBR) system into the e-commerce ecosystem to support applicable e-invoicing and reporting workflows.</p>
  <p>This connects relevant transaction processing with the associated compliance processes, helping align e-commerce operations with the client's invoicing and reporting requirements.</p>
</div>

<div class="cs-article-section">
  <h2>Technology and architecture</h2>
  <p>The solution brings together existing enterprise systems and external services through a custom-built middleware layer.</p>
  <p><strong>Core components:</strong></p>
  <ul class="cs-tech-list">
    <li><strong>E-Commerce:</strong> WooCommerce</li>
    <li><strong>Enterprise Resource Planning:</strong> Oracle E-Business Suite</li>
    <li><strong>Operational Database:</strong> Oracle EBS database environment</li>
    <li><strong>Integration Layer:</strong> Custom OMS middleware developed by OraDigitals</li>
    <li><strong>Hosting:</strong> Virtual Private Server (VPS)</li>
    <li><strong>Logistics:</strong> Courier partner APIs</li>
    <li><strong>Payments:</strong> Banking APIs</li>
    <li><strong>Customer Communication:</strong> WhatsApp and email integrations</li>
    <li><strong>Compliance:</strong> FBR system integration</li>
  </ul>
  <p>The OMS coordinates the exchange of master data and transactional information across the connected systems, so orders are managed in one place.</p>
</div>

<div class="cs-article-section">
  <h2>Business impact</h2>
  <p>The implementation established an integrated operational framework connecting Treet's online storefront with its ERP, financial, logistics, and customer communication systems.</p>
  <p>The solution provides the following business capabilities:</p>

  <div class="cs-impact-block">
    <h3>Connected enterprise and e-commerce operations</h3>
    <p>Product, pricing, inventory, and order information can be synchronised across WooCommerce and Oracle EBS through the OMS integration workflows.</p>
  </div>

  <div class="cs-impact-block">
    <h3>More automated order processing</h3>
    <p>Online transactions can flow into Oracle Order Management, supporting the downstream fulfilment and invoicing processes.</p>
  </div>

  <div class="cs-impact-block">
    <h3>Improved payment workflow coordination</h3>
    <p>Bank API integration and Oracle Accounts Receivable receipt processing connect payment verification with financial transaction handling.</p>
  </div>

  <div class="cs-impact-block">
    <h3>Order and dispatch visibility in one place</h3>
    <p>Operational forms and reports provide a consolidated way to view e-commerce orders and manage dispatch-related activities.</p>
  </div>

  <div class="cs-impact-block">
    <h3>Integrated logistics workflows</h3>
    <p>Courier integrations support shipment booking, tracking, and delivery-status updates within the broader order management process.</p>
  </div>

  <div class="cs-impact-block">
    <h3>Automated customer communications</h3>
    <p>WhatsApp and email integrations support order-related notifications, delivery updates, and feedback collection.</p>
  </div>

  <div class="cs-impact-block">
    <h3>Connected compliance workflows</h3>
    <p>FBR integration connects relevant e-commerce transactions with applicable e-invoicing and reporting processes.</p>
  </div>
</div>

<div class="cs-article-section">
  <h2>The outcome</h2>
  <p>Through this implementation, OraDigitals delivered a custom Order Management System that connects Treet Corporation's WooCommerce store with Oracle E-Business Suite and its designated external service providers.</p>
  <p>The project brings e-commerce order processing, inventory synchronisation, ERP sales order creation, payment verification, receipt processing, dispatch management, courier tracking, customer notifications, and compliance-related integrations into one connected process.</p>
  <p>By integrating existing platforms rather than replacing them, OraDigitals helped establish a more connected foundation for managing Treet's e-commerce operations across its digital storefront and enterprise systems.</p>
  <p>In a second phase, the same OMS was extended to Treet's Daraz marketplace store: see the <a href="/customers/case-studies/treet-daraz-integration">Treet Daraz integration case study</a>.</p>
</div>

<div class="cs-article-section cs-article-about">
  <h2>About OraDigitals</h2>
  <p>OraDigitals provides technology solutions spanning ERP implementation and customisation, system integration, custom application development, and AI-powered business automation.</p>
  <p>We help organisations connect business systems, streamline operational workflows, and build tailored technology solutions around their existing infrastructure.</p>

  <div class="cs-cta-box">
    <h3>Have a complex integration challenge?</h3>
    <p>Contact OraDigitals to discuss how custom middleware, enterprise application integration, and workflow automation can connect your business systems and support your operational goals.</p>
    <a href="/contact" class="btn btn-primary">Book a Free Consultation</a>
  </div>
</div>
`
  },
  // Phase 2 of the Treet project: the Daraz marketplace connected to the OMS built in phase 1 (above).
  // DRAFT: the scope below follows how a Daraz Open Platform integration with this OMS works; confirm each
  // part with the delivery team before launch (see TODO.md, "Treet Daraz case study").
  {
    slug: 'prepsaas',
    categoryKey: 'commerce',
    category: 'Commerce & Logistics',
    client: 'PrepSaas',
    clientLogo: '/public/images/prepsaas-logo.svg',
    // Shown in the case study's card on the Home page, in a window frame (demo prep center "Test Drive Prep")
    screenshot: { src: '/public/images/work/prepsaas-dashboard.jpg' },
    solution: 'Multi-tenant, white-label warehouse and billing ERP (SaaS)',
    industry: 'Amazon FBA prep centers and 3PL warehouses',
    technology: 'Python, Django 5.2, PostgreSQL 17, PL/pgSQL, row-level security, HTMX, Gunicorn, Nginx, Docker and pytest',
    service: 'Custom ERP, SaaS product development and database engineering',
    title: 'Prep ERP: one system for an Amazon prep center, its customers and the platform behind it',
    seoTitle: 'PrepSaas Multi-Tenant Prep Center ERP Case Study',
    metaDescription: 'How OraDigitals built PrepSaas: a white-label, multi-tenant ERP for Amazon FBA prep centers, with staff, customer and platform portals on one database.',
    services: ['custom-erp', 'app-development', 'ecommerce-solutions'],
    subtitle: 'A white-label warehouse and billing system for prep centers that receive, label, bundle and ship stock for Amazon FBA and FBM sellers: staff, customer and platform portals on one database.',
    summary: 'OraDigitals built PrepSaas, a multi-tenant SaaS that lets each prep center run its warehouse on its own branded address, bill every unit of work and give each seller a self-service portal.',
    // Figures from the project's own test run and code base (supplied with the case study, 11 Dec 2026)
    highlights: [
      { value: '3', label: 'portals, one codebase' },
      { value: '5,140', label: 'automated tests passing' },
      { value: '27', label: 'PL/pgSQL rule packages' },
    ],
    challenge: 'Prep centers run on spreadsheets, chat threads and memory. Off-the-shelf warehouse software is built for one company\'s own stock, while a prep center holds many customers\' stock under one roof, must show each customer only their own, and has to put a price on every label, box and order.',
    challengePoints: [
      'Sellers ask "where is my stock?" by message, and staff answer from a spreadsheet that is already out of date',
      'Labels, bundles and extra boxes are done on the floor and forgotten by invoice day',
      'Each prep center wants its own name and colours in front of its customers, not a vendor\'s',
      'Support usually means asking the client to share a password',
    ],
    solutionSummary: 'One modular Django application with three portals (prep center staff, customers and the platform admin) on PostgreSQL 17, where row-level security and PL/pgSQL business functions enforce every rule that moves stock or money.',
    solutionPoints: [
      'Each prep center on its own subdomain and branding, set up through a four-step wizard',
      'Receiving, storage, prep work, FBA shipments, FBM orders and dropship in one flow',
      'Every scan, label and box posts a priced charge; invoices, part payments and credit notes',
      'Tenant and customer isolation enforced in the database, with an append-only audit trail',
    ],
    techStack: ['Python', 'Django 5.2', 'PostgreSQL 17', 'PL/pgSQL', 'Row-level security', 'HTMX', 'Gunicorn & Nginx', 'Docker', 'pytest', 'ReportLab PDFs'],
    publishedDate: '2026',
    contentHtml: `
<div class="cs-article-section">
  <h2>Overview</h2>
  <p>A prep center sits between Amazon sellers and Amazon's warehouses. Stock arrives from suppliers; staff count it, label it with FNSKUs, bundle it, box it and send it on, or pick single orders for buyers. Every one of those steps is billable, and every seller wants to know where their stock is.</p>
  <p>PrepSaas is a white-label warehouse and billing system for these prep centers. Every prep center runs on its own branded address, its customers place and track everything themselves, and every unit of work turns into a priced charge.</p>
  <figure class="cs-figure">
    <img src="/public/images/work/prepsaas-dashboard.jpg" alt="PrepSaas staff dashboard for a demo prep center: earnings, collections, amounts owed and yearly totals, what needs attention now, work in progress and today's inbound and outbound counts" width="1600" height="662" loading="lazy" />
    <figcaption>The prep center dashboard (demo data): money for the month and year, what needs attention, work in progress and today's inbound and outbound work.</figcaption>
  </figure>
</div>

<div class="cs-article-section">
  <h2>The challenge</h2>
  <p>Prep centers run on spreadsheets, chat threads and memory. Off-the-shelf warehouse software is built for one company's own stock. A prep center needs the opposite: many customers' stock under one roof, each customer seeing only their own, and a price on every label, box and order.</p>
  <ul>
    <li><strong>Where is my stock?</strong> Sellers ask by message, and staff answer from a spreadsheet that is already out of date.</li>
    <li><strong>Work that never gets billed.</strong> Labels, bundles and extra boxes are done on the floor and forgotten by invoice day.</li>
    <li><strong>One brand, many tools.</strong> Each prep center wants its own name and colours in front of its customers, not a vendor's.</li>
    <li><strong>Passwords shared for support.</strong> When something breaks, the usual fix is asking the client for a login.</li>
  </ul>
</div>

<div class="cs-article-section">
  <h2>Three portals, one database</h2>
  <p>Each portal shows its user only what is theirs. That boundary is enforced in the database itself, not just in the screens.</p>

  <h3>Prep center staff</h3>
  <p>Run the warehouse on their own subdomain, in their own branding.</p>
  <ul>
    <li>Receive deliveries with a scanner at the dock</li>
    <li>Work orders for labels, bundles and kits</li>
    <li>A daily orders workbench for packing and shipping</li>
    <li>Customers, packages and price lists, and invoices</li>
    <li>Settings: services on or off, and a two-step sign-in policy</li>
  </ul>

  <h3>Customers (the sellers)</h3>
  <p>Serve themselves instead of sending messages.</p>
  <ul>
    <li>Products, and stock by location and expiry date</li>
    <li>Inbound notices, and what was actually received</li>
    <li>FBA shipments and FBM orders with tracking</li>
    <li>Ask for prep services and agree a price</li>
    <li>A warehouse shop: buy into stock or dropship</li>
    <li>Charges, a monthly budget, invoices and documents</li>
  </ul>

  <h3>Platform admin</h3>
  <p>Runs the SaaS that the prep centers subscribe to.</p>
  <ul>
    <li>Set up prep centers, plans and limits</li>
    <li>Invoice prep centers for their subscription</li>
    <li>Monitoring, scheduled jobs and the audit trail</li>
    <li>Support tickets and time-boxed diagnostics</li>
    <li>Support sign-in as a user, without their password</li>
  </ul>
</div>

<div class="cs-article-section">
  <h2>The complete flow</h2>
  <p>Following one carton through the system, from a new prep center to a paid invoice.</p>

  <h3>1. Onboard: a branded prep center goes live</h3>
  <p>The platform admin adds the prep center, picks a plan and its limits, and it gets its own subdomain. A four-step setup wizard covers branding, a warehouse with its shelves, price packages and the first customer. Each customer gets FBA, FBM or both, a price package, and portal logins sent by email. The plan decides which modules the prep center can switch on.</p>

  <h3>2. Products: described once, with everything the floor needs</h3>
  <p>Name, SKU, ASIN, FNSKU and barcode, pack type and pictures, or a CSV import that asks before overwriting. Expiry dates are tracked per product, through receiving, stock and picking.</p>
  <figure class="cs-figure">
    <img src="/public/images/work/prepsaas-products.jpg" alt="PrepSaas products list for a demo prep center: SKU with product picture, UID, customer, status, pack type, size and weight, and expiry tracking" width="1600" height="695" loading="lazy" />
    <figcaption>Products by customer (demo data), searchable by SKU, title, ASIN, FNSKU or barcode, with pack type, size and expiry tracking.</figcaption>
  </figure>

  <h3>3. Receive: announced by the seller, counted at the dock</h3>
  <p>The customer sends an inbound notice saying what is coming, how many and when. Receiving is one box that takes a barcode, FNSKU, ASIN or SKU, then a quantity and a shelf. Short, over and damaged units are recorded and shown to the customer, late deliveries are flagged, and receiving is charged at the package's prices.</p>

  <h3>4. Store: every unit has a shelf, a date and an owner</h3>
  <p>Stock is held by warehouse and location, with expiry dates and first-in, first-out picking. Every adjustment needs a reason and lands in the audit trail, and the customer sees live stock, by location and expiry, on their own dashboard.</p>

  <h3>5. Prep: asked for, priced, agreed, then done</h3>
  <p>The customer asks for services such as FNSKU labels, bundling and kitting. The prep center answers with a price, and the two can go back and forth until it is accepted. Only an accepted request becomes a work order on the floor. Bundles and kits are assembled into new products that show every part's picture.</p>

  <h3>6. Order: FBA shipments, FBM orders and dropship in one place</h3>
  <p>FBA shipments are built on the staff workbench with cartons, box contents and Amazon's labels. FBM orders carry the buyer's address and a shipping label. Dropship orders from the warehouse shop are marked on every list and priced from their own section of the package.</p>

  <h3>7. Pack and ship: the daily workbench</h3>
  <p>Stock is reserved, picked from its shelf and packed into a box chosen by size. Staff see each day's orders by dispatch date, with what is blocked and why. Tracking numbers appear on the customer's order lists as soon as they are entered, and returns go back into stock or are written off with a reason.</p>

  <h3>8. Bill: every unit of work, priced</h3>
  <p>Each activity posts a charge priced from the customer's package, or from a price agreed on a request. Invoices support part payments, late fees, credit notes and PDF receipts, orders can be held until an overdue invoice is paid, and the customer sees charges as they happen.</p>
  <figure class="cs-figure">
    <img src="/public/images/work/prepsaas-reports.jpg" alt="PrepSaas reports page: money reports for earnings, revenue by service, unpaid invoices by age and customer balances, and warehouse reports for stock on hand and productivity" width="1600" height="686" loading="lazy" />
    <figcaption>Reports by role: earnings, revenue by service, unpaid invoices by age and customer balances for finance; stock on hand and productivity for the warehouse floor.</figcaption>
  </figure>

  <h3>9. Support: without anyone sharing a password</h3>
  <p>Prep centers raise tickets to the platform from their own portal. Support staff take time-boxed, read-only diagnostics access with a stated reason, and administrators can sign in as a user through a one-time link, with a banner on every page and everything marked as support in the audit trail.</p>
</div>

<div class="cs-article-section">
  <h2>How it is built</h2>
  <p>Rules live in the database, not only in the screens.</p>
  <ul>
    <li><strong>Browser:</strong> server-rendered pages with HTMX; no single-page app and no Node build step.</li>
    <li><strong>Nginx and Gunicorn:</strong> one prep center per subdomain.</li>
    <li><strong>Django middleware:</strong> finds the tenant from the host, then handles sign-in, the two-step check and support sign-in.</li>
    <li><strong>Django views:</strong> read through the ORM and write through business functions only.</li>
    <li><strong>PL/pgSQL packages:</strong> every rule that moves stock or money validates, writes and audits in one transaction, and returns a result or a refusal with a reason.</li>
    <li><strong>PostgreSQL 17:</strong> row-level security forced on every table, by prep center and then by customer, so even a faulty query cannot show another seller's data.</li>
  </ul>
  <p>The audit trail is append-only: who did what, when and from where, under one correlation id per request. The design is deliberately simple, a modular monolith with no Redis, Celery, Kafka or Kubernetes until a measurement asks for them, and email sent through a transactional outbox.</p>
</div>

<div class="cs-article-section">
  <h2>Quality and security</h2>
  <p>Tests run against a real PostgreSQL database with its security policies switched on, inside throwaway prep centers created for each test, so isolation is proved on every run.</p>
  <ul>
    <li>5,140 tests passing in the latest full run, across 79 test modules</li>
    <li>83 versioned schema migrations, replayable on a fresh database</li>
    <li>Query counts capped on the busiest pages, so dashboards stay fast</li>
    <li>TOTP two-step sign-in with recovery codes, set per prep center</li>
    <li>Locked accounts, forced password changes and a security audit screen</li>
  </ul>
</div>

<div class="cs-article-section">
  <h2>Result</h2>
  <p>A multi-tenant SaaS that lets a prep center run its warehouse, bill every unit of work and give each seller a self-service portal under the prep center's own brand, built on free and open-source software and deployable on a single Ubuntu server.</p>
</div>
`,
  },
  {
    slug: 'treet-daraz-integration',
    categoryKey: 'commerce',
    category: 'Marketplace Integration',
    client: 'Treet Corporation',
    clientLogo: '/public/images/treet-logo.png',
    solution: 'Daraz marketplace connected to the existing custom OMS and Oracle E-Business Suite',
    industry: 'Manufacturing and E-Commerce',
    technology: 'Daraz Open Platform API, Custom OMS Middleware, Oracle E-Business Suite (EBS), Oracle Database, and WooCommerce',
    service: 'Marketplace Integration, Order Management Automation, and ERP Integration',
    title: 'Daraz marketplace orders in Treet\'s order management system',
    seoTitle: 'Treet Daraz Marketplace Integration Case Study',
    metaDescription: 'How OraDigitals connected Treet\'s Daraz store to its custom OMS and Oracle EBS, so marketplace orders, stock and dispatch run through one system.',
    services: ['ecommerce-solutions/ecommerce-integration', 'system-integration', 'oracle-erp', 'custom-erp'],
    subtitle: 'Extending the custom OMS built in phase one so that Daraz orders, stock and dispatch run through the same workflow as Treet\'s own online store and Oracle E-Business Suite.',
    highlights: [
      { value: 'Daraz', label: 'orders in the OMS' },
      { value: 'Oracle EBS', label: 'sales orders & stock' },
      { value: 'One OMS', label: 'store and marketplace' },
    ],
    summary: 'In a second phase, OraDigitals connected Treet\'s Daraz marketplace store to the custom Order Management System built for its WooCommerce store, so marketplace orders follow the same path into Oracle E-Business Suite.',
    challenge: 'Daraz orders, stock and dispatch steps were handled in Daraz Seller Center, outside the OMS and Oracle workflow that already ran Treet\'s own online store.',
    solutionSummary: 'OraDigitals added a Daraz Open Platform integration to the existing OMS, reusing its Oracle EBS connections, dashboard and dispatch forms for marketplace orders.',
    techStack: ['Daraz Open Platform API', 'Custom OMS Middleware (VPS)', 'Oracle E-Business Suite (EBS)', 'Oracle Database', 'WooCommerce'],
    contentHtml: `
<div class="cs-article-section">
  <h2>Overview</h2>
  <p>In the first phase of this project, OraDigitals built a custom Order Management System (OMS) that connects Treet Corporation's WooCommerce store with Oracle E-Business Suite (EBS), courier partners, banking services, WhatsApp and the FBR system. That work is described in the <a href="/customers/case-studies/treet-corporation">Treet Corporation OMS case study</a>.</p>
  <p>Treet also sells through Daraz, Pakistan's leading online marketplace. In the second phase, OraDigitals connected Treet's Daraz store to the same OMS, so that marketplace orders, stock and dispatch are handled through the workflow already in place for the company's own online store.</p>
  <p>Rather than building a separate system for the marketplace, the integration extends the existing OMS and its Oracle EBS connections to a second sales channel.</p>
</div>

<div class="cs-article-section">
  <h2>The challenge</h2>
  <p>With the OMS in place, orders from Treet's own website already flowed into Oracle EBS. Daraz orders, however, were managed in Daraz Seller Center, separately from that workflow.</p>

  <h3>Two sales channels, one stock</h3>
  <p>Products sold on the website and on Daraz draw on the same inventory. Stock levels and prices maintained in Oracle EBS needed to be reflected on Daraz as well as on WooCommerce, so that both channels offer only what is available.</p>

  <h3>Marketplace orders outside the order-to-cash flow</h3>
  <p>For website orders, the OMS creates sales orders in Oracle Order Management and supports the related fulfilment and invoicing steps. Daraz orders needed to enter the same process instead of being re-entered by hand.</p>

  <h3>Marketplace fulfilment steps</h3>
  <p>Daraz orders follow the marketplace's own fulfilment process: order statuses are updated in Daraz, and shipping documents are issued through the marketplace. These steps needed to be coordinated with Treet's dispatch operations.</p>

  <h3>Visibility across channels</h3>
  <p>Operations teams needed to see website and marketplace orders together, with their processing and dispatch status, rather than switching between the OMS and Seller Center.</p>
</div>

<div class="cs-article-section">
  <h2>The solution: extending the OMS to Daraz</h2>
  <p>OraDigitals added a Daraz integration to the existing OMS middleware, using the Daraz Open Platform API. The OMS remains the central integration layer and the Oracle EBS database environment remains its operational backend.</p>

  <h3>1. Daraz Open Platform connection</h3>
  <p>The OMS connects to Treet's Daraz seller account through the Daraz Open Platform API, with authorised access and scheduled synchronisation between the marketplace and the OMS.</p>

  <h3>2. Product, price and stock synchronisation</h3>
  <p>Items, prices and stock levels maintained in Oracle EBS are matched to Treet's Daraz products through the OMS, so that marketplace listings follow the same master data as the website.</p>

  <h3>3. Daraz orders into the OMS and Oracle EBS</h3>
  <p>Daraz orders are imported into the OMS alongside WooCommerce orders and marked by sales channel. From there they follow the existing workflow into Oracle Order Management, supporting sales order creation and the related fulfilment and invoicing processes.</p>

  <h3>4. Marketplace fulfilment and dispatch</h3>
  <p>The OMS updates order statuses on Daraz as orders are processed and retrieves the marketplace's shipping documents for dispatch. The existing dispatch workflow and Oracle EBS forms are used for Daraz orders as well.</p>

  <h3>5. Cancellations and returns</h3>
  <p>Cancellations and returns raised on Daraz are brought back into the OMS, so that order records and stock stay consistent across the marketplace, the OMS and Oracle EBS.</p>

  <h3>6. One dashboard for both channels</h3>
  <p>The OMS dashboard and reports show website and Daraz orders together, with the sales channel visible for each order, giving operations teams one place to follow processing and dispatch.</p>
</div>

<div class="cs-article-section">
  <h2>Technology and architecture</h2>
  <p>The Daraz integration is an extension of the middleware built in phase one, not a separate system.</p>
  <p><strong>Core components:</strong></p>
  <ul class="cs-tech-list">
    <li><strong>Marketplace:</strong> Daraz, through the Daraz Open Platform API</li>
    <li><strong>E-Commerce:</strong> WooCommerce</li>
    <li><strong>Integration Layer:</strong> Custom OMS middleware developed by OraDigitals</li>
    <li><strong>Enterprise Resource Planning:</strong> Oracle E-Business Suite</li>
    <li><strong>Operational Database:</strong> Oracle EBS database environment</li>
    <li><strong>Hosting:</strong> Virtual Private Server (VPS)</li>
  </ul>
</div>

<div class="cs-article-section">
  <h2>Business impact</h2>
  <p>The integration brings Treet's marketplace sales into the same operational framework as its own online store.</p>
  <div class="cs-impact-block">
    <h3>One order workflow for two channels</h3>
    <p>Website and Daraz orders follow the same path through the OMS into Oracle Order Management.</p>
  </div>
  <div class="cs-impact-block">
    <h3>Consistent stock and prices</h3>
    <p>Marketplace listings follow the item, price and stock information maintained in Oracle EBS.</p>
  </div>
  <div class="cs-impact-block">
    <h3>Less work in Seller Center</h3>
    <p>Order statuses, shipping documents, cancellations and returns are handled through the OMS workflow.</p>
  </div>
  <div class="cs-impact-block">
    <h3>A single view of orders</h3>
    <p>Operations teams follow website and marketplace orders in one dashboard and one set of reports.</p>
  </div>
</div>

<div class="cs-article-section">
  <h2>The outcome</h2>
  <p>With the second phase, the OMS that OraDigitals built for Treet's website now also serves its Daraz store. Marketplace orders, stock and dispatch are coordinated through the same middleware and Oracle E-Business Suite connections as the company's own e-commerce channel.</p>
  <p>Because the integration builds on the existing system, further sales channels can be connected to the same OMS in the same way.</p>
</div>

<div class="cs-article-section cs-article-about">
  <h2>About OraDigitals</h2>
  <p>OraDigitals provides technology solutions spanning ERP implementation and customisation, system integration, custom application development, and AI-powered business automation.</p>
  <p>We help organisations connect business systems, streamline operational workflows, and build tailored technology solutions around their existing infrastructure.</p>

  <div class="cs-cta-box">
    <h3>Selling on a marketplace as well as your own store?</h3>
    <p>Contact OraDigitals to discuss connecting Daraz or other marketplaces to your order management and ERP systems.</p>
    <a href="/contact" class="btn btn-primary">Book a Free Consultation</a>
  </div>
</div>
`
  },
  {
    slug: 'primmeshiper',
    solutionLabel: 'Shopify Plus stock sync and courier booking engine',
    categoryKey: 'commerce',
    category: 'Commerce & Logistics',
    client: 'Primmeshiper',
    clientLogo: '/public/images/primmeshiper-logo.png',
    screenshot: { src: '/public/images/work/primmeshiper-store.jpg', alt: 'Primmeshiper online store home page: more than 33,000 products for offices, IT, schools, cleaning and healthcare' },
    industry: 'E-commerce fulfilment and 3PL logistics',
    location: '',
    timeline: '3 months',
    title: 'Two-way Shopify Plus stock sync and automatic courier booking',
    seoTitle: 'Primmeshiper Shopify Plus & Courier Case Study',
    services: ['ecommerce-solutions/shopify-solutions', 'ecommerce-solutions/ecommerce-integration', 'system-integration/courier-integration', 'system-integration'],
    subtitle: 'Automatic order routing, two-way stock sync between the ERP and Shopify Plus, and airway bill booking across four couriers (TCS, DHL, Leopards and Trax).',
    summary: 'Built two-way stock sync between the ERP and Shopify Plus, and automatic airway bill booking across several couriers, for a busy online store.',
    // No figures until the client confirms real ones (the earlier figures were not accurate, 1 Dec 2026)
    highlights: [
      { value: 'Shopify Plus', label: 'stock & orders in sync' },
      { value: 'Couriers', label: 'automatic airway bills' },
      { value: 'Tracking', label: 'live status updates' },
    ],
    challenge: 'During flash sales, stock levels in the store and the warehouse drifted apart, and staff booked consignments by hand with four courier companies. Orders were oversold and cancelled, and dispatch fell behind at busy times.',
    challengePoints: [
      'Stock conflicts during flash sales, causing overselling and cancelled orders',
      'Courier airway bills typed in by hand for every consignment',
      'No automatic courier choice by rate, so shipping cost more than it needed to',
      'Late tracking updates, which led to more customer support calls'
    ],
    solution: 'A Node.js integration engine between the ERP and Shopify Plus: stock changes sync both ways as they happen, airway bills are created automatically, and courier status updates arrive by webhook. It also chooses a courier by rate and checks parcels by barcode at packing.',
    solutionPoints: [
      'Event-driven two-way sync of SKU quantities between the ERP and Shopify Plus',
      'One courier API gateway for TCS, DHL, Leopards and Trax, with automatic rate comparison',
      'Automatic airway bill creation and thermal label printing at the packing station',
      'A Redis queue that holds order webhooks during sale peaks so none are lost'
    ],
    techStack: ['Shopify Plus API', 'Logistics Middleware', 'TCS, DHL, Leopards & Trax APIs', 'Webhooks', 'Redis Queue', 'Node.js Cluster'],
    publishedDate: '2025',
  },
  {
    slug: 'investmenter-dubai',
    solutionLabel: 'Power BI sales, client and KPI dashboards',
    categoryKey: 'analytics',
    category: 'Data & Analytics',
    client: 'InvestMenter Dubai',
    clientLogo: '/public/images/investmenter-logo.svg',
    screenshot: { src: '/public/images/work/investmenter-powerbi-dashboard.jpg', alt: 'Power BI real estate sales dashboard (illustration with example data): sales, units sold, clients, deal size and pipeline, monthly sales with forecast, sales by community, clients by type and top agents' },
    industry: 'Real estate',
    location: 'United Arab Emirates',
    title: 'Power BI dashboards that show a Dubai real estate company its sales, clients and trends',
    seoTitle: 'InvestMenter Power BI Real Estate Dashboard Case Study',
    metaDescription: 'How OraDigitals built Power BI dashboards for InvestMenter, a Dubai real estate company: sales, clients and KPIs in one place, with trends and a forecast.',
    services: ['data-analytics'],
    subtitle: 'Sales, clients and KPIs in one Power BI report, so management can see where the business stands, how sales are trending and what to expect next.',
    summary: 'Power BI dashboards built on InvestMenter\'s own data: sales, clients and KPIs, the trend over time and a forecast of what is coming.',
    challenge: 'InvestMenter is a real estate company in Dubai. Its sales and client data was there, but answering simple questions, such as how this month compares with last year, which areas sell best or how many active clients there are, meant pulling numbers together by hand. Management needed one place to see the current situation, the trend and what to expect next.',
    challengePoints: [
      'Sales and client figures spread across files and reports, put together by hand',
      'No quick view of the current situation: sales, units, clients and open deals',
      'Trends over months and years hard to see from tables',
      'No forward view to plan the coming months',
    ],
    solution: 'We built Power BI dashboards on InvestMenter\'s own data. One report shows the headline KPIs, sales month by month against last year with a forecast for the coming months, sales by area and property type, clients by type, and the performance of the sales team. Filters for year, area, property type and agent let management answer their own questions without asking for a new report.',
    solutionPoints: [
      'KPI cards for sales, units sold, active clients, average deal size and pipeline',
      'Monthly sales against the previous year, with a forecast for the months ahead',
      'Sales by community and by property type, to see what sells and where',
      'Clients by type, and a view of the sales team\'s results',
      'Filters for year, community, property type and agent on every page',
    ],
    highlights: [
      { value: 'Power BI', label: 'sales and client dashboards' },
      { value: 'KPIs', label: 'current situation at a glance' },
      { value: 'Forecast', label: 'trend and what comes next' },
    ],
    techStack: ['Power BI', 'Power Query', 'DAX', 'Data modelling', 'Forecasting'],
    publishedDate: '2025',
  },

  {
    slug: 'agilecentral-windchill-ebs',
    solutionLabel: 'ORDS REST APIs in Oracle EBS for Windchill and Dell Boomi',
    categoryKey: 'erp',
    category: 'System Integration & ERP',
    client: 'AgileCentral',
    clientLogo: '/public/images/agilecentral-logo.svg',
    industry: 'Manufacturing engineering (PLM to ERP)',
    location: '',
    title: 'Windchill PLM connected to Oracle EBS through secure ORDS REST APIs',
    seoTitle: 'AgileCentral Windchill to Oracle EBS Case Study',
    metaDescription: 'How OraDigitals built OAuth 2.0 secured ORDS REST endpoints so Windchill PLM, through Dell Boomi, creates and updates items, BOMs, routings and documents in Oracle EBS.',
    services: ['system-integration', 'oracle-erp'],
    subtitle: 'Items, bills of materials, routings and documents created in Windchill now reach Oracle EBS through REST APIs, with a status the middleware can check for every request.',
    summary: 'OAuth 2.0 secured ORDS REST endpoints in Oracle EBS that let Windchill, through Dell Boomi, create, update, read and delete items, BOMs, routings and documents.',
    highlights: [
      { value: 'ORDS', label: 'REST endpoints in EBS' },
      { value: 'OAuth 2.0', label: 'secured access' },
      { value: 'Items · BOMs', label: 'routings and documents' },
    ],
    challenge: 'Engineering data was created in PTC Windchill, but manufacturing ran on Oracle E-Business Suite. Items, bills of materials, routings and documents had to reach EBS without being keyed in twice, and the Dell Boomi middleware between the two systems needed a secure, dependable way into EBS and a way to know whether each change had worked.',
    challengePoints: [
      'Engineering data in Windchill and manufacturing data in Oracle EBS, kept in step by hand',
      'Items, BOMs, routings, documents and engineering change orders each needing create, update, read and delete',
      'One request often carrying many items or BOM lines, not one record at a time',
      'The middleware needing a clear success or error answer for every request',
    ],
    solution: 'We built REST endpoints in Oracle EBS with Oracle REST Data Services (ORDS), secured with OAuth 2.0. Dell Boomi takes the change from Windchill and sends it to the matching endpoint. A custom schema in EBS processes the request, carries out the create, update, read or delete through EBS, and stores the result and response against the request. Boomi then calls a request-status endpoint and gets the outcome back as JSON.',
    solutionPoints: [
      'ORDS REST endpoints for items, bills of materials, routings, documents and engineering change orders: create, update, read and delete',
      'OAuth 2.0 client credentials, so only the authorised middleware can call the endpoints',
      'A custom EBS schema that queues each request, processes it and stores its result and response',
      'A request-status endpoint that returns the outcome as JSON, so Boomi knows what succeeded and what failed',
      'One request can carry many records, for example several items or a full BOM',
    ],
    howItWorksHtml: "<h2>How a request flows</h2>\n<p>Every change in Windchill becomes one request. Dell Boomi sends it to an ORDS endpoint in Oracle EBS with an OAuth 2.0 token. EBS stores the request in a staging table and hands back a staging id straight away, then processes it through the standard EBS APIs. Boomi asks for the result with that id and gets it back as JSON.</p>\n<figure class=\"blog-flow\" aria-label=\"How a change travels from Windchill to Oracle EBS\"><ol>\n<li><strong>Windchill</strong><span>a part, BOM, routing, document or change order is released</span></li>\n<li><strong>Dell Boomi</strong><span>maps it to JSON and gets an OAuth 2.0 token</span></li>\n<li><strong>ORDS endpoint</strong><span>receives the request and returns a staging id</span></li>\n<li><strong>EBS custom schema</strong><span>processes it through the EBS APIs and stores the result</span></li>\n<li><strong>Status endpoint</strong><span>Boomi reads Success or Error, with messages, as JSON</span></li>\n</ol></figure>\n<p>One endpoint handles every type and action, chosen in the address: items, bills of materials, routings, documents and engineering change orders, each with create, update, read and delete. A single request can carry many records, such as several organisation assignments, revisions and categories for one item, or every line of a bill.</p>\n<figure class=\"blog-code\"><figcaption>Creating an item: the request Boomi sends (sample data, shortened)</figcaption><pre><code>POST /ords/xxplm_int/plm_api/process?type=ITEM&amp;action=CREATE\nAuthorization: Bearer &lt;OAuth 2.0 access token&gt;\nContent-Type: application/json\n\n{\n  \"apps_user_name\": \"INTEGRATION_USER\",\n  \"apps_responsibility_key\": \"INVENTORY_RESP\",\n  \"apps_application_short_name\": \"INV\",\n  \"source_system\": \"WINDCHILL\",\n  \"source_reference\": \"OR:wt.part.WTPart:123456789\",\n  \"organization_code\": \"000\",\n  \"item_number\": \"WCDS000999\",\n  \"description\": \"Hydraulic hose assembly 42 cm (Windchill WCDS000999 A.1)\",\n  \"template_name\": \"Purchased Item\",\n  \"primary_uom_code\": \"EA\",\n  \"inventory_item_status_code\": \"Active\",\n  \"revision\": \"A\",\n  \"org_assignments\": [ { \"organization_code\": \"001\" } ],\n  \"revisions\": [\n    { \"revision\": \"A\", \"revision_label\": \"A.1\", \"description\": \"Windchill A.1 released\" }\n  ],\n  \"categories\": [\n    {\n      \"category_set_name\": \"Inv.Items\",\n      \"category_name\": \"COMPONENT.MECHANICAL\",\n      \"old_category_name\": \"NEW.MISC\",\n      \"organization_code\": \"000\",\n      \"transaction_type\": \"UPDATE\"\n    }\n  ]\n}</code></pre></figure>\n<figure class=\"blog-code\"><figcaption>Checking the result: the status response (sample data)</figcaption><pre><code>GET /ords/xxplm_int/plm_api/status/302\nAuthorization: Bearer &lt;OAuth 2.0 access token&gt;\n\n{\n  \"status\": \"Success\",\n  \"type\": \"ITEM\",\n  \"action\": \"CREATE\",\n  \"staging_id\": 302,\n  \"ebs\": { \"organization_id\": 7226, \"inventory_item_id\": 250001 },\n  \"messages\": []\n}</code></pre></figure>\n<p>If something fails, the status is <code>Error</code> and each message names the record and field it belongs to, so the Windchill team can fix the data and send it again.</p>",
    techStack: ['Oracle EBS', 'Oracle REST Data Services (ORDS)', 'OAuth 2.0', 'PL/SQL', 'Dell Boomi', 'PTC Windchill', 'JSON'],
    publishedDate: '2026',
  },
];

/**
 * Normalizes slug and resolves aliases
 */
function resolveSlug(rawSlug) {
  if (!rawSlug) return '';
  const s = String(rawSlug).toLowerCase().trim().replace(/^\/+|\/+$/g, '');
  if (s === 'dubai-fta-tax' || s === 'dubai-fta-integration') return 'investmenter-dubai';
  return s;
}

/**
 * Returns single case study
 */
function getCaseStudy(rawSlug) {
  const slug = resolveSlug(rawSlug);
  return caseStudiesData.find((item) => item.slug === slug) || null;
}

/**
 * Returns all case studies
 */
function getAllCaseStudies() {
  return caseStudiesData;
}

/**
 * Generates the full page object for /customers/case-studies/:slug
 */
function generateCaseStudyPage(rawSlug) {
  const cs = getCaseStudy(rawSlug);
  if (!cs) return null;

  // Search results show about 60 characters of a title and 160 of a description
  const metaDesc = cs.metaDescription || cs.summary || cs.subtitle;
  const url = `${SITE_URL}/customers/case-studies/${cs.slug}`;
  const image = shareImage(`case-study-${cs.slug}`) || '/public/images/share/oradigitals.png';

  const all = getAllCaseStudies();
  const otherStudies = all.filter((s) => s.slug !== cs.slug);
  // The one after this in the list (the first after the last), linked at the end of the page
  const nextStudy = all[(all.findIndex((s) => s.slug === cs.slug) + 1) % all.length];

  return {
    title: `${cs.seoTitle || cs.client} - OraDigitals`,
    description: metaDesc,
    image,
    schema: {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: cs.title,
      description: metaDesc,
      image: `${SITE_URL}${image}`,
      datePublished: cs.publishedDate,
      mainEntityOfPage: url,
      about: { '@type': 'Organization', name: cs.client },
      author: { '@type': 'Organization', name: 'OraDigitals', url: SITE_URL },
      publisher: {
        '@type': 'Organization',
        name: 'OraDigitals',
        logo: { '@type': 'ImageObject', url: `${SITE_URL}/public/icons/icon-512.png` },
      },
    },
    sections: [
      {
        component: 'page-header',
        props: caseStudyHero(cs),
      },
      {
        component: 'case-study-single',
        props: {
          caseStudy: cs,
          otherStudies,
          nextStudy,
          // The hero above shows the client, category, title and subtitle
          hasHero: true,
        },
      },
      {
        component: 'cta',
        props: {
          title: `Planning a project like ${cs.client}'s?`,
          text: 'Tell us about your systems, and our team will suggest how to approach it.',
          actions: [
            {
              label: 'Discuss a Similar Project',
              href: '/contact',
              style: 'primary',
            },
            {
              label: 'Browse All Case Studies',
              href: '/customers/case-studies',
              style: 'outline',
            },
          ],
        },
      },
    ],
  };
}

module.exports = {
  caseStudiesData,
  resolveSlug,
  getCaseStudy,
  getAllCaseStudies,
  generateCaseStudyPage,
};
