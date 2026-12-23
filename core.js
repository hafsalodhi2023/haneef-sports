/**
 * Haneef Sports — Shared site shell
 * Header, search, cart drawer, quick-view modal, toasts, newsletter, footer.
 */
(() => {
  'use strict';

  const Store = window.HaneefStore;
  const esc = Store.escapeHTML;
  const fmt = Store.formatPrice;
  const FREE = Store.FREE_SHIPPING;

  const $ = (id) => document.getElementById(id);
  const qsa = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

  // --------------------------------------------------
  // TOASTS
  // --------------------------------------------------
  function showToast(messageHTML) {
    const wrap = $('toast-wrap');
    if (!wrap) return;
    const el = document.createElement('div');
    el.className = 'toast';
    el.innerHTML =
      '<span class="toast-icon" aria-hidden="true">' +
        '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M8 12l3 3 5-6"/></svg>' +
      '</span>' +
      '<span class="toast-msg">' + messageHTML + '</span>';
    wrap.appendChild(el);
    setTimeout(() => el.remove(), 3000);
  }

  // --------------------------------------------------
  // HEADER / NAV / SEARCH
  // --------------------------------------------------
  const header = $('site-header');
  const navToggle = $('nav-toggle');
  const navMenu = $('nav-menu');
  const searchToggle = $('search-toggle');
  const searchBar = $('search-bar');
  const searchInput = $('product-search');
  const searchClose = $('search-close');
  const cartBtn = $('cart-btn');
  const cartDrawer = $('cart-drawer');
  const cartBackdrop = $('cart-backdrop');
  const cartClose = $('cart-close');
  const cartItemsEl = $('cart-items');
  const cartFooter = $('cart-footer');
  const cartCount = $('cart-count');
  const cartTitleCount = $('cart-title-count');
  const cartSubtotal = $('cart-subtotal');
  const cartShippingMsg = $('cart-shipping-msg');
  const cartShippingFill = $('cart-shipping-fill');
  const checkoutBtn = $('checkout-btn');
  const continueShopping = $('continue-shopping');
  const modal = $('product-modal');
  const backToTop = $('back-to-top');

  function closeMobileNav() {
    if (!navMenu) return;
    navMenu.classList.remove('is-open');
    if (navToggle) {
      navToggle.classList.remove('is-open');
      navToggle.setAttribute('aria-expanded', 'false');
      navToggle.setAttribute('aria-label', 'Open menu');
    }
    document.body.classList.remove('nav-open');
  }

  function openSearch() {
    if (!searchBar) return;
    searchBar.classList.add('is-open');
    searchBar.setAttribute('aria-hidden', 'false');
    searchToggle.setAttribute('aria-expanded', 'true');
    setTimeout(() => searchInput && searchInput.focus(), 50);
  }

  function closeSearch() {
    if (!searchBar) return;
    searchBar.classList.remove('is-open');
    searchBar.setAttribute('aria-hidden', 'true');
    searchToggle.setAttribute('aria-expanded', 'false');
  }

  function syncBodyLock() {
    const locked =
      (modal && modal.classList.contains('is-open')) ||
      (cartDrawer && cartDrawer.classList.contains('is-open')) ||
      (navMenu && navMenu.classList.contains('is-open'));
    document.body.classList.toggle('modal-open', locked);
  }

  // --------------------------------------------------
  // CART DRAWER
  // --------------------------------------------------
  function renderCartDrawer() {
    if (!cartItemsEl) return;
    const cart = Store.getCart();
    const count = Store.cartCount();
    const subtotal = Store.subtotal();

    if (cartCount) cartCount.textContent = String(count);
    if (cartTitleCount) cartTitleCount.textContent = '(' + count + ')';
    if (cartSubtotal) cartSubtotal.textContent = fmt(subtotal);

    const remaining = Math.max(0, FREE - subtotal);
    const progress = subtotal <= 0 ? 0 : Math.min(100, (subtotal / FREE) * 100);
    if (cartShippingFill) {
      cartShippingFill.style.width = progress + '%';
      cartShippingFill.classList.toggle('free', subtotal > 0 && remaining === 0);
    }
    if (cartShippingMsg) {
      if (subtotal === 0) {
        cartShippingMsg.innerHTML = 'Add <strong>' + fmt(FREE) + '</strong> for free shipping.';
      } else if (remaining > 0) {
        cartShippingMsg.innerHTML = 'You\'re <strong>' + fmt(remaining) + '</strong> away from free shipping.';
      } else {
        cartShippingMsg.innerHTML = '<strong>Nice!</strong> Your order qualifies for free shipping.';
      }
    }

    if (cart.length === 0) {
      if (cartFooter) cartFooter.classList.add('is-empty');
      cartItemsEl.innerHTML =
        '<div class="cart-empty">' +
          '<div class="cart-empty-icon" aria-hidden="true">' +
            '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M6 8V6a6 6 0 1 1 12 0v2"/><path d="M3 8h18l-1 13H4L3 8z"/></svg>' +
          '</div>' +
          '<h3>Your cart is empty</h3>' +
          '<p>Looks like you haven\'t added anything yet. Let\'s fix that.</p>' +
          '<a class="btn btn-primary" href="products.html">Start shopping</a>' +
        '</div>';
      return;
    }

    if (cartFooter) cartFooter.classList.remove('is-empty');
    cartItemsEl.innerHTML = cart.map(item => {
      const p = Store.getProduct(item.productId);
      if (!p) return '';
      return '' +
        '<div class="cart-item" data-key="' + esc(item.key) + '">' +
          '<a href="product.html?id=' + encodeURIComponent(p.id) + '"><img class="cart-item-img" src="' + esc(p.image) + '" alt="' + esc(p.name) + '" loading="lazy" /></a>' +
          '<div class="cart-item-info">' +
            '<div class="cart-item-top">' +
              '<p class="cart-item-name"><a href="product.html?id=' + encodeURIComponent(p.id) + '">' + esc(p.name) + '</a></p>' +
              '<button class="cart-item-remove" data-action="remove" data-key="' + esc(item.key) + '" aria-label="Remove ' + esc(p.name) + '">' +
                '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>' +
              '</button>' +
            '</div>' +
            '<p class="cart-item-variant">Size: ' + esc(item.size) + '</p>' +
            '<div class="cart-item-bottom">' +
              '<div class="cart-qty" aria-label="Quantity controls">' +
                '<button class="cart-qty-btn" data-action="decrease" data-key="' + esc(item.key) + '" aria-label="Decrease quantity">-</button>' +
                '<span class="cart-qty-num" aria-label="Quantity">' + item.qty + '</span>' +
                '<button class="cart-qty-btn" data-action="increase" data-key="' + esc(item.key) + '" aria-label="Increase quantity">+</button>' +
              '</div>' +
              '<span class="cart-item-price">' + fmt(p.price * item.qty) + '</span>' +
            '</div>' +
          '</div>' +
        '</div>';
    }).join('');
  }

  function openCart() {
    closeModal();
    if (!cartDrawer) return;
    renderCartDrawer();
    cartDrawer.classList.add('is-open');
    cartDrawer.setAttribute('aria-hidden', 'false');
    syncBodyLock();
  }

  function closeCart() {
    if (!cartDrawer) return;
    cartDrawer.classList.remove('is-open');
    cartDrawer.setAttribute('aria-hidden', 'true');
    syncBodyLock();
  }

  function bumpCart() {
    renderCartDrawer();
    if (cartCount) {
      cartCount.classList.remove('pop');
      void cartCount.offsetWidth;
      cartCount.classList.add('pop');
    }
  }

  function addToCart(productId, size, qty = 1, openDrawer = true) {
    const p = Store.addToCart(productId, size, qty);
    if (!p) return;
    bumpCart();
    showToast('<strong>' + esc(p.name) + '</strong> added to your cart.');
    if (openDrawer) openCart();
  }

  // --------------------------------------------------
  // QUICK VIEW MODAL
  // --------------------------------------------------
  let modalProduct = null;
  let modalQty = 1;
  let modalSize = null;

  function renderModalSizes() {
    const wrap = $('modal-sizes');
    if (!wrap || !modalProduct) return;
    wrap.innerHTML = modalProduct.sizes.map(size =>
      '<button type="button" class="size-btn' + (size === modalSize ? ' is-selected' : '') + '" data-size="' + esc(size) + '">' + esc(size) + '</button>'
    ).join('');
  }

  function setModalQty(v) {
    const n = Math.floor(Number(v));
    modalQty = Math.min(10, Math.max(1, Number.isFinite(n) ? n : 1));
    const input = $('qty-input');
    if (input) input.value = String(modalQty);
  }

  function openModal(productId) {
    const p = Store.getProduct(productId);
    if (!modal || !p) return;
    modalProduct = p;
    modalQty = 1;
    modalSize = p.defaultSize;

    $('modal-img').src = p.image;
    $('modal-img').alt = p.name;
    $('modal-category').textContent = p.categoryLabel;
    $('modal-title').textContent = p.name;
    $('modal-rating').innerHTML = Store.starHTML(p.rating);
    $('modal-reviews').textContent = p.rating.toFixed(1) + ' (' + p.reviews + ' reviews)';
    $('modal-price').textContent = fmt(p.price);
    $('modal-description').textContent = p.description;
    setModalQty(1);

    const badge = $('modal-badge');
    if (p.badge) {
      badge.textContent = p.badge;
      badge.className = 'product-badge modal-badge ' + (p.badgeClass || '');
      badge.style.display = '';
    } else {
      badge.textContent = '';
      badge.className = 'product-badge modal-badge';
      badge.style.display = 'none';
    }
    renderModalSizes();

    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    syncBodyLock();
    requestAnimationFrame(() => $('modal-close').focus({ preventScroll: true }));
  }

  function closeModal() {
    if (!modal) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    syncBodyLock();
    modalProduct = null;
  }

  // --------------------------------------------------
  // PRODUCT CARD MARKUP (shared by home + products + related)
  // --------------------------------------------------
  function productCardHTML(p) {
    const badge = p.badge
      ? '<span class="product-badge ' + esc(p.badgeClass || '') + '">' + esc(p.badge) + '</span>'
      : '';
    const detailURL = 'product.html?id=' + encodeURIComponent(p.id);
    return '' +
      '<article class="product-card" data-product-id="' + esc(p.id) + '">' +
        '<div class="product-media">' +
          '<button class="product-media-btn" data-action="quick-view" data-id="' + esc(p.id) + '" aria-label="Quick view ' + esc(p.name) + '">' +
            '<img src="' + esc(p.image) + '" alt="' + esc(p.name) + '" loading="lazy" />' +
          '</button>' +
          badge +
        '</div>' +
        '<div class="product-info">' +
          '<p class="product-category">' + esc(p.categoryLabel) + '</p>' +
          '<h3 class="product-name"><a href="' + detailURL + '">' + esc(p.name) + '</a></h3>' +
          '<div class="product-bottom">' +
            '<span class="product-price">' + fmt(p.price) + '</span>' +
            '<span class="product-rating" aria-label="Rated ' + p.rating + ' out of 5">' +
              Store.starHTML(p.rating) +
              '<span class="rating-num">' + p.rating.toFixed(1) + '</span>' +
            '</span>' +
          '</div>' +
          '<p class="product-feedback">' +
            '<span>' + p.reviews + ' customer reviews</span>' +
            '<a href="' + detailURL + '#reviews">Read feedback &rarr;</a>' +
          '</p>' +
          '<div class="product-card-actions">' +
            '<button class="quick-add-btn" data-add-to-cart data-id="' + esc(p.id) + '" data-size="' + esc(p.defaultSize) + '">' +
              '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 8V6a6 6 0 1 1 12 0v2"/><path d="M3 8h18l-1 13H4L3 8z"/></svg>' +
              '<span>Add to cart</span>' +
            '</button>' +
            '<button class="quick-view-btn" data-action="quick-view" data-id="' + esc(p.id) + '" aria-label="Quick view ' + esc(p.name) + '">View</button>' +
          '</div>' +
        '</div>' +
      '</article>';
  }

  // --------------------------------------------------
  // FAQ ACCORDION BUILDER
  // --------------------------------------------------
  function faqHTML(list) {
    return list.map((item, i) =>
      '<div class="faq-item' + (i === 0 ? ' is-open' : '') + '">' +
        '<button class="faq-question" type="button" aria-expanded="' + (i === 0 ? 'true' : 'false') + '">' +
          '<span>' + esc(item.q) + '</span>' +
          '<span class="faq-icon" aria-hidden="true"></span>' +
        '</button>' +
        '<div class="faq-answer"><p>' + esc(item.a) + '</p></div>' +
      '</div>'
    ).join('');
  }

  function bindFaq(scope = document) {
    qsa('.faq-question', scope).forEach(btn => {
      btn.addEventListener('click', () => {
        const item = btn.closest('.faq-item');
        const isOpen = item.classList.toggle('is-open');
        btn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      });
    });
  }

  // --------------------------------------------------
  // INIT SHARED SHELL
  // --------------------------------------------------
  function initShell() {
    const yearEl = $('footer-year');
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());

    // Active nav link
    const current = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
    qsa('.nav-link').forEach(link => {
      const href = (link.getAttribute('href') || '').toLowerCase();
      if (href === current || (current === 'product.html' && href === 'products.html') || (current === 'blog-post.html' && href === 'blog.html')) {
        link.classList.add('is-active');
      }
    });

    renderCartDrawer();

    // Scroll effects
    const onScroll = () => {
      if (header) header.classList.toggle('scrolled', window.scrollY > 10);
      if (backToTop) backToTop.classList.toggle('is-visible', window.scrollY > 700);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // Mobile nav
    if (navToggle && navMenu) {
      navToggle.addEventListener('click', () => {
        const isOpen = navMenu.classList.toggle('is-open');
        navToggle.classList.toggle('is-open', isOpen);
        navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
        navToggle.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
        document.body.classList.toggle('nav-open', isOpen);
      });
      qsa('.nav-link', navMenu).forEach(link => link.addEventListener('click', closeMobileNav));
    }

    // Search bar
    if (searchToggle && searchBar) {
      searchToggle.addEventListener('click', () => {
        if (searchBar.classList.contains('is-open')) {
          closeSearch();
          if (searchInput) {
            searchInput.value = '';
            const ev = new CustomEvent('haneef:search', { detail: '' });
            document.dispatchEvent(ev);
          }
        } else {
          openSearch();
        }
      });
      if (searchClose) {
        searchClose.addEventListener('click', () => {
          closeSearch();
          if (searchInput) {
            searchInput.value = '';
            document.dispatchEvent(new CustomEvent('haneef:search', { detail: '' }));
          }
        });
      }
      if (searchInput) {
        searchInput.addEventListener('input', () => {
          document.dispatchEvent(new CustomEvent('haneef:search', { detail: searchInput.value.trim() }));
        });
        searchInput.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' && searchInput.value.trim()) {
            e.preventDefault();
            window.location.href = 'products.html?q=' + encodeURIComponent(searchInput.value.trim());
          }
        });
      }
    }

    // Cart drawer
    if (cartBtn) cartBtn.addEventListener('click', openCart);
    if (cartBackdrop) cartBackdrop.addEventListener('click', closeCart);
    if (cartClose) cartClose.addEventListener('click', closeCart);
    if (continueShopping) continueShopping.addEventListener('click', closeCart);

    if (cartItemsEl) {
      cartItemsEl.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-action]');
        if (!btn) return;
        const action = btn.getAttribute('data-action');
        const key = btn.getAttribute('data-key');
        if (!key) return;
        if (action === 'increase') Store.updateCartQty(key, 1);
        if (action === 'decrease') Store.updateCartQty(key, -1);
        if (action === 'remove') Store.removeCartItem(key);
        renderCartDrawer();
      });
      cartItemsEl.addEventListener('click', (e) => {
        if (e.target.closest('a')) closeCart();
      });
    }
    if (checkoutBtn) {
      checkoutBtn.addEventListener('click', () => {
        if (Store.cartCount() === 0) return;
        window.location.href = 'checkout.html';
      });
    }

    // Quick-view modal bindings
    if (modal) {
      $('modal-backdrop').addEventListener('click', closeModal);
      $('modal-close').addEventListener('click', closeModal);
      $('modal-sizes').addEventListener('click', (e) => {
        const btn = e.target.closest('.size-btn');
        if (!btn) return;
        modalSize = btn.getAttribute('data-size');
        renderModalSizes();
      });
      $('qty-decrease').addEventListener('click', () => setModalQty(modalQty - 1));
      $('qty-increase').addEventListener('click', () => setModalQty(modalQty + 1));
      $('qty-input').addEventListener('input', (e) => setModalQty(e.target.value));
      $('qty-input').addEventListener('blur', (e) => setModalQty(e.target.value));
      $('modal-add-cart').addEventListener('click', () => {
        if (!modalProduct) return;
        const id = modalProduct.id;
        const size = modalSize;
        const qty = modalQty;
        closeModal();
        addToCart(id, size, qty, true);
      });
    }

    // Delegated quick-view triggers anywhere on page
    document.addEventListener('click', (e) => {
      const trigger = e.target.closest('[data-action="quick-view"]');
      if (trigger) {
        e.preventDefault();
        openModal(trigger.getAttribute('data-id'));
        return;
      }
      const filterLink = e.target.closest('[data-filter-link]');
      if (filterLink) {
        e.preventDefault();
        const cat = filterLink.getAttribute('data-filter-link') || 'all';
        window.location.href = 'products.html' + (cat === 'all' ? '' : '?category=' + encodeURIComponent(cat));
        return;
      }
      const addBtn = e.target.closest('[data-add-to-cart]');
      if (addBtn) {
        e.preventDefault();
        const id = addBtn.getAttribute('data-id');
        const size = addBtn.getAttribute('data-size') || (Store.getProduct(id) || {}).defaultSize;
        const qty = Number(addBtn.getAttribute('data-qty') || 1);
        addToCart(id, size, qty, true);
      }
    });

    // Newsletter
    const newsletterForm = $('newsletter-form');
    if (newsletterForm) {
      newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const input = $('newsletter-email');
        const note = $('newsletter-note');
        const email = (input.value || '').trim();
        const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
        note.className = 'form-note';
        if (!valid) {
          note.textContent = 'Please enter a valid email address.';
          note.classList.add('error');
          input.focus();
          return;
        }
        note.textContent = 'Thanks! You\'re in. Check your inbox for your 10% welcome code.';
        note.classList.add('success');
        newsletterForm.reset();
        showToast('Welcome to Haneef Sports! Your 10% code is on its way.');
      });
    }

    // Back to top
    if (backToTop) {
      backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
    }

    // Placeholder links
    document.addEventListener('click', (e) => {
      const ph = e.target.closest('.footer-placeholder, [data-placeholder]');
      if (ph) {
        e.preventDefault();
        showToast('This page is coming soon.');
      }
    });

    // Keyboard
    document.addEventListener('keydown', (e) => {
      if (e.key !== 'Escape') return;
      if (modal && modal.classList.contains('is-open')) { closeModal(); return; }
      if (cartDrawer && cartDrawer.classList.contains('is-open')) { closeCart(); return; }
      if (searchBar && searchBar.classList.contains('is-open')) { closeSearch(); return; }
      closeMobileNav();
    });

    document.addEventListener('click', (e) => {
      if (navMenu && navMenu.classList.contains('is-open') && header && !header.contains(e.target)) {
        closeMobileNav();
      }
    });

    window.addEventListener('storage', (e) => {
      if (e.key === Store.KEYS.cart) renderCartDrawer();
    });

    bindFaq();
  }

  window.HaneefUI = {
    $,
    qsa,
    showToast,
    openCart,
    closeCart,
    renderCartDrawer,
    bumpCart,
    addToCart,
    openModal,
    closeModal,
    openSearch,
    closeSearch,
    closeMobileNav,
    productCardHTML,
    faqHTML,
    bindFaq,
    initShell
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initShell);
  } else {
    initShell();
  }
})();
