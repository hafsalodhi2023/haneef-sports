/**
 * Haneef Sports — Inner page controllers
 */
(() => {
  'use strict';

  const Store = window.HaneefStore;
  const UI = window.HaneefUI;
  const { $ , qsa, showToast, productCardHTML } = UI;
  const esc = Store.escapeHTML;
  const fmt = Store.formatPrice;
  const PRODUCTS = Store.PRODUCTS;
  const POSTS = Store.BLOG_POSTS;

  const page = (location.pathname.split('/').pop() || 'index.html').toLowerCase();

  function fmtDate(iso) {
    try {
      return new Date(iso).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' });
    } catch (e) { return iso; }
  }

  // ==================================================
  // PRODUCTS / CATALOG
  // ==================================================
  if (page === 'products.html') {
    const params = new URLSearchParams(location.search);
    const state = {
      category: params.get('category') || 'all',
      q: params.get('q') || '',
      maxPrice: 250,
      bestsellers: false,
      topRated: false,
      sort: 'featured'
    };

    const catList = $('category-list');
    const grid = $('catalog-grid');
    const resultEl = $('catalog-result');
    const emptyEl = $('catalog-empty');
    const range = $('price-range');
    const rangeLabel = $('price-readout');
    const searchInput = $('catalog-search');
    const sortSelect = $('catalog-sort');

    const categories = [
      { id: 'all', label: 'All Products' },
      { id: 'footwear', label: 'Footwear' },
      { id: 'apparel', label: 'Apparel' },
      { id: 'equipment', label: 'Equipment' },
      { id: 'accessories', label: 'Accessories' }
    ];

    function renderCategories() {
      catList.innerHTML = categories.map(c => {
        const count = c.id === 'all' ? PRODUCTS.length : PRODUCTS.filter(p => p.category === c.id).length;
        return '<button type="button" data-cat="' + c.id + '" class="' + (state.category === c.id ? 'is-active' : '') + '">' +
          '<span>' + c.label + '</span><span class="cat-count">' + count + '</span></button>';
      }).join('');
    }

    function renderCatalog() {
      let list = PRODUCTS.slice();
      if (state.category !== 'all') list = list.filter(p => p.category === state.category);
      if (state.q) {
        const q = state.q.toLowerCase();
        list = list.filter(p => (p.name + ' ' + p.categoryLabel + ' ' + p.description + ' ' + p.sport).toLowerCase().includes(q));
      }
      list = list.filter(p => p.price <= state.maxPrice);
      if (state.bestsellers) list = list.filter(p => p.badge === 'Bestseller' || p.badge === 'Top Rated' || p.badge === 'Hot');
      if (state.topRated) list = list.filter(p => p.rating >= 4.8);

      switch (state.sort) {
        case 'price-low': list.sort((a, b) => a.price - b.price || a.featured - b.featured); break;
        case 'price-high': list.sort((a, b) => b.price - a.price || a.featured - b.featured); break;
        case 'rating': list.sort((a, b) => b.rating - a.rating || b.reviews - a.reviews); break;
        case 'newest': list.sort((a, b) => new Date(b.date) - new Date(a.date)); break;
        default: list.sort((a, b) => a.featured - b.featured);
      }

      resultEl.textContent = 'Showing ' + list.length + (list.length === 1 ? ' product' : ' products');
      if (list.length === 0) {
        grid.innerHTML = '';
        emptyEl.classList.remove('hidden');
      } else {
        emptyEl.classList.add('hidden');
        grid.innerHTML = list.map(productCardHTML).join('');
      }
      renderCategories();
    }

    searchInput.value = state.q;
    range.value = String(state.maxPrice);
    rangeLabel.textContent = fmt(state.maxPrice);
    renderCatalog();

    catList.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-cat]');
      if (!btn) return;
      state.category = btn.getAttribute('data-cat');
      renderCatalog();
    });

    range.addEventListener('input', () => {
      state.maxPrice = Number(range.value);
      rangeLabel.textContent = fmt(state.maxPrice);
      renderCatalog();
    });

    searchInput.addEventListener('input', () => {
      state.q = searchInput.value.trim();
      renderCatalog();
    });

    sortSelect.addEventListener('change', () => {
      state.sort = sortSelect.value;
      renderCatalog();
    });

    $('filter-bestsellers').addEventListener('change', (e) => {
      state.bestsellers = e.target.checked; renderCatalog();
    });
    $('filter-top-rated').addEventListener('change', (e) => {
      state.topRated = e.target.checked; renderCatalog();
    });
    $('reset-filters').addEventListener('click', () => {
      state.category = 'all'; state.q = ''; state.maxPrice = 250;
      state.bestsellers = false; state.topRated = false; state.sort = 'featured';
      searchInput.value = ''; range.value = '250'; rangeLabel.textContent = fmt(250);
      $('filter-bestsellers').checked = false; $('filter-top-rated').checked = false;
      sortSelect.value = 'featured';
      renderCatalog();
    });

    document.addEventListener('haneef:search', (e) => {
      state.q = (e.detail || '').trim();
      searchInput.value = state.q;
      renderCatalog();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // ==================================================
  // PRODUCT DETAIL + REVIEWS
  // ==================================================
  if (page === 'product.html') {
    const params = new URLSearchParams(location.search);
    const id = params.get('id') || PRODUCTS[0].id;
    const product = Store.getProduct(id);
    const content = $('pd-content');
    const missing = $('pd-missing');
    const tabs = $('pd-tabs');

    if (!product) {
      content.innerHTML = '';
      tabs.classList.add('hidden');
      missing.classList.remove('hidden');
      return;
    }

    document.title = product.name + ' — Haneef Sports';
    $('pd-crumb').textContent = product.name;

    let selectedSize = product.defaultSize;
    let qty = 1;

    const gallery = (product.gallery && product.gallery.length) ? product.gallery : [product.image];
    content.innerHTML =
      '<div class="pd-layout">' +
        '<div>' +
          '<div class="pd-main-img">' +
            (product.badge ? '<span class="product-badge ' + esc(product.badgeClass || '') + '">' + esc(product.badge) + '</span>' : '') +
            '<img id="pd-main-image" src="' + esc(gallery[0]) + '" alt="' + esc(product.name) + '" />' +
          '</div>' +
          (gallery.length > 1
            ? '<div class="pd-thumbs">' + gallery.map((src, i) =>
                '<button type="button" class="pd-thumb' + (i === 0 ? ' is-active' : '') + '" data-src="' + esc(src) + '" aria-label="View image ' + (i + 1) + '"><img src="' + esc(src) + '" alt="" loading="lazy" /></button>'
              ).join('') + '</div>'
            : '') +
        '</div>' +
        '<div>' +
          '<p class="pd-category">' + esc(product.categoryLabel) + ' &middot; ' + esc(product.sport) + '</p>' +
          '<h1 class="pd-title">' + esc(product.name) + '</h1>' +
          '<div class="pd-rating-row">' +
            Store.starHTML(product.rating) +
            '<strong style="font-size:14px;">' + product.rating.toFixed(1) + '</strong>' +
            '<a href="#tab-reviews" id="jump-reviews">' + product.reviews + ' customer reviews</a>' +
            '<span style="font-size:13px;color:var(--muted);">SKU: ' + esc(product.sku) + '</span>' +
          '</div>' +
          '<p class="pd-price">' + fmt(product.price) + '</p>' +
          '<p class="pd-description">' + esc(product.description) + '</p>' +
          '<ul class="pd-features">' + product.features.map(f =>
            '<li><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M20 6L9 17l-5-5"/></svg><span>' + esc(f) + '</span></li>'
          ).join('') + '</ul>' +
          '<div class="pd-options">' +
            '<div class="pd-option-head"><span class="option-label" style="margin:0;">Select size</span><span style="font-size:12px;color:var(--muted);">Selected: <strong id="pd-selected-size">' + esc(selectedSize) + '</strong></span></div>' +
            '<div class="size-options" id="pd-sizes">' + product.sizes.map(s =>
              '<button type="button" class="size-btn' + (s === selectedSize ? ' is-selected' : '') + '" data-size="' + esc(s) + '">' + esc(s) + '</button>'
            ).join('') + '</div>' +
          '</div>' +
          '<div class="pd-action-row">' +
            '<div class="qty-control">' +
              '<button class="qty-btn" id="pd-qty-dec" aria-label="Decrease quantity">-</button>' +
              '<input type="number" class="qty-input" id="pd-qty" value="1" min="1" max="10" aria-label="Quantity" />' +
              '<button class="qty-btn" id="pd-qty-inc" aria-label="Increase quantity">+</button>' +
            '</div>' +
            '<button class="btn btn-primary" id="pd-add-cart"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 8V6a6 6 0 1 1 12 0v2"/><path d="M3 8h18l-1 13H4L3 8z"/></svg><span>Add to cart</span></button>' +
            '<button class="btn pd-buy-btn" id="pd-buy-now">Buy now</button>' +
          '</div>' +
          '<div class="pd-perks">' +
            '<span><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M5 12h14"/><path d="M12 5l7 7-7 7"/><path d="M3 19h18"/></svg> Free standard shipping over $75</span>' +
            '<span><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M3 12a9 9 0 1 0 3-6.7"/><path d="M3 3v5h5"/><path d="M12 7v5l3 3"/></svg> 30-day easy returns</span>' +
            '<span><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M12 22s8-4 8-10V7l-8-4-8 4v5c0 6 8 10 8 10z"/></svg> Quality guaranteed</span>' +
          '</div>' +
        '</div>' +
      '</div>';

    // Gallery thumbs
    qsa('.pd-thumb').forEach(thumb => {
      thumb.addEventListener('click', () => {
        qsa('.pd-thumb').forEach(t => t.classList.remove('is-active'));
        thumb.classList.add('is-active');
        $('pd-main-image').src = thumb.getAttribute('data-src');
      });
    });

    // Size
    $('pd-sizes').addEventListener('click', (e) => {
      const btn = e.target.closest('.size-btn');
      if (!btn) return;
      selectedSize = btn.getAttribute('data-size');
      qsa('.size-btn', $('pd-sizes')).forEach(b => b.classList.remove('is-selected'));
      btn.classList.add('is-selected');
      $('pd-selected-size').textContent = selectedSize;
    });

    // Qty
    function setQty(v) {
      const n = Math.floor(Number(v));
      qty = Math.min(10, Math.max(1, Number.isFinite(n) ? n : 1));
      $('pd-qty').value = String(qty);
    }
    $('pd-qty-dec').addEventListener('click', () => setQty(qty - 1));
    $('pd-qty-inc').addEventListener('click', () => setQty(qty + 1));
    $('pd-qty').addEventListener('input', (e) => setQty(e.target.value));
    $('pd-qty').addEventListener('blur', (e) => setQty(e.target.value));

    $('pd-add-cart').addEventListener('click', () => UI.addToCart(product.id, selectedSize, qty, true));
    $('pd-buy-now').addEventListener('click', () => {
      UI.addToCart(product.id, selectedSize, qty, false);
      location.href = 'checkout.html';
    });

    // Tabs
    $('pd-full-description').textContent = product.description;
    $('pd-specs-body').innerHTML = [
      ['SKU', product.sku],
      ['Category', product.categoryLabel],
      ['Sport / Use', product.sport],
      ['Available sizes', product.sizes.join(', ')],
      ['Price', fmt(product.price)],
      ['Customer rating', product.rating.toFixed(1) + ' / 5 (' + product.reviews + ' reviews)'],
      ['Shipping', 'Free standard delivery over $75'],
      ['Returns', '30 days, unused in original packaging']
    ].map(row => '<tr><th>' + esc(row[0]) + '</th><td>' + esc(row[1]) + '</td></tr>').join('');

    qsa('.tab-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        qsa('.tab-btn').forEach(b => { b.classList.remove('is-active'); b.setAttribute('aria-selected', 'false'); });
        qsa('.tab-panel').forEach(p => p.classList.remove('is-active'));
        btn.classList.add('is-active');
        btn.setAttribute('aria-selected', 'true');
        $('tab-' + btn.getAttribute('data-tab')).classList.add('is-active');
      });
    });

    $('jump-reviews').addEventListener('click', (e) => {
      e.preventDefault();
      qsa('.tab-btn').forEach(b => { b.classList.remove('is-active'); b.setAttribute('aria-selected', 'false'); });
      qsa('.tab-panel').forEach(p => p.classList.remove('is-active'));
      qsa('.tab-btn[data-tab="reviews"]')[0].classList.add('is-active');
      $('tab-reviews').classList.add('is-active');
      $('tab-reviews').scrollIntoView({ behavior: 'smooth', block: 'start' });
    });

    // Reviews
    function renderReviews() {
      const list = Store.getReviews(product.id);
      const count = product.reviews + list.length;
      // Weighted average between catalogue baseline and stored reviews
      const baseSum = product.rating * product.reviews;
      const customSum = list.reduce((s, r) => s + r.rating, 0);
      const avg = (baseSum + customSum) / count;

      $('review-avg').textContent = avg.toFixed(1);
      $('review-stars').innerHTML = Store.starHTML(avg);
      $('review-count').textContent = 'Based on ' + count + ' customer reviews';

      const buckets = [5, 4, 3, 2, 1].map(stars => {
        const n = list.filter(r => r.rating === stars).length;
        const pct = list.length ? Math.round((n / list.length) * 100) : 0;
        return { stars, n, pct };
      });
      $('rating-breakdown').innerHTML = '<p class="sidebar-title">Rating breakdown</p>' + buckets.map(b =>
        '<div class="rating-bar-row"><span>' + b.stars + ' &#9733;</span>' +
        '<div class="rating-bar-track"><div class="rating-bar-fill" style="width:' + b.pct + '%"></div></div>' +
        '<span>' + b.n + '</span></div>'
      ).join('');

      $('review-list').innerHTML = list.map(r =>
        '<article class="review-card">' +
          '<div class="review-card-top">' +
            '<div class="review-author">' +
              '<span class="review-avatar">' + esc((r.name || 'A').charAt(0).toUpperCase()) + '</span>' +
              '<div><p class="review-author-name">' + esc(r.name) + '</p><p class="review-date">' + esc(r.date) + '</p></div>' +
            '</div>' +
            '<div style="text-align:right;">' + Store.starHTML(r.rating) + (r.verified ? '<p class="review-verified">Verified buyer</p>' : '') + '</div>' +
          '</div>' +
          '<h4>' + esc(r.title) + '</h4>' +
          '<p>' + esc(r.text) + '</p>' +
        '</article>'
      ).join('');
    }
    renderReviews();

    let pickedStars = 5;
    function paintStars() {
      qsa('#star-picker button').forEach(b => b.classList.toggle('is-on', Number(b.getAttribute('data-star')) <= pickedStars));
    }
    paintStars();
    $('star-picker').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-star]');
      if (!btn) return;
      pickedStars = Number(btn.getAttribute('data-star'));
      paintStars();
    });

    $('review-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const msg = $('review-message');
      const name = $('review-name').value.trim();
      const title = $('review-title').value.trim();
      const text = $('review-text').value.trim();
      msg.className = 'form-message';
      if (!name || !title || !text || text.length < 10) {
        msg.textContent = 'Please fill in your name, a headline, and a review of at least 10 characters.';
        msg.classList.add('is-visible', 'error');
        return;
      }
      Store.addReview(product.id, {
        name, title, text, rating: pickedStars,
        date: new Date().toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' }),
        verified: false
      });
      renderReviews();
      $('review-form').reset();
      pickedStars = 5; paintStars();
      msg.textContent = 'Thank you! Your review has been published.';
      msg.classList.add('is-visible', 'success');
      showToast('Thanks for sharing your feedback!');
    });

    // Related products
    const related = PRODUCTS.filter(p => p.id !== product.id && p.category === product.category).slice(0, 4);
    while (related.length < 4) {
      const extra = PRODUCTS.find(p => p.id !== product.id && !related.includes(p));
      if (!extra) break;
      related.push(extra);
    }
    $('related-grid').innerHTML = related.map(productCardHTML).join('');
  }

  // ==================================================
  // CONTACT
  // ==================================================
  if (page === 'contact.html') {
    $('contact-faq').innerHTML = UI.faqHTML(Store.FAQS);
    UI.bindFaq($('contact-faq'));

    $('contact-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const msg = $('contact-message-status');
      const name = $('contact-name').value.trim();
      const email = $('contact-email').value.trim();
      const text = $('contact-message').value.trim();
      msg.className = 'form-message';
      if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || text.length < 10) {
        msg.textContent = 'Please enter your name, a valid email, and a message of at least 10 characters.';
        msg.classList.add('is-visible', 'error');
        return;
      }
      $('contact-form').reset();
      msg.textContent = 'Thanks, ' + name + '! Your message has been received. Our team will reply within one business day.';
      msg.classList.add('is-visible', 'success');
      showToast('Message sent — we\'ll be in touch soon.');
    });
  }

  // ==================================================
  // BLOG LIST
  // ==================================================
  if (page === 'blog.html') {
    const cats = ['All', ...Array.from(new Set(POSTS.map(p => p.category)))];
    let active = 'All';

    function render() {
      const list = active === 'All' ? POSTS : POSTS.filter(p => p.category === active);
      $('blog-pills').innerHTML = cats.map(c =>
        '<button class="pill' + (c === active ? ' is-active' : '') + '" data-cat="' + esc(c) + '">' + esc(c) + '</button>'
      ).join('');
      $('blog-count').textContent = list.length + (list.length === 1 ? ' article' : ' articles');

      const featured = list[0];
      const rest = list.slice(1);
      $('blog-featured-wrap').innerHTML = featured ? postFeaturedHTML(featured) : '';
      $('blog-grid').innerHTML = rest.map(postCardHTML).join('');
      $('blog-empty').classList.toggle('hidden', list.length > 0);
    }
    render();
    $('blog-pills').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-cat]');
      if (!btn) return;
      active = btn.getAttribute('data-cat');
      render();
    });
  }

  function postFeaturedHTML(post) {
    return '<a class="blog-featured" href="blog-post.html?slug=' + encodeURIComponent(post.slug) + '">' +
      '<div class="blog-featured-media"><img src="' + esc(post.image) + '" alt="' + esc(post.title) + '" loading="lazy" /></div>' +
      '<div class="blog-featured-body">' +
        '<div class="post-meta"><span class="post-tag">' + esc(post.category) + '</span><span>' + esc(fmtDate(post.date)) + '</span><span>&middot;</span><span>' + esc(post.readTime) + '</span></div>' +
        '<h2 class="blog-featured-title">' + esc(post.title) + '</h2>' +
        '<p>' + esc(post.excerpt) + '</p>' +
        '<span class="text-link">Read article <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M5 12h14"/><path d="M12 5l7 7-7 7"/></svg></span>' +
      '</div>' +
    '</a>';
  }

  function postCardHTML(post) {
    return '<a class="blog-card" href="blog-post.html?slug=' + encodeURIComponent(post.slug) + '">' +
      '<div class="blog-card-media"><img src="' + esc(post.image) + '" alt="' + esc(post.title) + '" loading="lazy" /></div>' +
      '<div class="blog-card-body">' +
        '<div class="post-meta"><span class="post-tag">' + esc(post.category) + '</span><span>' + esc(fmtDate(post.date)) + '</span></div>' +
        '<h3 class="blog-card-title">' + esc(post.title) + '</h3>' +
        '<p>' + esc(post.excerpt) + '</p>' +
        '<span class="text-link">Read article <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M5 12h14"/><path d="M12 5l7 7-7 7"/></svg></span>' +
      '</div>' +
    '</a>';
  }

  // ==================================================
  // BLOG POST
  // ==================================================
  if (page === 'blog-post.html') {
    const slug = new URLSearchParams(location.search).get('slug') || POSTS[0].slug;
    const post = POSTS.find(p => p.slug === slug) || POSTS[0];
    document.title = post.title + ' — Haneef Sports Blog';
    $('post-crumb').textContent = post.title;
    $('post-hero-meta').innerHTML = '<div class="post-meta" style="margin-bottom:12px;"><span class="post-tag">' + esc(post.category) + '</span><span>' + esc(fmtDate(post.date)) + '</span><span>&middot;</span><span>' + esc(post.readTime) + '</span><span>&middot;</span><span>' + esc(post.author) + '</span></div>';
    $('post-title').textContent = post.title;
    $('post-cover').src = post.image;
    $('post-cover').alt = post.title;
    $('post-body').innerHTML = post.body.map(p => '<p>' + esc(p) + '</p>').join('');
    $('related-posts').innerHTML = POSTS.filter(p => p.slug !== post.slug).slice(0, 3).map(postCardHTML).join('');
  }

  // ==================================================
  // CHECKOUT
  // ==================================================
  if (page === 'checkout.html') {
    const cart = Store.getCart();
    const rates = Store.SHIPPING_RATES;
    let shippingMethod = 'standard';

    if (cart.length === 0) {
      $('checkout-empty').classList.remove('hidden');
      return;
    }
    $('checkout-main').classList.remove('hidden');

    function shippingCost(method) {
      if (method === 'standard' && Store.subtotal() >= Store.FREE_SHIPPING) return 0;
      return rates[method].price;
    }

    function renderSummary() {
      const items = Store.getCart();
      $('summary-items').innerHTML = items.map(item => {
        const p = Store.getProduct(item.productId);
        if (!p) return '';
        return '<div class="summary-item">' +
          '<img src="' + esc(p.image) + '" alt="' + esc(p.name) + '" />' +
          '<div><p class="summary-item-name">' + esc(p.name) + '</p><p class="summary-item-meta">Size ' + esc(item.size) + ' &middot; Qty ' + item.qty + '</p></div>' +
          '<span class="summary-item-price">' + fmt(p.price * item.qty) + '</span>' +
        '</div>';
      }).join('');

      const sub = Store.subtotal();
      const ship = shippingCost(shippingMethod);
      const tax = (sub + ship) * 0.08;
      $('co-subtotal').textContent = fmt(sub);
      $('co-shipping').textContent = ship === 0 ? 'FREE' : fmt(ship);
      $('co-tax').textContent = fmt(tax);
      $('co-total').textContent = fmt(sub + ship + tax);
    }

    function renderShippingOptions() {
      $('shipping-options').innerHTML = Object.keys(rates).map(key => {
        const r = rates[key];
        const cost = shippingCost(key);
        return '<label class="radio-card' + (key === shippingMethod ? ' is-selected' : '') + '" data-shipping="' + key + '">' +
          '<input type="radio" name="shipping" value="' + key + '"' + (key === shippingMethod ? ' checked' : '') + ' />' +
          '<div class="radio-card-body">' +
            '<div><p class="radio-card-title">' + esc(r.label) + '</p><p class="radio-card-meta">' + esc(r.eta) + '</p></div>' +
            '<span class="radio-card-price">' + (cost === 0 ? 'FREE' : fmt(cost)) + '</span>' +
          '</div>' +
        '</label>';
      }).join('');
    }
    renderShippingOptions();
    renderSummary();

    $('shipping-options').addEventListener('change', (e) => {
      shippingMethod = e.target.value;
      renderShippingOptions();
      renderSummary();
    });

    qsa('.radio-card[data-payment]').forEach(card => {
      card.addEventListener('click', () => {
        qsa('.radio-card[data-payment]').forEach(c => {
          c.classList.remove('is-selected');
          c.querySelector('input').checked = false;
        });
        card.classList.add('is-selected');
        card.querySelector('input').checked = true;
        $('card-fields').style.display = card.getAttribute('data-payment') === 'card' ? '' : 'none';
      });
    });

    // Prefill from logged-in user
    const user = Store.getUser();
    if (user) {
      $('co-email').value = user.email || '';
      if (user.profile) {
        $('co-first').value = user.profile.firstName || '';
        $('co-last').value = user.profile.lastName || '';
        $('co-phone').value = user.profile.phone || '';
        $('co-address').value = user.profile.address || '';
      }
    }

    $('checkout-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const msg = $('checkout-message');
      msg.className = 'form-message';
      const required = ['co-first', 'co-last', 'co-email', 'co-phone', 'co-address', 'co-city', 'co-zip'];
      for (const id of required) {
        if (!$(id).value.trim()) {
          msg.textContent = 'Please complete all required shipping fields.';
          msg.classList.add('is-visible', 'error');
          $(id).focus();
          return;
        }
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test($('co-email').value.trim())) {
        msg.textContent = 'Please enter a valid email address.';
        msg.classList.add('is-visible', 'error');
        return;
      }

      const sub = Store.subtotal();
      const ship = shippingCost(shippingMethod);
      const tax = (sub + ship) * 0.08;
      const order = {
        id: 'HS-' + new Date().getFullYear() + '-' + Math.floor(1000 + Math.random() * 9000),
        date: new Date().toISOString(),
        status: 'Processing',
        email: $('co-email').value.trim(),
        customer: ($('co-first').value.trim() + ' ' + $('co-last').value.trim()),
        address: [
          $('co-address').value.trim(),
          $('co-apt').value.trim(),
          $('co-city').value.trim() + ' ' + $('co-zip').value.trim(),
          $('co-country').value
        ].filter(Boolean).join(', '),
        shipping: { method: shippingMethod, label: rates[shippingMethod].label, eta: rates[shippingMethod].eta, cost: ship },
        payment: (document.querySelector('input[name="payment"]:checked') || {}).value || 'card',
        items: Store.getCart().map(i => {
          const p = Store.getProduct(i.productId);
          return { productId: i.productId, name: p ? p.name : i.productId, size: i.size, qty: i.qty, price: p ? p.price : 0 };
        }),
        subtotal: sub,
        tax,
        total: sub + ship + tax
      };

      Store.addOrder(order);
      Store.clearCart();
      UI.renderCartDrawer();

      $('checkout-main').classList.add('hidden');
      $('checkout-confirmation').innerHTML =
        '<div class="confirmation-box">' +
          '<div class="confirmation-icon" aria-hidden="true"><svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M20 6L9 17l-5-5"/></svg></div>' +
          '<h2>Order confirmed!</h2>' +
          '<p>Thank you, <strong>' + esc(order.customer) + '</strong>. Your order is being prepared and we\'ll email updates to <strong>' + esc(order.email) + '</strong>.</p>' +
          '<div class="order-id-pill">Order #' + esc(order.id) + '</div>' +
          '<p style="font-size:14px;">Estimated delivery: <strong>' + esc(order.shipping.eta) + '</strong> &middot; Total paid: <strong>' + fmt(order.total) + '</strong></p>' +
          '<div class="confirmation-actions">' +
            '<a class="btn btn-primary" href="delivery.html#track">Track your order</a>' +
            '<a class="btn btn-ghost-dark" href="account.html">View my account</a>' +
            '<a class="btn btn-ghost-dark" href="products.html">Continue shopping</a>' +
          '</div>' +
        '</div>';
      $('checkout-confirmation').classList.remove('hidden');
      showToast('Order placed successfully!');
      window.scrollTo({ top: 260, behavior: 'smooth' });
    });
  }

  // ==================================================
  // CUSTOMER ACCOUNT
  // ==================================================
  if (page === 'account.html') {
    function renderAccount() {
      const user = Store.getUser();
      $('auth-view').classList.toggle('hidden', !!user);
      $('dashboard-view').classList.toggle('hidden', !user);
      if (!user) return;

      $('account-name').textContent = user.name;
      $('account-email').textContent = user.email;
      $('account-avatar').textContent = (user.name || 'H').charAt(0).toUpperCase();
      $('prof-name').value = (user.profile && user.profile.name) || user.name;
      $('prof-email').value = user.email;
      $('prof-phone').value = (user.profile && user.profile.phone) || '';
      $('prof-address').value = (user.profile && user.profile.address) || '';

      const orders = Store.getOrders().filter(o => !o.email || o.email.toLowerCase() === user.email.toLowerCase());
      $('stat-orders').textContent = String(orders.length);
      $('stat-spent').textContent = fmt(orders.reduce((s, o) => s + (o.total || 0), 0));
      $('stat-cart').textContent = String(Store.cartCount());

      const ordersHTML = orders.length ? orders.map(orderHTML).join('') : '<div class="empty-state">No orders yet. <a class="btn btn-primary" href="products.html">Start shopping</a></div>';
      $('orders-list').innerHTML = ordersHTML;
      $('overview-recent').innerHTML = orders.length ? orders.slice(0, 2).map(orderHTML).join('') : '<div class="empty-state">You haven\'t placed any orders yet.</div>';
    }

    function orderHTML(o) {
      return '<div class="order-card">' +
        '<div class="order-card-top">' +
          '<div><p class="order-card-id">#' + esc(o.id) + '</p><p class="order-card-date">Placed ' + esc(fmtDate(o.date)) + ' &middot; ' + esc(o.shipping ? o.shipping.label : 'Standard') + '</p></div>' +
          '<span class="status-pill">' + esc(o.status || 'Processing') + '</span>' +
        '</div>' +
        '<div class="order-card-items">' + (o.items || []).map(i =>
          '<div class="order-line"><span>' + esc(i.qty) + ' &times; ' + esc(i.name) + ' (' + esc(i.size) + ')</span><span>' + fmt((i.price || 0) * i.qty) + '</span></div>'
        ).join('') + '</div>' +
        '<div class="order-card-total">Total: ' + fmt(o.total || 0) + '</div>' +
      '</div>';
    }

    renderAccount();

    // Auth tabs
    qsa('[data-auth]').forEach(btn => {
      btn.addEventListener('click', () => {
        qsa('[data-auth]').forEach(b => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        const isLogin = btn.getAttribute('data-auth') === 'login';
        $('login-form').classList.toggle('hidden', !isLogin);
        $('register-form').classList.toggle('hidden', isLogin);
      });
    });

    function showFormMsg(id, text, ok) {
      const el = $(id);
      el.textContent = text;
      el.className = 'form-message is-visible ' + (ok ? 'success' : 'error');
    }

    $('login-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const r = Store.login($('login-email').value, $('login-password').value);
      if (!r.ok) { showFormMsg('login-message', r.error, false); return; }
      renderAccount();
      showToast('Welcome back, ' + r.user.name + '!');
    });

    $('register-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const name = $('reg-name').value.trim();
      const email = $('reg-email').value.trim();
      const pw = $('reg-password').value;
      if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || pw.length < 6) {
        showFormMsg('register-message', 'Enter your name, a valid email, and a password of at least 6 characters.', false);
        return;
      }
      const r = Store.register(name, email, pw);
      if (!r.ok) { showFormMsg('register-message', r.error, false); return; }
      renderAccount();
      showToast('Account created! Welcome to Haneef Sports.');
    });

    // Dashboard panels
    qsa('[data-panel]').forEach(btn => {
      btn.addEventListener('click', () => {
        qsa('[data-panel]').forEach(b => b.classList.remove('is-active'));
        qsa('.account-panel').forEach(p => p.classList.remove('is-active'));
        btn.classList.add('is-active');
        $('panel-' + btn.getAttribute('data-panel')).classList.add('is-active');
      });
    });

    $('logout-btn').addEventListener('click', () => {
      Store.logout();
      renderAccount();
      showToast('You have been signed out.');
    });

    $('profile-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const user = Store.getUser();
      if (!user) return;
      const name = $('prof-name').value.trim();
      if (!name) { showFormMsg('profile-message', 'Please enter your name.', false); return; }
      user.name = name;
      user.profile = {
        name,
        phone: $('prof-phone').value.trim(),
        address: $('prof-address').value.trim()
      };
      Store.setUser(user);
      renderAccount();
      showFormMsg('profile-message', 'Your profile has been saved.', true);
    });
  }

  // ==================================================
  // DELIVERY & TRACKING
  // ==================================================
  if (page === 'delivery.html') {
    $('delivery-faq').innerHTML = UI.faqHTML(Store.FAQS);
    UI.bindFaq($('delivery-faq'));

    $('tracker-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const code = $('tracker-input').value.trim().toUpperCase();
      const msg = $('tracker-message');
      const result = $('tracker-result');
      msg.className = 'form-message';
      result.classList.remove('is-visible');
      if (!code) {
        msg.textContent = 'Please enter an order number.';
        msg.classList.add('is-visible', 'error');
        return;
      }
      const order = Store.getOrders().find(o => o.id.toUpperCase() === code);
      if (!order) {
        msg.textContent = 'No order found with that number. Demo orders placed on this device will appear here.';
        msg.classList.add('is-visible', 'error');
        return;
      }
      msg.className = 'form-message';
      const steps = ['Order Placed', 'Packed', 'In Transit', 'Delivered'];
      result.innerHTML =
        '<div class="notice-box" style="margin-bottom:8px;"><span><strong>Order #' + esc(order.id) + '</strong> &middot; Placed ' + esc(fmtDate(order.date)) +
        ' &middot; ' + esc(order.shipping ? order.shipping.label : 'Standard Delivery') + '<br/>' + esc(order.shipping ? order.shipping.eta : '3–5 business days') + '</span></div>' +
        '<div class="tracking-steps">' + steps.map((s, i) =>
          '<div class="tracking-step' + (i <= 1 ? ' is-done' : '') + '"><strong>' + s + '</strong><span>' + (i <= 1 ? 'Completed' : 'Pending') + '</span></div>'
        ).join('') + '</div>';
      result.classList.add('is-visible');
    });

    // Pre-fill from URL (e.g. delivery.html?order=HS-2026-1234)
    const orderParam = new URLSearchParams(location.search).get('order');
    if (orderParam) {
      $('tracker-input').value = orderParam;
      $('tracker-form').requestSubmit();
    }
  }
})();
