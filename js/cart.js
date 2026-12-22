let cart = JSON.parse(localStorage.getItem("cart")) || [];
const successful = JSON.parse(localStorage.getItem("loggedIn"))


const checkoutBtn = document.getElementById("checkoutBtn");
const checkoutError = document.getElementById("checkoutError");
const orderSummaryContent = document.getElementById("orderSummaryContent");
const checkoutModal = document.getElementById("checkoutModal");

checkoutBtn.addEventListener("click", () => {
  if (cart.length <= 0) {
    checkoutError.classList.remove("d-none");
    return;
  }

  checkoutError.classList.add("d-none");

  let grandTotal = 0;
  orderSummaryContent.innerHTML = "";

  cart.forEach((item) => {
    const lineTotal = item.quantity * item.price;
    grandTotal += lineTotal;

    orderSummaryContent.innerHTML += `
      <div class="d-flex justify-content-between align-items-start mb-2">
        <div>
          <div class="fw-semibold">${item.name}</div>
          <small class="text-muted-custom">Qty: ${item.quantity} &times; $${item.price.toFixed(2)}</small>
        </div>
        <span class="fw-semibold">$${lineTotal.toFixed(2)}</span>
      </div>
    `;
  });

  orderSummaryContent.innerHTML += `
    <hr style="border-color: var(--glass-border)" class="my-2" />
    <div class="d-flex justify-content-between align-items-center">
      <span class="fw-bold fs-5">Total Paid</span>
      <span class="fw-bold fs-5" style="color: var(--accent-red)">$${grandTotal.toFixed(2)}</span>
    </div>
  `;

  const modal = bootstrap.Modal.getOrCreateInstance(checkoutModal);
  modal.show();

  cart = [];
  localStorage.removeItem("cart");
  renderCart();
});
if (!successful) {
  window.location.href = "login.html";
} else {
  const greeting = document.getElementById("userGreeting");
  if (greeting) {
    greeting.innerHTML = `<span style="color:green">Welcome Back! ${successful.userFullname}</span>`;
  }
}


const logOut = document.getElementById("logoutBtn")
logOut.addEventListener("click", () => {
  localStorage.removeItem("loggedIn");
  window.location.href = "login.html";
})






const removeItem = (productId) => {
   cart = cart.filter((item) => item.id !== productId);
  localStorage.setItem("cart",JSON.stringify(cart))
  renderCart()
}

const changeQuantity = (productId,change) => {
 const targetItem = cart.find((item) => item.id === productId)
  if (!targetItem) return;
 if (change === 1 && targetItem.quantity >= targetItem.stock) {
  alert(`Only ${targetItem.stock} available in stock.`);
  return;
}
  if (change === -1) {
    targetItem.quantity += change
  }
  else if (change === 1) {
    targetItem.quantity += change
    // console.log(cart.quantity);
    
  }
    if  (targetItem.quantity <= 0) {
      removeItem(productId); return;
  }
    localStorage.setItem("cart", JSON.stringify(cart)) 
  renderCart()
}




const renderCart = () => {
  let subtotalprice = 0
let totalItem = 0

const emptyCartMessage = document.getElementById("emptyCartMessage");
const cartItemsContainer = document.getElementById("cartItemsContainer");
const cartSubtotal = document.getElementById("cartSubtotal");
const cartTotal = document.getElementById("cartTotal");
const cartBadge = document.getElementById("cartBadge");


if (cart.length <= 0) {
  emptyCartMessage.classList.remove("d-none")
  cartTotal.textContent = "$0.00"
  cartBadge.textContent = "0"
  cartSubtotal.textContent = "$0.00"
  cartItemsContainer.innerHTML = ""
}
else {
  cartItemsContainer.innerHTML = ""
  emptyCartMessage.classList.add("d-none")
  cart.forEach((item, index) => {
    const lineTotal = item.quantity * item.price
    totalItem += item.quantity
    subtotalprice += lineTotal
   
   
cartItemsContainer.innerHTML += `<p>${item.name} — Qty: ${item.quantity} — $${lineTotal.toFixed(2)} <button type="button" onclick="changeQuantity(${item.id}, -1)">-</button> <button type="button" onclick="changeQuantity(${item.id}, 1)">+</button> <button type="button" onclick="removeItem(${item.id})">Remove</button></p>`;
  });
  cartSubtotal.textContent = `$${subtotalprice.toFixed(2)}`;
cartTotal.textContent = `$${subtotalprice.toFixed(2)}`;
  cartBadge.textContent = totalItem;
 
}
}

if (successful) {
  renderCart()
}