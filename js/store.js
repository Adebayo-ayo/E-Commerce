
const successful = JSON.parse(localStorage.getItem('loggedIn'));
if (!successful) {
  window.location.href = "login.html"
}
else {
  console.log(successful);
  userGreeting.innerHTML = `<span style="color:green">Welcome Back! ${successful.userFullname}</span>`
}

const logout = () => {
  localStorage.removeItem("loggedIn")
  window.location.href = "login.html"
}

let display = document.getElementById("productGrid")

const displayItem = (parameter) => {
  display.innerHTML = ""
  parameter.forEach((item, index) => {
    display.innerHTML += `<div class="card col-12 col-md-6 col-lg-3" style="width: 18rem;">
  <img src="${item.image}" class="card-img-top" alt="image">
  <div class="card-body">
    <h5 class="card-title">${item.name}</h5>
    <p class="card-text"> ${item.category}</p>
    <p class="btn btn-primary">#${item.price}</p>
    <p class="btn btn-primary" onclick="addToCart"> Add to Cart</p>
  </div>
</div>` })
}

displayItem(products)



let checkproduct = (type) => {
  let checked = products.filter((product) => {
    return product.category === type
  })
  if (checked.length <= 0) {
    display.innerHTML = `<p>${type} is not available</p>`
  }
  else {
    displayItem(checked)
  }
}


const electronic = () => {
  checkproduct("Electronics")
}

const fashion = () => {
  checkproduct("Fashion")
}

const accessories = () => {
  checkproduct("Accessories")
}


const allItem = () => {
  displayItem(products)
}


const search = () => {
  const userInput = document.getElementById("searchInput").value.toLowerCase().trim()
  const found = products.filter((filteredProduct) => { return filteredProduct.name.toLowerCase().includes(userInput)})
  if (found.length <= 0) {
    display.innerHTML = `${userInput} not Found`
  }
  else{displayItem(found)}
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