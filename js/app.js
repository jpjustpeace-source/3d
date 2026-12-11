/* GLOW 3D — shop */
{
  const D = window.GLOW_DATA;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const waNum = D.contact.whatsapp.replace(/\D/g, '');
  const wa = msg => `https://wa.me/${waNum}?text=${encodeURIComponent(msg)}`;
  const rupees = n => '₹' + Number(n).toLocaleString('en-IN');
  const priceHTML = p => (D.showPrices && p.price)
    ? `<span class="price">${esc(p.priceNote && !p.priceNote.startsWith('₹') ? 'From ' + rupees(p.price) : rupees(p.price))}</span>`
    : `<span class="price ask">Price on request</span>`;
  const enquiry = p => wa(`Hi GLOW 3D! I'm interested in the ${p.name}${p.code ? ' (' + p.code + ')' : ''}. Is it available?`);
  D.products.forEach((p, i) => p.id = i);

  /* ---------- text ---------- */
  $('#heroTitle').innerHTML = esc(D.brand.tagline).replace(/(\S+\.?)$/, '<em>$1</em>');
  $('#heroIntro').textContent = D.brand.intro;
  $('#lampCount').textContent = D.products.filter(p => p.category === 'lamps').length;
  $('#year').textContent = new Date().getFullYear();
  ['#navWa', '#heroWa', '#waFloat'].forEach(s => $(s).href = wa('Hi GLOW 3D! I would like to place an order.'));
  const c = D.contact;
  $('#contactCards').innerHTML = `
    <a href="${wa('Hi GLOW 3D!')}" target="_blank" rel="noopener"><small>WhatsApp</small><span>${esc(c.whatsapp)}</span></a>
    <a href="${esc(c.instagram)}" target="_blank" rel="noopener"><small>Instagram</small><span>${esc(c.instagramHandle)}</span></a>
    <a href="mailto:${esc(c.email)}"><small>Email</small><span>${esc(c.email)}</span></a>
    <div><small>Studio</small><span>${esc(c.city)}<br>${esc(c.delivery)}</span></div>`;

  /* ---------- hero pictures ---------- */
  const heroIds = ['AGLMP010', 'AGLMP002', 'AGLMP014'];
  const heroP = heroIds.map(code => D.products.find(p => p.code === code)).filter(Boolean);
  $('#heroPics').innerHTML = heroP.map(p => `<button data-id="${p.id}" aria-label="View ${esc(p.name)}"><img src="${esc(p.images[0])}" alt="${esc(p.name)} ${esc(p.type)}"><span>${esc(p.name)}</span></button>`).join('');
  $('#heroPics').addEventListener('click', e => { const b = e.target.closest('[data-id]'); if (b) openModal(+b.dataset.id); });

  /* ---------- tabs ---------- */
  const state = { cat: 'lamps', type: 'All', q: '' };
  const tabsEl = $('#tabs');
  D.categories.forEach(cat => {
    const n = D.products.filter(p => p.category === cat.id).length;
    tabsEl.insertAdjacentHTML('beforeend', `<button class="tab" role="tab" data-cat="${esc(cat.id)}" aria-selected="false">${esc(cat.label)}<span class="n">${n}</span></button>`);
  });
  function movePill() {
    const t = $(`.tab[data-cat="${state.cat}"]`), pill = $('#tabPill');
    if (!t) return;
    pill.style.left = t.offsetLeft + 'px'; pill.style.width = t.offsetWidth + 'px';
  }
  function select(cat, push = true) {
    if (!D.categories.some(x => x.id === cat)) cat = 'lamps';
    state.cat = cat; state.type = 'All';
    $$('.tab').forEach(t => t.setAttribute('aria-selected', t.dataset.cat === cat));
    movePill();
    const t = $(`.tab[data-cat="${cat}"]`);
    if (t) tabsEl.scrollTo({ left: t.offsetLeft - 40, behavior: 'smooth' });
    renderFilters(); render();
    if (push) history.replaceState(null, '', '#' + cat);
  }
  tabsEl.addEventListener('click', e => { const t = e.target.closest('.tab'); if (t) select(t.dataset.cat); });
  addEventListener('resize', movePill);
  document.fonts && document.fonts.ready.then(movePill);

  /* ---------- filters (lamp types) ---------- */
  function renderFilters() {
    const types = state.cat === 'lamps' ? D.lampTypes : [...new Set(D.products.filter(p => p.category === state.cat).map(p => p.type))];
    $('#filters').innerHTML = ['All', ...types].map(t => `<button class="chip ${t === state.type ? 'on' : ''}" data-t="${esc(t)}">${esc(t === 'All' ? 'All' : t)}</button>`).join('');
  }
  $('#filters').addEventListener('click', e => { const b = e.target.closest('.chip'); if (!b) return; state.type = b.dataset.t; renderFilters(); render(); });

  /* ---------- search ---------- */
  $('#search').addEventListener('input', e => { state.q = e.target.value.trim().toLowerCase(); render(); });

  /* ---------- grid ---------- */
  function render() {
    let list;
    if (state.q) {
      list = D.products.filter(p => [p.name, p.type, p.description, p.code, p.colors].join(' ').toLowerCase().includes(state.q));
    } else {
      list = D.products.filter(p => p.category === state.cat && (state.type === 'All' || p.type === state.type));
    }
    $('#filters').style.visibility = state.q ? 'hidden' : '';
    $('#empty').hidden = list.length > 0;
    $('#grid').innerHTML = list.map((p, i) => `
      <article class="card" style="animation-delay:${Math.min(i, 12) * 40}ms">
        <button class="card-img" data-id="${p.id}" aria-label="View ${esc(p.name)}">
          <img src="${esc(p.images[0])}" alt="${esc(p.name)}" loading="lazy">
          ${p.code ? `<span class="code">${esc(p.code)}</span>` : ''}
        </button>
        <div class="card-body">
          <span class="type">${esc(p.type)}${p.size ? ' · ' + esc(p.size) : ''}</span>
          <h3>${esc(p.name)}</h3>
          <div class="card-foot">${priceHTML(p)}
            <a class="enq" href="${enquiry(p)}" target="_blank" rel="noopener">Enquire</a></div>
        </div>
      </article>`).join('');
  }
  $('#grid').addEventListener('click', e => { const b = e.target.closest('.card-img'); if (b) openModal(+b.dataset.id); });

  /* ---------- modal ---------- */
  const modal = $('#modal');
  let lastFocus;
  function openModal(id) {
    const p = D.products[id]; if (!p) return;
    lastFocus = document.activeElement;
    $('#mType').textContent = p.type;
    $('#mName').textContent = p.name;
    $('#mDesc').textContent = p.description || '';
    $('#mPrice').outerHTML = `<p class="price${D.showPrices && p.price ? '' : ' ask'}" id="mPrice">${D.showPrices && p.price ? esc(p.priceNote || rupees(p.price)) : 'Price on request'}</p>`;
    const specs = [['Code', p.code], ['Size', p.size], ['Colours', p.colors], ['Delivery', D.contact.delivery]].filter(x => x[1]);
    $('#mSpecs').innerHTML = specs.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join('');
    $('#mWa').href = enquiry(p);
    const show = i => { $('#mImg').src = p.images[i]; $('#mImg').alt = p.name; $$('#mThumbs button').forEach((b, k) => b.classList.toggle('on', k === i)); };
    $('#mThumbs').innerHTML = p.images.length > 1 ? p.images.map((src, i) => `<button data-i="${i}" aria-label="Photo ${i + 1}"><img src="${esc(src)}" alt=""></button>`).join('') : '';
    $('#mThumbs').onclick = e => { const b = e.target.closest('[data-i]'); if (b) show(+b.dataset.i); };
    show(0);
    modal.classList.add('open'); modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    setTimeout(() => $('.modal-x').focus(), 30);
  }
  function closeModal() {
    modal.classList.remove('open'); modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    lastFocus && lastFocus.focus();
  }
  modal.addEventListener('click', e => { if (e.target.closest('[data-close]')) closeModal(); });
  addEventListener('keydown', e => { if (e.key === 'Escape' && modal.classList.contains('open')) closeModal(); });

  /* ---------- start: Lamps selected ---------- */
  const h = location.hash.slice(1);
  select(D.categories.some(x => x.id === h) ? h : 'lamps', false);
  addEventListener('hashchange', () => { const k = location.hash.slice(1); if (D.categories.some(x => x.id === k)) { select(k, false); $('#shop').scrollIntoView(); } });
}
