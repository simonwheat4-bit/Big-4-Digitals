import { TEMPLATES } from './catalog.js';

export const INDUSTRY_SEO = {
  cafe: {
    id: 'cafe',
    slug: 'cafe',
    title: 'Café & Coffee Shop Loyalty Software | Digital Stamp Cards — LoyalLoop',
    description: 'Launch digital coffee stamp cards with instant QR enrollment, counter scanning, and customizable café card layouts.',
    h1: 'Café & Coffee Shop Customer Loyalty Software',
    lead: 'Replace paper coffee punch cards with branded digital stamp cards customers open right from a counter QR code.',
    useCases: [
      'Classic 8-stamp coffee club rewards with your café logo and colors',
      'Birthday bonus stamps and friend referral links on every member pass',
      'Duplicate-proof staff counter scanning via phone camera or card code'
    ]
  },
  restaurant: {
    id: 'restaurant',
    slug: 'restaurant',
    title: 'Restaurant Loyalty Software & Digital Points Cards | LoyalLoop',
    description: 'Reward repeat dining visits with points-based restaurant loyalty cards, QR signup, and multi-staff counter verification.',
    h1: 'Restaurant Customer Loyalty Software & Points Cards',
    lead: 'Bring diners back with flexible spend-to-points rewards, branded digital passes, and simple counter staff permissions.',
    useCases: [
      'Points balance tracking (for example 100 points for 15% off a meal)',
      'Instant QR enrollment at the table or receipt without app downloads',
      'Owner analytics for active regulars, redemptions, and win-back lists'
    ]
  },
  salon: {
    id: 'salon',
    slug: 'salon',
    title: 'Salon & Beauty Loyalty Software | Digital Visit Cards — LoyalLoop',
    description: 'Run branded beauty salon loyalty stamp cards, client visit tracking, and referral rewards with QR member passes.',
    h1: 'Salon & Spa Digital Loyalty Card Software',
    lead: 'Keep salon clients returning between appointments with five customizable card styles and automated referral tracking.',
    useCases: [
      'Visit milestone rewards (for example 5 visits for 20% off next service)',
      'Custom salon palette, symbol, and logo preview across all 5 card layouts',
      'Front-desk staff scanner isolated from owner pricing and settings'
    ]
  },
  clinic: {
    id: 'clinic',
    slug: 'clinic',
    title: 'Clinic Loyalty & Membership Software (Non-Medical) | LoyalLoop',
    description: 'Track wellness clinic visit milestones with privacy-first digital membership cards that never store medical or patient records.',
    h1: 'Privacy-First Clinic Membership & Loyalty Cards',
    lead: 'Reward routine wellness visits with clean visit-count membership passes designed to exclude all medical or diagnostic data.',
    useCases: [
      'Visit-only counters with automatic rejection of patient IDs or clinical terms',
      'High-entropy QR member tokens and consent capture at enrollment',
      'Separate workspace access for front-desk staff and clinic managers'
    ]
  },
  retail: {
    id: 'retail',
    slug: 'retail',
    title: 'Retail Loyalty Software & Digital Points Passes | LoyalLoop',
    description: 'Build retail customer retention with digital points cards, custom store branding, QR signup, and counter POS verification.',
    h1: 'Retail Store Digital Loyalty & Points Software',
    lead: 'Turn walk-in shoppers into repeat store members with branded web loyalty cards, points milestones, and audited staff redemptions.',
    useCases: [
      'Configurable points targets and store voucher rewards',
      'Multi-workspace super admin support for retail groups and brands',
      'CSV activity export and audited point adjustments with reason tracking'
    ]
  },
  gym: {
    id: 'gym',
    slug: 'gym',
    title: 'Gym & Fitness Club Check-In Loyalty Software | LoyalLoop',
    description: 'Track gym check-ins and reward member milestones with digital QR visit cards and counter scanner verification.',
    h1: 'Gym & Fitness Check-In Loyalty Software',
    lead: 'Motivate consistent gym attendance using branded digital visit passes, guest day-pass milestones, and quick front-desk QR scans.',
    useCases: [
      '10-visit attendance milestones and customizable guest day-pass rewards',
      'Inactive-member detection list to spot members dropping off after 21+ days',
      'Zero app install required for members — works directly in mobile browsers'
    ]
  },
  bakery: {
    id: 'bakery',
    slug: 'bakery',
    title: 'Bakery & Pastry Loyalty Software | Digital Stamp Cards — LoyalLoop',
    description: 'Grow morning bakery regulars with QR digital stamp cards, pastry rewards, and fast counter scanning.',
    h1: 'Bakery & Patisserie Digital Stamp Card Software',
    lead: 'Give daily pastry and bread shoppers a fast QR stamp card tailored to warm bakery branding and quick counter queues.',
    useCases: [
      'Short 6-stamp reward loops ideal for high-frequency bakery purchases',
      'Five visual card styles including Collectible Ticket and Signature grids',
      'Idempotent counter credit protection during busy morning rush hours'
    ]
  },
  other: {
    id: 'other',
    slug: 'other',
    title: 'Small Business Customer Loyalty Software | Digital QR Cards — LoyalLoop',
    description: 'Customizable digital loyalty cards, QR signup, and staff counter scanner built for any local or service business.',
    h1: 'Customer Loyalty Software for Every Local Business',
    lead: 'Start from flexible stamp, points, or visit templates and tailor every color, icon, threshold, and reward to match your brand.',
    useCases: [
      'Switch freely between stamps, points, and visits modes in the card studio',
      'Role-separated Super Admin, Business Owner, and Staff Scanner portals',
      'Atomic MySQL ledger with duplicate-retry safety and CSV reporting'
    ]
  }
};

export const PUBLIC_STATIC_SEO = {
  '/': {
    title: 'LoyalLoop by Big4Digital — Customer Loyalty Software & Digital QR Cards',
    description: 'Customer loyalty software with 40 starter digital loyalty card designs, QR enrollment, stamps, points, visits, and counter scanner workflows.',
    h1: 'Customer Loyalty Software & Digital Cards for Repeat Business',
    lead: 'Design branded digital stamp, points, and visit loyalty cards, enroll members via QR code, and verify every counter reward with LoyalLoop by Big4Digital.'
  },
  '/demo': {
    title: 'Free Loyalty Card Studio & Interactive Demo | LoyalLoop by Big4Digital',
    description: 'Customize digital loyalty card colors, logos, rewards, and 5 layouts across 8 industries in the free interactive LoyalLoop demo.',
    h1: 'Interactive Digital Loyalty Card Studio Demo',
    lead: 'Test 8 business categories and 5 layouts live in your browser before launching your own merchant workspace.'
  },
  '/digital-loyalty-cards': {
    title: 'Digital Loyalty Cards — Stamp, Points & Visit Card Types | LoyalLoop',
    description: 'Compare digital stamp cards, points cards, and visit passes across 5 customizable layouts without requiring customers to install an app.',
    h1: 'Digital Loyalty Cards for Modern Counter Businesses',
    lead: 'Offer crisp mobile-browser digital loyalty cards in stamp, points, or visit modes — ready in minutes with your logo and brand palette.'
  },
  '/qr-loyalty-cards': {
    title: 'QR Loyalty Cards — Instant Signup & Staff Counter Scanner | LoyalLoop',
    description: 'Generate high-entropy QR loyalty cards with privacy consent at signup, camera scanning at the counter, and duplicate-safe MySQL redemptions.',
    h1: 'QR Loyalty Cards Built for Fast Counter Checkout',
    lead: 'Customers scan once to join and receive a unique digital pass; staff scan at checkout to award stamps, points, or redeem rewards safely.'
  },
  '/privacy': {
    title: 'Privacy Policy & Loyalty Data Retention | LoyalLoop by Big4Digital',
    description: 'How LoyalLoop by Big4Digital handles customer enrollment consent, secure session cookies, data retention, and non-medical clinic rules.',
    h1: 'Privacy Policy & Loyalty Data Governance',
    lead: 'Transparent privacy standards for merchant workspaces, staff accounts, and enrolled loyalty card members.'
  }
};

const PRIVATE_PORTAL_PATHS = new Set(['/admin', '/wp-admin', '/business', '/staff']);

function escapeAttr(val) {
  return String(val ?? '')
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function getBaseOrigin(req, appOrigin) {
  if (appOrigin) return appOrigin.replace(/\/$/, '');
  const proto = String(req.headers['x-forwarded-proto'] || req.protocol || 'https').split(',')[0].trim();
  const host = String(req.headers['x-forwarded-host'] || req.get('host') || 'loyalty.big4digital.com').split(',')[0].trim();
  return `${proto}://${host}`;
}

export function isStagingHostOrLocked(req, stagingLockdown) {
  if (stagingLockdown) return true;
  const host = String(req.headers['x-forwarded-host'] || req.get('host') || '').toLowerCase();
  return host.includes('hostingersite.com') || host.startsWith('localhost') || host.startsWith('127.0.0.1');
}

export function resolveRouteSeo(req, { appOrigin = '', stagingLockdown = false } = {}) {
  const path = req.path === '/' ? '/' : req.path.replace(/\/+$/, '') || '/';
  const hostLocked = isStagingHostOrLocked(req, stagingLockdown);
  const origin = getBaseOrigin(req, appOrigin);
  const hasCustomerOrTokenQuery = Boolean(req.query.card || req.query.join || req.query.invite || req.query.reset);

  if (PRIVATE_PORTAL_PATHS.has(path)) {
    const portalTitles = {
      '/admin': 'Super Admin Sign In | LoyalLoop by Big4Digital',
      '/wp-admin': 'Super Admin Sign In | LoyalLoop by Big4Digital',
      '/business': 'Business Owner Portal Sign In | LoyalLoop by Big4Digital',
      '/staff': 'Staff Counter Scanner Sign In | LoyalLoop by Big4Digital'
    };
    return {
      status: 200,
      noindex: true,
      canonical: '',
      title: portalTitles[path] || 'Portal Sign In | LoyalLoop',
      description: 'Authenticated LoyalLoop workspace portal.',
      h1: portalTitles[path].split(' | ')[0],
      lead: 'Sign in with your verified workspace account.',
      jsonLd: null
    };
  }

  if (hasCustomerOrTokenQuery) {
    return {
      status: 200,
      noindex: true,
      canonical: '',
      title: req.query.card ? 'Digital Member Card | LoyalLoop' : req.query.join ? 'Join Loyalty Program | LoyalLoop' : 'Workspace Account Setup | LoyalLoop',
      description: 'Private LoyalLoop customer pass or account setup view.',
      h1: 'LoyalLoop Member Pass',
      lead: 'Open your digital loyalty card or complete enrollment.',
      jsonLd: null
    };
  }

  let routeInfo = PUBLIC_STATIC_SEO[path] || null;
  if (!routeInfo && path.startsWith('/industries/')) {
    const slug = path.slice('/industries/'.length).toLowerCase();
    routeInfo = INDUSTRY_SEO[slug] || null;
  }

  if (!routeInfo) {
    return {
      status: 404,
      noindex: true,
      canonical: '',
      title: 'Page Not Found (404) | LoyalLoop by Big4Digital',
      description: 'The requested page could not be found on LoyalLoop.',
      h1: 'Page not found',
      lead: 'The URL you requested does not exist on LoyalLoop.',
      jsonLd: null
    };
  }

  const canonical = hostLocked ? '' : `${origin}${path === '/' ? '/' : path}`;
  const jsonLd = hostLocked
    ? null
    : {
        '@context': 'https://schema.org',
        '@type': path === '/' ? 'SoftwareApplication' : 'WebPage',
        name: routeInfo.title,
        description: routeInfo.description,
        url: canonical,
        ...(path === '/'
          ? {
              applicationCategory: 'BusinessApplication',
              operatingSystem: 'Web',
              publisher: {
                '@type': 'Organization',
                name: 'Big4Digital',
                url: 'https://big4digital.com/'
              }
            }
          : {
              isPartOf: {
                '@type': 'WebSite',
                name: 'LoyalLoop by Big4Digital',
                url: `${origin}/`
              }
            })
      };

  return {
    status: 200,
    noindex: hostLocked,
    canonical,
    title: routeInfo.title,
    description: routeInfo.description,
    h1: routeInfo.h1,
    lead: routeInfo.lead,
    jsonLd
  };
}

export function renderHtmlWithSeo(baseHtml, seo) {
  const robots = seo.noindex ? 'noindex, nofollow, noarchive' : 'index, follow';
  const headTags = [
    `<title>${escapeAttr(seo.title)}</title>`,
    `<meta name="description" content="${escapeAttr(seo.description)}">`,
    `<meta name="robots" content="${robots}">`,
    seo.canonical ? `<link rel="canonical" href="${escapeAttr(seo.canonical)}">` : '',
    seo.canonical ? `<meta property="og:url" content="${escapeAttr(seo.canonical)}">` : '',
    `<meta property="og:type" content="website">`,
    `<meta property="og:title" content="${escapeAttr(seo.title)}">`,
    `<meta property="og:description" content="${escapeAttr(seo.description)}">`,
    seo.jsonLd ? `<script type="application/ld+json">${JSON.stringify(seo.jsonLd)}</script>` : ''
  ]
    .filter(Boolean)
    .join('');

  let html = baseHtml
    .replace(/<title>[\s\S]*?<\/title>/i, '')
    .replace(/<meta\s+name="description"[^>]*>/i, '')
    .replace(/<meta\s+name="robots"[^>]*>/i, '')
    .replace(/<link\s+rel="canonical"[^>]*>/i, '')
    .replace('</head>', `${headTags}</head>`);

  const ssrNav = seo.noindex
    ? ''
    : `<nav aria-label="Primary links"><a href="https://big4digital.com/">Back to Big4Digital</a> · <a href="/">LoyalLoop</a> · <a href="/digital-loyalty-cards">Card Types</a> · <a href="/qr-loyalty-cards">QR Cards</a> · <a href="/demo">Free Demo</a> · <a href="/business">Sign In</a></nav>`;

  html = html.replace(
    /<div id="app">[\s\S]*?<\/div><div id="modal">/,
    `<div id="app"><div class="loading"><div class="brand-mark">L</div><h1>${escapeAttr(seo.h1)}</h1><p>${escapeAttr(seo.lead)}</p>${ssrNav}</div></div><div id="modal">`
  );
  return html;
}

export function renderRobotsTxt(req, { appOrigin = '', stagingLockdown = false } = {}) {
  if (isStagingHostOrLocked(req, stagingLockdown)) {
    return 'User-agent: *\nDisallow: /\n';
  }
  const origin = getBaseOrigin(req, appOrigin);
  return [
    'User-agent: *',
    'Allow: /',
    'Disallow: /admin',
    'Disallow: /wp-admin',
    'Disallow: /business',
    'Disallow: /staff',
    'Disallow: /api/',
    'Disallow: /*?card=',
    'Disallow: /*?join=',
    'Disallow: /*?invite=',
    'Disallow: /*?reset=',
    `Sitemap: ${origin}/sitemap.xml`,
    ''
  ].join('\n');
}

export function renderSitemapXml(req, { appOrigin = '', stagingLockdown = false } = {}) {
  if (isStagingHostOrLocked(req, stagingLockdown)) {
    return '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"/>\n';
  }
  const origin = getBaseOrigin(req, appOrigin);
  const paths = [
    '/',
    '/demo',
    '/digital-loyalty-cards',
    '/qr-loyalty-cards',
    ...TEMPLATES.map((t) => `/industries/${t.id}`),
    '/privacy'
  ];
  const urls = paths
    .map((p) => {
      const loc = `${origin}${p === '/' ? '/' : p}`;
      const priority = p === '/' ? '1.0' : p === '/demo' ? '0.9' : '0.8';
      return `  <url>\n    <loc>${escapeAttr(loc)}</loc>\n    <changefreq>weekly</changefreq>\n    <priority>${priority}</priority>\n  </url>`;
    })
    .join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}
