const STYLES=[{id:'classic',name:'Signature',description:'Classic stamp grid'},{id:'bold',name:'Bold Club',description:'Big brand, big rewards'},{id:'minimal',name:'Minimal',description:'Clean and timeless'},{id:'ticket',name:'Ticket',description:'Collectible ticket design'},{id:'luxe',name:'Luxe',description:'Premium membership feel'}];
const INDUSTRIES=[
 {id:'cafe',category:'Café',name:'Coffee Club',symbol:'☕',color:'#234c45',accent:'#eebb86',mode:'stamps',threshold:8,reward:'Free coffee',headline:'Café & Coffee Shop Customer Loyalty Software',summary:'Replace paper coffee punch cards with branded digital stamp cards customers open right from a counter QR code.',bullets:['Classic 8-stamp coffee club rewards with your café logo and colors','Birthday bonus stamps and friend referral links on every member pass','Duplicate-proof staff counter scanning via phone camera or card code']},
 {id:'restaurant',category:'Restaurant',name:'Dine & Delight',symbol:'🍴',color:'#a23829',accent:'#ffd097',mode:'points',threshold:100,reward:'15% off your meal',headline:'Restaurant Customer Loyalty Software & Points Cards',summary:'Bring diners back with flexible spend-to-points rewards, branded digital passes, and simple counter staff permissions.',bullets:['Points balance tracking (100 points for 15% off a meal)','Instant QR enrollment at the table or receipt without app downloads','Owner analytics for active regulars, redemptions, and win-back lists']},
 {id:'salon',category:'Salon',name:'Beauty Circle',symbol:'✂',color:'#814765',accent:'#fbd4d8',mode:'stamps',threshold:5,reward:'20% off a service',headline:'Salon & Spa Digital Loyalty Card Software',summary:'Keep salon clients returning between appointments with five customizable card styles and automated referral tracking.',bullets:['Visit milestone rewards (5 visits for 20% off next service)','Custom salon palette, symbol, and logo preview across all 5 card layouts','Front-desk staff scanner isolated from owner pricing and settings']},
 {id:'clinic',category:'Clinic',name:'Care Membership',symbol:'✚',color:'#28617d',accent:'#a1e9ef',mode:'visits',threshold:6,reward:'Membership milestone',headline:'Privacy-First Clinic Membership & Loyalty Cards',summary:'Reward routine wellness visits with clean visit-count membership passes designed to exclude all medical or diagnostic data.',bullets:['Visit-only counters with automatic rejection of patient IDs or clinical terms','High-entropy QR member tokens and consent capture at enrollment','Separate workspace access for front-desk staff and clinic managers']},
 {id:'retail',category:'Retail',name:'Shop & Save',symbol:'✦',color:'#393777',accent:'#d3caff',mode:'points',threshold:100,reward:'PKR 500 voucher',headline:'Retail Store Digital Loyalty & Points Software',summary:'Turn walk-in shoppers into repeat store members with branded web loyalty cards, points milestones, and audited staff redemptions.',bullets:['Configurable points targets and store voucher rewards','Multi-workspace super admin support for retail groups and brands','CSV activity export and audited point adjustments with reason tracking']},
 {id:'gym',category:'Gym',name:'Move Club',symbol:'⚡',color:'#293440',accent:'#cdf46c',mode:'visits',threshold:10,reward:'Guest day pass',headline:'Gym & Fitness Check-In Loyalty Software',summary:'Motivate consistent gym attendance using branded digital visit passes, guest day-pass milestones, and quick front-desk QR scans.',bullets:['10-visit attendance milestones and customizable guest day-pass rewards','Inactive-member detection list to spot members dropping off after 21+ days','Zero app install required for members — works directly in mobile browsers']},
 {id:'bakery',category:'Bakery',name:'Fresh Rewards',symbol:'🥐',color:'#7c493a',accent:'#f8d3ae',mode:'stamps',threshold:6,reward:'Free pastry',headline:'Bakery & Patisserie Digital Stamp Card Software',summary:'Give daily pastry and bread shoppers a fast QR stamp card tailored to warm bakery branding and quick counter queues.',bullets:['Short 6-stamp reward loops ideal for high-frequency bakery purchases','Five visual card styles including Collectible Ticket and Signature grids','Idempotent counter credit protection during busy morning rush hours']},
 {id:'other',category:'Other',name:'Your Rewards',symbol:'★',color:'#174b76',accent:'#d4eafa',mode:'stamps',threshold:10,reward:'Special reward',headline:'Customer Loyalty Software for Every Local Business',summary:'Start from flexible stamp, points, or visit templates and tailor every color, icon, threshold, and reward to match your brand.',bullets:['Switch freely between stamps, points, and visits modes in the card studio','Role-separated Super Admin, Business Owner, and Staff Scanner portals','Atomic MySQL ledger with duplicate-retry safety and CSV reporting']}
];
function variant(t,sty){let palettes={classic:[t.color,t.accent],bold:[t.color,t.accent],minimal:['#faf8f2',t.color],ticket:[t.color,t.accent],luxe:['#18231f','#e5bd70']},[color,accent]=palettes[sty]||palettes.classic;return {...t,designStyle:sty,color,accent,unit:t.mode==='points'?'points':t.mode==='visits'?'visits':'stamps'}}
function big4Mark(){return '<svg width="112" height="22" viewBox="0 0 112 22" fill="none" aria-hidden="true"><rect x="0" y="3" width="16" height="16" rx="4" fill="#FF343B"/><path d="M5 7h4.2c1.8 0 2.8.8 2.8 2.1 0 .9-.5 1.5-1.3 1.8 1 .3 1.6 1 1.6 2 0 1.4-1.1 2.2-3 2.2H5V7zm2.1 3.1h1.7c.7 0 1.1-.3 1.1-.8s-.4-.8-1.1-.8H7.1v1.6zm0 3.3h1.9c.8 0 1.2-.3 1.2-.9s-.4-.9-1.2-.9H7.1v1.8z" fill="#fff"/><text x="22" y="16" fill="#fff" font-family="Inter,system-ui,sans-serif" font-weight="800" font-size="13" letter-spacing="0.4">BIG4<tspan fill="#FF343B">DIGITAL</tspan></text></svg>'}
function landingNav(){
 return '<header class="marketing-nav">'
 +'<div class="market-nav-brand-group">'
 +'<div class="big4-back-wrap">'
 +'<a class="big4-parent-logo" href="https://big4digital.com/" aria-label="Big4Digital parent website">'+big4Mark()+'</a>'
 +'<a class="big4-back-pill" href="https://big4digital.com/" title="Return to Big4Digital.com">&larr; Back to Big4Digital</a>'
 +'</div>'
 +'<span class="nav-divider" aria-hidden="true"></span>'
 +'<a class="brand market-brand" href="/"><span class="brand-mark">L</span><span>LoyalLoop</span></a>'
 +'</div>'
 +'<nav aria-label="Product navigation">'
 +'<a href="/#card-types">Card Types</a>'
 +'<a href="/#industries">Industries</a>'
 +'<a href="/#features">Features</a>'
 +'<a href="/#how">How It Works</a>'
 +'<a href="/#pricing">Pricing</a>'
 +'<a href="/#faq">FAQ</a>'
 +'</nav>'
 +'<div class="button-row nav-cta-group">'
 +'<a class="btn secondary nav-signin" href="/business">Sign In</a>'
 +'<a class="btn nav-demo" href="/demo">Free Demo</a>'
 +'<button type="button" class="btn secondary market-burger" id="marketBurger" aria-label="Open menu" aria-expanded="false">&#9776;</button>'
 +'</div>'
 +'</header>'
 +'<div class="market-drawer" id="marketDrawer" hidden>'
 +'<div class="market-drawer-top">'
 +'<a class="big4-parent-logo" href="https://big4digital.com/" aria-label="Big4Digital parent website">'+big4Mark()+'</a>'
 +'<a class="big4-back-pill" href="https://big4digital.com/">&larr; Back to Big4Digital</a>'
 +'</div>'
 +'<nav class="market-drawer-links" aria-label="Mobile product navigation">'
 +'<a href="/">LoyalLoop Home</a>'
 +'<a href="/#card-types">Card Types</a>'
 +'<a href="/digital-loyalty-cards">Digital Loyalty Cards</a>'
 +'<a href="/qr-loyalty-cards">QR Loyalty Cards</a>'
 +'<a href="/#industries">Industries</a>'
 +'<a href="/#features">Features</a>'
 +'<a href="/#how">How It Works</a>'
 +'<a href="/#pricing">Pricing</a>'
 +'<a href="/#faq">FAQ</a>'
 +'</nav>'
 +'<div class="button-row" style="margin-top:14px">'
 +'<a class="btn secondary" style="flex:1" href="/business">Sign In</a>'
 +'<a class="btn" style="flex:1" href="/demo">Free Demo</a>'
 +'</div>'
 +'</div>';
}
function landingFooter(){
 return '<footer class="market-footer">'
 +'<div class="market-footer-grid">'
 +'<div class="market-footer-brand">'
 +'<div class="market-footer-logos">'
 +'<a class="big4-parent-logo" href="https://big4digital.com/" aria-label="Big4Digital parent website">'+big4Mark()+'</a>'
 +'<a class="brand market-brand" href="/"><span class="brand-mark">L</span><span>LoyalLoop</span></a>'
 +'</div>'
 +'<p>Customer loyalty software by <a href="https://big4digital.com/">Big4Digital</a>. Branded web QR loyalty cards, 40 starter templates, and counter verification.<br><small>Web QR cards, merchant portals, and MySQL ledger are active. Native Apple/Google Wallet passes and automated billing are pending approval.</small></p>'
 +'<a class="big4-back-pill" href="https://big4digital.com/">&larr; Back to Big4Digital</a>'
 +'</div>'
 +'<div><h4>Product</h4><ul>'
 +'<li><a href="/#card-types">Card Types</a></li>'
 +'<li><a href="/digital-loyalty-cards">Digital Loyalty Cards</a></li>'
 +'<li><a href="/qr-loyalty-cards">QR Loyalty Cards</a></li>'
 +'<li><a href="/#industries">Industries</a></li>'
 +'<li><a href="/#features">Features</a></li>'
 +'<li><a href="/#how">How It Works</a></li>'
 +'<li><a href="/#pricing">Pricing</a></li>'
 +'<li><a href="/#faq">FAQ</a></li>'
 +'</ul></div>'
 +'<div><h4>Big4Digital</h4><ul>'
 +'<li><a href="https://big4digital.com/">Home</a></li>'
 +'<li><a href="https://big4digital.com/software/">Software</a></li>'
 +'<li><a href="https://big4digital.com/contact-us">Contact</a></li>'
 +'<li><a href="/privacy">Privacy</a></li>'
 +'<li><a href="https://big4digital.com/contact-us">Support</a></li>'
 +'</ul></div>'
 +'<div><h4>Workspaces</h4><ul>'
 +'<li><a href="/demo">Free Demo</a></li>'
 +'<li><a href="/business">Sign In (Business)</a></li>'
 +'<li><a href="/staff">Staff Scanner</a></li>'
 +'<li><a href="/admin">Super Admin</a></li>'
 +'</ul></div>'
 +'</div>'
 +'</footer>';
}
function heroPass(t,style,extra=''){let b={...variant(t,style),name:t.name};return '<div class="marketing-pass '+extra+'">'+miniPass(b)+'</div>'}
function marketingHome(){
 let categories=INDUSTRIES;
 let cardTypes=[
  ['Digital Stamp Cards','Classic collect-and-redeem stamp grids (for example buy 7 coffees, 8th free) ideal for cafés, bakeries, and salons.',variant(INDUSTRIES[0],'classic')],
  ['Digital Points Cards','Reward spend or ticket size with points targets (100 points for a dining discount or retail voucher).',variant(INDUSTRIES[4],'bold')],
  ['Visit & Membership Passes','Track recurring check-ins at gyms or wellness clinics (non-medical visit counts only) with clear reward milestones.',variant(INDUSTRIES[3],'luxe')]
 ];
 app.innerHTML='<div class="marketing">'+landingNav()+'<main>'
 +'<section class="market-hero"><div class="hero-copy">'
 +'<div class="market-kicker"><span class="live-dot"></span> Customer loyalty software by Big4Digital</div>'
 +'<h1>Customer Loyalty Software That Turns Visits Into Regulars.</h1>'
 +'<p>Create branded digital loyalty cards and QR membership passes without requiring customers to install an app. Built for cafés, restaurants, salons, clinics, retail stores, and gyms.</p>'
 +'<div class="button-row"><a class="btn market-cta" href="/demo">Free Demo</a><a class="btn secondary" href="/business">Sign In</a><a class="btn ghost" href="#how">How It Works</a></div>'
 +'<div class="hero-trust"><span>✓ 8 industry categories</span><span>✓ 40 starter card designs</span><span>✓ Browser QR loyalty cards</span><span>✓ Duplicate-safe MySQL tracking</span></div>'
 +'</div><div class="hero-visual"><div class="hero-orbit"></div><div class="floating-brand">THE DAILY BREW <span>• MEMBERSHIP</span></div>'+heroPass(INDUSTRIES[4],'luxe','float-one')+heroPass(INDUSTRIES[2],'ticket','float-two')+'<div class="hero-phone">'+pass({...INDUSTRIES[0],name:'The Daily Brew',program:'Coffee Club',designStyle:'bold',unit:'stamps',color:'#202020',accent:'#ff6268'},{name:'Sample member',balance:5,code:'LL-DEMO000000'})+'</div><div class="float-tag"><strong>5 / 8</strong><span>Sample stamp balance preview</span></div></div></section>'
 +'<section class="market-strip"><span>Built around your business</span><div>'+categories.map(t=>'<a href="/industries/'+t.id+'">'+esc(t.symbol)+' '+esc(t.category)+'</a>').join('')+'</div></section>'
 +'<section id="card-types" class="market-section"><div class="market-section-head"><div><span class="market-kicker">CARD TYPES</span><h2>Choose stamp, points,<br>or visit loyalty cards.</h2></div><div><p>Match your checkout cadence with three proven reward mechanics across five visual card layouts. <a href="/digital-loyalty-cards">Compare digital loyalty card types &rarr;</a></p></div></div>'
 +'<div class="cardtype-grid">'+cardTypes.map(([title,desc,card])=>'<article class="market-cat cardtype-card">'+miniPass(card)+'<h3>'+title+'</h3><p>'+desc+'</p><div class="button-row"><a class="btn small-btn" href="/demo?industry='+card.id+'">Customize</a><a class="btn secondary small-btn" href="/digital-loyalty-cards">Learn more</a></div></article>').join('')+'</div></section>'
 +'<section id="industries" class="market-section"><div class="market-section-head"><div><span class="market-kicker">INDUSTRIES</span><h2>Eight industries.<br>Forty card designs.</h2></div><p>Start with an industry template pre-configured with reward rules, then upload your logo and brand palette.</p></div>'
 +'<div class="market-category-grid">'+categories.map((t,i)=>'<div class="market-cat"><a class="cat-visual-link" href="/industries/'+t.id+'">'+heroPass(t,STYLES[i%5].id)+'<h3>'+esc(t.category)+'</h3><p>'+esc(t.reward)+'</p></a><div class="cat-actions"><a class="pill" href="/industries/'+t.id+'">Guide</a><a class="cat-demo-link" href="/demo?industry='+t.id+'">Try demo &rarr;</a></div></div>').join('')+'</div></section>'
 +'<section id="features" class="market-features market-section"><div><span class="market-kicker">FEATURES</span><h2>Not just a card.<br>Counter-ready loyalty.</h2><p>Designed around fast enrollment, clean owner visibility, and strict role isolation between admins, merchants, and staff.</p><div style="margin-top:18px"><a class="btn" href="/qr-loyalty-cards">Explore QR Loyalty Cards &rarr;</a></div></div>'
 +'<div class="market-feature-grid">'+[['⌗','QR loyalty cards & scanner','Display a signup QR at your counter and earn or redeem using a phone camera or manual card code.'],['◈','Brand & layout studio','Switch across Signature, Bold Club, Minimal, Collectible Ticket, and Luxe styles with custom logos and hex colors.'],['♟','Retention & activity insights','Review 7-day check-ins, reward-ready members, inactive member lists, and CSV transaction exports.'],['✦','Birthday & referral rules','Award annual birthday bonuses and reward first-visit friend referrals automatically in MySQL.'],['▦','Isolated role workspaces','Separate Super Admin, Business Owner, and Staff Scanner views backed by server-verified sessions and CSRF checks.'],['◎','Honest Wallet & billing status','Instant mobile-browser web cards work today; native Apple/Google Wallet passes and live billing await issuer approval.']].map(([i,t,d])=>'<article><span class="market-icon">'+i+'</span><h3>'+t+'</h3><p>'+d+'</p></article>').join('')+'</div></section>'
 +'<section id="how" class="market-section"><div class="market-section-head"><div><span class="market-kicker">HOW IT WORKS</span><h2>From first QR scan<br>to repeat reward.</h2></div><p>Launch a clean web loyalty program in three steps without making customers download an app.</p></div>'
 +'<div class="market-steps">'+[['Design your card','Choose an industry template and card style, upload your logo, and set your stamp, points, or visit reward goal.'],['Enable your team','Provision your business workspace and invite counter staff with scanner-only email credentials.'],['Scan & reward safely','Customers join via QR with explicit consent; staff scan cards with duplicate-retry protection.']].map(([t,d],i)=>'<article><div class="step-no">0'+(i+1)+'</div><h3>'+t+'</h3><p>'+d+'</p></article>').join('')+'</div></section>'
 +'<section id="pricing" class="market-section plans"><div class="market-section-head"><div><span class="market-kicker">PRICING</span><h2>Start with a free demo.<br>Grow cleanly.</h2></div><p>Proposed launch tiers shown transparently — automated online card billing is not enabled yet.</p></div>'
 +'<div class="market-plan-grid">'+[['Starter','Free Demo','Preview & single-brand testing','Interactive card designer','All 8 industry templates','QR enrollment & staff scanner'],['Growth','Pending Launch','For active single-location brands','40 card layout combinations','Birthday & referral automation','Retention insights & CSV export'],['Pro','Pending Launch','For multi-branch groups','Super Admin workspace hub','Multi-tenant team access control','Manual plan provisioning via Big4Digital']].map((p,i)=>'<article class="'+(i===1?'featured':'')+'"><span class="pill">'+(i===1?'Most Popular Plan':p[0])+'</span><h3>'+p[0]+'</h3><div class="plan-price">'+p[1]+'</div><p>'+p[2]+'</p><ul>'+p.slice(3).map(x=>'<li>✓ '+x+'</li>').join('')+'</ul><a href="/demo" class="btn '+(i===1?'':'secondary')+'">Try Free Demo</a></article>').join('')+'</div></section>'
 +'<section id="faq" class="market-section market-faq"><div><span class="market-kicker">FAQ</span><h2>Common questions<br>answered clearly.</h2></div><div>'
 +[['Do customers need to install a mobile app?','No. Members open their digital loyalty card directly in their phone browser from your signup QR link.'],['Are Apple Wallet and Google Wallet active?','Web QR loyalty cards are active right now. Native Apple Wallet and Google Wallet issuer APIs are intentionally not enabled yet until certificates and issuer accounts are configured.'],['How do QR loyalty cards stop duplicate stamps?','Each checkout action carries a unique operation ID enforced in MySQL, so accidental network retries never double-credit or double-redeem.'],['Can clinic loyalty cards store medical history?','No. Clinic cards track non-medical visit counts only and block patient or diagnostic terms by design.'],['How is staff access isolated from owner settings?','Staff sign in to the Staff Scanner portal with scanner-only permissions and cannot edit card branding, export lists, or manage other businesses.'],['How do I return to the main Big4Digital website?','Use the Back to Big4Digital button or Big4Digital logo in the top header or footer on any page.']].map(([q,a])=>'<details><summary>'+q+'</summary><p>'+a+'</p></details>').join('')
 +'</div></section>'
 +'<section class="market-close"><h2>Give customers a simple reason to come back.</h2><div class="button-row" style="justify-content:center;margin-top:20px"><a class="btn" href="/demo">Launch Free Demo</a><a class="btn secondary" href="https://big4digital.com/contact-us">Contact Big4Digital</a></div></section>'
 +'</main>'+landingFooter()+'</div>';
}
function marketingCardTypes(){
 app.innerHTML='<div class="marketing">'+landingNav()+'<main>'
 +'<section class="market-section seo-hero"><span class="market-kicker">DIGITAL LOYALTY CARDS</span><h1>Digital Loyalty Cards for Modern Counter Businesses</h1><p class="seo-lead">Offer browser-accessible digital loyalty cards in stamp, points, or visit modes — customized with your logo and ready across five layouts without app downloads.</p><div class="button-row" style="margin-top:20px"><a class="btn" href="/demo">Customize in Free Demo</a><a class="btn secondary" href="/qr-loyalty-cards">See QR Workflows</a><a class="btn ghost" href="https://big4digital.com/">Back to Big4Digital</a></div></section>'
 +'<section class="market-section"><div class="cardtype-grid">'
 +[['Digital Stamp Cards','Best for coffee, bakeries, smoothies, and salons where repeat visits count equally toward one signature reward.',variant(INDUSTRIES[0],'classic')],['Digital Points Cards','Best for dining and retail stores where staff enter purchase points (up to 1,000 per transaction) toward voucher tiers.',variant(INDUSTRIES[4],'bold')],['Visit & Membership Cards','Best for gyms and non-medical wellness clinics tracking milestone visits cleanly with zero patient data.',variant(INDUSTRIES[3],'luxe')]].map(([t,d,c])=>'<article class="market-cat cardtype-card">'+miniPass(c)+'<h2>'+t+'</h2><p>'+d+'</p><a class="btn small-btn" href="/demo?industry='+c.id+'">Try '+esc(c.category)+' Card</a></article>').join('')
 +'</div></section>'
 +'<section class="market-section"><h2>All Five Visual Card Layouts</h2><p style="margin:8px 0 22px;color:#bfbfbf">Every business workspace can switch between Signature, Bold Club, Minimal, Ticket, and Luxe themes.</p><div class="five-grid grid">'+STYLES.map(st=>'<div class="card template-card">'+miniPass(variant(INDUSTRIES[0],st.id))+'<div class="template-caption"><div><h3>'+esc(st.name)+'</h3><span class="small">'+esc(st.description)+'</span></div></div></div>').join('')+'</div></section>'
 +'</main>'+landingFooter()+'</div>';
}
function marketingQrCards(){
 app.innerHTML='<div class="marketing">'+landingNav()+'<main>'
 +'<section class="market-section seo-hero"><span class="market-kicker">QR LOYALTY CARDS</span><h1>QR Loyalty Cards Built for Fast Counter Checkout</h1><p class="seo-lead">Each business generates a dedicated signup QR code and issues high-entropy LL- member tokens verified safely at checkout.</p><div class="button-row" style="margin-top:20px"><a class="btn" href="/demo">Design Your QR Card</a><a class="btn secondary" href="/digital-loyalty-cards">Compare Card Types</a><a class="btn ghost" href="https://big4digital.com/">Back to Big4Digital</a></div></section>'
 +'<section class="market-section"><div class="market-steps">'
 +[['QR Signup & Consent','Customers scan your printed or screen QR code, enter name/contact, accept privacy consent, and receive a personal card URL.'],['Camera or Code Scan','Counter staff scan QR codes with a supported device camera or enter the member’s unique LL- card code.'],['Atomic & Idempotent Ledger','Every earn, redeem, referral, and adjustment records an operation ID in MySQL so dropped-network retries never double-count.']].map(([t,d],i)=>'<article><div class="step-no">0'+(i+1)+'</div><h2>'+t+'</h2><p>'+d+'</p></article>').join('')
 +'</div></section>'
 +'</main>'+landingFooter()+'</div>';
}
function marketingIndustry(id){
 let t=INDUSTRIES.find(x=>x.id===id)||INDUSTRIES[0];
 app.innerHTML='<div class="marketing">'+landingNav()+'<main>'
 +'<section class="market-section seo-hero"><span class="market-kicker">'+esc(t.category.toUpperCase())+' LOYALTY SOFTWARE</span><h1>'+esc(t.headline)+'</h1><p class="seo-lead">'+esc(t.summary)+'</p><div class="button-row" style="margin-top:20px"><a class="btn" href="/demo?industry='+t.id+'">Customize '+esc(t.category)+' Demo</a><a class="btn secondary" href="/#industries">All 8 Industries</a><a class="btn ghost" href="https://big4digital.com/">Back to Big4Digital</a></div></section>'
 +'<section class="market-section"><div class="grid two"><div class="card"><h2>Built for '+esc(t.category)+' Workflows</h2><ul class="seo-bullets">'+t.bullets.map(b=>'<li>✓ '+esc(b)+'</li>').join('')+'</ul><div class="list-row"><strong>Default mode</strong><span>'+esc(t.mode)+'</span></div><div class="list-row"><strong>Starter target</strong><span>'+t.threshold+' '+esc(t.mode)+'</span></div><div class="list-row"><strong>Sample reward</strong><span>'+esc(t.reward)+'</span></div></div><div>'+pass(variant(t,'bold'),{name:'Sample member',balance:Math.max(1,Math.floor(t.threshold*0.6)),code:'LL-DEMO000000'})+'</div></div></section>'
 +'<section class="market-section"><h2>5 '+esc(t.category)+' Card Layouts</h2><div class="five-grid grid" style="margin-top:18px">'+STYLES.map(st=>'<a class="card template-card" style="text-decoration:none;color:inherit" href="/demo?industry='+t.id+'">'+miniPass(variant(t,st.id))+'<div class="template-caption"><div><h3>'+esc(st.name)+'</h3><span class="small">'+esc(st.description)+'</span></div></div></a>').join('')+'</div></section>'
 +'</main>'+landingFooter()+'</div>';
}
function marketingPrivacy(){
 app.innerHTML='<div class="marketing">'+landingNav()+'<main>'
 +'<section class="market-section seo-hero"><span class="market-kicker">PRIVACY & GOVERNANCE</span><h1>Privacy Policy & Loyalty Data Retention</h1><p class="seo-lead">LoyalLoop by Big4Digital collects only the contact details a customer consents to share for merchant loyalty rewards.</p>'
 +'<div class="card" style="margin-top:26px;max-width:860px;display:grid;gap:14px">'
 +'<h2>Key Privacy Practices</h2>'
 +'<p><strong>Enrollment Consent:</strong> Public QR signups require explicit customer opt-in before creating a member profile.</p>'
 +'<p><strong>No Medical Records:</strong> Clinic loyalty templates track non-medical visit milestones only and reject diagnostic or patient-record terms.</p>'
 +'<p><strong>Session Security:</strong> Workspace logins use HttpOnly, SameSite=Lax cookies and server-verified CSRF tokens; public card pages receive no admin access.</p>'
 +'<p><strong>Retention & Support:</strong> Businesses configure retention windows (default 365 days). For inquiries or data removal, reach <a href="https://big4digital.com/contact-us">Big4Digital Support</a>.</p>'
 +'</div></section></main>'+landingFooter()+'</div>';
}
function marketingNotFound(){
 app.innerHTML='<div class="marketing">'+landingNav()+'<main class="market-section seo-hero"><span class="market-kicker">404</span><h1>Page not found</h1><p class="seo-lead">The page you requested is unavailable on LoyalLoop.</p><div class="button-row" style="margin-top:20px"><a class="btn" href="/">LoyalLoop Homepage</a><a class="btn secondary" href="https://big4digital.com/">Back to Big4Digital</a></div></main>'+landingFooter()+'</div>';
}
let marketingDraft;
function marketingDemo(){let id=new URLSearchParams(location.search).get('industry')||'cafe',t=INDUSTRIES.find(x=>x.id===id)||INDUSTRIES[0];if(!marketingDraft)marketingDraft={...variant(t,'classic'),name:'Your business',program:t.name,logo:'',template:t.id};let d=marketingDraft;app.innerHTML='<div class="marketing">'+landingNav()+'<section class="market-section market-demo"><div class="market-section-head"><div><span class="market-kicker">FREE DESIGN DEMO</span><h1>Interactive Card Studio</h1></div><p>Pick an industry, compare 5 card layouts, and customize colors and rewards. Web preview only — native Wallet passes require issuer setup.</p></div><div class="grid editor"><div class="card"><div class="field"><label for="demoIndustry">Choose your industry</label><select id="demoIndustry">'+INDUSTRIES.map(t=>'<option value="'+t.id+'" '+(d.template===t.id?'selected':'')+'>'+esc(t.category)+'</option>').join('')+'</select></div><div class="field"><label>Choose a layout</label><div class="style-picks">'+STYLES.map(s=>'<button data-demo-style="'+s.id+'" class="style-pick '+(d.designStyle===s.id?'chosen':'')+'">'+esc(s.name)+'<small>'+esc(s.description)+'</small></button>').join('')+'</div></div><form id="demoForm">'+field('Business name','demoName',d.name)+field('Program name','demoProgram',d.program)+field('Primary color','demoColor',d.color,'color')+field('Accent color','demoAccent',d.accent,'color')+field('Reward','demoReward',d.reward)+field('Target','demoTarget',d.threshold,'number','min="1" max="500"')+'</form></div><div class="card preview"><div class="section-head"><h2>Your card</h2><span class="pill">Live web preview</span></div><div id="demoPreview">'+pass(d)+'</div><div class="button-row" style="margin-top:12px"><a class="btn" style="flex:1" href="/business">Sign In to Workspace</a><a class="btn secondary" href="https://big4digital.com/">Back to Big4Digital</a></div></div></div></section>'+landingFooter()+'</div>'}
document.addEventListener('change',e=>{if(e.target.id==='demoIndustry'){let t=INDUSTRIES.find(x=>x.id===e.target.value);marketingDraft={...variant(t,'classic'),name:marketingDraft.name,program:t.name,logo:'',template:t.id};marketingDemo()}});
document.addEventListener('click',e=>{
 let burger=e.target.closest('#marketBurger');
 if(burger){let d=$('#marketDrawer');if(d){let open=d.hasAttribute('hidden');if(open)d.removeAttribute('hidden');else d.setAttribute('hidden','');burger.setAttribute('aria-expanded',String(open))}return}
 if(e.target.closest('#marketDrawer a')){let d=$('#marketDrawer');if(d)d.setAttribute('hidden','');let bg=$('#marketBurger');if(bg)bg.setAttribute('aria-expanded','false')}
 let b=e.target.closest('[data-demo-style]');if(!b)return;let t=INDUSTRIES.find(x=>x.id===marketingDraft.template),v=variant(t,b.dataset.demoStyle);marketingDraft={...marketingDraft,color:v.color,accent:v.accent,designStyle:b.dataset.demoStyle};marketingDemo()
});
document.addEventListener('input',e=>{if(e.target.closest('#demoForm')){let f=new FormData($('#demoForm'));marketingDraft.name=f.get('demoName');marketingDraft.program=f.get('demoProgram');marketingDraft.color=f.get('demoColor');marketingDraft.accent=f.get('demoAccent');marketingDraft.reward=f.get('demoReward');marketingDraft.threshold=Math.max(1,Math.min(500,Number(f.get('demoTarget'))||1));$('#demoPreview').innerHTML=pass(marketingDraft)}});
