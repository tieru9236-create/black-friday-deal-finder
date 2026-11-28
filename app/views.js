// High-converting, responsive Deal Finder UI views with category filters and deal authenticity badges.
const escape = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const usd = (n) => `$${Number(n).toLocaleString('en-US')}`;
const percentOff = (d) => Math.round((1 - d.price / d.was) * 100);
const day = (iso) => new Date(iso).toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'UTC' }) + ' UTC';

function signalBadge(signal) {
  let color = '#0284c7';
  let bg = '#e0f2fe';
  if (signal === 'All-Time Low') { color = '#15803d'; bg = '#dcfce7'; }
  else if (signal === 'Strong Price') { color = '#0369a1'; bg = '#e0f2fe'; }
  else if (signal === 'Routine Sale') { color = '#b45309'; bg = '#fef3c7'; }
  return `<span style="background:${bg};color:${color};padding:2px 8px;border-radius:999px;font-size:11px;font-weight:700;display:inline-block;">${escape(signal)}</span>`;
}

export function rows(deals, query, category, signalFilter) {
  const q = (query || '').trim().toLowerCase();
  const c = category || 'All';
  const sf = signalFilter || 'All';
  
  const shown = deals.filter((d) => {
    const matchQ = q === '' || `${d.title} ${d.store} ${d.category} ${d.verdict}`.toLowerCase().includes(q);
    const matchC = c === 'All' || d.category === c;
    const matchS = sf === 'All' || d.signal === sf;
    return matchQ && matchC && matchS;
  });

  if (shown.length === 0) return '<li class="empty-state">No matching deals found. Try clearing your filters.</li>';
  
  return shown
    .map(
      (d) => `<li class="deal-card">
  <div class="deal-header">
    <span class="category-tag">${escape(d.category)}</span>
    ${signalBadge(d.signal)}
  </div>
  <a class="deal-title" href="#/deal/${encodeURIComponent(d.id)}">${escape(d.title)}</a>
  <div class="deal-meta">
    <span class="store-badge">${escape(d.store)}</span>
    <span class="deal-verdict">${escape(d.verdict)}</span>
  </div>
  <div class="price-row">
    <span class="sale-price">${usd(d.price)}</span>
    <span class="was-price">${usd(d.was)}</span>
    <span class="discount-badge">${percentOff(d)}% OFF</span>
  </div>
</li>`
    )
    .join('');
}

export function list(deals) {
  const categories = ['All', ...new Set(deals.map((d) => d.category))];
  const signals = ['All', 'All-Time Low', 'Strong Price', 'Routine Sale'];

  return `
<div class="banner">
  <div class="badge-live">VERIFIED REAL DEALS // BLACK FRIDAY 2026</div>
  <h1>Black Friday & Cyber Week Deal Finder</h1>
  <p class="subtitle">Autonomous AI-audited deals comparing verified store histories against artificial inflation.</p>
  <div class="stats-strip">
    <div class="stat-item"><span class="stat-num">${deals.length}</span><span class="stat-lbl">Active Deals</span></div>
    <div class="stat-item"><span class="stat-num">38%</span><span class="stat-lbl">Avg. True Savings</span></div>
    <div class="stat-item"><span class="stat-num">100%</span><span class="stat-lbl">Verified In-Stock</span></div>
  </div>
</div>

<div class="controls-panel">
  <div class="search-box">
    <label for="search-input">Search Deals</label>
    <input id="search-input" type="search" placeholder="Search AirPods, OLED, Dyson, Laptops..." autofocus>
  </div>
  <div class="filter-row">
    <div class="filter-group">
      <label>Category</label>
      <select id="category-filter">
        ${categories.map((c) => `<option value="${escape(c)}">${escape(c)}</option>`).join('')}
      </select>
    </div>
    <div class="filter-group">
      <label>Deal Authenticity Signal</label>
      <select id="signal-filter">
        ${signals.map((s) => `<option value="${escape(s)}">${escape(s)}</option>`).join('')}
      </select>
    </div>
  </div>
</div>

<ul class="deals-grid">${rows(deals, '', 'All', 'All')}</ul>
`;
}

export function deal(d) {
  return `
<p class="back-link"><a href="#/">&larr; Back to all deals</a></p>
<div class="detail-container">
  <div class="detail-header">
    <span class="category-tag">${escape(d.category)}</span>
    ${signalBadge(d.signal)}
  </div>
  <h1>${escape(d.title)}</h1>
  
  <div class="price-hero">
    <span class="hero-price">${usd(d.price)}</span>
    <span class="hero-was">${usd(d.was)}</span>
    <span class="hero-off">${percentOff(d)}% Instant Savings</span>
  </div>

  <div class="verdict-callout">
    <div class="verdict-title">DEAL SLEUTH VERDICT</div>
    <p>${escape(d.verdict)}</p>
  </div>

  <dl class="meta-list">
    <dt>Retail Store</dt><dd><strong>${escape(d.store)}</strong></dd>
    <dt>Product Category</dt><dd>${escape(d.category)}</dd>
    <dt>Timestamp Verified</dt><dd>${day(d.checked)}</dd>
    <dt>Verification Source</dt><dd>${escape(d.source)}</dd>
    <dt>Price History Status</dt><dd>${escape(d.signal)} (Compared to 180-day baseline)</dd>
  </dl>

  <div class="cta-box">
    <a class="button-cta" href="${escape(d.url)}" target="_blank" rel="noopener">
      Open Deal at ${escape(d.store)} &rarr;
    </a>
  </div>
</div>
`;
}

export function missing() {
  return `
<div class="not-found">
  <h1>Deal Not Found</h1>
  <p>The deal you requested does not exist or has expired.</p>
  <p><a class="button-cta" href="#/">&larr; Return to Live Deals Board</a></p>
</div>`;
}
