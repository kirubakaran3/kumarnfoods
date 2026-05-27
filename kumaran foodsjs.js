let cart = JSON.parse(localStorage.getItem("cart")) || [];
let total = 0;

// Recalculate total on load
cart.forEach(c => {
  total += c.price * c.qty;
});

function addToCart(item, price, qty = 1, desc = "") {
  qty = parseInt(qty);

  // Check if item already exists
  let existingItem = cart.find(c => c.item === item && c.desc === desc);

  if (existingItem) {
    existingItem.qty += qty;
  } else {
    cart.push({
      item: item,
      price: price,
      qty: qty,
      desc: desc
    });
  }

  total += price * qty;
  saveCart();

  showToast(`${item} (x${qty}) added to cart`);

  const countSpan = document.getElementById("cart-count");
  if (countSpan) countSpan.textContent = cart.length;

  const cartList = document.getElementById("cart-items");
  if (cartList) updateCart();
}

function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
  localStorage.setItem("total", total);
}

function showToast(message) {
  let toast = document.createElement("div");
  toast.className = "toast";
  toast.textContent = message;
  document.body.appendChild(toast);

  setTimeout(() => {
    toast.remove();
  }, 3000);
}


//navbar open&close 
      function toggleMenu() {
        const nav = document.getElementById("navbar");
        const overlay = document.getElementById("overlay");

        nav.classList.toggle("show");
        overlay.style.display = nav.classList.contains("show") ? "block" : "none";
      }

      function closeMenu() {
        document.getElementById("navbar").classList.remove("show");
        document.getElementById("overlay").style.display = "none";
      }

      //Congrats message
function showCongrats() {
  const box = document.getElementById("congrats");
  if (!box) return; // safety check

  box.classList.add("show");

  setTimeout(() => {
    box.classList.remove("show");
  }, 3000); // visible for 3 seconds
}