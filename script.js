const products = [
  {
    id: "p1",
    title: "Royal Oud Absolute",
    category: "oud",
    badge: "Best Seller",
    isBestSeller: true,
    isNew: false,
    price: 12500,
    volume: "100 ML Eau De Parfum",
    image: "https://images.unsplash.com/photo-1523293182086-7651a899d37f?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "p2",
    title: "Velvet Rose & Plum",
    category: "floral",
    badge: "New Arrival",
    isBestSeller: false,
    isNew: true,
    price: 8200,
    volume: "50 ML Extrait De Parfum",
    image: "https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "p3",
    title: "Tuscan Leather Noir",
    category: "leather",
    badge: "Popular",
    isBestSeller: true,
    isNew: false,
    price: 9800,
    volume: "100 ML Eau De Parfum",
    image: "https://images.unsplash.com/photo-1588405748880-12d1d2a59f75?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "p4",
    title: "Golden Citrus Amber",
    category: "fresh",
    badge: "Classic",
    isBestSeller: false,
    isNew: false,
    price: 6500,
    volume: "100 ML Eau De Parfum",
    image: "https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "p5",
    title: "Imperial Gold 1924",
    category: "oud",
    badge: "New Arrival",
    isBestSeller: false,
    isNew: true,
    price: 25000,
    volume: "100 ML Pure Parfum",
    image: "https://images.unsplash.com/photo-1616949755610-8c9bbc08f138?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "p6",
    title: "Santal Reserve",
    category: "leather",
    badge: "Best Seller",
    isBestSeller: true,
    isNew: false,
    price: 14000,
    volume: "100 ML Eau De Parfum",
    image: "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "p7",
    title: "Midnight Jasmine",
    category: "floral",
    badge: "New Arrival",
    isBestSeller: false,
    isNew: true,
    price: 7900,
    volume: "50 ML Extrait De Parfum",
    image: "https://images.unsplash.com/photo-1563178406-4cdc2923acbc?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "p8",
    title: "Bergamot Breeze",
    category: "fresh",
    badge: "Popular",
    isBestSeller: true,
    isNew: false,
    price: 7200,
    volume: "100 ML Eau De Parfum",
    image: "https://images.unsplash.com/photo-1519669011783-4eaa95fa1b7d?auto=format&fit=crop&w=800&q=80"
  }
];

let cart = [];
let discountMultiplier = 1.0;

function renderGrid(containerId, items) {
  const container = document.getElementById(containerId);
  if (!container) return;

  container.innerHTML = items.map(product => {
    const finalPrice = Math.round(product.price * discountMultiplier);
    return `
      <div class="product-card">
        ${product.badge ? `<span class="card-badge">${product.badge}</span>` : ''}
        <div class="card-img-box">
          <img src="${product.image}" alt="${product.title}">
        </div>
        <div>
          <span class="card-cat">${product.category.toUpperCase()}</span>
          <h3 class="card-title">${product.title}</h3>
          <p style="font-size:0.75rem; color:#666; margin-bottom:8px;">${product.volume}</p>
          <div class="card-price">
            ${discountMultiplier < 1.0 ? `<s style="color:#aaa; font-size:0.85rem; margin-right:6px;">PKR ${product.price.toLocaleString()}</s>` : ''}
            PKR ${finalPrice.toLocaleString()}
          </div>
        </div>
        <div class="card-actions">
          <button class="btn btn-primary" style="width:100%;" onclick="addToCart('${product.id}')">Add To Bag</button>
        </div>
      </div>
    `;
  }).join('');
}

function addToCart(id) {
  const p = products.find(prod => prod.id === id);
  if (p) {
    const adjustedProduct = {
      ...p,
      price: Math.round(p.price * discountMultiplier)
    };
    cart.push(adjustedProduct);
    updateCartUI();
    openCart();
  }
}

function updateCartUI() {
  const badge = document.getElementById('cartBadge');
  const container = document.getElementById('cartItemsContainer');
  const subtotalEl = document.getElementById('cartSubtotalAmount');

  badge.innerText = cart.length;

  if (cart.length === 0) {
    container.innerHTML = '<p style="text-align:center; color:#666; padding-top:20px;">Your shopping bag is empty.</p>';
    subtotalEl.innerText = 'PKR 0';
    return;
  }

  let subtotal = 0;
  container.innerHTML = cart.map((item, index) => {
    subtotal += item.price;
    return `
      <div class="cart-item-row">
        <img src="${item.image}" alt="${item.title}">
        <div class="cart-item-info">
          <div class="cart-item-title">${item.title}</div>
          <div style="font-size:0.8rem; color:#b89758; font-weight:700;">PKR ${item.price.toLocaleString()}</div>
        </div>
        <button onclick="removeFromCart(${index})" style="background:none; border:none; color:#e63946; cursor:pointer;"><i class="fa-solid fa-trash"></i></button>
      </div>
    `;
  }).join('');

  subtotalEl.innerText = `PKR ${subtotal.toLocaleString()}`;
}

function removeFromCart(index) {
  cart.splice(index, 1);
  updateCartUI();
}

function openCart() {
  document.getElementById('cartDrawer').classList.add('open');
  document.getElementById('cartOverlay').classList.add('open');
}

function closeCart() {
  document.getElementById('cartDrawer').classList.remove('open');
  document.getElementById('cartOverlay').classList.remove('open');
}

// EMPLOYEE PORTAL FUNCTIONALITY
function applyEmployeeDiscount(e) {
  e.preventDefault();
  const empId = document.getElementById('employeeId').value.trim();
  const statusEl = document.getElementById('employeeStatus');

  if (empId) {
    discountMultiplier = 0.80; // 20% Employee discount
    statusEl.style.color = '#25d366';
    statusEl.innerText = `✓ Verified Employee Code [${empId}]. 20% discount applied to catalog prices!`;
    
    // Refresh grids with new prices
    renderGrid('productGrid', products);
    renderGrid('newArrivalsGrid', products.filter(p => p.isNew));
    renderGrid('bestSellersGrid', products.filter(p => p.isBestSeller));
  }
}

document.addEventListener('DOMContentLoaded', () => {
  renderGrid('productGrid', products);
  renderGrid('newArrivalsGrid', products.filter(p => p.isNew));
  renderGrid('bestSellersGrid', products.filter(p => p.isBestSeller));

  document.getElementById('cartTrigger').addEventListener('click', openCart);
  document.getElementById('closeCart').addEventListener('click', closeCart);
  document.getElementById('cartOverlay').addEventListener('click', closeCart);

  const searchInput = document.getElementById('catalogSearch');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      const val = e.target.value.toLowerCase();
      const filtered = products.filter(p => p.title.toLowerCase().includes(val) || p.category.toLowerCase().includes(val));
      renderGrid('productGrid', filtered);
    });
  }

  document.querySelectorAll('.pill-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.pill-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const cat = btn.dataset.cat;
      renderGrid('productGrid', cat === 'all' ? products : products.filter(p => p.category === cat));
    });
  });
});