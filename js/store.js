let cart = JSON.parse(localStorage.getItem("cart")) || [];

const successful = JSON.parse(localStorage.getItem("loggedIn"));
if (!successful) {
  window.location.href = "login.html";
} else {
  const greeting = document.getElementById("userGreeting");
  if (greeting) {
    greeting.innerHTML = `<span style="color:green">Welcome Back! ${successful.userFullname}</span>`;
  }
}

const logout = () => {
  localStorage.removeItem("loggedIn");
  window.location.href = "login.html";
};

const updateCartBadge = () => {
  let totalItems = 0;
  cart.forEach((item) => {
    totalItems += item.quantity;
  });

  const desktopBadge = document.getElementById("cartBadge");
  const mobileBadge = document.getElementById("cartBadgeMobile");

  if (desktopBadge) desktopBadge.textContent = totalItems;
  if (mobileBadge) mobileBadge.textContent = totalItems;
};

const addToCart = (productId) => {
  const includeProduct = products.find((product) => product.id === productId);
  if (!includeProduct) return;

  const alreadyInCart = cart.find((item) => item.id === productId);

  if (alreadyInCart) {
    if (alreadyInCart.quantity >= includeProduct.stock) {
      alert(`Sorry, only ${includeProduct.stock} left in stock.`);
    return;
    }
    else {
      
      alreadyInCart.quantity += 1;
    }
  } else {
    if (includeProduct.stock <= 0) {
    alert("This item is out of stock.");
    return;
  }
    cart.push({
      id: includeProduct.id,
      name: includeProduct.name,
      price: includeProduct.price,
      image: includeProduct.image,
      stock: includeProduct.stock,
      quantity: 1,
    });
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartBadge();
};





const display = document.getElementById("productGrid");

const displayItem = (parameter) => {
  display.innerHTML = "";
  parameter.forEach((item) => {
    const slides = (item.images || [item.image]).map((src, n) => `
      <div class="carousel-item ${n === 0 ? "active" : ""}">
        <img src="${src}" class="card-img-top d-block w-100" alt="${item.name} view ${n + 1}">
      </div>`).join("");

    display.innerHTML += `
      <div class="col-12 col-md-6 col-lg-3">
        <div class="card glass-card h-100">

          <!-- TOP: pictures -->
          <div id="carousel-${item.id}" class="carousel slide" data-bs-interval="false">
            <div class="carousel-inner">${slides}</div>
            <button class="carousel-control-prev" type="button" data-bs-target="#carousel-${item.id}" data-bs-slide="prev">
              <span class="carousel-control-prev-icon" aria-hidden="true"></span>
              <span class="visually-hidden">Previous</span>
            </button>
            <button class="carousel-control-next" type="button" data-bs-target="#carousel-${item.id}" data-bs-slide="next">
              <span class="carousel-control-next-icon" aria-hidden="true"></span>
              <span class="visually-hidden">Next</span>
            </button>
          </div>

          <!-- BOTTOM: details -->
          <div class="card-body d-flex flex-column">
            <h5 class="card-title">${item.name}</h5>
            <p class="card-text text-muted-custom">${item.category}</p>
            <p class="fw-bold fs-5 mt-auto mb-2">$${item.price.toFixed(2)}</p>
            <button type="button" class="btn btn-primary w-100" onclick="addToCart(${item.id})">
              Add to Cart
            </button>
          </div>

        </div>
      </div>
    `;
  });
};

const checkproduct = (type) => {
  const checked = products.filter((product) => product.category === type);
  if (checked.length <= 0) {
    display.innerHTML = `<p>${type} is not available</p>`;
  } else {
    displayItem(checked);
  }
};

const electronic = () => checkproduct("Electronics");
const fashion = () => checkproduct("Fashion");
const accessories = () => checkproduct("Accessories");
const allItem = () => displayItem(products);

const search = () => {
  const userInput = document.getElementById("searchInput").value.toLowerCase().trim();
  const found = products.filter((filteredProduct) =>
    filteredProduct.name.toLowerCase().includes(userInput)
  );
  if (found.length <= 0) {
    display.innerHTML = `<p>${userInput} not Found</p>`;
  } else {
    displayItem(found);
  }
};

 if (successful) {
   displayItem(products);
   updateCartBadge();
 }

// const electronic = () => {
//   display.innerHTML = ""
//   products.forEach((item, index) => {
//     if (item.category === "Electronics") {
//       display.innerHTML += `<div col-12 col-md-6 col-lg-3 class="card" style="width: 18rem;">
//    <img src="${item.image}" class="card-img-top" alt="image">
//     <div class="card-body">
//     <h5 class="card-title">${item.name}</h5>
//     <p class="card-text"> ${item.category}</p>
//     <a href="#" class="btn btn-primary">#${item.price}</a>
//   </div>
// </div>`
//     }
//   })
// }

//   const fashion = () => {
//     display.innerHTML = ""
//     products.forEach((item, index) => {
//       if (item.category === "Fashion") {
//         display.innerHTML += `<div col-12 col-md-6 col-lg-3 class="card" style="width: 18rem;">
//    <img src="${item.image}" class="card-img-top" alt="image">
//     <div class="card-body">
//     <h5 class="card-title">${item.name}</h5>
//     <p class="card-text"> ${item.category}</p>
//     <a href="#" class="btn btn-primary">#${item.price}</a>
//   </div>
// </div>`
//       }
//     })
//   }
  

//   const accessories = () => {
//     display.innerHTML = ""
//     products.forEach((item, index) => {
//       if (item.category === "Accessories") {
//         display.innerHTML += `<div col-12 col-md-6 col-lg-3 class="card" style="width: 18rem;">
//    <img src="${item.image}" class="card-img-top" alt="image">
//     <div class="card-body">
//     <h5 class="card-title">${item.name}</h5>
//     <p class="card-text"> ${item.category}</p>
//     <a href="#" class="btn btn-primary">#${item.price}</a>
//   </div>
// </div>`
//       }
//     })
//   }
  

// const myBtn = document.getElementById("sayHiBtn");

// myBtn.addEventListener("keyup", () => {
//   console.log("Button was clicked!");
// });