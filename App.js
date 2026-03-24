let cart = JSON.parse(localStorage.getItem("cart")) || [];
let filteredProducts = [...products];

function displayProducts() {
  const list = document.getElementById("product-list");
  if (!list) return;

  list.innerHTML = "";

  filteredProducts.forEach(p => {
    list.innerHTML += `
      <div class="product">
        <img src="${p.image}">
        <h3>${p.name}</h3>
        <p>₦${p.price}</p>
        <button onclick="addToCart(${p.id})">Add to Cart</button>
      </div>
    `;
  });
}

function addToCart(id) {
  let item = cart.find(p => p.id === id);

  if (item) {
    item.qty++;
  } else {
    let product = products.find(p => p.id === id);
    cart.push({...product, qty: 1});
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  alert("Added to cart");
}

function filterCategory(category) {
  if (category === "all") {
    filteredProducts = products;
  } else {
    filteredProducts = products.filter(p => p.category === category);
  }
  displayProducts();
}

document.getElementById("search")?.addEventListener("input", (e) => {
  let value = e.target.value.toLowerCase();
  filteredProducts = products.filter(p =>
    p.name.toLowerCase().includes(value)
  );
  displayProducts();
});

displayProducts();