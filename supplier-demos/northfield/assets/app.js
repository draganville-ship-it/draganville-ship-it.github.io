/* Northfield demo site — shared header, footer, search, quote list. */
(function () {
  const NF = window.NF, C = NF.company;
  const IMG = '../assets/img/';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const money = n => '$' + n.toLocaleString('en-CA', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const product = sku => NF.products.find(p => p.sku === sku);
  const part = sku => NF.parts.find(p => p.sku === sku);
  const cat = id => NF.categories.find(c => c.id === id);
  const qs = k => new URLSearchParams(location.search).get(k);

  /* ---------- pricing helpers ---------- */
  const tierFor = (p, q) => p.tiers.find(t => q >= t.min && (t.max === null || q <= t.max));
  const unitPrice = (p, q) => { const t = tierFor(p, q); if (!t || t.each === null) return null; return p.priceIsUnit ? t.each : t.each * p.unitQty; };
  const fromPrice = p => p.tiers[0].each;
  const totalStock = o => o.stock.reduce((a, b) => a + b, 0);
  const stockLabel = p => { const all = p.options.reduce((a, o) => a + totalStock(o), 0); const anyOut = p.options.some(o => totalStock(o) === 0); return all === 0 ? ['out', 'Back-ordered'] : anyOut ? ['low', 'In stock · some options back-ordered'] : ['in', 'In stock']; };
  const priceLabel = p => p.priceIsUnit ? `<b>${money(fromPrice(p))}</b> <span class="pk">/ ${p.unit} (${p.unitQty} ${p.unitWord})</span>` : `<b>${money(fromPrice(p))}</b> <span class="pk">/ ${p.priceUnit} · ${p.unit} of ${p.unitQty}</span>`;

  /* ---------- quote store ---------- */
  const KEY = 'nf-demo-quote-v1';
  const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { return []; } };
  const save = q => { try { localStorage.setItem(KEY, JSON.stringify(q)); } catch (e) {} renderCount(); renderDrawer(); document.dispatchEvent(new CustomEvent('quotechange')); };
  const Quote = {
    all: load,
    add(line) {
      const q = load(); const id = line.type === 'part' ? line.sku : line.sku + '-' + line.opt;
      const ex = q.find(l => l.id === id);
      if (ex) ex.qty += line.qty; else q.push(Object.assign({ id, note: '' }, line));
      save(q);
    },
    set(id, qty) { const q = load(); const l = q.find(x => x.id === id); if (l) { l.qty = Math.max(1, Math.min(9999, qty | 0)); save(q); } },
    note(id, note) { const q = load(); const l = q.find(x => x.id === id); if (l) { l.note = note; localStorage.setItem(KEY, JSON.stringify(q)); } },
    remove(id) { save(load().filter(l => l.id !== id)); },
    clear() { save([]); },
    describe(l) {
      if (l.type === 'part') { const pt = part(l.sku); return { title: pt.name, code: pt.sku, unit: pt.pack.toLowerCase(), qtyWord: 'unit', img: null, price: pt.price, ext: pt.price * l.qty, href: null }; }
      const p = product(l.sku); const o = p.options.find(x => x.key === l.opt) || p.options[0];
      const up = unitPrice(p, l.qty);
      return { title: p.short + (p.options.length > 1 ? ', ' + o.name : ''), code: p.sku + '-' + o.key, unit: `${p.unit} of ${p.unitQty} ${p.unitWord}`, qtyWord: p.unit, img: p.images[0].f, price: up, ext: up === null ? null : up * l.qty, href: 'product.html?p=' + p.sku, opt: o, p };
    },
    totals() { let sum = 0, tbd = false; load().forEach(l => { const d = Quote.describe(l); if (d.ext === null) tbd = true; else sum += d.ext; }); return { sum, tbd, count: load().length }; }
  };

  /* ---------- header / footer ---------- */
  const logo = (dark) => `<span class="logo-mark"${dark ? ' style="background:#fff"' : ''}><svg width="22" height="22" viewBox="0 0 32 32" aria-hidden="true"><path d="M7 26V6h4l10 14.6V6h4v20h-3.9L11 11.3V26z" fill="${dark ? '#14284b' : '#fff'}"/></svg></span><span class="logo-text"><b${dark ? ' style="color:#fff"' : ''}>NORTHFIELD</b><span${dark ? ' style="color:#9fb0cc"' : ''}>SAFETY SUPPLY</span></span>`;

  function header(active) {
    const el = document.getElementById('site-header'); if (!el) return;
    el.innerHTML = `
<div class="util"><div class="wrap">
  <span class="promo">Free freight on orders over $750 within Canada (excl. territories)</span>
  <div class="util-r"><span class="hours">Customer service ${C.hours}</span><a href="tel:${C.tel}">${C.phone}</a><span class="sep"></span><a href="catalog/Northfield-Safety-Supply-Catalog-2027.pdf" target="_blank" rel="noopener" class="dl">Download catalog (PDF)</a><span class="sep s2"></span><a href="shipping.html" class="ship">Shipping &amp; returns</a><a href="contact.html">Contact</a></div>
</div></div>
<header class="main"><div class="wrap hdr">
  <a class="logo" href="index.html" aria-label="Northfield Safety Supply home">${logo(false)}</a>
  <form class="search" role="search" action="search.html" autocomplete="off">
    <input type="search" name="q" id="q" placeholder="Search by product, item # or standard" aria-label="Search products" value="${esc(qs('q') || '')}">
    <button type="submit">Search</button>
    <div class="suggest" id="suggest" role="listbox"></div>
  </form>
  <div class="hdr-actions">
    <a class="hdr-link" href="contact.html">Talk to sales<b>${C.phone}</b></a>
    <button class="quote-btn" id="openQuote" aria-label="Open quote list">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#14284b" stroke-width="1.8" aria-hidden="true"><path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5M10 13h6M10 17h6"/></svg>
      <span class="lbl" style="font-weight:600;font-size:13.5px">Quote</span>
      <span class="quote-count zero" id="qCount">0</span>
    </button>
  </div>
</div></header>
<nav class="cats" aria-label="Product categories"><div class="wrap">
  <ul>${NF.categories.map(c => `<li><a href="category.html?c=${c.id}" class="${active === c.id ? 'on' : ''}">${c.name}</a></li>`).join('')}</ul>
  <ul class="sec"><li><a href="about.html" class="${active === 'about' ? 'on' : ''}">About us</a></li><li><a href="quote.html" class="${active === 'quote' ? 'on' : ''}">Request a quote</a></li></ul>
</div></nav>`;
    initSearch();
    $('#openQuote').addEventListener('click', openDrawer);
  }

  function footer() {
    const el = document.getElementById('site-footer'); if (!el) return;
    el.innerHTML = `
<footer><div class="wrap ft-top">
  <div><a class="logo" href="index.html" style="color:#fff">${logo(true)}</a>
    <p style="margin:16px 0 4px">${C.address.join('<br>')}</p><p style="margin:0">${C.phone} · ${C.hours}</p></div>
  <div><h4>Products</h4><ul>${NF.categories.map(c => `<li><a href="category.html?c=${c.id}">${c.name}</a></li>`).join('')}<li><a href="search.html?q=">All products</a></li><li><a href="catalog/Northfield-Safety-Supply-Catalog-2027.pdf" target="_blank" rel="noopener">2027 catalog (PDF)</a></li></ul></div>
  <div><h4>Ordering</h4><ul><li><a href="quote.html">Request a quote</a></li><li><a href="shipping.html">Shipping &amp; freight</a></li><li><a href="shipping.html#returns">Returns</a></li><li><a href="contact.html?topic=account">Open a credit account</a></li></ul></div>
  <div><h4>Company</h4><ul><li><a href="about.html">About Northfield</a></li><li><a href="about.html#locations">Locations</a></li><li><a href="contact.html">Contact</a></li><li><a href="privacy.html">Privacy</a></li></ul></div>
</div>
<div class="wrap ft-bot"><span>© 2026 ${C.legal} · Prices in CAD and subject to change.</span><span>Demonstration site — Northfield Safety Supply is a fictional company. Photography: Freepik.</span></div></footer>

<div class="scrim" id="scrim"></div>
<aside class="drawer" id="drawer" aria-label="Quote list" aria-hidden="true">
  <div class="dr-hd"><h3>Quote list (<span id="drCount">0</span>)</h3><button id="closeQuote" aria-label="Close">×</button></div>
  <div class="dr-bd" id="drBody"></div>
  <div class="dr-ft"><div class="sum"><span>Estimated subtotal</span><b id="drTotal">$0.00</b></div>
    <p>No payment is taken. Our inside sales team confirms pricing, stock and freight within one business day.</p>
    <a class="btn btn-primary" href="quote.html" id="drGo">Review &amp; request quote</a></div>
</aside>
<div class="toast" id="toast" role="status" aria-live="polite"></div>`;
    $('#closeQuote').addEventListener('click', closeDrawer);
    $('#scrim').addEventListener('click', closeDrawer);
    document.addEventListener('keydown', e => { if (e.key === 'Escape') closeDrawer(); });
  }

  /* ---------- drawer ---------- */
  function thumb(d) { return d.img ? `<span class="th tile"><img src="${IMG + d.img}" alt=""></span>` : `<span class="th"><span class="ph-part">PART</span></span>`; }
  function renderDrawer() {
    const body = $('#drBody'); if (!body) return;
    const q = load();
    $('#drCount').textContent = q.length;
    body.innerHTML = q.length ? q.map(l => { const d = Quote.describe(l); return `<div class="dr-line">${thumb(d)}<div>${d.href ? `<a class="t" href="${d.href}">${esc(d.title)}</a>` : `<span class="t">${esc(d.title)}</span>`}<div class="s">${d.code} · ${d.unit}</div></div><div class="q">${l.qty} ${d.qtyWord}${l.qty > 1 ? (d.qtyWord === 'box' ? 'es' : 's') : ''}<div class="s">${d.ext === null ? 'Volume quote' : money(d.ext)}</div><button data-rm="${l.id}">Remove</button></div></div>`; }).join('') : '<div class="dr-empty">Your quote list is empty.<br><a href="category.html?c=head">Browse products</a></div>';
    $$('[data-rm]', body).forEach(b => b.addEventListener('click', () => Quote.remove(b.dataset.rm)));
    const t = Quote.totals();
    $('#drTotal').textContent = money(t.sum) + (t.tbd ? ' + volume items' : '');
    $('#drGo').style.display = q.length ? '' : 'none';
  }
  function renderCount() { const c = $('#qCount'); if (!c) return; const n = load().length; c.textContent = n; c.classList.toggle('zero', !n); }
  function openDrawer() { renderDrawer(); $('#drawer').classList.add('on'); $('#drawer').setAttribute('aria-hidden', 'false'); $('#scrim').classList.add('on'); }
  function closeDrawer() { const d = $('#drawer'); if (!d) return; d.classList.remove('on'); d.setAttribute('aria-hidden', 'true'); $('#scrim').classList.remove('on'); }

  function toast(msg) { const t = $('#toast'); if (!t) return; t.textContent = msg; t.classList.add('on'); clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('on'), 2600); }

  /* ---------- search ---------- */
  function haystack(p) {
    const c = cat(p.cat);
    return [p.sku, p.name, p.mfr, p.series, c.name, p.badges.join(' '), p.options.map(o => o.name + ' ' + p.sku + '-' + o.key).join(' '), p.features.join(' '), p.applications, p.specs.map(g => g[1].map(r => r.join(' ')).join(' ')).join(' ')].join(' ').toLowerCase();
  }
  function search(q) {
    const terms = q.toLowerCase().trim().split(/\s+/).filter(Boolean);
    if (!terms.length) return { products: NF.products.slice(), parts: NF.parts.slice() };
    const score = (h, title) => { let s = 0; for (const t of terms) { if (!h.includes(t)) return 0; s += title.includes(t) ? 3 : 1; } return s; };
    const products = NF.products.map(p => [p, score(haystack(p), (p.name + ' ' + p.sku).toLowerCase())]).filter(x => x[1]).sort((a, b) => b[1] - a[1]).map(x => x[0]);
    const parts = NF.parts.map(p => [p, score((p.sku + ' ' + p.name + ' ' + p.pack).toLowerCase(), (p.name + ' ' + p.sku).toLowerCase())]).filter(x => x[1]).sort((a, b) => b[1] - a[1]).map(x => x[0]);
    return { products, parts };
  }
  function initSearch() {
    const input = $('#q'), box = $('#suggest'); let hi = -1;
    const show = () => {
      const v = input.value.trim(); if (v.length < 2) { box.classList.remove('on'); return; }
      const r = search(v); const items = [...r.products.slice(0, 5).map(p => `<a href="product.html?p=${p.sku}"><img src="${IMG + p.images[0].f}" alt=""><span>${esc(p.short)}<br><small>${p.sku}</small></span><small>${cat(p.cat).name}</small></a>`), ...r.parts.slice(0, 3).map(p => `<a href="search.html?q=${encodeURIComponent(p.sku)}"><span class="ph">PART</span><span>${esc(p.name)}<br><small>${p.sku}</small></span><small>${money(p.price)}</small></a>`)];
      box.innerHTML = items.length ? items.join('') + `<a class="all" href="search.html?q=${encodeURIComponent(v)}">See all results for “${esc(v)}”</a>` : `<a class="all" href="search.html?q=${encodeURIComponent(v)}">No quick matches — search all for “${esc(v)}”</a>`;
      box.classList.add('on'); hi = -1;
    };
    input.addEventListener('input', show);
    input.addEventListener('focus', show);
    input.addEventListener('keydown', e => {
      const links = $$('a', box); if (!box.classList.contains('on') || !links.length) return;
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); hi = (hi + (e.key === 'ArrowDown' ? 1 : -1) + links.length) % links.length; links.forEach((a, i) => a.classList.toggle('hi', i === hi)); }
      if (e.key === 'Enter' && hi >= 0) { e.preventDefault(); location.href = links[hi].href; }
      if (e.key === 'Escape') box.classList.remove('on');
    });
    document.addEventListener('click', e => { if (!e.target.closest('.search')) box.classList.remove('on'); });
  }

  /* ---------- card ---------- */
  function card(p, opts = {}) {
    const [cls, txt] = stockLabel(p);
    const dots = p.options.filter(o => o.hex).length > 1 ? `<div class="dots">${p.options.map(o => `<i style="background:${o.hex}" title="${o.name}"></i>`).join('')}</div>` : `<div class="meta">${p.optLabel}: ${p.options.map(o => o.name).join(', ')}</div>`;
    return `<div class="card"><a class="im tile" href="product.html?p=${p.sku}"><img src="${IMG + p.images[0].f}" alt="${esc(p.short)}" loading="lazy"></a><div class="bd"><span class="sku">${p.sku}</span><a href="product.html?p=${p.sku}" class="nm">${esc(p.short)}</a>${dots}<span class="stk ${cls}"><span class="dot"></span>${txt}</span><div class="pr">${priceLabel(p)}</div></div>${opts.noAction ? '' : `<div class="act"><a class="mini" href="product.html?p=${p.sku}" style="display:flex;align-items:center;justify-content:center;text-decoration:none">Select options</a></div>`}</div>`;
  }

  function partRows(list) {
    return list.map(a => `<tr><td class="sku">${a.sku}</td><td>${esc(a.name)}</td><td class="hide-sm">${a.pack}</td><td class="num">${money(a.price)}</td><td class="num"><button class="mini" data-part="${a.sku}">Add to quote</button></td></tr>`).join('');
  }
  function bindPartButtons(root = document) {
    $$('[data-part]', root).forEach(b => b.addEventListener('click', () => { Quote.add({ type: 'part', sku: b.dataset.part, qty: 1 }); b.textContent = 'Added ✓'; b.classList.add('added'); toast(b.dataset.part + ' added to your quote list'); }));
  }

  window.Site = { NF, IMG, $, $$, esc, money, product, part, cat, qs, tierFor, unitPrice, totalStock, stockLabel, priceLabel, Quote, header, footer, openDrawer, closeDrawer, toast, search, card, partRows, bindPartButtons, renderCount };

  document.addEventListener('DOMContentLoaded', () => {
    header(document.body.dataset.active);
    footer();
    renderCount();
    renderDrawer();
  });
})();
