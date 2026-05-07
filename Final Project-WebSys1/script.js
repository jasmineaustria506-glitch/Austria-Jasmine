const products = [
  { id: 1, name: "iPhone 📱", price: 51999 },
  { id: 2, name: "Shoes 👟", price: 500 },
  { id: 3, name: "Bag 🎒", price: 1000 },
  { id: 4, name: "Watch ⌚", price: 800 },
  { id: 5, name: "Clothes 👚", price: 250},
];

let cart = [];

/* DISPLAY PRODUCTS */
const productContainer = document.getElementById("products");

function displayProducts(list) {
  productContainer.innerHTML = "";

  list.forEach(product => {
    const div = document.createElement("div");
    div.classList.add("product");

    const inCart = cart.find(item => item.id === product.id);

    div.innerHTML = `
      <p>${product.name}</p>
      <p>₱${product.price}</p>
      <button 
        id="btn-${product.id}" 
        onclick="addToCart(${product.id})"
        ${inCart ? "disabled" : ""}
      >
        ${inCart ? "Already in Cart" : "Add to Cart"}
      </button>
    `;

    productContainer.appendChild(div);
  });
}

/* INITIAL LOAD */
displayProducts(products);

/* SEARCH */
function searchProduct() {
  const value = document.getElementById("search").value.toLowerCase();

  const filtered = products.filter(p =>
    p.name.toLowerCase().includes(value)
  );

  displayProducts(filtered);
}

/* ADD TO CART */
function addToCart(id) {
  const existing = cart.find(item => item.id === id);
  if (existing) return;

  const product = products.find(p => p.id === id);
  cart.push({ ...product, qty: 1 });

  updateCart();
}

/* UPDATE CART */
function updateCart() {
  const cartItems = document.getElementById("cart-items");
  const totalDisplay = document.getElementById("total");
  const emptyMsg = document.getElementById("empty-msg");
  const cartCount = document.getElementById("cart-count");

  cartItems.innerHTML = "";

  let total = 0;
  let count = 0;

  if (cart.length === 0) {
    emptyMsg.style.display = "block";
  } else {
    emptyMsg.style.display = "none";
  }

  cart.forEach(item => {
    const li = document.createElement("li");

    const subtotal = item.price * item.qty;
    total += subtotal;
    count += item.qty;

    li.innerHTML = `
      ${item.name} <br>
      ₱${item.price} x ${item.qty} = ₱${subtotal} <br>
      <button onclick="increase(${item.id})">+</button>
      <button onclick="decrease(${item.id})">-</button>
      <button onclick="removeItem(${item.id})">Remove</button>
      <hr>
    `;

    cartItems.appendChild(li);
  });

  totalDisplay.textContent = total;
  cartCount.textContent = count;

  displayProducts(products); // refresh buttons
}

/* INCREASE */
function increase(id) {
  const item = cart.find(i => i.id === id);
  item.qty++;
  updateCart();
}

/* DECREASE */
function decrease(id) {
  const item = cart.find(i => i.id === id);
  item.qty--;

  if (item.qty <= 0) {
    removeItem(id);
  } else {
    updateCart();
  }
}

/* REMOVE ITEM */
function removeItem(id) {
  cart = cart.filter(item => item.id !== id);
  updateCart();
}

/* CLEAR CART */
function clearCart() {
  cart = [];
  updateCart();
}

/* CHECKOUT */
function checkout() {
  if (cart.length === 0) {
    alert("Cart is empty!");
  } else {
    alert("Checkout successful!");
  }
}