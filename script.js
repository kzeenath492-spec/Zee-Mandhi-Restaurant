const menuData = [
  {
    id: 1,
    name: "Al Faham Chicken Mandhi",
    image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=600",
    variants: [
      { label: "Quarter (1 Pax)", price: 220 },
      { label: "Half (2 Pax)", price: 420 },
      { label: "Full (4 Pax)", price: 800 }
    ]
  },
  {
    id: 2,
    name: "Mutton Juicy Mandhi",
    image: "https://images.unsplash.com/photo-1633945274405-b6c8069047b0?w=600",
    variants: [
      { label: "Quarter (1 Pax)", price: 320 },
      { label: "Half (2 Pax)", price: 620 },
      { label: "Full (4 Pax)", price: 1180 }
    ]
  },
  {
    id: 3,
    name: "Honey Chilli Mandhi",
    image: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=600",
    variants: [
      { label: "Quarter (1 Pax)", price: 240 },
      { label: "Half (2 Pax)", price: 460 },
      { label: "Full (4 Pax)", price: 880 }
    ]
  }
];

let cart = [];

// Menu cards-a screen-la kaatum
function renderMenu() {
  const menuList = document.getElementById("menu-list");
  menuList.innerHTML = menuData.map((item) => {
    const options = item.variants
      .map((v, idx) => `<option value="${idx}">${v.label} - ₹${v.price}</option>`)
      .join("");

    return `
      <div class="card">
        <img src="${item.image}" alt="${item.name}" />
        <h3>${item.name}</h3>
        <select id="variant-${item.id}">${options}</select>
        <button class="btn" onclick="addToCart(${item.id})">Add to Cart</button>
      </div>
    `;
  }).join("");
}

// Cart-la item add panra function
function addToCart(itemId) {
  const item = menuData.find((m) => m.id === itemId);
  const variantIndex = document.getElementById(`variant-${itemId}`).value;
  const variant = item.variants[variantIndex];
  const key = `${item.id}-${variant.label}`;

  const existing = cart.find((c) => c.key === key);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({
      key,
      name: item.name,
      variant: variant.label,
      price: variant.price,
      qty: 1
    });
  }
  updateCartUI();
}

// Cart-la irundhu remove panna
function removeFromCart(key) {
  cart = cart.filter((c) => c.key !== key);
  updateCartUI();
}

// Cart UI & total update panra function
function updateCartUI() {
  const cartItems = document.getElementById("cart-items");
  const cartCount = document.getElementById("cart-count");
  const cartTotal = document.getElementById("cart-total");

  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  cartCount.textContent = totalQty;
  cartTotal.textContent = totalPrice;

  if (cart.length === 0) {
    cartItems.innerHTML = "<p>Cart empty-ah irukku!</p>";
    return;
  }

  cartItems.innerHTML = cart.map((item) => `
    <div class="cart-item">
      <div>
        <strong>${item.name}</strong><br/>
        <small>${item.variant} × ${item.qty}</small>
      </div>
      <div>
        ₹${item.price * item.qty}
        <button onclick="removeFromCart('${item.key}')">🗑</button>
      </div>
    </div>
  `).join("");
}

function toggleCart() {
  document.getElementById("cart-sidebar").classList.toggle("hidden");
}

function checkout() {
  if (cart.length === 0) {
    alert("First cart-la edhaavadhu Mandhi add pannunga!");
    return;
  }
  const orderId = "MND" + Math.floor(1000 + Math.random() * 9000);
  alert(`Order Placed! 🎉\nOrder ID: ${orderId}\nTotal: ₹${document.getElementById("cart-total").textContent}`);
  cart = [];
  updateCartUI();
  toggleCart();
}

renderMenu();
updateCartUI();