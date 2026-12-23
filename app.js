/**
 * Haneef Sports — Home page controller
 * Catalog filters + customer feedback / ratings block
 */
(() => {
  'use strict';

  const Store = window.HaneefStore;
  const UI = window.HaneefUI;
  const PRODUCTS = Store.PRODUCTS;
  const esc = Store.escapeHTML;

  let activeFilter = 'all';
  let activeSort = 'featured';
  let searchQuery = '';

  const grid = UI.$('product-grid');
  if (!grid) return; // only run on home page

  const noResults = UI.$('no-results');
  const countEl = UI.$('product-count-num');
  const pills = UI.qsa('.pill[data-filter]');
  const sortSelect = UI.$('sort-select');

  function getVisible() {
    let list = PRODUCTS.slice();
    if (activeFilter !== 'all') list = list.filter(p => p.category === activeFilter);
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      list = list.filter(p => (p.name + ' ' + p.categoryLabel + ' ' + p.description + ' ' + p.sport).toLowerCase().includes(q));
    }
    switch (activeSort) {
      case 'price-low': list.sort((a, b) => a.price - b.price || a.featured - b.featured); break;
      case 'price-high': list.sort((a, b) => b.price - a.price || a.featured - b.featured); break;
      case 'rating': list.sort((a, b) => b.rating - a.rating || b.reviews - a.reviews); break;
      case 'newest': list.sort((a, b) => new Date(b.date) - new Date(a.date)); break;
      default: list.sort((a, b) => a.featured - b.featured);
    }
    return list;
  }

  function render() {
    const list = getVisible();
    if (countEl) countEl.textContent = String(list.length);
    if (list.length === 0) {
      grid.innerHTML = '';
      if (noResults) noResults.classList.remove('hidden');
      return;
    }
    if (noResults) noResults.classList.add('hidden');
    grid.innerHTML = list.map(UI.productCardHTML).join('');
  }

  function setFilter(filter) {
    activeFilter = filter;
    pills.forEach(p => {
      const on = p.getAttribute('data-filter') === filter;
      p.classList.toggle('is-active', on);
      p.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    render();
  }

  // URL query support (e.g. index.html?category=footwear)
  const params = new URLSearchParams(location.search);
  const initialCat = params.get('category');
  if (initialCat) setFilter(initialCat);
  else render();

  pills.forEach(p => p.addEventListener('click', () => setFilter(p.getAttribute('data-filter'))));
  if (sortSelect) sortSelect.addEventListener('change', (e) => {
    activeSort = e.target.value;
    render();
  });

  document.addEventListener('haneef:search', (e) => {
    searchQuery = (e.detail || '').trim();
    render();
    if (searchQuery) {
      const shop = UI.$('shop');
      if (shop) {
        const top = shop.getBoundingClientRect().top;
        if (top > innerHeight * 0.6 || top < -200) shop.scrollIntoView({ behavior: 'smooth' });
      }
    }
  });

  // --------------------------------------------------
  // CUSTOMER FEEDBACK / RATINGS UNDER PRODUCTS
  // --------------------------------------------------
  const feedbackSelect = UI.$('feedback-product');
  if (!feedbackSelect) return;

  let feedbackProductId = PRODUCTS[0].id;
  let pickedStars = 5;

  feedbackSelect.innerHTML = PRODUCTS.map(p =>
    '<option value="' + esc(p.id) + '">' + esc(p.name) + ' (' + p.rating.toFixed(1) + ')</option>'
  ).join('');
  feedbackSelect.value = feedbackProductId;

  function paintFeedbackStars() {
    UI.qsa('#feedback-star-picker button').forEach(b => {
      b.classList.toggle('is-on', Number(b.getAttribute('data-star')) <= pickedStars);
    });
  }

  function renderFeedback() {
    const p = Store.getProduct(feedbackProductId);
    if (!p) return;

    const list = Store.getReviews(p.id);
    const count = p.reviews + list.length;
    const avg = (p.rating * p.reviews + list.reduce((s, r) => s + r.rating, 0)) / count;

    UI.$('feedback-avg').textContent = avg.toFixed(1);
    UI.$('feedback-stars').innerHTML = Store.starHTML(avg);
    UI.$('feedback-count').textContent = 'Based on ' + count + ' customer reviews';
    UI.$('feedback-view-all').href = 'product.html?id=' + encodeURIComponent(p.id) + '#reviews';
    UI.$('feedback-form-product').textContent = p.name;

    UI.$('feedback-list').innerHTML = list.slice(0, 4).map(r =>
      '<article class="feedback-card">' +
        '<div class="feedback-card-top">' +
          '<span class="feedback-card-name">' + esc(r.name) + (r.verified ? ' &middot; Verified' : '') + '</span>' +
          '<span class="feedback-card-date">' + esc(r.date) + '</span>' +
        '</div>' +
        Store.starHTML(r.rating) +
        '<h5>' + esc(r.title) + '</h5>' +
        '<p>' + esc(r.text) + '</p>' +
      '</article>'
    ).join('');
  }

  renderFeedback();
  paintFeedbackStars();

  feedbackSelect.addEventListener('change', () => {
    feedbackProductId = feedbackSelect.value;
    UI.$('feedback-message').className = 'form-message';
    renderFeedback();
  });

  UI.$('feedback-star-picker').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-star]');
    if (!btn) return;
    pickedStars = Number(btn.getAttribute('data-star'));
    paintFeedbackStars();
  });

  UI.$('feedback-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const msg = UI.$('feedback-message');
    const name = UI.$('feedback-name').value.trim();
    const title = UI.$('feedback-title-input').value.trim();
    const text = UI.$('feedback-text').value.trim();
    msg.className = 'form-message';
    if (!name || !title || text.length < 10) {
      msg.textContent = 'Please enter your name, a headline, and feedback of at least 10 characters.';
      msg.classList.add('is-visible', 'error');
      return;
    }
    Store.addReview(feedbackProductId, {
      name, title, text, rating: pickedStars,
      date: new Date().toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' }),
      verified: false
    });
    renderFeedback();
    UI.$('feedback-form').reset();
    pickedStars = 5;
    paintFeedbackStars();
    msg.textContent = 'Thank you! Your review has been published.';
    msg.classList.add('is-visible', 'success');
    UI.showToast('Thanks for sharing your feedback!');
  });
})();
