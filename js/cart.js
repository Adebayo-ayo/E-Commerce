let cart = JSON.parse(localStorage.getItem("cart")) || [];
const successful = JSON.parse(localStorage.getItem("loggedIn"))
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
   
   

cartItemsContainer.innerHTML += `<p>${item.name} — Qty: ${item.quantity} — $${lineTotal.toFixed(2)}</p>`;
  });
  cartSubtotal.textContent = `$${subtotalprice.toFixed(2)}`;
cartTotal.textContent = `$${subtotalprice.toFixed(2)}`;
cartBadge.textContent = totalItem;
}
}

if (successful) {
  renderCart()
}




const removeItem = (productId) => {
   cart = cart.filter((item) => item.id !== productId);
  localStorage.setItem("cart",JSON.stringify(cart))
  renderCart()
}





