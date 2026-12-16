const express = require('express')
const path = require('path')
const fs = require('fs')
const compression = require('compression')
const helmet = require('helmet')
const {
  getSite,
  getComponents,
  getPageByPath,
  getPageBySlug,
  getAllRoutes,
  getBreadcrumbs,
  getProducts,
  getAllCaseStudies,
} = require('./data/site-content')
const { resolveSlug } = require('./data/case-studies-data')
const { imgSizeAttrs } = require('./image-size')
const { flashMessage, findForm, validateSubmission, isSpam, createRateLimiter } = require('./forms')
const { sendSubmissionEmail, isEmailEnabled } = require('./mailer')

const app = express()
const port = parseInt(process.env.PORT || '3000', 10)
const host = process.env.HOST || '0.0.0.0'
const isProduction = process.env.NODE_ENV === 'production'
const publicDir = path.join(__dirname, '..', 'public')
const cssFile = path.join(publicDir, 'express.css')
const submissionsFile = process.env.SUBMISSIONS_FILE
  ? path.resolve(process.env.SUBMISSIONS_FILE)
  : path.join(__dirname, '..', 'data', 'submissions.json')
const siteUrl = 'https://oradigitals.com'

let submissions = []
try {
  if (fs.existsSync(submissionsFile)) {
    submissions = JSON.parse(fs.readFileSync(submissionsFile, 'utf8'))
  }
} catch (e) {
  console.error('Warning: Could not read submissions file:', e.message)
}

function recordSubmission(entry) {
  submissions.push(entry)
  try {
    fs.mkdirSync(path.dirname(submissionsFile), { recursive: true })
    fs.writeFileSync(submissionsFile, JSON.stringify(submissions, null, 2), 'utf8')
  } catch (e) {
    console.error('Warning: Failed to persist submission:', e.message)
  }
}

// Behind a reverse proxy (nginx, a hosting platform), set TRUST_PROXY=1 so visitor IPs are read correctly
if (process.env.TRUST_PROXY) {
  app.set('trust proxy', parseInt(process.env.TRUST_PROXY, 10) || process.env.TRUST_PROXY)
}

app.set('view engine', 'ejs')
app.set('views', path.join(__dirname, 'views'))

// Scripts in public/js carry a version taken from their newest file, so browsers fetch changes at once
let cachedJsVersion = null
function jsVersion() {
  if (cachedJsVersion && isProduction) return cachedJsVersion
  try {
    const dir = path.join(__dirname, '..', 'public', 'js')
    const newest = Math.max(...fs.readdirSync(dir).map((f) => fs.statSync(path.join(dir, f)).mtimeMs))
    cachedJsVersion = Math.floor(newest).toString(36)
  } catch (e) {
    cachedJsVersion = '1'
  }
  return cachedJsVersion
}

let cachedCssVersion = null
function cssVersion() {
  if (cachedCssVersion && isProduction) return cachedCssVersion
  try {
    cachedCssVersion = Math.floor(fs.statSync(cssFile).mtimeMs).toString(36)
  } catch (e) {
    cachedCssVersion = '1'
  }
  return cachedCssVersion
}

// Security headers. Scripts come only from /public/js and the Trustpilot widget (no inline scripts); the Google Maps embed and Trustpilot run in frames.
app.use(
  helmet({
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        scriptSrc: ["'self'", 'https://widget.trustpilot.com'],
        styleSrc: ["'self'", "'unsafe-inline'"],
        fontSrc: ["'self'"],
        imgSrc: ["'self'", 'data:'],
        frameSrc: ['https://www.google.com', 'https://widget.trustpilot.com'],
        connectSrc: ["'self'", 'https://widget.trustpilot.com'],
        formAction: ["'self'"],
        frameAncestors: ["'self'"],
        objectSrc: ["'none'"],
        baseUri: ["'self'"],
        upgradeInsecureRequests: isProduction ? [] : null,
      },
    },
    // Subdomains such as the support desk are managed separately, so HSTS covers this host only
    strictTransportSecurity: { maxAge: 15552000, includeSubDomains: false },
    // Let share previews and other sites load public images
    crossOriginResourcePolicy: { policy: 'cross-origin' },
  })
)

app.use(compression())
app.use((req, res, next) => {
  res.locals.currentPath = req.path
  res.locals.cssVersion = cssVersion()
  res.locals.jsVersion = jsVersion()
  res.locals.imgSize = imgSizeAttrs
  next()
})

app.use(express.urlencoded({ extended: false, limit: '20kb', parameterLimit: 50 }))
app.use(express.json({ limit: '20kb' }))

// Static files are cached for a week in production; the stylesheet URL carries a version so changes show at once
const staticMaxAge = isProduction ? '7d' : 0
// Photos and logos: browsers that accept WebP get the smaller .webp made by scripts/make-webp.js; pages keep
// the .jpg/.png URLs, so social previews and older browsers are unaffected
const webpFiles = new Set()
;(function scan(dir) {
  if (!fs.existsSync(dir)) return
  fs.readdirSync(dir, { withFileTypes: true }).forEach((d) => {
    const p = path.join(dir, d.name)
    if (d.isDirectory()) scan(p)
    else if (d.name.endsWith('.webp')) webpFiles.add(p)
  })
})(path.join(publicDir, 'images'))
app.get(/^\/public\/images\/.+\.(?:jpe?g|png)$/i, (req, res, next) => {
  const webp = path.join(publicDir, req.path.slice('/public/'.length).replace(/\.(?:jpe?g|png)$/i, '.webp'))
  res.vary('Accept')
  if (!(req.headers.accept || '').includes('image/webp') || !webpFiles.has(webp)) return next()
  res.type('image/webp')
  res.sendFile(webp, { maxAge: staticMaxAge })
})
app.use('/public', express.static(publicDir, { maxAge: staticMaxAge }))

// One address per page: /about/ redirects to /about (multiple slashes collapse, so the target is always on this site)
app.use((req, res, next) => {
  if ((req.method === 'GET' || req.method === 'HEAD') && req.path.length > 1 && req.path.endsWith('/')) {
    const queryIndex = req.originalUrl.indexOf('?')
    const query = queryIndex >= 0 ? req.originalUrl.slice(queryIndex) : ''
    const target = `/${req.path.replace(/^\/+|\/+$/g, '')}`
    return res.redirect(301, target + query)
  }
  return next()
})

// Direct Favicon Route
app.get('/favicon.ico', (req, res) => {
  res.sendFile(path.join(publicDir, 'favicon.ico'), { maxAge: staticMaxAge })
})

// iPhones and iPads look for the home-screen icon at the site root
app.get('/apple-touch-icon.png', (req, res) => {
  res.sendFile(path.join(publicDir, 'icons', 'apple-touch-icon.png'), { maxAge: staticMaxAge })
})

// Crawler rules: index every page, skip the JSON API and health check, and point to the sitemap and llms.txt.
// AI crawlers are named so the choice is explicit: all are welcome, so the company can appear in AI answers
// and search (owner, 2 Dec 2026). A named group replaces the * group for that bot, so it repeats the rules.
const AI_BOTS = [
  'GPTBot', 'OAI-SearchBot', 'ChatGPT-User', // OpenAI
  'ClaudeBot', 'Claude-SearchBot', 'Claude-User', // Anthropic
  'PerplexityBot', 'Perplexity-User', // Perplexity
  'Google-Extended', // Google Gemini
  'Applebot-Extended', // Apple Intelligence
  'Meta-ExternalAgent', // Meta AI
  'Amazonbot', // Amazon
  'CCBot', // Common Crawl
]
const CRAWL_RULES = 'Allow: /\nDisallow: /api/\nDisallow: /health'

app.get('/robots.txt', (req, res) => {
  res.type('text/plain')
  res.send(`User-agent: *
${CRAWL_RULES}

# AI assistants and AI search
${AI_BOTS.map((bot) => `User-agent: ${bot}`).join('\n')}
${CRAWL_RULES}

Sitemap: ${siteUrl}/sitemap.xml
# Summary for AI tools: ${siteUrl}/llms.txt
`)
})

// llms.txt (llmstxt.org): a plain Markdown summary of the company and its key pages for AI tools, built from
// the same data as the site so it stays current. Only confirmed facts; the street address is left out until
// it matches the Google listing.
app.get('/llms.txt', (req, res) => {
  const site = getSite()
  const link = (label, href, desc) => `- [${label}](${siteUrl}${href})${desc ? `: ${desc}` : ''}`
  const services = site.nav.find((item) => item.href === '/services').groups
  const lines = [
    `# ${site.name}`,
    '',
    `> ${site.legalName} is a software and consulting company in Okara, Pakistan. It implements and supports Oracle ERP (Fusion Cloud and E-Business Suite), connects ERPs to tax authorities for e-invoicing (FBR in Pakistan, ZATCA in Saudi Arabia, the UAE Federal Tax Authority), banks, couriers and online stores, and builds custom ERP, Oracle APEX, mobile, web and desktop applications.`,
    '',
    `- Registered with SECP (${site.secpNumber}), FBR (NTN ${site.fbrNumber}), PRA and PSEB; Dun & Bradstreet D-U-N-S ${site.dunsNumber}`,
    `- Contact: ${site.email}, ${site.phone}${site.phone2 ? `, ${site.phone2}` : ''}`,
    `- Careers: ${site.careersEmail}; internships: ${site.internshipEmail}`,
    '',
    '## Services',
    '',
    ...services.flatMap((group) => [
      ...(group.href ? [link(group.heading, group.href)] : []),
      ...group.items.map((item) => link(item.label, item.href, item.desc)),
    ]),
    '',
    '## Case studies',
    '',
    ...getAllCaseStudies().map((cs) => link(`${cs.client}: ${cs.title}`, `/customers/case-studies/${cs.slug}`, cs.summary)),
    '',
    '## Products',
    '',
    ...getProducts().map((product) => link(product.name, `/products/${product.slug}`, product.tagline)),
    '',
    '## Company',
    '',
    link('About OraDigitals', '/about'),
    link('Customers', '/customers', 'client logos, case studies and client reviews'),
    link('Compliance & Legal', '/compliance', 'SECP registration, directors and registered business activities'),
    link('Careers', '/career'),
    link('Contact', '/contact'),
    '',
    '## Optional',
    '',
    link('Sitemap', '/sitemap.xml'),
    ...(site.trustpilot ? [`- [Trustpilot reviews](${site.trustpilot.url})`] : []),
    '',
  ]
  res.type('text/plain; charset=utf-8')
  res.send(lines.join('\n'))
})

// Last-modified date for the sitemap: a page's own `updated` date, or when the file holding its content last changed
const contentFiles = {
  pages: path.join(__dirname, 'data', 'site-content.js'),
  caseStudies: path.join(__dirname, 'data', 'case-studies-data.js'),
}

function lastModified(slug) {
  const page = getPageBySlug(slug)
  if (page && page.updated) return page.updated
  const file = slug.startsWith('customers/case-studies/') ? contentFiles.caseStudies : contentFiles.pages
  try {
    return fs.statSync(file).mtime.toISOString().split('T')[0]
  } catch (e) {
    return null
  }
}

// Dynamic XML Sitemap Endpoint (for Search Engines & SEO)
app.get('/sitemap.xml', (req, res) => {
  const routes = getAllRoutes()
  const baseUrl = siteUrl

  const xmlUrls = routes
    .map((slug) => {
      const urlPath = slug ? `/${slug}` : ''
      const lastmod = lastModified(slug)
      let priority = '0.7'
      let changefreq = 'monthly'
      if (!slug) {
        priority = '1.0'
        changefreq = 'weekly'
      } else if (slug === 'services') {
        priority = '0.9'
        changefreq = 'weekly'
      } else if (slug.startsWith('services/')) {
        priority = '0.85'
        changefreq = 'monthly'
      } else if (slug === 'contact' || slug === 'about') {
        priority = '0.8'
      }

      return `  <url>
    <loc>${baseUrl}${urlPath}</loc>${lastmod ? `
    <lastmod>${lastmod}</lastmod>` : ''}
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>`
    })
    .join('\n')

  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${xmlUrls}
</urlset>`

  res.header('Content-Type', 'application/xml')
  return res.send(sitemapXml)
})

app.get('/health', (req, res) => {
  res.status(200).json({ ok: true, runtime: 'express' })
})

app.get('/api/site', (req, res) => {
  res.json({ site: getSite() })
})

app.get('/api/components', (req, res) => {
  res.json({ components: getComponents() })
})

app.get('/api/components/:name', (req, res) => {
  const components = getComponents()
  const entry = components[req.params.name]
  if (!entry) {
    return res.status(404).json({ error: 'Component not found' })
  }
  return res.json({ component: { name: req.params.name, ...entry } })
})

app.get('/api/page', (req, res) => {
  const slug = req.query.slug ? String(req.query.slug) : ''
  const page = getPageBySlug(slug)

  if (!page) {
    return res.status(404).json({ error: 'Page not found', slug })
  }

  return res.json({ slug, page })
})

// Form submissions. Forms send `source` (the page they are on); its form definition decides which
// fields are required, and visitors without JavaScript are sent back to that form with a fixed message.
const isRateLimited = createRateLimiter()

function wantsJson(req) {
  return (req.headers.accept || '').includes('application/json')
}

function replyToForm(req, res, { type, source, status, httpStatus, errors }) {
  const message = flashMessage(status, type, getSite())
  if (wantsJson(req)) {
    return res.status(httpStatus).json({ ok: status === 'success', message, ...(errors ? { errors } : {}) })
  }
  const target = findForm(source) ? source : type === 'career' ? '/career' : '/contact'
  const form = findForm(target)
  return res.redirect(303, `${target}?status=${status}${form && form.id ? `#${form.id}` : ''}`)
}

function handleSubmission(type) {
  return (req, res) => {
    const body = req.body && typeof req.body === 'object' ? req.body : {}
    const source = typeof body.source === 'string' ? body.source : ''
    const form = findForm(source)
    const reply = (status, httpStatus, errors) => replyToForm(req, res, { type, source, status, httpStatus, errors })

    if (isRateLimited(req.ip)) return reply('limited', 429)
    // Bots get the normal success reply, so they have no reason to retry; nothing is stored or sent
    if (isSpam(body)) return reply('success', 201)

    const { data, errors, fields } = validateSubmission(form, body)
    if (Object.keys(errors).length) return reply('invalid', 400, errors)

    const entry = { type, page: form ? source : null, createdAt: new Date().toISOString(), data }
    recordSubmission(entry)
    sendSubmissionEmail(entry, fields).catch((e) => console.error('Warning: Failed to email submission:', e.message))
    return reply('success', 201)
  }
}

app.post('/api/contact', handleSubmission('contact'))
app.post('/api/apply', handleSubmission('career'))

// Alias URLs redirect permanently so every page has a single canonical URL
app.get('/clients', (req, res) => res.redirect(301, '/customers'))
app.get('/products/eastftp', (req, res) => res.redirect(301, '/products/easy-ftp'))
// The Team page was merged into About
app.get('/team', (req, res) => res.redirect(301, '/about#team'))
app.get('/career/internship', (req, res) => res.redirect(301, '/career#internship'))
app.get('/life', (req, res) => res.redirect(301, '/about#life'))
app.get('/case-studies', (req, res) => res.redirect(301, '/customers/case-studies'))

// Removed case studies (Gulf Logistics was not a client) and their old aliases go to the case studies hub
// FBR, ZATCA and UAE FTA moved under Tax & E-Invoicing; bank and courier integration under System Integration;
// Shopify under E-Commerce Solutions
const MOVED_SERVICES = {
  'shopify-solutions': 'ecommerce-solutions/shopify-solutions',
  'fbr-integration': 'tax-e-invoicing/fbr-integration',
  'zatca-integration': 'tax-e-invoicing/zatca-integration',
  'dubai-fta-integration': 'tax-e-invoicing/dubai-fta-integration',
  'bank-integration': 'system-integration/bank-integration',
  'courier-integration': 'system-integration/courier-integration',
}
Object.entries(MOVED_SERVICES).forEach(([from, to]) => {
  app.get(`/services/${from}`, (req, res) => res.redirect(301, `/services/${to}`))
})

const REMOVED_CASE_STUDIES = ['gulf-logistics-zatca', 'zatca-integration']
app.get(REMOVED_CASE_STUDIES.flatMap((slug) => [`/case-studies/${slug}`, `/customers/case-studies/${slug}`]), (req, res) =>
  res.redirect(301, '/customers/case-studies'))
app.get('/case-studies/:slug', (req, res) => res.redirect(301, `/customers/case-studies/${resolveSlug(req.params.slug)}`))

app.get('/customers/case-studies/:slug', (req, res, next) => {
  const canonical = resolveSlug(req.params.slug)
  if (canonical && canonical !== req.params.slug) {
    return res.redirect(301, `/customers/case-studies/${canonical}`)
  }
  return next()
})

app.get('*', (req, res) => {
  const page = getPageByPath(req.path)
  const site = getSite()

  if (!page) {
    return res.status(404).render('page', {
      site,
      currentPath: req.path,
      flash: {},
      breadcrumbs: [
        { label: 'Home', href: '/' },
        { label: '404 Not Found', href: req.path },
      ],
      page: {
        title: 'Page Not Found - OraDigitals',
        description: 'The requested page does not exist.',
        noindex: true,
        sections: [
          {
            component: 'cta',
            props: {
              title: 'Page not found',
              text: 'The page you requested does not exist or the link is out of date. Use the menu above or browse the sitemap to find what you need.',
              actions: [
                { label: 'Go to Home', href: '/', style: 'primary' },
                { label: 'Browse Sitemap', href: '/sitemap', style: 'outline' },
              ],
            },
          },
        ],
      },
    })
  }

  // Result of a form sent without JavaScript (?status=success etc.), shown inside the page's form
  const form = page.sections.find((section) => section.component === 'contact-form')
  const status = form && typeof req.query.status === 'string' ? req.query.status : ''
  const message = status ? flashMessage(status, form.props.type, site) : ''

  return res.render('page', {
    site,
    currentPath: req.path,
    flash: message ? { status, message } : {},
    page,
    breadcrumbs: getBreadcrumbs(req.path),
  })
})

app.use((err, req, res, next) => {
  // Oversized or malformed form data
  if (err.status >= 400 && err.status < 500 && req.path.startsWith('/api/')) {
    const type = req.path === '/api/apply' ? 'career' : 'contact'
    let source = ''
    try {
      source = new URL(req.headers.referer || '').pathname
    } catch (e) {
      source = ''
    }
    return replyToForm(req, res, { type, source, status: 'invalid', httpStatus: err.status })
  }

  if (err.status >= 400 && err.status < 500) {
    return res.status(err.status).type('text/plain').send('Bad request')
  }

  console.error('Unhandled Application Error:', err)
  const site = getSite()
  res.status(500).render('page', {
    site,
    currentPath: req.path,
    flash: { status: 'error', message: 'An internal server error occurred.' },
    page: {
      title: '500 Server Error - OraDigitals',
      description: 'An internal server error occurred.',
      noindex: true,
      sections: [
        {
          component: 'cta',
          props: {
            title: 'Something went wrong',
            text: 'Please try again later or contact our team directly.',
            actions: [{ label: 'Return Home', href: '/', style: 'primary' }],
          },
        },
      ],
    },
  })
})

const server = app.listen(port, host, () => {
  console.log(`Express API-rendered app running on http://${host}:${port}`)
  console.log(isEmailEnabled() ? 'Form emails: on' : 'Form emails: off (set SMTP_HOST and MAIL_FROM to turn on)')
})

app.server = server
module.exports = app
