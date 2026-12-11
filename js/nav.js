/* ══════════════════════════════════════════════════════════════
   nav.js — Shared header and footer injection for every page.
   This file is loaded by every HTML page on the site.
   It builds and injects the <header> and <footer> elements,
   wires up the mobile hamburger menu, and keeps nav links
   highlighted based on which section of the site you're in.
   ══════════════════════════════════════════════════════════════ */
const LAST_UPDATED = '12/11/2026 @ 02:43 PM CST'; // auto-updated by .githooks/pre-commit on every commit

// ── CLOUDFLARE WEB ANALYTICS ─────────────────────────────────────
// Privacy-friendly visitor stats (no cookies). Only runs on the live
// site, so local testing with Live Server doesn't count as visits.
// "Don't count me": visit any page with ?nocount=1 to exclude this
// browser from stats (stored in localStorage); ?nocount=0 re-enables.
(function loadAnalytics() {
  if (location.hostname !== 'lakejuliawi.org' &&
      location.hostname !== 'www.lakejuliawi.org') return;

  const OPTOUT_KEY = 'lja_nocount';
  try {
    const flag = new URLSearchParams(location.search).get('nocount');
    if (flag === '1') localStorage.setItem(OPTOUT_KEY, '1');
    if (flag === '0') localStorage.removeItem(OPTOUT_KEY);
    if (localStorage.getItem(OPTOUT_KEY) === '1') {
      if (flag === '1') console.log('[LJA] Analytics disabled for this browser.');
      return;
    }
  } catch (e) { /* localStorage unavailable: just count normally */ }

  const s = document.createElement('script');
  s.defer = true;
  s.src = 'https://static.cloudflareinsights.com/beacon.min.js';
  s.setAttribute('data-cf-beacon', '{"token": "eaba52597aa948a5b150b0070e9896da"}');
  document.head.appendChild(s);
})();


// ── PASSWORD GATE (soft) ─────────────────────────────────────────
// Pages with <body data-protected="true"> show a password overlay before
// rendering content. This is a soft gate to deter casual visitors — not
// real security; the password is plainly visible in this file.
// Uses localStorage so authentication persists across tabs and browser restarts.
const SITE_PASSWORD = 'lakejulia2026';
const GATE_KEY = 'lja_auth';
// Pages that require the password. Used both by the gate (which checks
// the current page) and by the link decorator (which adds a lock icon
// next to any <a> pointing to one of these). Add new gated pages here
// AND set <body data-protected="true"> on the page itself.
const GATED_PATHS = ['/history/properties.html'];

(function gateProtectedPage() {
  if (document.body.dataset.protected !== 'true') return;
  if (localStorage.getItem(GATE_KEY) === 'ok') return;

  document.body.innerHTML = `
<style>
  .lja-gate-overlay {
    font-family: 'Source Sans 3', sans-serif;
    position: fixed; inset: 0;
    display: flex; align-items: center; justify-content: center;
    background: linear-gradient(135deg, #1a3d52 0%, #2c5f7a 100%);
    color: #fff; padding: 1.5rem; z-index: 99999;
  }
  .lja-gate-card {
    max-width: 440px; width: 100%; text-align: center;
    animation: lja-gate-in 0.45s ease-out both;
  }
  @keyframes lja-gate-in {
    from { opacity: 0; transform: translateY(10px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  .lja-gate-wave { width: 72px; height: auto; margin-bottom: 1rem; opacity: 0.95; }
  .lja-gate-card h1 {
    font-family: 'Playfair Display', serif;
    font-size: 2rem; font-weight: 700; color: #fff;
    margin: 0 0 0.4rem; letter-spacing: 0.01em;
  }
  .lja-gate-tagline {
    font-size: 0.72rem; text-transform: uppercase; letter-spacing: 0.18em;
    opacity: 0.55; margin: 0 0 1.6rem;
  }
  .lja-gate-msg {
    font-size: 1rem; line-height: 1.6; opacity: 0.85;
    margin: 0 auto 1.5rem; max-width: 340px;
  }
  .lja-gate-form {
    display: flex; gap: 0.5rem; justify-content: center;
    max-width: 340px; margin: 0 auto;
  }
  .lja-gate-input {
    flex: 1; padding: 0.7rem 0.9rem; font-size: 1rem; font-family: inherit;
    border: 1px solid rgba(255,255,255,0.25);
    background: rgba(255,255,255,0.08); color: #fff; border-radius: 6px;
    outline: none; transition: border-color 0.15s, background 0.15s;
  }
  .lja-gate-input:focus {
    border-color: rgba(255,255,255,0.6);
    background: rgba(255,255,255,0.14);
  }
  .lja-gate-input::placeholder { color: rgba(255,255,255,0.45); }
  .lja-gate-btn {
    padding: 0.7rem 1.4rem; font-size: 1rem; font-family: inherit; font-weight: 600;
    background: #fff; color: #1a3d52; border: none; border-radius: 6px;
    cursor: pointer; transition: background 0.15s, transform 0.05s;
  }
  .lja-gate-btn:hover  { background: #e8f0f4; }
  .lja-gate-btn:active { transform: translateY(1px); }
  .lja-gate-err {
    margin: 1rem 0 0; min-height: 1.2em; font-size: 0.9rem;
    color: #ffcdd2; opacity: 0; transition: opacity 0.15s;
  }
  .lja-gate-err.show { opacity: 1; }
  @media (max-width: 480px) {
    .lja-gate-form { flex-direction: column; max-width: 260px; }
    .lja-gate-card h1 { font-size: 1.6rem; }
  }
</style>
<div class="lja-gate-overlay">
  <div class="lja-gate-card">
    <svg class="lja-gate-wave" viewBox="0 0 40 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M2 16 Q8 8 14 16 Q20 24 26 16 Q32 8 38 16" stroke="white" stroke-width="2.5" stroke-linecap="round" fill="none" opacity="0.9"/>
      <path d="M2 10 Q8 2 14 10 Q20 18 26 10 Q32 2 38 10" stroke="white" stroke-width="1.5" stroke-linecap="round" fill="none" opacity="0.45"/>
    </svg>
    <h1>Lake Julia Association</h1>
    <p class="lja-gate-tagline">Members &amp; Community</p>
    <p class="lja-gate-msg">This part of the site is shared with members of the Lake Julia community. Please enter the password to continue.</p>
    <form id="lja-gate-form" class="lja-gate-form" novalidate>
      <input id="lja-gate-pw" class="lja-gate-input" type="password"
        autocomplete="current-password" placeholder="Password" autofocus>
      <button type="submit" class="lja-gate-btn">Enter</button>
    </form>
    <p id="lja-gate-err" class="lja-gate-err">Incorrect password — please try again.</p>
  </div>
</div>`;

  const form  = document.getElementById('lja-gate-form');
  const input = document.getElementById('lja-gate-pw');
  const err   = document.getElementById('lja-gate-err');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (input.value === SITE_PASSWORD) {
      localStorage.setItem(GATE_KEY, 'ok');
      location.reload();
    } else {
      err.classList.add('show');
      input.select();
    }
  });
  input.addEventListener('input', () => err.classList.remove('show'));
})();

// ── SEARCH INDEX ──────────────────────────────────────────────────
// Each entry: { title, url (root-relative), section, snippet, body }
// body is a space-separated bag of keywords/phrases searched at query time.
const SEARCH_INDEX = [
  {
    title: 'Home',
    url: 'index.html',
    section: 'Home',
    snippet: 'Welcome to Lake Julia — a 404-acre freshwater lake in Oneida & Forest Counties, Wisconsin.',
    body: 'lake julia welcome 404 acres 45 feet deep 6.4 miles shoreline 49 properties 1910 piney woods cabin wisconsin oneida forest county association history hero weather stats home point house chicago northwestern railroad 2004 501c3 nonprofit cbcw clean boats clean waters eurasian water milfoil virgin lake ewm boat inspection annual meeting fourth july tlwa three lakes waterfront association 1912 1930s civilian conservation corps memorial day labor day quarterly zoom'
  },
  {
    title: 'Community — Overview',
    url: 'community/index.html',
    section: 'Community',
    snippet: 'Resident directory, email list, annual meeting, governance, and how to support the Association.',
    body: 'community overview residents directory email list annual meeting governance donate support board association members lakejuliapeople google group 200 facebook house map numbered properties 49 shoreline century neighbors restricted materials'
  },
  {
    title: 'About the Association',
    url: 'community/about.html',
    section: 'Community',
    snippet: 'Incorporated in 2004 as a Wisconsin Non-Stock Corporation, governed by a twelve-person Board of Directors.',
    body: 'about association incorporated 2004 wisconsin non-stock corporation board of directors twelve person 501c3 nonprofit bylaws governance zoom meetings memorial day labor day officers president treasurer secretary tj drought thomas drought attorney cj kraft gail lewis chuck munkwitz preston pitz isabel ullrich sally wahl dave evans jay franke scott schlueter technology officer advisor two-thirds majority vote'
  },
  {
    title: 'Annual Meeting',
    url: 'community/annual-meeting.html',
    section: 'Community',
    snippet: 'The 2026 Annual Meeting is July 26th at Rick and Kathy Mayer\'s cabin (#21).',
    body: 'annual meeting fourth of july july 4th meeting agenda election vote minutes board elections quorum members attendance 2026 july 26 sunday rick kathy mayer cabin 21 9am 9 00 board meeting 10am 10 00 lake meeting all residents boat parade directors picnic lakeside'
  },
  {
    title: 'Resident Directory',
    url: 'community/directory.html',
    section: 'Community',
    snippet: 'Lake Julia property owner and resident contact directory (restricted to registered residents).',
    body: 'directory resident directory property owners lake residents contact information phone address email restricted member login lakejuliapeople google group 49 properties'
  },
  {
    title: 'Community Email List',
    url: 'community/email-list.html',
    section: 'Community',
    snippet: 'Join the Lake Julia community email list to stay informed about lake news and events.',
    body: 'email list community email newsletter subscribe join sign up mailing list notifications updates announcements resident registration lakejuliapeople google group 200 residents gmail youtube google maps google drive scottoschlueter jrfranke72 restricted content'
  },
  {
    title: 'Donate',
    url: 'community/donate.html',
    section: 'Community',
    snippet: 'Support the Lake Julia Association — a 501(c)(3) nonprofit. Donations fund CBCW and lake stewardship.',
    body: 'donate donation 501c3 charitable cbcw clean boats clean waters support contribution tax deductible fund financial stewardship give zelle venmo paypal check sally wahl sallywahl@me.com @sally-wahl fox point 53217 $300 300 per family eurasian water milfoil 13000 annual 4000 state 9000 residents lakejuliaassn'
  },
  {
    title: 'Lake & Environment — Overview',
    url: 'environment/index.html',
    section: 'Lake & Environment',
    snippet: 'Protecting Lake Julia\'s water quality, ecology, and natural character for generations to come.',
    body: 'environment lake overview water quality ecology conservation natural character protection stewardship environmental health eurasian water milfoil virgin lake threat aquatic invasives cbcw clean boats clean waters boats boating rules flora fauna onterra 2013 2025 study excellent water quality donations watershed wetlands forest'
  },
  {
    title: 'Aquatic Invasive Species',
    url: 'environment/aquatic-invasives.html',
    section: 'Lake & Environment',
    snippet: 'Eurasian Water Milfoil (EWM) is an active threat. No invasives found in Lake Julia in either the 2013 or 2025 Onterra surveys.',
    body: 'aquatic invasives ewm eurasian water milfoil invasive species boat inspection virgin lake weed milfoil zebra mussel spiny water flea curly leaf pondweed potamogeton crispus turions purple loosestrife prevention threat property values onterra llc 2010 2013 2025 study no invasives found julia creek ecosystem native plants three lakes eagle river minnesota aquatic invasive species research center maisrc university property values identification northern watermilfoil leaflets whorls native vs invasive comparison diagram'
  },
  {
    title: 'Clean Boats, Clean Waters',
    url: 'environment/cbcw.html',
    section: 'Lake & Environment',
    snippet: 'Our community-funded boat inspection program at the Lake Julia public landing, running Memorial Day through Labor Day.',
    body: 'cbcw clean boats clean waters boat inspection landing monitor volunteer cj kraft memorial day labor day 2026 paid monitors part time state grant uw extension stevens point 13000 annual cost 4000 state grant 9000 residents donations fundraising ewm eurasian water milfoil prevention orientation video youtube t-shirt training inspect remove drain never move boater core message watercraft inspection'
  },
  {
    title: 'Boats & Boating Rules',
    url: 'environment/boating-rules.html',
    section: 'Lake & Environment',
    snippet: 'Community boating standards: wake policy, no-wake zones, boat launch rules, and DNR regulations.',
    body: 'boating rules wake boat no-wake zone boat launch boat landing speed limit wakes watercraft jet ski kayak canoe fishing wake policy dnr regulations launch hours quiet hours safety courtesy wave runners january 2021 board letter wisconsin dnr docks swimmers 30 years community agreement university minnesota 2022 study 500 feet shorelines waves dissipate november 2023 legislation wisconsin wake surf boats fond du lac'
  },
  {
    title: 'Flora & Fauna',
    url: 'environment/flora-fauna.html',
    section: 'Lake & Environment',
    snippet: 'Wildlife, plants, birds, and fish found at and around Lake Julia.',
    body: 'flora fauna plants animals birds wildlife loons eagles osprey herons waterfowl fish walleye bass panfish bluegill perch pike muskie deer bear vegetation native plants shoreline habitat ticks lyme disease cdc bullseye rash fever fatigue joint pain beavers water levels drainage thunder lake otters north american river otters diurnal nocturnal playful fishing dnr licenses northern hardwoods conifers civilian conservation corps 1930s forest ecology mycorrhizal networks forest county association lakes fcal oneida county land water conservation lwcd shoreline erosion fertilizers pesticides shoreland zoning'
  },
  {
    title: 'I-LIDS Lake Monitoring',
    url: 'environment/ilids.html',
    section: 'Lake & Environment',
    snippet: 'A solar-powered camera and audio system at the boat landing that automatically reminds boaters to Clean, Drain, and Dry.',
    body: 'ilids i-lids internet landing installed device sensor lake shield solar powered camera audio boat landing motion detection clean drain dry ais aquatic invasive species monitoring 24 hours around the clock video recording boater reminder inspection weeds bait cbcw complement extend coverage off-hours mid-april october november winter storage dismantled board voted install'
  },
  {
    title: 'Recycling & Waste Disposal',
    url: 'environment/recycling.html',
    section: 'Lake & Environment',
    snippet: 'Where to take garbage, recycling, hazardous waste, and bulky items. Options in Three Lakes, Hiles, Eagle River, and Rhinelander.',
    body: 'recycling waste disposal trash garbage transfer station three lakes hiles rhinelander eagle river drop-off hazardous waste household hazardous waste cardboard paper glass plastics cans furniture mattress appliances electronics tires demo debris demolition scrap metal batteries brush yard waste stumps shingles fluorescent bulbs propane oil antifreeze paint solvents pesticides mercury aerosols freon republic services jack frost town of lincoln shell station convenience trailer oneida county solid waste vilas county highway g landfill habitat restore northwoods reuse building materials coupons permit dumping permit babcock babcock road north end south end camera surveillance'
  },
  {
    title: 'History — Overview',
    url: 'history/index.html',
    section: 'History',
    snippet: 'Over a century of life on Lake Julia — the families, events, and landscapes that shaped this place.',
    body: 'history overview timeline 1910 1912 1930s 2004 century heritage piney woods point house railroad chicago northwestern ccc civilian conservation corps association incorporated 1956 tornado april boat parade pandemic 2020 2022 centennial tributes minocqua manitowish waters plow pine pioneer three lakes historical society 49 properties oneida forest counties 6.4 shoreline generations'
  },
  {
    title: 'Historical Archives',
    url: 'history/archives.html',
    section: 'History',
    snippet: 'Historical documents, photographs, and records from over a century of life on Lake Julia.',
    body: 'archives historical documents photos photographs historical records scrapbook memorabilia old pictures vintage documents letters newspaper clippings pre-1930 settlement piney woods 1910 point house 1912 chicago northwestern railroad ccc 1930s 1956 tornado april wisconsin 2020 boat parade pandemic norway club thunder lake logging railroads 1800s 1900s research documentation wanted'
  },
  {
    title: 'Civilian Conservation Corps',
    url: 'history/ccc.html',
    section: 'History',
    snippet: 'In the 1930s, the Civilian Conservation Corps reforested and reshaped the landscape surrounding Lake Julia.',
    body: 'ccc civilian conservation corps 1930s new deal reforestation conservation corps camp work great depression federal program forestry roads bridges improvements franklin roosevelt 1933 1941 dollar day dollar boys musical bill jamerson minocqua highway 70 sports complex lakeland genealogy society camp mercer interpretive trail manitowish river rivers edge lodge wisconsin historical society rhinelander pioneer park fond du lac historic galloway house 22-25 monthly wisconsin 92000 young men 46 camps 265 million trees 483 bridges 4000 miles telephone lines 4300 miles roads trails 500 million fish stocked chequamegon nicolet national forests june 2022'
  },
  {
    title: 'In Memoriam',
    url: 'history/in-memoriam.html',
    section: 'History',
    snippet: 'Remembering Lake Julia community members who have passed away.',
    body: 'in memoriam memorial tribute passed away deceased memory remembrance obituary community members families beloved sue sullivan jacobus deborah rawson holz jeanie belle snell elizabeth bette drought donald koten thomas schlueter phyllis kurtz erich pitz thomas j drought fred fritz mayer nancy evans victor seftar donald kurtz nathan harold nate wauda marion elizabeth mott wauda edward zager john puelicher gertrude puelicher house 44 30 34 5 10 21 12 23 16 2 19 47 42 15 2025 2024 2021 2020 2019 2018 2016 2013 2008 2006 2001 1999 1993'
  },
  {
    title: 'Property Histories',
    url: 'history/properties.html',
    section: 'History',
    snippet: 'The history of individual properties and cabins on Lake Julia — original owners and how they changed hands.',
    body: 'property histories cabins property owners original owners lot history property history deeds parcels shoreline lots camp cabin cottage family names bradford lane harmony lane julia creek road sheltered valley hillside drive woodbury lake road puelicher lane scott lake road 49 parcels thunder lake lumber company 1859 harry gray smith ernest bradford 1916 1927 1949 koten point 1953 ups-n-downs 1995 mayer evans schlueter munkwitz house numbers acquisition depression-era'
  },
  {
    title: 'Resources — Overview',
    url: 'resources/index.html',
    section: 'Resources',
    snippet: 'Maps, GIS viewer, association documents, local attractions, and helpful external links.',
    body: 'resources overview maps gis documents links attractions helpful external tools references bathymetric 49 properties house map depth contours onterra lake study oneida forest county parcel'
  },
  {
    title: 'Maps & GIS',
    url: 'resources/maps.html',
    section: 'Resources',
    snippet: 'Lake Julia lake maps, bathymetric depth chart, neighbor map, and interactive GIS viewer.',
    body: 'maps gis bathymetric map lake map depth map interactive map gis viewer neighbors map boat launch shoreline contours depth chart topographic plat county parcels house map 49 properties numbered color-coded roads 18 24 pdf 2025 1975 survey hazard shallow rock beds leaflet parcel boundaries hydrology elevation slope satellite imagery wisconsin dnr swdv surface water data viewer wbic 1614300 fisheries wetlands floodplains dams construction permits oneida county land records parcel viewer snowmobile trails forest county east half landnav google maps'
  },
  {
    title: 'LJA Interactive Map',
    url: 'gis/gis.html',
    section: 'Resources',
    snippet: 'Self-hosted Leaflet map with property markers, lake hydrology, parcels, hillshade, and resident search.',
    body: 'gis interactive map leaflet property map properties cabins markers color-coded roads lake julia hydrology flowlines parcels sub-watersheds hillshade basemap satellite topo resident search attribute table drawing tools layer list layer control interactive viewer self-hosted open source'
  },
  {
    title: 'Association Documents',
    url: 'resources/documents.html',
    section: 'Resources',
    snippet: 'Bylaws, meeting minutes, financial reports, and other official association documents.',
    body: 'documents bylaws meeting minutes financial reports pdf association documents board minutes annual report forms policies procedures official records onterra lake study 2010-13 2025 follow-up study community surveys memorabilia 2004 articles incorporation thomas drought governance nonprofit 501c3 final report october 2013 maps appendices stakeholder survey november 2011 results july 2013 onterra proposal june 2010 2022 communications survey june 2022 photos clippings keepsakes scrapbook newsletters november 2026 may 2026 november 2025 may 2025 november 2024 may 2023 edition 01 02 03 04 05 06 tommy drought isabel ullrich gail lewis'
  },
  {
    title: 'Helpful Links',
    url: 'resources/links.html',
    section: 'Resources',
    snippet: 'External links to Wisconsin DNR, TLWA, Oneida County, Forest County, and other local resources.',
    body: 'links helpful links external links wisconsin dnr department of natural resources tlwa oneida county forest county local resources lake data water quality weather noaa weather station wbic 1614300 julia lake cbcw uw extension lakes stevens point fcal forest county association lakes oclwc oneida county land water conservation shoreline erosion solid waste recycling boating regulations fishing licenses chequamegon-nicolet national forest hiking invasive species identification shoreland zoning cdc lyme disease prevention symptoms treatment'
  },
  {
    title: 'Local Attractions',
    url: 'resources/attractions.html',
    section: 'Resources',
    snippet: 'Nearby restaurants, shops, activities, and points of interest around the Lake Julia area.',
    body: 'attractions local attractions restaurants dining three lakes eagle river rhinelander shopping activities recreation hiking fishing snowmobile trails golf bowling ice fishing antiques tourism chequamegon-nicolet national forest alltrails hidden lakes trail nicolet north trail luna-white deer lake three eagle trail cycling biking cross-country skiing vilas county petroleum museum northernaire resort aqua devils beach big stone sunset grill three lakes information bureau usfs mountain biking'
  },
  {
    title: 'Site Map',
    url: 'resources/sitemap.html',
    section: 'Resources',
    snippet: 'A complete guide to every page on the site, organized by section.',
    body: 'site map sitemap navigation index every page directory find lost looking for content where is page list diagram'
  },
];

// ── BASE PATH DETECTION ───────────────────────────────────────────
// Pages live either at the root (index.html) or one level deep
// (e.g. /community/index.html). We detect which case we're in so
// that all links in the injected header/footer use correct paths.
// _atRoot = true  → use paths like "css/style.css"
// _atRoot = false → use paths like "../css/style.css"
const _atRoot = !window.location.pathname.match(/\/(community|environment|history|resources)\//);
const _base = _atRoot ? '' : '../';

// ── SITE NAVIGATION DEFINITION ───────────────────────────────────
// The five top-level sections of the site.
// href values use _base so they resolve correctly from any depth.
const SITE_NAV = [
  { label: 'Home',                   href: _base + 'index.html' },
  { label: 'Community',              href: _base + 'community/index.html' },
  { label: 'Lake &amp; Environment', href: _base + 'environment/index.html' },
  { label: 'History',                href: _base + 'history/index.html' },
  { label: 'Resources',              href: _base + 'resources/index.html' },
];

// ── buildHeader(activePage) ───────────────────────────────────────
// Generates the full <header> HTML string.
// activePage is read from <body data-page="..."> on each page
// (e.g. "community", "history") and matched against nav labels
// to add class="active" on the correct link.
function buildHeader(activePage) {
  // Desktop nav links (rendered inside the sticky header bar)
  const navLinks = SITE_NAV.map(n =>
    `<a href="${n.href}"${n.label.replace('&amp;','&').toLowerCase().includes(activePage.toLowerCase()) ? ' class="active"' : ''}>${n.label}</a>`
  ).join('');

  // Mobile nav links (rendered inside the collapsible dropdown)
  const mobileLinks = SITE_NAV.map(n =>
    `<a href="${n.href}"${n.label.replace('&amp;','&').toLowerCase().includes(activePage.toLowerCase()) ? ' class="active"' : ''}>${n.label}</a>`
  ).join('');

  // The header markup:
  //   .header-inner: flex row with logo + desktop nav + search button + hamburger button
  //   .mobile-nav:   hidden by default; expanded by the hamburger toggle below
  //   The SVG logo-wave is a simple two-path wave illustration
  return `
<header>
  <div class="header-inner">
    <a class="site-logo" href="${_base}index.html">
      <img class="logo-loon-img" src="${_base}images/loon.svg" alt="">
      Lake Julia Association
    </a>
    <nav>${navLinks}</nav>
    <!-- Search button: magnifying glass, opens the search overlay -->
    <button class="search-toggle" aria-label="Search site" id="search-open-btn">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
        <circle cx="10.5" cy="10.5" r="7"/>
        <line x1="21" y1="21" x2="15.8" y2="15.8"/>
      </svg>
    </button>
    <!-- Hamburger button: visible only on mobile (CSS hides desktop nav at ≤768px) -->
    <button class="nav-toggle" aria-label="Open navigation" aria-expanded="false">
      <span></span><span></span><span></span>
    </button>
  </div>
  <!-- Mobile dropdown nav: max-height animates from 0 to 400px when .open is toggled -->
  <div class="mobile-nav" aria-hidden="true">
    ${mobileLinks}
  </div>
</header>
<!-- Search overlay: hidden until .open is added by JS -->
<div id="search-overlay" role="dialog" aria-modal="true" aria-label="Site search">
  <div class="search-box">
    <div class="search-input-row">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
        <circle cx="10.5" cy="10.5" r="7"/>
        <line x1="21" y1="21" x2="15.8" y2="15.8"/>
      </svg>
      <input id="search-input" type="search" placeholder="Search Lake Julia…" autocomplete="off" spellcheck="false">
      <button id="search-close" aria-label="Close search">&#x2715;</button>
    </div>
    <div id="search-results" role="listbox">
      <div class="search-hint">Type to search pages across the whole site.</div>
    </div>
  </div>
</div>`;
}

// ── buildFooter() ─────────────────────────────────────────────────
// Generates the full <footer> HTML string.
// Includes: branding/contact blurb, site navigation column,
// and external links column (DNR, TLWA, Facebook).
function buildFooter() {
  return `
<footer>
  <div class="footer-inner">
    <!-- Branding and contact info -->
    <div style="max-width: 320px;">
      <div class="footer-brand">Lake Julia Association, Inc.</div>
      <div class="footer-sub">
        Oneida &amp; Forest Counties, Wisconsin<br>
        <a href="mailto:scottoschlueter@gmail.com?cc=jrfranke72@gmail.com">Contact Administrator</a><br>
        <span style="font-size:0.75rem; opacity:0.65; font-style:italic;">Content reflects the board's best current knowledge and is updated as needed, not on a fixed schedule. Please <a href="mailto:scottoschlueter@gmail.com?cc=jrfranke72@gmail.com&subject=LJA%20Website%20Feedback" style="color:inherit;">contact the site administrator</a> if you notice an error or inconsistency.</span><br>
        <span style="font-size:0.75rem; opacity:0.65;">Site Last Updated: ${LAST_UPDATED}</span>
      </div>
    </div>
    <!-- Internal navigation column -->
    <div class="footer-col">
      <h4>Navigate</h4>
      <a href="${_base}community/index.html">Community</a>
      <a href="${_base}environment/index.html">Lake &amp; Environment</a>
      <a href="${_base}history/index.html">History</a>
      <a href="${_base}resources/maps.html">Resources</a>
      <a href="${_base}resources/sitemap.html">Site Map</a>
    </div>
    <!-- External links column -->
    <div class="footer-col">
      <h4>External</h4>
      <a href="https://apps.dnr.wi.gov/lakes/lakepages/LakeDetail.aspx?wbic=1614300" target="_blank">Wisconsin DNR - Julia Lake</a>
      <a href="http://tlwa.org" target="_blank">Three Lakes Waterfront Assn</a>
      <a href="https://www.oneidacountywi.gov/" target="_blank">Oneida County</a>
      <a href="https://co.forest.wi.gov/" target="_blank">Forest County</a>
      <a href="https://www.facebook.com/lakejulia" target="_blank">Facebook</a>
    </div>
  </div>
</footer>`;
}

// ── DOMContentLoaded: inject header/footer and wire up mobile nav ─
document.addEventListener('DOMContentLoaded', () => {
  // Read which section this page belongs to (set via data-page="..." on <body>)
  const activePage = document.body.dataset.page || '';

  // Grab the placeholder divs defined in each HTML page
  const headerEl = document.getElementById('site-header');
  const footerEl = document.getElementById('site-footer');

  // Replace each placeholder div with the fully built header/footer HTML
  if (headerEl) headerEl.outerHTML = buildHeader(activePage);
  if (footerEl) footerEl.outerHTML = buildFooter();

  // ── GATED LINK DECORATION ───────────────────────────────────────
  // Append a small lock icon to any link pointing to a gated page,
  // so members can see at a glance that it requires a password.
  const lockSvg = `<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:-1px;margin-left:0.35em;opacity:0.6" role="img" aria-label="Members only"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>`;
  document.querySelectorAll('a[href]').forEach(a => {
    if (a.dataset.ljaLocked) return;
    let path;
    try { path = new URL(a.href, window.location.origin).pathname; }
    catch (_) { return; }
    if (GATED_PATHS.some(p => path.endsWith(p))) {
      a.insertAdjacentHTML('beforeend', lockSvg);
      a.dataset.ljaLocked = 'true';
    }
  });

  // ── HAMBURGER MENU TOGGLE ─────────────────────────────────────
  // After header injection, select the newly created toggle elements
  const toggle = document.querySelector('.nav-toggle');
  const mobileNav = document.querySelector('.mobile-nav');

  if (toggle && mobileNav) {
    // Toggle the .open class on both elements when the button is clicked
    toggle.addEventListener('click', () => {
      const open = mobileNav.classList.toggle('open');
      toggle.classList.toggle('open', open);
      toggle.setAttribute('aria-expanded', open);           // accessibility
      mobileNav.setAttribute('aria-hidden', !open);         // accessibility
    });

    // Close the mobile nav when any nav link is tapped
    mobileNav.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        mobileNav.classList.remove('open');
        toggle.classList.remove('open');
        toggle.setAttribute('aria-expanded', false);
        mobileNav.setAttribute('aria-hidden', true);
      });
    });

    // Close the mobile nav when tapping anywhere outside the header
    document.addEventListener('click', (e) => {
      if (!e.target.closest('header')) {
        mobileNav.classList.remove('open');
        toggle.classList.remove('open');
        toggle.setAttribute('aria-expanded', false);
        mobileNav.setAttribute('aria-hidden', true);
      }
    });
  }

  // ── SITE SEARCH ───────────────────────────────────────────────────
  const overlay    = document.getElementById('search-overlay');
  const openBtn    = document.getElementById('search-open-btn');
  const closeBtn   = document.getElementById('search-close');
  const searchInput = document.getElementById('search-input');
  const resultsEl  = document.getElementById('search-results');

  if (!overlay || !openBtn || !closeBtn || !searchInput || !resultsEl) return;

  // Resolve a root-relative URL to an href that works from any page depth.
  // _atRoot is already defined at the top of this file.
  function resolveUrl(rootUrl) {
    return _base + rootUrl;
  }

  // Wrap matched query terms in <mark> tags within a text snippet.
  function highlight(text, terms) {
    let out = text;
    terms.forEach(term => {
      if (!term) return;
      const re = new RegExp('(' + term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'gi');
      out = out.replace(re, '<mark>$1</mark>');
    });
    return out;
  }

  // Run a search query and render results into #search-results.
  function runSearch(query) {
    const raw = query.trim();
    if (!raw) {
      resultsEl.innerHTML = '<div class="search-hint">Type to search pages across the whole site.</div>';
      return;
    }

    // Split into individual terms (filter empty strings)
    const terms = raw.toLowerCase().split(/\s+/).filter(Boolean);

    // Score each entry: count how many terms appear in title+section+body
    const scored = SEARCH_INDEX.map(entry => {
      const haystack = (entry.title + ' ' + entry.section + ' ' + entry.body).toLowerCase();
      let score = 0;
      terms.forEach(t => {
        if (entry.title.toLowerCase().includes(t)) score += 4;   // title match = highest weight
        else if (entry.section.toLowerCase().includes(t)) score += 2;
        else if (haystack.includes(t)) score += 1;
      });
      return { entry, score };
    });

    // Keep only entries that matched at least one term, sorted best-first
    const matches = scored
      .filter(s => s.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 10);  // cap at 10 results

    if (!matches.length) {
      resultsEl.innerHTML = '<div class="search-hint">No results found for "<strong>' +
        raw.replace(/</g,'&lt;') + '</strong>".</div>';
      return;
    }

    resultsEl.innerHTML = matches.map(({ entry }) => {
      const snippet = highlight(entry.snippet, terms);
      return `<a class="search-result" href="${resolveUrl(entry.url)}" role="option">
        <div class="search-result-section">${entry.section}</div>
        <div class="search-result-title">${highlight(entry.title, terms)}</div>
        <div class="search-result-snippet">${snippet}</div>
      </a>`;
    }).join('');
  }

  function openSearch() {
    overlay.classList.add('open');
    searchInput.value = '';
    resultsEl.innerHTML = '<div class="search-hint">Type to search pages across the whole site.</div>';
    // Delay focus slightly so the overlay transition doesn't swallow it
    setTimeout(() => searchInput.focus(), 50);
  }

  function closeSearch() {
    overlay.classList.remove('open');
    openBtn.focus();
  }

  openBtn.addEventListener('click', openSearch);
  closeBtn.addEventListener('click', closeSearch);

  // Live search as the user types
  searchInput.addEventListener('input', () => runSearch(searchInput.value));

  // Keyboard: Escape closes the overlay; Enter follows the first result
  searchInput.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { closeSearch(); return; }
    if (e.key === 'Enter') {
      const first = resultsEl.querySelector('.search-result');
      if (first) first.click();
    }
  });

  // Click outside the search-box panel (on the dark backdrop) closes it
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) closeSearch();
  });

  // Global keyboard shortcut: press "/" to open search (when not typing in an input)
  document.addEventListener('keydown', (e) => {
    if (e.key === '/' && !['INPUT','TEXTAREA','SELECT'].includes(document.activeElement.tagName)) {
      e.preventDefault();
      openSearch();
    }
  });
});  // end DOMContentLoaded
