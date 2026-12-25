const products = [
  { name: "LUMA Lamp", price: 49, emoji: "💡" },
  { name: "Ceramic Mug", price: 19, emoji: "☕" },
  { name: "Scented Candle", price: 24, emoji: "🕯️" },
  { name: "Cotton Blanket", price: 59, emoji: "🛋️" },
  { name: "Desk Plant", price: 29, emoji: "🪴" },
  { name: "Water Bottle", price: 22, emoji: "🍶" }
];

const productList = document.getElementById("productList");
const cartCount = document.getElementById("cartCount");
let cart = 0;

products.forEach(function(product) {
  const card = document.createElement("div");
  card.className = "card";

  card.innerHTML = `
    <div class="emoji">${product.emoji}</div>
    <h3>${product.name}</h3>
    <p>$${product.price}</p>
    <button>Add to Cart</button>
  `;

  card.querySelector("button").addEventListener("click", function() {
    cart++;
    cartCount.textContent = cart;
    alert(product.name + " added to cart");
  });

  productList.appendChild(card);
});

document.getElementById("cartBtn").addEventListener("click", function() {
  alert("You have " + cart + " item(s) in your cart");
});
