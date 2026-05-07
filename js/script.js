/* ============================================
   ANTIGRAVITY MEETS MAGGI - Main JavaScript
   ============================================ */

// ---- Data: Products ----
const products = [
  { id: 1, name: "Maggi Masala Noodles", category: "noodles", price: 14, oldPrice: 18, emoji: "🍜", desc: "The iconic 2-minute Maggi Masala noodles with a perfect blend of spices. A comfort food loved by millions across generations." },
  { id: 2, name: "Maggi Atta Noodles", category: "noodles", price: 25, oldPrice: 30, emoji: "🍝", desc: "Whole wheat noodles with the same great Maggi taste. A healthier choice for the health-conscious noodle lover." },
  { id: 3, name: "Maggi Chicken Noodles", category: "noodles", price: 20, oldPrice: 25, emoji: "🍗", desc: "Delicious chicken-flavored noodles packed with spices and savory goodness. Perfect for non-veg lovers." },
  { id: 4, name: "Maggi Veggie Noodles", category: "noodles", price: 18, oldPrice: 22, emoji: "🥦", desc: "Loaded with real vegetable pieces and nutrients. The tastiest way to get your daily dose of veggies." },
  { id: 5, name: "Maggi Hot Heads", category: "noodles", price: 30, oldPrice: 35, emoji: "🌶️", desc: "Extra spicy noodles for those who dare. Turn up the heat with bold, fiery flavors that pack a punch." },
  { id: 6, name: "Maggi Cup Noodles", category: "noodles", price: 45, oldPrice: 50, emoji: "🥤", desc: "Instant cup noodles - just add hot water and enjoy. Perfect for on-the-go snacking anywhere, anytime." },
  { id: 7, name: "Maggi Tomato Soup", category: "soups", price: 35, oldPrice: 45, emoji: "🍅", desc: "Rich and creamy tomato soup made from real tomatoes. A warm hug in every cup, perfect for rainy days." },
  { id: 8, name: "Maggi Corn Soup", category: "soups", price: 40, oldPrice: 50, emoji: "🌽", desc: "Sweet corn soup with a silky smooth texture. Packed with corn goodness and a hint of spice." },
  { id: 9, name: "Maggi Mixed Veg Soup", category: "soups", price: 38, oldPrice: 48, emoji: "🥕", desc: "A hearty blend of garden vegetables in a savory broth. Nutrition and taste in every spoonful." },
  { id: 10, name: "Maggi Hot & Sour Soup", category: "soups", price: 42, oldPrice: 52, emoji: "🥣", desc: "A tangy and spicy soup that tingles your taste buds. Inspired by Asian flavors, perfected by Maggi." },
  { id: 11, name: "Maggi Tomato Ketchup", category: "sauces", price: 85, oldPrice: 99, emoji: "🍅", desc: "Made from the finest tomatoes, Maggi ketchup adds the perfect tangy-sweet kick to any dish." },
  { id: 12, name: "Maggi Hot & Sweet Sauce", category: "sauces", price: 95, oldPrice: 110, emoji: "🌶️", desc: "The perfect blend of sweetness and heat. A versatile sauce that pairs with snacks, meals, and more." },
  { id: 13, name: "Maggi Pichkoo Ketchup", category: "sauces", price: 10, oldPrice: 15, emoji: "🧴", desc: "The pocket-sized squeeze ketchup for kids and travel. Fun, convenient, and always delicious." },
  { id: 14, name: "Maggi Masala-e-Magic", category: "sauces", price: 5, oldPrice: 10, emoji: "✨", desc: "A magical seasoning mix that transforms any dish. Just a pinch adds extraordinary flavor to everyday cooking." }
];

// ---- Data: Recipes ----
const recipes = [
  {
    id: 1, name: "Classic Maggi Masala", emoji: "🍜", time: "10 min", difficulty: "Easy",
    shortDesc: "The timeless 2-minute comfort food made with love and the perfect spice blend.",
    ingredients: ["1 pack Maggi Masala Noodles", "2 cups water", "1 tbsp butter", "Chopped vegetables (optional)", "Maggi Masala tastemaker"],
    steps: [
      { title: "Boil Water", desc: "Bring 2 cups of water to a rolling boil in a saucepan. Add a pinch of salt for extra flavor." },
      { title: "Add Noodles & Tastemaker", desc: "Break the noodle cake and add it to the boiling water along with the Maggi tastemaker packet." },
      { title: "Cook & Stir", desc: "Cook for 2-3 minutes, stirring gently to separate the noodles evenly. Don't overcook!" },
      { title: "Finish with Butter", desc: "Turn off heat, add butter, give it a final mix, and serve hot. Enjoy the classic taste!" }
    ]
  },
  {
    id: 2, name: "Cheesy Maggi", emoji: "🧀", time: "15 min", difficulty: "Easy",
    shortDesc: "Extra creamy, extra cheesy - a decadent twist on the classic noodle recipe.",
    ingredients: ["1 pack Maggi Noodles", "2 cups water", "1/2 cup grated cheese", "1 tbsp butter", "1/4 cup milk", "Maggi Masala tastemaker"],
    steps: [
      { title: "Cook Noodles", desc: "Boil water, add noodles and tastemaker. Cook until almost done but still slightly firm." },
      { title: "Add Milk & Butter", desc: "Reduce heat, add milk and butter. Stir well to create a creamy base." },
      { title: "Melt the Cheese", desc: "Add grated cheese and stir continuously until fully melted and evenly coated." },
      { title: "Serve Hot", desc: "Garnish with extra cheese on top and serve immediately while hot and gooey!" }
    ]
  },
  {
    id: 3, name: "Maggi Stir Fry", emoji: "🥘", time: "20 min", difficulty: "Medium",
    shortDesc: "A crunchy, veggie-loaded stir fry Maggi with bold Asian-inspired flavors.",
    ingredients: ["1 pack Maggi Noodles", "1 cup mixed vegetables", "2 tbsp soy sauce", "1 tbsp oil", "2 cloves garlic, minced", "1 green chili", "Spring onions"],
    steps: [
      { title: "Pre-cook Noodles", desc: "Boil noodles until 80% done (slightly undercooked). Drain and set aside." },
      { title: "Stir Fry Vegetables", desc: "Heat oil in a wok, add garlic and chili. Toss in vegetables and stir fry on high heat for 2 minutes." },
      { title: "Combine & Season", desc: "Add noodles and soy sauce to the wok. Toss everything together on high heat." },
      { title: "Garnish & Serve", desc: "Top with chopped spring onions and serve immediately for the best texture and flavor." }
    ]
  },
  {
    id: 4, name: "Maggi Soup Bowl", emoji: "🍲", time: "15 min", difficulty: "Easy",
    shortDesc: "A cozy, soupy version of Maggi - perfect for cold evenings and comfort cravings.",
    ingredients: ["1 pack Maggi Noodles", "3 cups water", "1 pack Maggi Soup Mix", "Chopped carrots & peas", "1 tbsp butter", "Pepper to taste"],
    steps: [
      { title: "Make the Soup Base", desc: "Boil 3 cups of water. Add Maggi soup mix and stir until dissolved completely." },
      { title: "Add Vegetables", desc: "Toss in chopped carrots and peas. Let them cook for 3-4 minutes until tender." },
      { title: "Add Noodles", desc: "Break and add noodle cake with the tastemaker. Cook for 2-3 minutes." },
      { title: "Season & Serve", desc: "Add butter and pepper. Serve in a deep bowl - it's comfort in a cup!" }
    ]
  },
  {
    id: 5, name: "Egg Maggi Special", emoji: "🥚", time: "12 min", difficulty: "Easy",
    shortDesc: "Protein-packed egg Maggi with a runny yolk center - a viral street food classic.",
    ingredients: ["1 pack Maggi Noodles", "2 eggs", "1 tbsp butter", "1 onion, sliced", "Green chilies", "Maggi Masala tastemaker"],
    steps: [
      { title: "Cook Base", desc: "Heat butter, sauté sliced onions and green chilies until golden brown." },
      { title: "Add Water & Noodles", desc: "Add 2 cups water, bring to boil. Add noodles and tastemaker, cook for 2 minutes." },
      { title: "Add Eggs", desc: "Crack eggs directly into the pan. You can scramble them in or leave them whole for a runny yolk." },
      { title: "Serve Hot", desc: "Mix gently and serve immediately. The egg adds incredible richness to every bite!" }
    ]
  },
  {
    id: 6, name: "Maggi Bhel Puri", emoji: "🥙", time: "10 min", difficulty: "Easy",
    shortDesc: "Crushed Maggi turned into a crunchy, tangy Indian-style bhel puri snack.",
    ingredients: ["1 pack Maggi Noodles (crushed dry)", "1 onion, diced", "1 tomato, diced", "Sev & peanuts", "Lemon juice", "Chaat masala", "Coriander leaves"],
    steps: [
      { title: "Crush & Toast", desc: "Crush the raw noodle cake into small pieces. Lightly toast in a dry pan for extra crunch." },
      { title: "Prep Veggies", desc: "Dice onions, tomatoes, and chop coriander leaves. Mix in a bowl." },
      { title: "Combine", desc: "Add crushed noodles, sev, peanuts, tastemaker, lemon juice, and chaat masala to the bowl." },
      { title: "Toss & Serve", desc: "Mix everything thoroughly and serve immediately before it loses its crunch!" }
    ]
  }
];

// ---- Navigation ----
function initNavigation() {
  const hamburger = document.querySelector('.nav-hamburger');
  const mobileNav = document.querySelector('.nav-mobile');
  const overlay = document.querySelector('.nav-overlay');

  if (hamburger) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('open');
      mobileNav.classList.toggle('open');
      overlay.classList.toggle('open');
    });
  }
  if (overlay) {
    overlay.addEventListener('click', () => {
      hamburger.classList.remove('open');
      mobileNav.classList.remove('open');
      overlay.classList.remove('open');
    });
  }

  // Highlight active nav link
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a, .nav-mobile a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

  // Navbar scroll effect
  window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (navbar) {
      navbar.classList.toggle('scrolled', window.scrollY > 50);
    }
  });
}

// ---- Particle Background ----
function initParticles() {
  const canvas = document.getElementById('particles-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let particles = [];
  const colors = ['#FFD700', '#E60023', '#FF6B00', 'rgba(255,255,255,0.3)'];

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  class Particle {
    constructor() {
      this.reset();
    }
    reset() {
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * canvas.height;
      this.vx = (Math.random() - 0.5) * 0.5;
      this.vy = (Math.random() - 0.5) * 0.5;
      this.radius = Math.random() * 2 + 0.5;
      this.color = colors[Math.floor(Math.random() * colors.length)];
      this.alpha = Math.random() * 0.5 + 0.1;
    }
    update() {
      this.x += this.vx;
      this.y += this.vy;
      if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
      if (this.y < 0 || this.y > canvas.height) this.vy *= -1;
    }
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      ctx.fillStyle = this.color;
      ctx.globalAlpha = this.alpha;
      ctx.fill();
      ctx.globalAlpha = 1;
    }
  }

  for (let i = 0; i < 60; i++) particles.push(new Particle());

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => { p.update(); p.draw(); });

    // Draw connection lines
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 120) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = 'rgba(255,215,0,0.05)';
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }
    }
    requestAnimationFrame(animate);
  }
  animate();
}

// ---- Scroll Reveal ----
function initScrollReveal() {
  const reveals = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  reveals.forEach(el => observer.observe(el));
}

// ---- Back To Top ----
function initBackToTop() {
  const btn = document.querySelector('.back-to-top');
  if (!btn) return;
  window.addEventListener('scroll', () => {
    btn.classList.toggle('show', window.scrollY > 400);
  });
  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// ---- Product Filtering ----
function initProductFilter() {
  const tabs = document.querySelectorAll('.filter-tab');
  const grid = document.querySelector('.products-grid');
  if (!tabs.length || !grid) return;

  function renderProducts(category) {
    const filtered = category === 'all' ? products : products.filter(p => p.category === category);
    grid.innerHTML = filtered.map(p => `
      <div class="product-card reveal" onclick="goToProduct(${p.id})" data-category="${p.category}">
        <div class="product-card-img">${p.emoji}</div>
        <div class="product-card-body">
          <div class="category">${p.category}</div>
          <h3>${p.name}</h3>
          <div class="price">₹${p.price} <span>₹${p.oldPrice}</span></div>
        </div>
        <div class="hover-overlay">
          <span class="btn btn-primary" style="font-size:0.85rem;padding:10px 24px;">View Details →</span>
        </div>
      </div>
    `).join('');

    // Re-trigger reveal
    setTimeout(() => {
      grid.querySelectorAll('.product-card').forEach((c, i) => {
        setTimeout(() => c.classList.add('visible'), i * 80);
      });
    }, 50);
  }

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      renderProducts(tab.dataset.category);
    });
  });

  renderProducts('all');
}

// ---- Navigate to product detail ----
function goToProduct(id) {
  window.location.href = `product-details.html?id=${id}`;
}

// ---- Product Detail Page ----
function initProductDetail() {
  const container = document.getElementById('product-detail-container');
  if (!container) return;

  const params = new URLSearchParams(window.location.search);
  const id = parseInt(params.get('id')) || 1;
  const product = products.find(p => p.id === id) || products[0];

  container.innerHTML = `
    <div class="product-detail">
      <div class="product-detail-img">${product.emoji}</div>
      <div class="product-detail-info">
        <div class="category">${product.category}</div>
        <h1>${product.name}</h1>
        <div class="price">₹${product.price} <span style="font-size:1.1rem;color:var(--text-dim);text-decoration:line-through;margin-left:12px;font-weight:400;">₹${product.oldPrice}</span></div>
        <p class="description">${product.desc}</p>
        <div class="quantity-selector">
          <button onclick="changeQty(-1)">−</button>
          <span class="qty" id="qty-display">1</span>
          <button onclick="changeQty(1)">+</button>
        </div>
        <div style="display:flex;gap:14px;flex-wrap:wrap;">
          <button class="btn btn-primary" onclick="addToCart()">🛒 Add to Cart</button>
          <button class="btn btn-secondary" onclick="window.location.href='products.html'">← Back to Products</button>
        </div>
        <div class="product-features">
          <div class="product-feature"><span class="feat-icon">⏱️</span> Quick Prep</div>
          <div class="product-feature"><span class="feat-icon">🌿</span> Quality Ingredients</div>
          <div class="product-feature"><span class="feat-icon">❤️</span> Loved by Millions</div>
        </div>
      </div>
    </div>
  `;

  // Update breadcrumb
  const bcName = document.getElementById('bc-product-name');
  if (bcName) bcName.textContent = product.name;
}

let quantity = 1;
function changeQty(delta) {
  quantity = Math.max(1, quantity + delta);
  const display = document.getElementById('qty-display');
  if (display) display.textContent = quantity;
}

function addToCart() {
  showToast(`Added ${quantity} item(s) to cart! 🛒`);
}

// ---- Recipes Grid ----
function initRecipesGrid() {
  const grid = document.querySelector('.recipes-grid');
  if (!grid) return;

  grid.innerHTML = recipes.map(r => `
    <div class="recipe-card reveal" onclick="goToRecipe(${r.id})">
      <div class="recipe-card-img">${r.emoji}</div>
      <div class="recipe-card-body">
        <h3>${r.name}</h3>
        <p>${r.shortDesc}</p>
        <div class="recipe-meta">
          <span>⏱️ ${r.time}</span>
          <span>📊 ${r.difficulty}</span>
        </div>
      </div>
    </div>
  `).join('');

  setTimeout(() => {
    grid.querySelectorAll('.recipe-card').forEach((c, i) => {
      setTimeout(() => c.classList.add('visible'), i * 100);
    });
  }, 200);
}

function goToRecipe(id) {
  window.location.href = `recipe-details.html?id=${id}`;
}

// ---- Recipe Detail Page ----
function initRecipeDetail() {
  const container = document.getElementById('recipe-detail-container');
  if (!container) return;

  const params = new URLSearchParams(window.location.search);
  const id = parseInt(params.get('id')) || 1;
  const recipe = recipes.find(r => r.id === id) || recipes[0];

  container.innerHTML = `
    <div class="recipe-detail-header reveal">
      <span class="emoji-hero">${recipe.emoji}</span>
      <h1>${recipe.name}</h1>
      <p style="color:var(--text-muted);font-size:1.05rem;max-width:600px;margin:0 auto 20px;">${recipe.shortDesc}</p>
      <div class="recipe-detail-meta">
        <div class="meta-item"><span class="label">⏱️ Time:</span><span class="value">${recipe.time}</span></div>
        <div class="meta-item"><span class="label">📊 Difficulty:</span><span class="value">${recipe.difficulty}</span></div>
        <div class="meta-item"><span class="label">🍽️ Servings:</span><span class="value">2</span></div>
      </div>
    </div>

    <div class="recipe-two-col">
      <div class="ingredients-box reveal-left">
        <h3>📋 Ingredients</h3>
        <ul>
          ${recipe.ingredients.map(ing => `<li>${ing}</li>`).join('')}
        </ul>
      </div>
      <div class="steps-list">
        ${recipe.steps.map((step, i) => `
          <div class="step-item reveal-right" style="transition-delay:${i * 0.1}s">
            <div class="step-number">${i + 1}</div>
            <div>
              <h4>${step.title}</h4>
              <p>${step.desc}</p>
            </div>
          </div>
        `).join('')}
      </div>
    </div>

    <div style="text-align:center;margin-top:50px;" class="reveal">
      <button class="btn btn-secondary" onclick="window.location.href='recipes.html'">← Back to Recipes</button>
    </div>
  `;

  // Update breadcrumb
  const bcName = document.getElementById('bc-recipe-name');
  if (bcName) bcName.textContent = recipe.name;
}

// ---- Contact Form Validation ----
function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let valid = true;

    const name = form.querySelector('#name');
    const email = form.querySelector('#email');
    const message = form.querySelector('#message');

    // Reset errors
    form.querySelectorAll('.form-group').forEach(g => g.classList.remove('error'));

    if (!name.value.trim()) {
      name.closest('.form-group').classList.add('error');
      valid = false;
    }
    if (!email.value.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
      email.closest('.form-group').classList.add('error');
      valid = false;
    }
    if (!message.value.trim()) {
      message.closest('.form-group').classList.add('error');
      valid = false;
    }

    if (valid) {
      showToast('Message sent successfully! 🎉');
      form.reset();
    }
  });
}

// ---- Toast Notification ----
function showToast(msg) {
  let toast = document.querySelector('.toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.className = 'toast';
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3000);
}

// ---- Counter animation for stats ----
function initCounters() {
  const counters = document.querySelectorAll('.stat-number');
  if (!counters.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const target = parseInt(entry.target.dataset.target);
        let count = 0;
        const increment = Math.ceil(target / 60);
        const timer = setInterval(() => {
          count += increment;
          if (count >= target) {
            count = target;
            clearInterval(timer);
          }
          entry.target.textContent = count + (entry.target.dataset.suffix || '');
        }, 25);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(c => observer.observe(c));
}

// ---- Page Transition ----
function initPageTransitions() {
  const overlay = document.querySelector('.page-transition-overlay');
  if (!overlay) return;

  // Fade in on load
  overlay.classList.add('active');
  window.addEventListener('load', () => {
    setTimeout(() => overlay.classList.remove('active'), 200);
  });

  // Fade out on link click
  document.querySelectorAll('a[href]').forEach(link => {
    const href = link.getAttribute('href');
    if (href && href.endsWith('.html') && !href.startsWith('http') && !href.startsWith('#')) {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        overlay.classList.add('active');
        setTimeout(() => { window.location.href = href; }, 400);
      });
    }
  });
}

// ---- Parallax on mouse move ----
function initParallax() {
  const hero = document.querySelector('.hero');
  if (!hero) return;

  hero.addEventListener('mousemove', (e) => {
    const floaters = hero.querySelectorAll('.floating-item');
    const x = (e.clientX / window.innerWidth - 0.5) * 20;
    const y = (e.clientY / window.innerHeight - 0.5) * 20;
    floaters.forEach((f, i) => {
      const speed = (i + 1) * 0.5;
      f.style.transform = `translate(${x * speed}px, ${y * speed}px)`;
    });
  });
}

// ---- Floating Chatbot Widget ----
function initFloatingChat() {
  const widget = document.querySelector('.floating-chat-widget');
  if (!widget) return;

  const btn = widget.querySelector('.floating-chat-btn');
  btn.addEventListener('click', () => {
    widget.classList.toggle('open');
  });

  // Close on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && widget.classList.contains('open')) {
      widget.classList.remove('open');
    }
  });
}

// ---- Initialize Everything ----
document.addEventListener('DOMContentLoaded', () => {
  initNavigation();
  initParticles();
  initScrollReveal();
  initBackToTop();
  initProductFilter();
  initProductDetail();
  initRecipesGrid();
  initRecipeDetail();
  initContactForm();
  initCounters();
  initPageTransitions();
  initParallax();
  initFloatingChat();
});
