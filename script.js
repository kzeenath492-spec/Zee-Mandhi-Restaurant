const menuData = [
  {
    id: 1,
    name: "Al Faham Chicken Mandhi",
    image: "images/alfaham-chicken.jpg",
    variants: [
      { label: "Quarter (1 Pax)", price: 220 },
      { label: "Half (2 Pax)", price: 420 },
      { label: "Full (4 Pax)", price: 800 }
    ]
  },
  {
    id: 2,
    name: "Mutton Juicy Mandhi",
    image: "images/juicy mandhi.jpg",
    variants: [
      { label: "Quarter (1 Pax)", price: 320 },
      { label: "Half (2 Pax)", price: 620 },
      { label: "Full (4 Pax)", price: 1180 }
    ]
  },
  {
    id: 3,
    name: "Honey Chilli Mandhi",
    image: "images/honey-chilli-mandhi.jpg",
    variants: [
      { label: "Quarter (1 Pax)", price: 240 },
      { label: "Half (2 Pax)", price: 460 },
      { label: "Full (4 Pax)", price: 880 }
    ]
  },
  {
    id: 4,
    name: "Al Faham Chicken",
    image: "images/chicken mandhi.jpg",
    variants: [
      { label: "Quarter (1 Pax)", price: 180 },
      { label: "Half (2 Pax)", price: 340 }
    ]
  },
  {
    id: 5,
    name: "Peri Peri Chicken Wings",
    image: "images/peri-peri wings.jpg",
    variants: [
      { label: "6 pcs", price: 220 },
      { label: "12 pcs", price: 420 }
    ]
  },
  {
    id: 6,
    name: "Chicken Lollipop",
    image: "images/chicken lollipop.jpg",
    variants: [
      { label: "6 pcs", price: 200 },
      { label: "12 pcs", price: 380 }
    ]
  },
  {
    id: 7,
    name: "Mutton Seekh Kebab",
    image: "images/mutton seekh kebab.jpg",
    variants: [
      { label: "Regular", price: 290 }
    ]
  },
  {
    id: 8,
    name: "Loaded Cheese Fries",
    image: "images/loaded cheese fries.jpg",
    variants: [
      { label: "Regular", price: 160 }
    ]
  },
  {
    id: 9,
    name: "Mutton Kuzhi Mandhi",
    image: "images/mutton kuzihi mandhi.jpg",
    variants: [
      { label: "Quarter (1 Pax)", price: 450 },
      { label: "Half (2 Pax)", price: 850 },
      { label: "Full (4 Pax)", price: 1650 }
    ]
  },
  {
    id: 10,
    name: "Faham Mandhi",
    image: "images/chicken mandhi.jpg",
    variants: [
      { label: "Quarter (1 Pax)", price: 320 },
      { label: "Half (2 Pax)", price: 620 }
    ]
  },
  {
    id: 11,
    name: "Alfam Mandhi",
    image: "https://images.unsplash.com/photo-1633945274405-b6c8069047b0?auto=format&fit=crop&w=800&q=80",
    variants: [
      { label: "Quarter (1 Pax)", price: 340 },
      { label: "Half (2 Pax)", price: 660 }
    ]
  },
  {
    id: 12,
    name: "Prawns Mandhi",
    image: "images/prawn mandhi.jpg",
    variants: [
      { label: "Quarter (1 Pax)", price: 420 },
      { label: "Half (2 Pax)", price: 800 }
    ]
  },
  {
    id: 13,
    name: "Family Platter (4 members)",
    image: "images/alfaham-chicken.jpg",
    variants: [
      { label: "4 Pax Platter", price: 1199 }
    ]
  },
  {
    id: 14,
    name: "Couples Combo (2 members)",
    image: "images/chicken mandhi.jpg",
    variants: [
      { label: "2 Pax Combo", price: 649 }
    ]
  },
  {
    id: 15,
    name: "Chicken Shawarma",
    image: "images/Chicken-Shawarma.jpg",
    variants: [
      { label: "Roll", price: 120 },
      { label: "Plate", price: 180 }
    ]
  },
  {
    id: 16,
    name: "Extra Garlic Mayo",
    image: "images/garlic mayo.jpg",
    variants: [
      { label: "Cup", price: 30 }
    ]
  },
  {
    id: 17,
    name: "Kuboos",
    image: "images/kuboos.jpg",
    variants: [
      { label: "2 pcs", price: 20 }
    ]
  },
  {
    id: 18,
    name: "Mint Lime",
    image: "images/mint lime.jpg",
    variants: [
      { label: "Glass", price: 60 }
    ]
  },
  {
    id: 19,
    name: "Fresh Juice",
    image: "images/fresh juice.jpg",
    variants: [
      { label: "Glass", price: 80 }
    ]
  },
  {
    id: 20,
    name: "Kunafa",
    image: "images/kunafa.jpg",
    variants: [
      { label: "Slice", price: 190 }
    ]
  },
  {
    id: 21,
    name: "Gulab Jamun",
    image: "images/gulab jamun.jpg",
    variants: [
      { label: "2 pcs", price: 70 }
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