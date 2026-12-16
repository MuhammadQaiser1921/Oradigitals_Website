// Light heroes for the service pages (see components/page-hero.ejs, theme 'light').
// Each one swaps the dark band's info panels for a picture of the work itself:
//   'flow'    = a system window that runs through the steps of the job, one after another (site.js, section 12)
//   'invoice' = a tax invoice card whose status moves from "sending" to "cleared" by the tax authority
// The steps describe what the service does (from the page's own copy); the ids, numbers and amounts are
// illustrative and shown as such in the window title.

const flow = (title, steps, caption) => ({ theme: 'light', visual: { type: 'flow', title, steps, caption } })

const heroVisuals = {
  'services/oracle-erp': flow('Oracle ERP · month-end close', [
    { icon: 'document', label: 'Invoices posted', detail: 'Payables and receivables' },
    { icon: 'bank', label: 'Bank statements matched', detail: 'Cash management' },
    { icon: 'layers', label: 'Stock valued', detail: 'Inventory and costing' },
    { icon: 'chart', label: 'Ledger closed', detail: 'Trial balance ready' },
  ], 'Oracle Fusion Cloud or EBS, set up and supported by us'),

  'services/custom-erp': flow('Custom ERP · production order', [
    { icon: 'users', label: 'Sales order received', detail: 'Customer and delivery date' },
    { icon: 'layers', label: 'Materials reserved', detail: 'From the bill of materials' },
    { icon: 'erp', label: 'Production completed', detail: 'Finished goods into stock' },
    { icon: 'document', label: 'Invoice and ledger posted', detail: 'Double-entry, automatically' },
  ], 'Built around how your business already works'),

  'services/app-development': flow('Field app · new visit', [
    { icon: 'mobile', label: 'Order taken on the phone', detail: 'Works offline' },
    { icon: 'sync', label: 'Synced when online', detail: 'To your ERP' },
    { icon: 'monitor', label: 'Visible in the web portal', detail: 'For the office team' },
    { icon: 'chart', label: 'Reported to managers', detail: 'Daily figures' },
  ], 'Mobile, web and desktop apps on your own data'),

  'services/tax-e-invoicing': {
    theme: 'light',
    visual: {
      type: 'invoice',
      number: 'INV-2027-00184',
      seller: 'Your company',
      lines: [{ item: 'Goods and services', amount: '50,000.00' }, { item: 'Tax', amount: '9,000.00' }],
      total: '59,000.00',
      authorities: [
        { code: 'PK', name: 'FBR', status: 'FBR invoice number issued' },
        { code: 'KSA', name: 'ZATCA', status: 'Cleared by ZATCA' },
        { code: 'UAE', name: 'FTA', status: 'Delivered via ASP, reported to FTA' },
      ],
      caption: 'One invoice from your ERP, sent to the right authority',
    },
  },

  'services/tax-e-invoicing/fbr-integration': {
    theme: 'light',
    visual: {
      type: 'invoice',
      number: 'INV-2026-04812',
      seller: 'Your company · NTN 1234567',
      lines: [{ item: 'Goods at standard rate', amount: '50,000.00' }, { item: 'Sales tax 18%', amount: '9,000.00' }],
      total: 'PKR 59,000.00',
      authorities: [{ code: 'PK', name: 'FBR', status: 'FBR No. 1234567DI1765790000001' }],
      qr: true,
      caption: 'Illustrative invoice: FBR number and QR code returned to your ERP',
    },
  },

  'services/tax-e-invoicing/zatca-integration': {
    theme: 'light',
    visual: {
      type: 'invoice',
      number: 'INV-2027-00093',
      seller: 'Your company · VAT 300000000000003',
      lines: [{ item: 'Standard rated supply', amount: '1,000.00' }, { item: 'VAT 15%', amount: '150.00' }],
      total: 'SAR 1,150.00',
      authorities: [{ code: 'KSA', name: 'ZATCA', status: 'Cleared · stamped and QR added' }],
      qr: true,
      caption: 'Illustrative B2B invoice: signed, cleared by ZATCA, then sent to the buyer',
    },
  },

  'services/tax-e-invoicing/dubai-fta-integration': {
    theme: 'light',
    visual: {
      type: 'invoice',
      number: 'VAT 201 · Q4 2026',
      seller: 'Your company · TRN 100000000000003',
      lines: [{ item: 'Standard rated supplies', amount: '1,200,000.00' }, { item: 'Output VAT 5%', amount: '60,000.00' }, { item: 'Input VAT recoverable', amount: '-38,500.00' }],
      total: 'AED 21,500.00',
      totalLabel: 'VAT payable',
      authorities: [{ code: 'UAE', name: 'FTA', status: 'Return figures ready for EmaraTax' }],
      caption: 'Illustrative VAT return prepared from your books',
    },
  },

  'services/system-integration': flow('Integration · one order, every system', [
    { icon: 'shopping', label: 'Order from your store', detail: 'Shopify, WooCommerce or Daraz' },
    { icon: 'erp', label: 'Created in your ERP', detail: 'Oracle or custom' },
    { icon: 'truck', label: 'Courier booked', detail: 'Label and tracking number' },
    { icon: 'bank', label: 'Payment matched', detail: 'From the bank statement' },
  ], 'Your ERP, banks, couriers and store sharing the same data'),

  'services/system-upgrade-migration': flow('Upgrade · EBS 12.1.3 to 12.2', [
    { icon: 'search', label: 'Custom code checked', detail: 'Against 12.2 standards' },
    { icon: 'database', label: 'Database upgraded', detail: 'To 19c' },
    { icon: 'refresh', label: 'Test upgrade run', detail: 'Timed and signed off' },
    { icon: 'rocket', label: 'Live on 12.2', detail: 'Online patching enabled' },
  ], 'Planned and rehearsed before the live cutover'),

  'services/ecommerce-solutions': flow('Store · order #10482', [
    { icon: 'shopping', label: 'Paid online', detail: 'Card or cash on delivery' },
    { icon: 'layers', label: 'Stock reduced', detail: 'In your ERP' },
    { icon: 'truck', label: 'Courier booked', detail: 'Label printed' },
    { icon: 'mail', label: 'Customer updated', detail: 'Tracking link sent' },
  ], 'Shopify and WooCommerce stores connected to your back office'),

  'services/ecommerce-solutions/shopify-solutions': flow('Shopify Plus · stock sync', [
    { icon: 'oracle', label: 'Stock changed in Oracle', detail: 'Goods received' },
    { icon: 'sync', label: 'Pushed to Shopify', detail: 'By our private app' },
    { icon: 'shopify', label: 'Available to sell', detail: 'Per location' },
    { icon: 'truck', label: 'Order sent to warehouse', detail: 'And the courier' },
  ], 'Custom apps and two-way ERP sync for Shopify Plus'),

  'services/ecommerce-solutions/wordpress-woocommerce': flow('WooCommerce · order #10482', [
    { icon: 'shopping', label: 'Order placed', detail: 'On your WooCommerce store' },
    { icon: 'code', label: 'Checked by our plugin', detail: 'Stock, price and customer' },
    { icon: 'erp', label: 'Sent to your ERP', detail: 'With the FBR invoice number' },
    { icon: 'truck', label: 'Courier booked', detail: 'Tracking back to the store' },
  ], 'WooCommerce stores linked to your back office'),

  'services/ecommerce-solutions/ecommerce-integration': flow('Integration · order #10482', [
    { icon: 'shopping', label: 'Order received', detail: 'Store or marketplace' },
    { icon: 'erp', label: 'Imported into your ERP', detail: 'Stock and customer checked' },
    { icon: 'truck', label: 'Courier booked', detail: 'Tracking number saved' },
    { icon: 'bank', label: 'Payment reconciled', detail: 'Gateway or COD settlement' },
  ], 'Your store connected to everything behind it'),

  'services/system-integration/bank-integration': flow('Bank · supplier payment run', [
    { icon: 'document', label: 'Payment batch prepared', detail: 'In your ERP' },
    { icon: 'users', label: 'Approved by a second person', detail: 'Maker and checker' },
    { icon: 'lock', label: 'Sent to the bank', detail: 'Encrypted, host-to-host' },
    { icon: 'bank', label: 'Statement matched', detail: 'MT940 or CAMT.053' },
  ], 'Payments and statements inside your ERP'),

  'services/system-integration/courier-integration': flow('Courier · parcel CN 4410-2291', [
    { icon: 'search', label: 'Courier chosen', detail: 'By city and weight' },
    { icon: 'document', label: 'Label printed', detail: 'Consignment number saved' },
    { icon: 'truck', label: 'In transit', detail: 'Tracking updated' },
    { icon: 'bank', label: 'COD settled', detail: 'Matched to the order' },
  ], 'TCS, Leopards, Trax and DHL bookings and tracking, automated'),

  'services/oracle-apex': flow('Oracle APEX · approval app', [
    { icon: 'document', label: 'Request submitted', detail: 'From a browser or phone' },
    { icon: 'users', label: 'Approved by the manager', detail: 'Rules you set' },
    { icon: 'oracle', label: 'Written to Oracle', detail: 'Same database as your ERP' },
    { icon: 'chart', label: 'On the dashboard', detail: 'Live, no export needed' },
  ], 'Web apps built directly on your Oracle data'),

  'services/data-analytics': flow('BI · daily sales refresh', [
    { icon: 'database', label: 'Data extracted', detail: 'ERP, store and bank' },
    { icon: 'refresh', label: 'Cleaned and combined', detail: 'Automated ETL' },
    { icon: 'layers', label: 'Loaded to the warehouse', detail: 'One version of the figures' },
    { icon: 'chart', label: 'Power BI updated', detail: 'Before the morning meeting' },
  ], 'Decisions from the data you already have'),
}

// Products: a centred heading over a wide product window (an illustration of the screen, until real screenshots
// of Easy FTP and Pimidrome are supplied). Rows are examples; the running row's bar fills while it is on screen.
const easyftpWindow = {
  title: 'Easy FTP · active scheduled tasks',
  columns: ['Server', 'File', 'Every', 'Console'],
  rows: [
    { cells: ['Bank reports', 'statement.xml', '60 min', 'Downloaded'], state: 'ok' },
    { cells: ['Supplier feed', 'stock_feed.csv', '15 min', 'Downloading'], state: 'run' },
    { cells: ['Partner orders', 'orders.json', '30 min', 'Downloaded'], state: 'ok' },
    { cells: ['Price list', 'price_list.csv', '120 min', 'Waiting'], state: 'wait' },
  ],
  footer: 'Each file saved to its own download folder',
}
const pimidromeWindow = {
  title: 'Pimidrome · migration batch 14 of 20',
  columns: ['Source column', 'Target field', 'Rule', 'Check'],
  rows: [
    { cells: ['CUST_NM', 'customer.name', 'Trim spaces', 'Valid'], state: 'ok' },
    { cells: ['INV_DT', 'invoice.date', 'DD/MM/YYYY to ISO date', 'Valid'], state: 'ok' },
    { cells: ['AMT', 'invoice.total', 'Decimal, 2 places', '3 rows rejected'], state: 'warn' },
    { cells: ['CURR', 'invoice.currency', 'Map PKR, SAR, AED', 'Converting'], state: 'run' },
  ],
  footer: 'Checkpoint saved: the batch resumes here if it stops',
}
const productHero = (windows) => ({ theme: 'light', layout: 'stacked', visual: { type: 'windows', windows, caption: 'Illustration of the screen with example data' } })
Object.assign(heroVisuals, {
  products: productHero([easyftpWindow, pimidromeWindow]),
  'products/easy-ftp': { theme: 'light', layout: 'story', visual: { type: 'photo-wide', screen: true, device: 'laptop', src: '/public/images/work/easy-ftp-add-server.png', alt: 'Easy FTP main window with the Add New FTP Server form open: name, IP address, port, username, password, filename, download path and schedule in minutes', caption: 'Easy FTP 1.3: adding a new FTP server' } },
  'products/pimidrome': productHero([pimidromeWindow]),
})

// About: a centred statement over one wide photo of the team (Notion / Linear about pages)
heroVisuals.about = {
  theme: 'light',
  layout: 'story',
  actions: [{ label: 'Meet the team', href: '#team', style: 'primary' }, { label: 'Book a Free Consultation', href: '/contact', style: 'outline' }],
  visual: { type: 'photo-wide', src: '/public/images/team-at-work.jpg', alt: 'The OraDigitals team at work in the Okara office', caption: 'Our office in Okara, Pakistan' },
}
// Career: a short, centred navy band with one button (no pictures)
heroVisuals.career = { layout: 'band' }

// Client logos shown under the light service heroes (same clients as the landing page's "Trusted by" row)
const heroLogos = [
  { name: 'Treet Corporation', src: '/public/images/treet-logo.png' },
  { name: 'PrepSaas', src: '/public/images/prepsaas-logo.svg' },
  { name: 'InvestMenter', src: '/public/images/investmenter-logo.svg' },
  { name: 'NeoFurniture', src: '/public/images/neofurniture-logo.png' },
  { name: 'Agile Central', src: '/public/images/agilecentral-logo.svg' },
]

module.exports = { heroVisuals, heroLogos }
