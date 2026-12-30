// Optional visual extras. Load LAST. Delete any block you don't want.

// 1. Highlight the clicked filter
document.querySelectorAll(".category-btn").forEach((btn) => // each filter button
  btn.addEventListener("click", () => { // when clicked
    document.querySelector(".category-btn.active")?.classList.remove("active"); // clear the old one
    btn.classList.add("active"); // mark this one
  }));

// 2. Cart thumbnails
const rows = document.getElementById("cartItemsContainer"); // exists on cart page only
if (rows) {
  const addThumbs = () => rows.querySelectorAll(":scope > p").forEach((row, i) => { // each cart row
    if (!row.querySelector("img")) row.insertAdjacentHTML("afterbegin", `<img src="${cart[i].image}" alt="">`); // add its photo once
  });
  new MutationObserver(addThumbs).observe(rows, { childList: true }); // rerun when cart.js redraws
  addThumbs(); // run for the first draw
}

// 3. Product strip on login and sign up (needs product.js)
const showcase = document.querySelector(".auth-showcase"); // left panel
if (showcase) {
  const pics = products.slice(0, 4).map((p) => `<img src="${p.image}" alt="${p.name}">`).join(""); // first four photos
  showcase.insertAdjacentHTML("beforeend", `<div class="strip">${pics}</div>`); // put them in the panel
}
