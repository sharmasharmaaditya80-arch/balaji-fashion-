/* BALAJI FASHION – shop logic (vanilla JS). Edit PRODUCTS below to add real items. */
(function () {
  'use strict';
  const PHONE = '8949979135', WA = '91' + PHONE, BRAND = 'BALAJI FASHION';
  const FREE_SHIP_ABOVE = 1999, SHIP_FEE = 99;          // DEMO shipping rule – change to your real one
  const SIZES = ['S', 'M', 'L', 'XL', 'XXL'];
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const rs = n => '₹' + Number(n).toLocaleString('en-IN');
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const db = {
    get(k, d) { try { const v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { } }
  };

  /* ---------- DEMO PRODUCTS: names, prices and images are samples – replace them ----------
     [name, gender, category, shape, MRP, discount %, tags (n=new b=bestseller t=trending g=baggy), tile colour]
     To use a real photo add:  imgs:['images/tshirts/your-photo.jpg', ...]  to a product after the map below. */
  const raw = [
    ['Oversized Drop-Shoulder Tee', 'men', 'Oversized T-Shirts', 'tee', 1299, 40, 'nb', '#E9E2D3'],
    ['Graphic Print Street Tee', 'men', 'Printed T-Shirts', 'tee', 999, 35, 'nt', '#D76A45'],
    ['Linen Blend Premium Shirt', 'men', 'Premium Shirts', 'shirt', 1899, 40, 'b', '#CFC7B6'],
    ['Wide-Leg Baggy Pants', 'men', 'Baggy Pants', 'baggy', 2199, 45, 'gbt', '#2B2B2B'],
    ['Utility Cargo Pants', 'men', 'Cargo Pants', 'baggy', 2299, 40, 'gnt', '#6F6A55'],
    ['Washed Baggy Jeans', 'men', 'Baggy Jeans', 'baggy', 2499, 48, 'gbt', '#5A7186'],
    ['Heavyweight Zip Hoodie', 'men', 'Hoodies', 'hoodie', 2799, 43, 'bn', '#101010'],
    ['Boxy Crew Sweatshirt', 'men', 'Sweatshirts', 'sweat', 1999, 40, '', '#B9B2A2'],
    ['Korean Fit Layered Tee', 'men', 'Korean Streetwear', 'tee', 1499, 40, 'nt', '#BFC9C2'],
    ['Retro Print Oversized Tee', 'men', 'Oversized T-Shirts', 'tee', 1199, 38, 'b', '#EDE6D6'],
    ['Classic Straight Jeans', 'men', 'Jeans', 'pants', 1999, 40, 'b', '#47607A'],
    ['Graphic Tee: City Lights', 'men', 'Printed T-Shirts', 'tee', 1099, 36, 'bt', '#101010'],
    ['Premium Pullover Hoodie', 'men', 'Hoodies', 'hoodie', 2499, 40, 't', '#D9D0BE'],
    ['Studio Black Baggy Jeans', 'men', 'Baggy Jeans', 'baggy', 2599, 45, 'gb', '#222222'],
    ['Korean Cargo Baggy Pants', 'men', 'Cargo Pants', 'baggy', 2399, 42, 'gt', '#8A8470'],
    ['Oversized Boyfriend Tee', 'women', 'Oversized T-Shirts', 'tee', 1199, 40, 'nb', '#EBD9CF'],
    ['Cropped Rib Top', 'women', 'Tops', 'top', 799, 35, 'n', '#101010'],
    ['Everyday Casual Dress', 'women', 'Casual Dresses', 'dress', 2199, 45, 'b', '#D76A45'],
    ['High-Rise Wide Jeans', 'women', 'Jeans', 'baggy', 2399, 45, 'gt', '#7C93A8'],
    ['Co-ord Set: Top + Pants', 'women', 'Co-ord Sets', 'top', 2999, 40, 'nt', '#CFC7B6'],
    ['Cloud Fleece Hoodie', 'women', 'Hoodies', 'hoodie', 2599, 42, 'bn', '#C9B8C9'],
    ['Satin Wrap Top', 'women', 'Tops', 'top', 1299, 38, '', '#E3C9B8'],
    ['Slip Midi Dress', 'women', 'Casual Dresses', 'dress', 2499, 40, 'n', '#2B2B2B']
  ];
  const PRODUCTS = raw.map((r, i) => ({
    id: i + 1, name: r[0], g: r[1], sub: r[2], type: r[3], mrp: r[4], off: r[5],
    price: Math.round(r[4] * (1 - r[5] / 100)), tags: r[6], bg: r[7], imgs: []
  }));
  const byId = id => PRODUCTS.find(p => p.id == id);

  /* ---------- placeholder artwork (SVG) so the site looks complete before real photos ---------- */
  const SHAPES = {
    tee: 'M60 40 L85 28 Q100 44 115 28 L140 40 L172 78 L148 96 L138 84 V200 H62 V84 L52 96 L28 78 Z',
    hoodie: 'M62 52 L82 30 Q100 18 118 30 L138 52 L176 96 L152 118 L138 104 V206 H62 V104 L48 118 L24 96 Z',
    sweat: 'M64 40 L86 30 Q100 42 114 30 L136 40 L176 150 L152 160 L138 100 V196 H62 V100 L48 160 L24 150 Z',
    pants: 'M66 24 H134 L142 212 H108 L100 90 L92 212 H58 Z',
    baggy: 'M56 24 H144 L160 214 H106 L100 100 L94 214 H40 Z',
    dress: 'M78 28 H122 L130 76 L162 214 H38 L70 76 Z',
    top: 'M64 56 L86 44 Q100 58 114 44 L136 56 L166 90 L146 106 L136 96 V170 H64 V96 L54 106 L34 90 Z'
  };
  SHAPES.shirt = SHAPES.tee;
  const dark = c => { const n = parseInt(c.slice(1), 16); return .299 * (n >> 16) + .587 * (n >> 8 & 255) + .114 * (n & 255) < 110; };
  function ph(type, bg, v = 0) {
    if (v === 2) bg = '#F5F1E9'; if (v === 3) bg = '#101010';
    const fg = dark(bg) ? '#F5F1E9' : '#101010', zoom = v === 1 ? 'translate(-70 -84) scale(1.7)' : '';
    const extra = type === 'hoodie' ? `<path d="M84 32 Q100 70 116 32" fill="none" stroke="${bg}" stroke-width="3"/>` :
      type === 'shirt' ? `<path d="M100 44 V200" stroke="${bg}" stroke-width="2"/>` : '';
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 250"><rect width="200" height="250" fill="${bg}"/><g transform="translate(0 5) ${zoom}"><path d="${SHAPES[type]}" fill="${fg}"/>${extra}</g><text x="100" y="242" text-anchor="middle" font-family="Arial" font-size="8" letter-spacing="2" fill="${fg}" opacity=".65">DEMO IMAGE</text></svg>`;
    return 'data:image/svg+xml,' + encodeURIComponent(svg);
  }
  const src = (p, v = 0) => (p.imgs && p.imgs[v]) || ph(p.type, p.bg, v);

  /* ---------- state ---------- */
  let cart = db.get('bf_cart', []).filter(i => byId(i.id)), wish = db.get('bf_wish', []);
  const saveCart = () => { db.set('bf_cart', cart); badges(); };
  const totals = () => {
    let mrp = 0, sub = 0, count = 0;
    cart.forEach(i => { const p = byId(i.id); mrp += p.mrp * i.qty; sub += p.price * i.qty; count += i.qty; });
    const ship = sub && sub < FREE_SHIP_ABOVE ? SHIP_FEE : 0; return { mrp, sub, count, save: mrp - sub, ship, total: sub + ship };
  };
  function badges() { $$('[data-cart-count]').forEach(n => n.textContent = totals().count); $$('[data-wish-count]').forEach(n => n.textContent = wish.length); }
  function toast(m) {
    let t = $('.toast'); if (!t) { t = document.createElement('div'); t.className = 'toast'; t.setAttribute('role', 'status'); document.body.appendChild(t); }
    t.textContent = m; t.classList.add('show'); clearTimeout(t._t); t._t = setTimeout(() => t.classList.remove('show'), 2200);
  }
  function addToCart(id, size, qty) {
    const l = cart.find(i => i.id == id && i.size === size);
    l ? l.qty += qty : cart.push({ id: +id, size, qty }); saveCart();
  }

  /* ---------- shared layout ---------- */
  const NAV = [['shop.html', 'Shop'], ['men.html', 'Men'], ['women.html', 'Women'], ['baggy.html', 'Baggy'], ['new-arrivals.html', 'New Arrivals'], ['about.html', 'About'], ['contact.html', 'Contact'], ['faq.html', 'FAQ']];
  function layout() {
    const here = location.pathname.split('/').pop() || 'index.html';
    $('#site-header').innerHTML = `<div class="ann">NEW COLLECTION IS HERE – <a href="new-arrivals.html">EXPLORE NOW</a></div>
  <header class="hd"><div class="wrap hd-in"><a class="logo" href="index.html" aria-label="${BRAND} home">BALAJI<span> FASHION</span></a>
  <nav class="nav" id="nav" aria-label="Main">${NAV.map(n => `<a href="${n[0]}"${n[0] === here ? ' aria-current="page"' : ''}>${n[1]}</a>`).join('')}</nav>
  <div class="icons"><a href="shop.html?wish=1" aria-label="Wishlist">♡<sup data-wish-count>0</sup></a><a href="cart.html" aria-label="Cart">Cart<sup data-cart-count>0</sup></a>
  <button class="burger" aria-label="Open menu" aria-expanded="false" aria-controls="nav">☰</button></div></div></header>`;
    $('#site-footer').innerHTML = `<footer class="ft"><div class="wrap"><div class="ft-g">
  <div><p class="logo">BALAJI<span> FASHION</span></p><p style="margin-top:12px;max-width:34ch">Premium streetwear. Premium fits, bold designs and everyday fashion.</p></div>
  <div><h3>SHOP</h3><ul>${NAV.slice(0, 5).map(n => `<li><a href="${n[0]}">${n[1]}</a></li>`).join('')}<li><a href="faq.html">Shipping &amp; Returns</a></li></ul></div>
  <div><h3>CONTACT</h3><address><strong>${BRAND}</strong><br>Owner: Aditya Sharma<br>Hanutiya, Radawas, Rajasthan, India – 303601<br>
  Phone: <a href="tel:+91${PHONE}">${PHONE}</a><br><a href="https://wa.me/${WA}" target="_blank" rel="noopener">Chat on WhatsApp</a></address></div></div>
  <small>© ${new Date().getFullYear()} ${BRAND}. All rights reserved.</small></div></footer>
  <a class="fl wa" href="https://wa.me/${WA}?text=${encodeURIComponent('Hi BALAJI FASHION, I have a question.')}" target="_blank" rel="noopener" aria-label="Chat on WhatsApp">WhatsApp</a>
  <button class="fl top" aria-label="Back to top">↑</button>`;
    badges();
  }

  /* ---------- product cards ---------- */
  const priceHTML = p => `<span class="price"><b>${rs(p.price)}</b><s>${rs(p.mrp)}</s><i>${p.off}% off</i></span>`;
  const sizeBtns = () => SIZES.map(s => `<button type="button" data-size="${s}" aria-pressed="false">${s}</button>`).join('');
  const card = p => {
    const w = wish.includes(p.id); return `<article class="card" data-id="${p.id}"><div class="card-img"><a href="product.html?id=${p.id}"><img src="${src(p)}" alt="${esc(p.name)}" width="400" height="500" loading="lazy"></a>
<span class="badge">-${p.off}%</span>${p.tags.includes('n') ? '<span class="new">NEW</span>' : ''}
<button class="wish" data-wish aria-pressed="${w}" aria-label="Wishlist: ${esc(p.name)}">${w ? '♥' : '♡'}</button><button class="qv" data-qv>QUICK VIEW</button></div>
<div class="card-body"><h3><a href="product.html?id=${p.id}">${esc(p.name)}</a></h3><p class="sub">${p.sub}</p>${priceHTML(p)}
<div class="sizes" role="group" aria-label="Select size">${sizeBtns()}</div>
<div class="acts"><button class="btn" data-add>ADD TO CART</button><button class="btn dark" data-buy>BUY NOW</button></div></div></article>`;
  };
  const grid = (n, l) => n.innerHTML = l.length ? l.map(card).join('') : '<p class="empty">No products match. Try another search or category.</p>';

  function listing(el) {
    const f = el.dataset.filter, q = new URLSearchParams(location.search);
    let base = PRODUCTS.filter(p => f === 'all' || (f === 'men' || f === 'women' ? p.g === f : p.tags.includes(f === 'baggy' ? 'g' : 'n')));
    if (q.get('wish')) base = PRODUCTS.filter(p => wish.includes(p.id));
    const subs = [...new Set(base.map(p => p.sub))];
    el.innerHTML = `<div class="bar"><label class="sr" for="q">Search products</label><input id="q" type="search" placeholder="Search products" value="${esc(q.get('q') || '')}">
  <select id="cat" aria-label="Category"><option value="">All categories</option>${subs.map(s => `<option>${s}</option>`).join('')}</select>
  <select id="sort" aria-label="Sort by price"><option value="">Sort: Featured</option><option value="lh">Price: Low to High</option><option value="hl">Price: High to Low</option></select></div>
  <p class="count" id="cnt" aria-live="polite"></p><div class="grid" id="g"></div>`;
    $('#cat').value = subs.includes(q.get('cat')) ? q.get('cat') : '';
    const draw = () => {
      const s = $('#q').value.trim().toLowerCase(), c = $('#cat').value, o = $('#sort').value;
      const l = base.filter(p => (!c || p.sub === c) && (!s || (p.name + ' ' + p.sub + ' ' + p.g).toLowerCase().includes(s)));
      if (o === 'lh') l.sort((a, b) => a.price - b.price); if (o === 'hl') l.sort((a, b) => b.price - a.price);
      $('#cnt').textContent = l.length + (l.length === 1 ? ' product' : ' products'); grid($('#g'), l);
    };
    ['input', 'change'].forEach(ev => el.addEventListener(ev, draw)); draw();
  }

  /* ---------- product page + quick view ---------- */
  const sizeField = () => `<fieldset><legend>Select size</legend><div class="sizes" role="group">${sizeBtns()}</div></fieldset>`;
  function productPage(el) {
    const p = byId(new URLSearchParams(location.search).get('id') || 1);
    if (!p) { el.innerHTML = '<p>Product not found. <a href="shop.html">Back to shop</a></p>'; return; }
    document.title = `${p.name} | ${BRAND}`;
    el.innerHTML = `<div class="pd" data-id="${p.id}"><div class="gal"><img id="main" src="${src(p)}" alt="${esc(p.name)}" width="800" height="1000">
  <div class="thumbs">${[0, 1, 2, 3].map(v => `<button data-thumb="${v}" aria-pressed="${v === 0}" aria-label="Show image ${v + 1}"><img src="${src(p, v)}" alt="" width="120" height="150"></button>`).join('')}</div></div>
  <div class="info"><span class="demo">DEMO PRODUCT &amp; PRICE – replace</span><h1>${esc(p.name)}</h1><p class="sub">${p.g === 'men' ? "Men's" : "Women's"} ${p.sub}</p>${priceHTML(p)}
  <p>A ${p.sub.toLowerCase()} piece from the ${BRAND} streetwear line, cut for an easy everyday fit. <span class="demo">Demo description – add real fabric, fit and care details</span></p>
  ${sizeField()}<div class="qty" aria-label="Quantity"><button data-step="-1" aria-label="Decrease quantity">−</button><input id="qn" value="1" inputmode="numeric" aria-label="Quantity" readonly><button data-step="1" aria-label="Increase quantity">+</button></div>
  <div class="buy"><button class="btn dark" data-add>ADD TO CART</button><button class="btn accent" data-buy>BUY NOW</button><button class="btn" data-wish aria-pressed="${wish.includes(p.id)}">${wish.includes(p.id) ? '♥ WISHLISTED' : '♡ WISHLIST'}</button></div>
  <details open><summary>Delivery information</summary><p>Orders are dispatched from Radawas, Rajasthan. Delivery time and charges are confirmed on WhatsApp. <span class="demo">Demo text – edit</span></p></details>
  <details><summary>Return policy</summary><p>Exchange requests are accepted for unused items with tags. See the <a href="faq.html#returns">Return and Exchange Policy</a>. <span class="demo">Demo text – edit</span></p></details></div></div>
  <h2 class="t" style="margin:72px 0 28px">You may also like</h2><div class="grid" id="rel"></div>`;
    grid($('#rel'), PRODUCTS.filter(x => x.g === p.g && x.id !== p.id).slice(0, 4));
  }
  function quickView(p) {
    let d = $('#qvd'); if (!d) {
      d = document.createElement('dialog'); d.id = 'qvd'; d.setAttribute('aria-label', 'Quick view'); document.body.appendChild(d);
      d.addEventListener('click', e => { if (e.target === d || e.target.closest('[data-close]')) d.close(); });
    }
    d.innerHTML = `<div class="qvb" data-id="${p.id}"><button class="x" data-close aria-label="Close quick view">×</button><img src="${src(p)}" alt="${esc(p.name)}">
  <div><span class="demo">DEMO PRODUCT</span><h2 style="margin:10px 0 4px">${esc(p.name)}</h2><p class="sub">${p.sub}</p>${priceHTML(p)}${sizeField()}
  <div class="acts"><button class="btn" data-add>ADD TO CART</button><button class="btn dark" data-buy>BUY NOW</button></div><p style="margin-top:14px"><a class="lnk" href="product.html?id=${p.id}">View full details</a></p></div></div>`;
    d.showModal();
  }

  /* ---------- cart ---------- */
  function summary(t, cta) {
    return `<aside class="sum"><h2>Order summary</h2><dl><div><dt>Items (${t.count})</dt><dd>${rs(t.mrp)}</dd></div><div><dt>Discount</dt><dd>−${rs(t.save)}</dd></div>
  <div><dt>Shipping</dt><dd>${t.ship ? rs(t.ship) : 'Free'}</dd></div><div class="tot"><dt>Total</dt><dd>${rs(t.total)}</dd></div></dl>
  <p class="note">Shipping rule is a demo (free above ${rs(FREE_SHIP_ABOVE)}).</p>${cta}</aside>`;
  }
  function cartPage(el) {
    if (!cart.length) { el.innerHTML = '<div class="empty"><h2 class="t">Your cart is empty</h2><p style="margin:12px 0 20px">Add something you like and it will wait here.</p><a class="btn dark" href="shop.html">START SHOPPING</a></div>'; return; }
    el.innerHTML = `<div class="cartw"><ul>${cart.map(i => {
      const p = byId(i.id); return `<li class="line" data-key="${i.id}|${i.size}"><a href="product.html?id=${p.id}"><img src="${src(p)}" alt="${esc(p.name)}"></a>
  <div><h3><a href="product.html?id=${p.id}">${esc(p.name)}</a></h3><p class="sub">Size ${i.size}</p>${priceHTML(p)}</div><b class="lt">${rs(p.price * i.qty)}</b>
  <div class="qty"><button data-step="-1" aria-label="Decrease quantity">−</button><span aria-live="polite">${i.qty}</span><button data-step="1" aria-label="Increase quantity">+</button></div><button class="rm" data-rm>Remove</button></li>`;
    }).join('')}</ul>
  ${summary(totals(), '<a class="btn dark block" href="checkout.html" style="margin-top:14px">PROCEED TO CHECKOUT</a>')}</div>`;
  }

  /* ---------- checkout (frontend only – see README to connect a backend / payment gateway) ---------- */
  window.BF = window.BF || {};
  // Replace this function with a real call, e.g. fetch('/api/orders', {method:'POST', body: JSON.stringify(order)})
  window.BF.submitOrder = function (o) {
    const lines = o.items.map(i => `- ${i.name} (${i.size}) x${i.qty} = ${rs(i.line)}`).join('\n');
    const msg = `New order request – ${BRAND}\n\n${lines}\n\nTotal: ${rs(o.total)}\nPayment: ${o.payment}\n\nName: ${o.name}\nMobile: ${o.mobile}\nAddress: ${o.address}\nPIN: ${o.pin}`;
    const url = `https://wa.me/${WA}?text=${encodeURIComponent(msg)}`; window.open(url, '_blank', 'noopener'); return Promise.resolve({ url });
  };
  function checkoutPage(el) {
    if (!cart.length) { cartPage(el); return; }
    const t = totals();
    el.innerHTML = `<div class="chk"><form class="f" id="cf" novalidate><h2 class="t">Delivery details</h2>
  <label>Full name<input name="name" autocomplete="name" required><span class="err" data-e="name"></span></label>
  <div class="r"><label>Mobile number<input name="mobile" inputmode="numeric" maxlength="10" autocomplete="tel-national" required><span class="err" data-e="mobile"></span></label>
  <label>PIN code<input name="pin" inputmode="numeric" maxlength="6" autocomplete="postal-code" required><span class="err" data-e="pin"></span></label></div>
  <label>Full address<textarea name="address" rows="3" autocomplete="street-address" required></textarea><span class="err" data-e="address"></span></label>
  <h2 class="t" style="margin-top:12px">Payment method</h2>
  <label class="pay"><input type="radio" name="pay" value="Cash on Delivery" checked> Cash on Delivery</label>
  <label class="pay"><input type="radio" name="pay" value="UPI"> UPI</label><label class="pay"><input type="radio" name="pay" value="Card / Net Banking"> Card / Net Banking</label>
  <p class="note">Online payment is not connected yet. After you place the request, payment details are shared on WhatsApp.</p>
  <button class="btn dark block" type="submit">PLACE ORDER REQUEST</button><div id="res" aria-live="polite"></div></form>
  ${summary(t, '<ul style="margin-top:12px">' + cart.map(i => `<li class="sub">${esc(byId(i.id).name)} (${i.size}) × ${i.qty}</li>`).join('') + '</ul>')}</div>`;
    $('#cf').addEventListener('submit', e => {
      e.preventDefault(); const f = e.target, v = n => f[n].value.trim(), er = {};
      if (v('name').length < 2) er.name = 'Enter your full name.'; if (!/^[6-9]\d{9}$/.test(v('mobile'))) er.mobile = 'Enter a valid 10-digit mobile number.';
      if (!/^\d{6}$/.test(v('pin'))) er.pin = 'Enter a 6-digit PIN code.'; if (v('address').length < 10) er.address = 'Enter your full address.';
      $$('[data-e]', f).forEach(s => s.textContent = er[s.dataset.e] || ''); if (Object.keys(er).length) return;
      const order = {
        name: v('name'), mobile: v('mobile'), pin: v('pin'), address: v('address'), payment: f.pay.value, total: t.total,
        items: cart.map(i => { const p = byId(i.id); return { id: p.id, name: p.name, size: i.size, qty: i.qty, line: p.price * i.qty }; })
      };
      window.BF.submitOrder(order).then(r => { $('#res').innerHTML = `<div class="notice"><strong>Your order request is ready.</strong> Send the WhatsApp message to ${BRAND} to confirm it. This is not a confirmed or paid order until the owner replies.${r && r.url ? ` <a href="${r.url}" target="_blank" rel="noopener">Open WhatsApp</a>` : ''}</div>`; });
    });
  }

  /* ---------- events ---------- */
  document.addEventListener('click', e => {
    const T = s => e.target.closest(s); let b;
    if ((b = T('[data-size]'))) { $$('[data-size]', b.parentNode).forEach(x => x.setAttribute('aria-pressed', x === b)); return; }
    if ((b = T('[data-wish]'))) {
      const id = +b.closest('[data-id]').dataset.id, on = !wish.includes(id);
      wish = on ? [...wish, id] : wish.filter(x => x !== id); db.set('bf_wish', wish); b.setAttribute('aria-pressed', on);
      b.textContent = b.classList.contains('btn') ? (on ? '♥ WISHLISTED' : '♡ WISHLIST') : (on ? '♥' : '♡'); badges(); toast(on ? 'Added to wishlist' : 'Removed from wishlist'); return;
    }
    if ((b = T('[data-add],[data-buy]'))) {
      const c = b.closest('[data-id]'), s = $('[data-size][aria-pressed=true]', c);
      if (!s) { const z = $('.sizes', c); z.classList.remove('shake'); void z.offsetWidth; z.classList.add('shake'); toast('Please select a size'); return; }
      const q = $('#qn', c); addToCart(c.dataset.id, s.dataset.size, q ? +q.value : 1);
      if (b.hasAttribute('data-buy')) { location.href = 'checkout.html'; return; } const d = b.closest('dialog'); d && d.close(); toast('Added to cart'); return;
    }
    if ((b = T('[data-qv]'))) { quickView(byId(b.closest('[data-id]').dataset.id)); return; }
    if ((b = T('[data-thumb]'))) { const p = byId(b.closest('[data-id]').dataset.id); $('#main').src = src(p, +b.dataset.thumb); $$('[data-thumb]').forEach(x => x.setAttribute('aria-pressed', x === b)); return; }
    if ((b = T('[data-step]'))) {
      const n = +b.dataset.step, l = b.closest('.line');
      if (l) { const [id, size] = l.dataset.key.split('|'), it = cart.find(i => i.id == id && i.size === size); it.qty = Math.max(1, it.qty + n); saveCart(); cartPage($('#cart')); }
      else { const i = $('#qn'); i.value = Math.min(10, Math.max(1, +i.value + n)); } return;
    }
    if ((b = T('[data-rm]'))) { const [id, size] = b.closest('.line').dataset.key.split('|'); cart = cart.filter(i => !(i.id == id && i.size === size)); saveCart(); cartPage($('#cart')); return; }
    if ((b = T('.burger'))) { const o = $('#nav').classList.toggle('open'); b.setAttribute('aria-expanded', o); return; }
    if ((b = T('.top'))) { window.scrollTo({ top: 0, behavior: 'smooth' }); return; }
    if ((b = T('a[href]')) && b.origin === location.origin && !b.target && !e.metaKey && !e.ctrlKey && b.pathname !== location.pathname) { // page transition
      e.preventDefault(); document.body.classList.add('leaving'); setTimeout(() => location.href = b.href, 220);
    }
  });

  /* ---------- start ---------- */
  layout();
  const page = document.body.dataset.page, M = { listing: $('#listing'), product: $('#product'), cart: $('#cart'), checkout: $('#checkout') };
  if (M.listing) listing(M.listing); if (M.product) productPage(M.product); if (M.cart) cartPage(M.cart); if (M.checkout) checkoutPage(M.checkout);
  $$('[data-grid]').forEach(n => grid(n, PRODUCTS.filter(p => p.tags.includes(n.dataset.grid)).slice(0, +n.dataset.limit || 4)));
  $$('[data-ph]').forEach(i => { const [t, c] = i.dataset.ph.split(','); i.src = ph(t, c); });
  const cf = $('[data-wa-form]'); if (cf) cf.addEventListener('submit', e => {
    e.preventDefault(); const f = e.target;
    const m = `Hi ${BRAND}, I am ${f.name.value.trim()} (${f.phone.value.trim()}).\n${f.msg.value.trim()}`; window.open(`https://wa.me/${WA}?text=${encodeURIComponent(m)}`, '_blank', 'noopener');
  });
  const io = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); } }), { threshold: .1 }) : null;
  $$('.rv').forEach(n => io ? io.observe(n) : n.classList.add('in'));
  const tb = $('.top'); addEventListener('scroll', () => tb.classList.toggle('show', scrollY > 600), { passive: true });
  addEventListener('load', () => setTimeout(() => { const l = $('#loader'); l && l.classList.add('done'); }, 500));
  addEventListener('pageshow', e => { if (e.persisted) document.body.classList.remove('leaving'); });
  requestAnimationFrame(() => document.body.classList.add('ready'));
})();
