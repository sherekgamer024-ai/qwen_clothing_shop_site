// ====== PLACEHOLDER IMAGE ======
const placeholder = "https://via.placeholder.com/300x400?text=Image";

// ====== PRODUCTS DATA ======
const legacyProducts = [
  {
    id: 1,
    name: "Zonal Cap Vintage White/Black",
    price: 45.0,
    image: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=600",
    badge: "New",
    sizes: ["S", "M", "L", "XL"],
    description:
      "Premium vintage-inspired cap with embroidered logo. Features adjustable strap and curved brim.",
  },
  {
    id: 2,
    name: "Rager League Tee Vintage White/Black",
    price: 55.0,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600",
    badge: "New",
    sizes: ["S", "M", "L", "XL", "XXL"],
    description:
      "Classic raglan tee with contrast sleeves. Made from premium cotton blend for ultimate comfort.",
  },

  {
    id: 3,
    name: "Rage SS Overshirt Blue Stripe",
    price: 125.0,
    image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600",
    badge: "New",
    sizes: ["S", "M", "L", "XL"],
    description:
      "Lightweight overshirt perfect for layering. Features button closure and chest pocket.",
  },
  {
    id: 4,
    name: "Legacy Work Pant Sand",
    price: 110.0,
    image: "https://images.unsplash.com/photo-1473966968600-fa9764857227?w=600",
    badge: "New",
    sizes: ["28", "30", "32", "34", "36"],
    description:
      "Durable work pants with modern fit. Multiple pockets and reinforced stitching.",
  },
  {
    id: 5,
    name: "Heritage Hoodie Charcoal",
    price: 95.0,
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=600",
    badge: "Bestseller",
    sizes: ["S", "M", "L", "XL", "XXL"],
    description:
      "Premium fleece hoodie with kangaroo pocket. Soft interior and relaxed fit.",
  },
  {
    id: 6,
    name: "Legacy Bomber Jacket Olive",
    price: 185.0,
    image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600",
    badge: "New",
    sizes: ["S", "M", "L", "XL"],
    description:
      "Classic bomber jacket with ribbed cuffs and hem. Water-resistant outer shell.",
  },
  {
    id: 7,
    name: "Vintage Denim Jacket",
    price: 145.0,
    image: "https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=600",
    badge: "",
    sizes: ["S", "M", "L", "XL"],
    description:
      "Timeless denim jacket with vintage wash. Features button closure and chest pockets.",
  },
  {
    id: 8,
    name: "Legacy Sweatpant Grey",
    price: 75.0,
    image: "https://images.unsplash.com/photo-1517438476312-10d79c077509?w=600",
    badge: "Bestseller",
    sizes: ["S", "M", "L", "XL", "XXL"],
    description:
      "Comfortable sweatpants with elastic waistband. Perfect for casual wear.",
  },
];


const nateProducts = [
  {
    id: 9,
    name: "Vibe Hat Grey SS Stripe White",
    price: 45.0,
    image: "https://images.unsplash.com/photo-1534215754734-18e55d13e346?w=600",
    badge: "New",
    sizes: ["XS", "S", "M", "L", "XL"],
    description:
      "Nate's signature stripe hat. Adjustable fit with embroidered details.",
  },
  {
    id: 10,
    name: "Bodge Tech Short Dark Army",
    price: 85.0,
    image: "https://images.unsplash.com/photo-1591195853828-11db59a44f6b?w=600",
    badge: "New",
    sizes: ["28", "30", "32", "34"],
    description:
      "Technical shorts with moisture-wicking fabric. Multiple pockets for storage.",
  },
  {
    id: 11,
    name: "ZB Football Stripe Forest Stripe",
    price: 95.0,
    image: "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=600",
    badge: "New",
    sizes: ["S", "M", "L", "XL"],
    description:
      "Bold striped jersey inspired by football culture. Relaxed fit.",
  },
  {
    id: 12,
    name: "Rage SS Overshirt Black",
    price: 125.0,
    image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=600",
    badge: "New",
    sizes: ["S", "M", "L", "XL"],
    description:
      "Versatile black overshirt. Perfect for layering in any season.",
  },
  {
    id: 13,
    name: "Nate's Signature Tee White",
    price: 50.0,
    image: "https://images.unsplash.com/photo-1581655353564-df123a1eb820?w=600",
    badge: "",
    sizes: ["S", "M", "L", "XL", "XXL"],
    description: "Clean white tee with Nate's signature logo. Premium cotton.",
  },
  {
    id: 14,
    name: "Athletic Jogger Black",
    price: 90.0,
    image: "https://images.unsplash.com/photo-1483721310020-03333e577078?w=600",
    badge: "Bestseller",
    sizes: ["S", "M", "L", "XL"],
    description:
      "Performance joggers with tapered fit.Elastic cuffs and drawstring waist.",
  },
  {
    id: 15,
    name: "Court Vision Sneaker",
    price: 135.0,
    image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=600",
    badge: "New",
    sizes: ["7", "8", "9", "10", "11", "12"],
    description: "Classic court-style sneaker. Leather upper with rubber sole.",
  },
  {
    id: 16,
    name: "Performance Tank Grey",
    price: 40.0,
    image: "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=600",
    badge: "",
    sizes: ["S", "M", "L", "XL"],
    description:
      "Lightweight performance tank. Breathable fabric for active wear.",
  },
];

const newProducts = [
  {
    id: 17,
    name: "Spring Collection Jacket",
    price: 165.0,
    image: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=600",
    badge: "New",
    sizes: ["S", "M", "L", "XL"],
    description: "Lightweight spring jacket with water-resistant coating.",
  },
  {
    id: 18,
    name: "Organic Cotton Tee",
    price: 45.0,
    image: "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=600",
    badge: "New",
    sizes: ["S", "M", "L", "XL", "XXL"],
    description: "100% organic cotton tee. Sustainable and comfortable.",
  },
  {
    id: 19,
    name: "Cargo Pant Khaki",
    price: 95.0,
    image: "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=600",
    badge: "New",
    sizes: ["30", "32", "34", "36"],
    description:
      "Utility cargo pants with multiple pockets. Modern streetwear essential.",
  },
  {
    id: 20,
    name: "Knit Beanie Black",
    price: 35.0,
    image: "https://images.unsplash.com/photo-1576871368490-1a56a4706f41?w=600",
    badge: "New",
    sizes: ["One Size"],
    description: "Classic knit beanie. Warm and stylish for cooler days.",
  },
  {
    id: 21,
    name: "Crossbody Bag",
    price: 75.0,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600",
    badge: "New",
    sizes: ["One Size"],
    description: "Minimalist crossbody bag. Perfect for everyday essentials.",
  },
  {
    id: 22,
    name: "Linen Shirt White",
    price: 85.0,
    image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600",
    badge: "New",
    sizes: ["S", "M", "L", "XL"],
    description: "Breathable linen shirt. Perfect for summer days.",
  },
  {
    id: 23,
    name: "Canvas Sneaker",
    price: 70.0,
    image: "https://images.unsplash.com/photo-1607522370275-f14206abe5d3?w=600",
    badge: "New",
    sizes: ["7", "8", "9", "10", "11"],
    description: "Classic canvas sneaker. Timeless style and comfort.",
  },
  {
    id: 24,
    name: "Wool Scarf",
    price: 55.0,
    image: "https://images.unsplash.com/photo-1520903920243-00d872a2d1c9?w=600",
    badge: "New",
    sizes: ["One Size"],
    description: "Soft wool scarf. Adds warmth and style to any outfit.",
  },
];

const bestsellersProducts = [
  {
    id: 25,
    name: "Classic Hoodie Black",
    price: 85.0,
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=600",
    badge: "Bestseller",
    sizes: ["S", "M", "L", "XL", "XXL"],
    description: "Our best-selling hoodie. Premium quality and comfort.",
  },
  {
    id: 26,
    name: "Slim Fit Jean",
    price: 95.0,
    image: "https://images.unsplash.com/photo-1542272454315-4c01d7abdf4a?w=600",
    badge: "Bestseller",
    sizes: ["28", "30", "32", "34", "36"],
    description: "Perfect fit denim. Stretch fabric for all-day comfort.",
  },
  {
    id: 27,
    name: "Leather Belt Brown",
    price: 45.0,
    image: "https://images.unsplash.com/photo-1624222247344-550fb60583dc?w=600",
    badge: "Bestseller",
    sizes: ["32", "34", "36", "38"],
    description: "Genuine leather belt. Classic accessory for any wardrobe.",
  },
  {
    id: 28,
    name: "Polo Shirt Navy",
    price: 65.0,
    image: "https://images.unsplash.com/photo-1586790170083-2f9ceadc932d?w=600",
    badge: "Bestseller",
    sizes: ["S", "M", "L", "XL"],
    description:
      "Timeless polo shirt. Perfect for casual or smart-casual wear.",
  },
  {
    id: 29,
    name: "Chino Short",
    price: 55.0,
    image: "https://images.unsplash.com/photo-1591195853828-11db59a44f6b?w=600",
    badge: "Bestseller",
    sizes: ["30", "32", "34", "36"],
    description: "Versatile chino shorts. Summer essential.",
  },
  {
    id: 30,
    name: "V-Neck Tee",
    price: 35.0,
    image: "https://images.unsplash.com/photo-1581655353564-df123a1eb820?w=600",
    badge: "Bestseller",
    sizes: ["S", "M", "L", "XL", "XXL"],
    description: "Essential v-neck tee.Soft and comfortable.",
  },
  {
    id: 31,
    name: "Backpack",
    price: 95.0,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600",
    badge: "Bestseller",
    sizes: ["One Size"],
    description:
      "Durable backpack with laptop compartment. Perfect for daily use.",
  },
  {
    id: 32,
    name: "Sunglasses",
    price: 125.0,
    image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600",
    badge: "Bestseller",
    sizes: ["One Size"],
    description:
      "Classic sunglasses with UV protection. Stylish and functional.",
  },
];

// ====== RENDER PRODUCTS ======
function renderProducts(products, containerId) {
  const container = document.getElementById(containerId);
  container.innerHTML = "";

  products.forEach((p) => {
    const card = document.createElement("div");
    card.className = "product-card";

    // size
    const sizesHTML = p.sizes
      ? `<div class="product-sizes">${p.sizes
          .map((s) => `<span class="size-option">${s}</span>`)
          .join("")}</div>`
      : "";

    card.innerHTML = `
      <div class="product-image">
        <img src="${p.image}" alt="${p.name}" />
        ${p.badge ? `<span class="product-badge">${p.badge}</span>` : ""}
      </div>
      <div class="product-info">
        <h3 class="product-name">${p.name}</h3>
        <p class="product-price">$${p.price}</p>
        ${sizesHTML}
        <p class="product-description">${p.description || ""}</p>
      </div>
      <button class="btn-add-to-cart" onclick="addToCart(${p.id},'${p.name}',${p.price},'${p.image}')">Add to cart
    `;
    container.appendChild(card);
  });
}

// ====== CART ======
let cart = [];

function toggleCart() {
  document.getElementById("cartSidebar").classList.toggle("active");
  document.getElementById("cartOverlay").classList.toggle("active");
}

function addToCart(id, name, price, image)  {
  const existing = cart.find((item) => item.id === id);
  if (existing) existing.qty++;
  else cart.push({ id, name, price, image, qty: 1 });
  updateCart();
}

function updateCart() {
  const cartItems = document.getElementById("cartItems");
  const cartCount = document.querySelector(".cart-count");
  const cartItemCount = document.getElementById("cartItemCount");
  const cartTotal = document.getElementById("cartTotal");

  cartItems.innerHTML = "";
  if (cart.length === 0) {
    cartItems.innerHTML = "<p class='empty-cart'>Your cart is empty</p>";
  }

  let total = 0,
    count = 0;

  cart.forEach((item) => {
    total += item.price * item.qty;
    count += item.qty;

    const div = document.createElement("div");
    div.className = "cart-item";
    div.innerHTML = `
      <img class="cart-item-image" src="${item.image}" />
      <div class="cart-item-details">
        <h4 class="cart-item-name">${item.name}</h4>
        <p class="cart-item-price">$${item.price}</p>
        <p class="cart-item-size">Qty: ${item.qty}</p>
        <button class="remove-item" onclick="removeCartItem(${item.id})">Remove</button>
      </div>
    `;
    cartItems.appendChild(div);
  });

  cartCount.textContent = count;
  cartItemCount.textContent = count;
  cartTotal.textContent = "$" + total.toFixed(2);
}

function removeCartItem(id) {
  cart = cart.filter((i) => i.id !== id);
  updateCart();
}

// ====== SEARCH ======
const searchBtn = document.getElementById("searchBtn");
const searchBar = document.getElementById("searchBar");
const searchInput = document.getElementById("searchInput");

searchBtn.addEventListener("click", () => {
  searchBar.style.display = "flex";
  searchInput.focus();
});

function closeSearch() {
  searchBar.style.display = "none";
}

searchInput.addEventListener("input", () => {
  const term = searchInput.value.toLowerCase();
  document.querySelectorAll(".product-card").forEach((card) => {
    const name = card.querySelector(".product-name").textContent.toLowerCase();
    card.style.display = name.includes(term) ? "block" : "none";
  });
});

// ====== LOGIN ======
const loginBtn = document.getElementById("loginBtn");
const loginModal = document.getElementById("loginModal");
const loginForm = document.getElementById("loginForm");
const loginStatus = document.getElementById("loginStatus");

loginBtn.addEventListener("click", () => {
  loginModal.style.display = "flex";
});

function closeLogin() {
  loginModal.style.display = "none";
  loginStatus.textContent = "";
}

loginForm.addEventListener("submit", (e) => {
  e.preventDefault();
  loginStatus.textContent = "Logged in successfully!";
  loginStatus.style.color = "green";
  loginForm.reset();
  setTimeout(closeLogin, 1500);
});

// ====== SCROLL TO SECTION ======
function scrollToSection(id) {
  document.getElementById(id).scrollIntoView({ behavior: "smooth" });
}

// ====== INITIAL RENDER ======
renderProducts(legacyProducts, "legacy-products");
renderProducts(nateProducts, "nate-products");
renderProducts(newProducts, "new-products");
renderProducts(bestsellersProducts, "bestsellers-products");