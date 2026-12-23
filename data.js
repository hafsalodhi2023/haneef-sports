/**
 * Haneef Sports — Shared catalog, content & client-side store
 * Used across all pages of the site.
 */
(() => {
  'use strict';

  const PRODUCTS = [
    {
      id: 'apx-001',
      name: 'Velocity Pro Runner',
      category: 'footwear',
      categoryLabel: 'Footwear',
      price: 129,
      rating: 4.8,
      reviews: 124,
      badge: 'Bestseller',
      badgeClass: 'badge-accent',
      sizes: ['7', '8', '9', '10', '11', '12'],
      defaultSize: '9',
      sku: 'HS-FW-001',
      sport: 'Running / Training',
      description: 'Built for speed and comfort. The Velocity Pro features responsive cushioning, a breathable mesh upper, and a grippy outsole that keeps you locked in from warm-up to finish line.',
      features: [
        'Responsive dual-density midsole for energy return',
        'Engineered breathable mesh upper',
        'High-traction rubber outsole',
        'Lightweight 248g (US 9)'
      ],
      image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=1000&auto=format&fit=crop',
      gallery: [
        'https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=1000&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1552346154-21d32810aba3?q=80&w=1000&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1608231387042-66d1773070a5?q=80&w=1000&auto=format&fit=crop'
      ],
      featured: 1,
      date: '2025-11-10'
    },
    {
      id: 'apx-002',
      name: 'AeroFlex Training Tee',
      category: 'apparel',
      categoryLabel: 'Apparel',
      price: 45,
      rating: 4.7,
      reviews: 86,
      badge: 'New',
      badgeClass: '',
      sizes: ['S', 'M', 'L', 'XL', 'XXL'],
      defaultSize: 'M',
      sku: 'HS-AP-002',
      sport: 'Gym / Training',
      description: 'Lightweight, sweat-wicking, and ready for anything. The AeroFlex Tee moves with you through every rep, run, and recovery day.',
      features: ['Moisture-wicking performance fabric', 'Four-way stretch', 'Flatlock seams to prevent chafing', 'Athletic tailored fit'],
      image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=1000&auto=format&fit=crop',
      gallery: [
        'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=1000&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?q=80&w=1000&auto=format&fit=crop'
      ],
      featured: 2,
      date: '2026-02-15'
    },
    {
      id: 'apx-003',
      name: 'Carbon Strike Football',
      category: 'equipment',
      categoryLabel: 'Equipment',
      price: 65,
      rating: 4.9,
      reviews: 58,
      badge: 'Hot',
      badgeClass: 'badge-dark',
      sizes: ['Size 4', 'Size 5'],
      defaultSize: 'Size 5',
      sku: 'HS-EQ-003',
      sport: 'Football / Soccer',
      description: 'Precision-stitched for consistent flight and control. Match-ready grip and durability for training sessions and game day alike.',
      features: ['Thermally bonded panels', 'Textured grip surface', 'Butyl bladder for air retention', 'FIFA-quality construction'],
      image: 'https://images.unsplash.com/photo-1614632537423-1e6c2e7e0aab?q=80&w=1000&auto=format&fit=crop',
      gallery: [
        'https://images.unsplash.com/photo-1614632537423-1e6c2e7e0aab?q=80&w=1000&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?q=80&w=1000&auto=format&fit=crop'
      ],
      featured: 3,
      date: '2025-12-01'
    },
    {
      id: 'apx-004',
      name: 'Stealth Gym Duffle',
      category: 'accessories',
      categoryLabel: 'Accessories',
      price: 79,
      rating: 4.6,
      reviews: 42,
      badge: '',
      badgeClass: '',
      sizes: ['One Size'],
      defaultSize: 'One Size',
      sku: 'HS-AC-004',
      sport: 'Gym / Travel',
      description: 'Pack it all. The Stealth Duffle features a ventilated shoe compartment, water-resistant fabric, and smart pockets for your essentials.',
      features: ['Ventilated shoe compartment', 'Water-resistant 600D fabric', 'Padded adjustable shoulder strap', '42L capacity'],
      image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=1000&auto=format&fit=crop',
      gallery: ['https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=1000&auto=format&fit=crop'],
      featured: 4,
      date: '2025-10-05'
    },
    {
      id: 'apx-005',
      name: 'Titan Adjustable Dumbbells',
      category: 'equipment',
      categoryLabel: 'Equipment',
      price: 199,
      rating: 4.9,
      reviews: 73,
      badge: 'Top Rated',
      badgeClass: 'badge-accent',
      sizes: ['24kg Pair', '40kg Pair'],
      defaultSize: '24kg Pair',
      sku: 'HS-EQ-005',
      sport: 'Strength Training',
      description: 'A full rack in one compact set. Quick-adjust weights let you switch between exercises fast, perfect for home and gym training.',
      features: ['One-second dial adjustment', 'Anti-slip knurled handle', 'Compact space-saving design', 'Durable steel & neoprene build'],
      image: 'https://images.unsplash.com/photo-1586401100295-7a8096fd231a?q=80&w=1000&auto=format&fit=crop',
      gallery: ['https://images.unsplash.com/photo-1586401100295-7a8096fd231a?q=80&w=1000&auto=format&fit=crop'],
      featured: 5,
      date: '2025-09-18'
    },
    {
      id: 'apx-006',
      name: 'Pro Court Sneakers',
      category: 'footwear',
      categoryLabel: 'Footwear',
      price: 110,
      rating: 4.5,
      reviews: 64,
      badge: '',
      badgeClass: '',
      sizes: ['7', '8', '9', '10', '11', '12'],
      defaultSize: '9',
      sku: 'HS-FW-006',
      sport: 'Basketball / Court',
      description: 'Clean look, serious grip. The Pro Court delivers lateral support and all-day comfort on and off the court.',
      features: ['Herringbone traction pattern', 'Reinforced ankle support', 'Cushioned collar', 'Durable leather upper'],
      image: 'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?q=80&w=1000&auto=format&fit=crop',
      gallery: ['https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?q=80&w=1000&auto=format&fit=crop'],
      featured: 6,
      date: '2025-08-22'
    },
    {
      id: 'apx-007',
      name: 'Core Performance Hoodie',
      category: 'apparel',
      categoryLabel: 'Apparel',
      price: 85,
      rating: 4.8,
      reviews: 97,
      badge: 'Bestseller',
      badgeClass: 'badge-accent',
      sizes: ['S', 'M', 'L', 'XL', 'XXL'],
      defaultSize: 'M',
      sku: 'HS-AP-007',
      sport: 'Training / Lifestyle',
      description: 'Warm-up to wind-down. A premium heavyweight hoodie with a relaxed athletic fit, soft interior, and durable finish.',
      features: ['380gsm brushed fleece', 'Relaxed athletic cut', 'Double-layer hood', 'Kangaroo pocket'],
      image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=1000&auto=format&fit=crop',
      gallery: ['https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=1000&auto=format&fit=crop'],
      featured: 7,
      date: '2025-11-28'
    },
    {
      id: 'apx-008',
      name: 'Impact Sports Bottle',
      category: 'accessories',
      categoryLabel: 'Accessories',
      price: 32,
      rating: 4.7,
      reviews: 51,
      badge: 'New',
      badgeClass: '',
      sizes: ['750ml', '1L'],
      defaultSize: '750ml',
      sku: 'HS-AC-008',
      sport: 'Hydration',
      description: 'Stay cold for 24 hours. Double-wall insulated stainless steel with a leak-proof lid built for the gym bag.',
      features: ['24h cold / 12h hot', 'BPA-free stainless steel', 'Leak-proof flip lid', 'Fits standard cup holders'],
      image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?q=80&w=1000&auto=format&fit=crop',
      gallery: ['https://images.unsplash.com/photo-1602143407151-7111542de6e8?q=80&w=1000&auto=format&fit=crop'],
      featured: 8,
      date: '2026-03-01'
    },
    {
      id: 'apx-009',
      name: 'Haneef Match Basketball',
      category: 'equipment',
      categoryLabel: 'Equipment',
      price: 55,
      rating: 4.6,
      reviews: 39,
      badge: '',
      badgeClass: '',
      sizes: ['Size 6', 'Size 7'],
      defaultSize: 'Size 7',
      sku: 'HS-EQ-009',
      sport: 'Basketball',
      description: 'Deep channels, superior grip, and a consistent bounce. Built for indoor courts and outdoor runs.',
      features: ['Composite leather cover', 'Deep pebble grip channels', 'Reinforced nylon winding', 'Indoor / outdoor use'],
      image: 'https://images.unsplash.com/photo-1519861531473-9200262188bf?q=80&w=1000&auto=format&fit=crop',
      gallery: ['https://images.unsplash.com/photo-1519861531473-9200262188bf?q=80&w=1000&auto=format&fit=crop'],
      featured: 9,
      date: '2025-07-14'
    },
    {
      id: 'apx-010',
      name: 'Sprint Track Pants',
      category: 'apparel',
      categoryLabel: 'Apparel',
      price: 59,
      rating: 4.6,
      reviews: 52,
      badge: 'New',
      badgeClass: '',
      sizes: ['S', 'M', 'L', 'XL', 'XXL'],
      defaultSize: 'M',
      sku: 'HS-AP-010',
      sport: 'Running / Training',
      description: 'Tapered, lightweight, and built to move. The Sprint Track Pants pair breathable stretch fabric with a secure waistband and zip cuffs for warm-ups, cool-downs, and everyday training.',
      features: ['Breathable four-way stretch fabric', 'Elastic waistband with drawcord', 'Zippered ankle cuffs & side pockets', 'Reflective trim for low-light runs'],
      image: 'https://images.unsplash.com/photo-1552902865-b72c031ac5ea?q=80&w=1000&auto=format&fit=crop',
      gallery: [
        'https://images.unsplash.com/photo-1552902865-b72c031ac5ea?q=80&w=1000&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1571689936114-b16146c9570a?q=80&w=1000&auto=format&fit=crop'
      ],
      featured: 10,
      date: '2026-01-20'
    },
    {
      id: 'apx-011',
      name: 'Recovery Foam Roller',
      category: 'accessories',
      categoryLabel: 'Accessories',
      price: 35,
      rating: 4.8,
      reviews: 68,
      badge: 'Popular',
      badgeClass: '',
      sizes: ['Standard'],
      defaultSize: 'Standard',
      sku: 'HS-AC-011',
      sport: 'Recovery',
      description: 'Recover faster, train harder. High-density textured surface targets tight muscles and improves mobility after every workout.',
      features: ['High-density EVA foam', 'Textured grid pattern', 'Lightweight & travel friendly', '33cm length'],
      image: 'https://images.unsplash.com/photo-1600881333168-2ef49b341f30?q=80&w=1000&auto=format&fit=crop',
      gallery: ['https://images.unsplash.com/photo-1600881333168-2ef49b341f30?q=80&w=1000&auto=format&fit=crop'],
      featured: 11,
      date: '2025-06-30'
    },
    {
      id: 'apx-012',
      name: 'ClimbPro Training Shoes',
      category: 'footwear',
      categoryLabel: 'Footwear',
      price: 119,
      rating: 4.7,
      reviews: 55,
      badge: 'New',
      badgeClass: '',
      sizes: ['7', '8', '9', '10', '11', '12'],
      defaultSize: '9',
      sku: 'HS-FW-012',
      sport: 'Training / Climbing',
      description: 'Stable, grippy, and built for the grind. A flat sole and reinforced upper give you confident footing for lifts and climbs.',
      features: ['Flat stable platform', 'Reinforced toe cap', 'High-friction rubber outsole', 'Breathable upper'],
      image: 'https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?q=80&w=1000&auto=format&fit=crop',
      gallery: ['https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?q=80&w=1000&auto=format&fit=crop'],
      featured: 12,
      date: '2026-02-28'
    }
  ];

  const BLOG_POSTS = [
    {
      slug: 'build-your-home-gym',
      title: 'Build a Home Gym That Actually Gets Used',
      category: 'Training',
      date: '2026-04-12',
      readTime: '6 min read',
      author: 'Haneef Fitness Team',
      excerpt: 'You don\'t need a warehouse of equipment. Start with these four essentials and a simple plan that fits real life.',
      image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1200&auto=format&fit=crop',
      body: [
        'The biggest mistake people make when building a home gym is buying too much, too soon. A crowded room becomes a storage room, and motivation fades with the clutter.',
        'Start with four versatile pieces: an adjustable pair of dumbbells, a sturdy mat, a foam roller for recovery, and a good pair of training shoes. With those, you can cover strength, mobility, and conditioning for almost any goal.',
        'Set up a dedicated space — even a 2m x 2m corner works. Lay out your gear visibly so the cue to train is right in front of you. Consistency beats square footage every time.',
        'Finally, write a simple weekly plan and track it. Three 30-minute sessions a week will take you further than an ambitious plan you abandon in week two.'
      ]
    },
    {
      slug: 'choosing-running-shoes',
      title: 'How to Choose the Right Running Shoe for Your Stride',
      category: 'Footwear',
      date: '2026-03-28',
      readTime: '5 min read',
      author: 'Marcus T., Running Coach',
      excerpt: 'Cushioning, drop, and fit explained simply — so your next pair helps you run farther without the aches.',
      image: 'https://images.unsplash.com/photo-1552674605-db6ffd4facb5?q=80&w=1200&auto=format&fit=crop',
      body: [
        'The best running shoe is not the most expensive one — it is the one that matches your stride, terrain, and training volume.',
        'Start with fit: leave about a thumb\'s width of space in front of your toes, and make sure the midfoot feels secure without pinching. Feet swell during a run, so shop in the afternoon.',
        'Consider heel-to-toe drop. A lower drop encourages a more natural forefoot landing, while a higher drop offers more heel cushioning. Neither is universally better — comfort is the strongest predictor of injury-free running.',
        'Rotate two pairs if you run more than three times a week. Giving the midsole 24 hours to decompress extends the life of both pairs.'
      ]
    },
    {
      slug: 'recovery-matters',
      title: 'Why Recovery Is Half the Workout',
      category: 'Recovery',
      date: '2026-03-05',
      readTime: '4 min read',
      author: 'Haneef Fitness Team',
      excerpt: 'Muscles grow between sessions, not during them. Here is how to make recovery part of your performance plan.',
      image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=1200&auto=format&fit=crop',
      body: [
        'Training creates the stimulus; recovery creates the adaptation. Skip recovery and you are simply accumulating fatigue.',
        'Sleep is the single most powerful recovery tool available. Aim for 7–9 hours, and keep a consistent schedule where possible.',
        'Add 10 minutes of foam rolling and light mobility after hard sessions to ease tightness, and alternate hard days with genuinely easy movement.',
        'Hydration and protein matter too — a steady intake across the day beats one big post-workout shake.'
      ]
    },
    {
      slug: 'football-training-drills',
      title: '5 Quick Football Drills for Better First Touch',
      category: 'Training',
      date: '2026-02-18',
      readTime: '5 min read',
      author: 'Daniel K., Coach',
      excerpt: 'Sharpen your control in 15 minutes a day with drills you can do solo or with a partner.',
      image: 'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?q=80&w=1200&auto=format&fit=crop',
      body: [
        'A clean first touch buys you time and space. The good news: it is a skill you can build with short, focused daily reps.',
        'Try wall passes with both feet, juggling inside the foot only, and tight cone dribbling at varying speeds. Keep the ball moving and focus on cushioning the impact.',
        'Finish each session with 10 first-time passes against a wall at pace. Quality of touch improves faster than quantity of touches.'
      ]
    },
    {
      slug: 'gym-bag-essentials',
      title: 'The Ultimate Gym Bag Checklist',
      category: 'Gear Guide',
      date: '2026-01-30',
      readTime: '3 min read',
      author: 'Haneef Sports Team',
      excerpt: 'Everything you need to walk in prepared — and nothing you don\'t.',
      image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=1200&auto=format&fit=crop',
      body: [
        'A well-packed bag removes friction between you and your workout. Keep a permanent kit in your duffle so you never forget the basics.',
        'Essentials: training shoes, a change of clothes, sweat towel, insulated water bottle, and a small toiletry kit. Add a foam roller or resistance band if you train mobility at the gym.',
        'Choose a bag with a ventilated shoe compartment so clean clothes stay clean, and wipe it out weekly.'
      ]
    },
    {
      slug: 'winter-training-tips',
      title: 'Training Through Cold Weather Without Losing Momentum',
      category: 'Training',
      date: '2026-01-10',
      readTime: '4 min read',
      author: 'Sofia R., Athlete',
      excerpt: 'Layer smart, warm up longer, and keep your consistency through the colder months.',
      image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1200&auto=format&fit=crop',
      body: [
        'Cold weather does not have to derail your training. The key is dressing for the first ten minutes, then settling into a comfortable rhythm.',
        'Use three layers: a moisture-wicking base, an insulating mid-layer, and a wind-resistant outer shell. Skip cotton — it holds sweat and chills you.',
        'Extend your warm-up when temperatures drop, and always have a dry layer ready for the cool-down.'
      ]
    }
  ];

  const INITIAL_REVIEWS = {
    'apx-001': [
      { name: 'Marcus T.', rating: 5, title: 'Best running shoes I have owned', text: 'Super comfortable straight out of the box. Ran a half marathon in them with zero blisters and my legs felt fresh.', date: '2026-03-14', verified: true },
      { name: 'Ayesha K.', rating: 5, title: 'Light and responsive', text: 'Great bounce and the grip is solid even on wet pavement. True to size.', date: '2026-02-20', verified: true },
      { name: 'Bilal H.', rating: 4, title: 'Really good, slightly narrow', text: 'Performance is excellent. If you have wide feet, go half a size up.', date: '2026-01-09', verified: true }
    ],
    'apx-005': [
      { name: 'Daniel K.', rating: 5, title: 'Replaced my whole rack', text: 'The dial adjustment is fast and the weights feel solid. Saved so much space.', date: '2026-02-02', verified: true },
      { name: 'Sofia R.', rating: 5, title: 'Worth every penny', text: 'Smooth adjustments and no rattling. Perfect for home strength sessions.', date: '2026-01-18', verified: true }
    ],
    'apx-007': [
      { name: 'Hamza A.', rating: 5, title: 'Heavyweight and cosy', text: 'Exactly the hoodie I wanted for warm-ups. Holds its shape after washing.', date: '2026-03-01', verified: true },
      { name: 'Zara M.', rating: 4, title: 'Great fit', text: 'Relaxed but still looks sharp. Would love more colours.', date: '2026-02-11', verified: true }
    ],
    'apx-010': [
      { name: 'Usman B.', rating: 5, title: 'Perfect training trousers', text: 'Light, comfortable, and the zip cuffs make them easy to pull over trainers. Great for gym and evening runs.', date: '2026-03-22', verified: true },
      { name: 'Hira S.', rating: 4, title: 'Nice tapered fit', text: 'Breathable fabric and deep pockets. True to size — would buy another pair.', date: '2026-02-26', verified: true }
    ]
  };

  const FAQS = [
    { q: 'How long does delivery take?', a: 'Standard delivery takes 3–5 business days. Express delivery arrives in 1–2 business days in major cities. See our Delivery page for full details.' },
    { q: 'Do you ship internationally?', a: 'Yes — we ship to selected countries. International orders typically take 7–12 business days and tracking is provided.' },
    { q: 'What is your return policy?', a: 'You can return unused items in original packaging within 30 days of delivery for a full refund or exchange. See Delivery & Returns for details.' },
    { q: 'How do I track my order?', a: 'Sign in to your Customer Account to view orders, or use the order tracker on our Delivery page with your order number.' },
    { q: 'Are Haneef Sports products authentic?', a: 'Absolutely. Every item is sourced from verified suppliers and quality-checked before it leaves our warehouse.' },
    { q: 'How can I contact support?', a: 'Email hello@haneefsports.com or use the contact form. Our team responds within one business day, Monday to Saturday.' }
  ];

  // --------------------------------------------------
  // HELPERS
  // --------------------------------------------------
  const formatPrice = (value) => '$' + Number(value || 0).toFixed(2);

  function escapeHTML(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function starHTML(rating, extraClass) {
    const rounded = Math.round(Number(rating) || 0);
    let out = '';
    for (let i = 1; i <= 5; i++) {
      out += i <= rounded
        ? '&#9733;'
        : '<span class="star-empty">&#9733;</span>';
    }
    return '<span class="stars ' + (extraClass || '') + '">' + out + '</span>';
  }

  const uid = () => 'id-' + Math.random().toString(36).slice(2, 9);

  // --------------------------------------------------
  // CLIENT-SIDE STORE (localStorage)
  // --------------------------------------------------
  const KEYS = {
    cart: 'haneef_sports_cart',
    orders: 'haneef_sports_orders',
    reviews: 'haneef_sports_reviews',
    user: 'haneef_sports_user',
    users: 'haneef_sports_users'
  };

  function readJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) return fallback;
      const parsed = JSON.parse(raw);
      return parsed == null ? fallback : parsed;
    } catch (e) {
      return fallback;
    }
  }

  function writeJSON(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      // ignore storage errors
    }
  }

  const getProduct = (id) => PRODUCTS.find(p => p.id === id) || null;

  const Store = {
    KEYS,
    formatPrice,
    escapeHTML,
    starHTML,
    uid,
    readJSON,
    writeJSON,
    getProduct,
    PRODUCTS,
    BLOG_POSTS,
    FAQS,

    // --- Cart ---
    getCart() {
      const raw = readJSON(KEYS.cart, []);
      if (!Array.isArray(raw)) return [];
      return raw
        .filter(i => i && typeof i.productId === 'string' && typeof i.size === 'string' && Number(i.qty) > 0)
        .map(i => ({
          key: i.key || (i.productId + '::' + i.size),
          productId: i.productId,
          size: i.size,
          qty: Math.min(10, Math.max(1, Math.floor(Number(i.qty))))
        }));
    },
    saveCart(cart) { writeJSON(KEYS.cart, cart); },
    cartCount() { return this.getCart().reduce((s, i) => s + i.qty, 0); },
    subtotal() {
      return this.getCart().reduce((s, i) => {
        const p = getProduct(i.productId);
        return s + (p ? p.price * i.qty : 0);
      }, 0);
    },
    addToCart(productId, size, qty = 1) {
      const p = getProduct(productId);
      if (!p) return null;
      const safeSize = size || p.defaultSize;
      const safeQty = Math.min(10, Math.max(1, Math.floor(Number(qty) || 1)));
      const key = productId + '::' + safeSize;
      const cart = this.getCart();
      const existing = cart.find(i => i.key === key);
      if (existing) {
        existing.qty = Math.min(10, existing.qty + safeQty);
      } else {
        cart.push({ key, productId, size: safeSize, qty: safeQty });
      }
      this.saveCart(cart);
      return p;
    },
    updateCartQty(key, delta) {
      const cart = this.getCart();
      const item = cart.find(i => i.key === key);
      if (!item) return;
      item.qty += delta;
      if (item.qty <= 0) {
        this.saveCart(cart.filter(i => i.key !== key));
      } else {
        item.qty = Math.min(10, item.qty);
        this.saveCart(cart);
      }
    },
    removeCartItem(key) {
      this.saveCart(this.getCart().filter(i => i.key !== key));
    },
    clearCart() { this.saveCart([]); },

    // --- Orders ---
    getOrders() {
      const raw = readJSON(KEYS.orders, []);
      return Array.isArray(raw) ? raw : [];
    },
    addOrder(order) {
      const orders = this.getOrders();
      orders.unshift(order);
      writeJSON(KEYS.orders, orders);
      return order;
    },
    getOrder(id) {
      return this.getOrders().find(o => o.id === id) || null;
    },

    // --- Reviews ---
    getReviews(productId) {
      const custom = readJSON(KEYS.reviews, {});
      const list = Array.isArray(custom[productId]) ? custom[productId] : [];
      return list.concat(INITIAL_REVIEWS[productId] || []);
    },
    addReview(productId, review) {
      const custom = readJSON(KEYS.reviews, {});
      if (!Array.isArray(custom[productId])) custom[productId] = [];
      custom[productId].unshift(review);
      writeJSON(KEYS.reviews, custom);
    },

    // --- User (demo) ---
    getUser() { return readJSON(KEYS.user, null); },
    setUser(u) { writeJSON(KEYS.user, u); },
    logout() { writeJSON(KEYS.user, null); },
    getUsers() { const u = readJSON(KEYS.users, {}); return u && typeof u === 'object' ? u : {}; },
    register(name, email, password) {
      const users = this.getUsers();
      const key = email.toLowerCase().trim();
      if (users[key]) return { ok: false, error: 'An account with this email already exists.' };
      users[key] = { name, email: key, password, createdAt: new Date().toISOString() };
      writeJSON(KEYS.users, users);
      const user = { name, email: key };
      this.setUser(user);
      return { ok: true, user };
    },
    login(email, password) {
      const users = this.getUsers();
      const key = email.toLowerCase().trim();
      const u = users[key];
      if (!u || u.password !== password) return { ok: false, error: 'Incorrect email or password.' };
      const user = { name: u.name, email: u.email };
      this.setUser(user);
      return { ok: true, user };
    },

    // --- Shipping constants ---
    FREE_SHIPPING: 75,
    SHIPPING_RATES: {
      standard: { label: 'Standard Delivery', price: 7.95, eta: '3–5 business days' },
      express: { label: 'Express Delivery', price: 14.95, eta: '1–2 business days' },
      international: { label: 'International', price: 24.95, eta: '7–12 business days' }
    }
  };

  window.HaneefData = { PRODUCTS, BLOG_POSTS, INITIAL_REVIEWS, FAQS };
  window.HaneefStore = Store;
})();
