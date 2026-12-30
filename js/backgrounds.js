// Rotating page backgrounds. Load this AFTER your other scripts.

// The pictures for each page, picked by data-bg-page on <body>.
const bgSets = {
  store: [
    "assets/backgrounds/Macbook_1.jpg",
    "assets/backgrounds/water_test.jpg",
    "assets/backgrounds/camera_test.jpg",
    "assets/backgrounds/Macbook_4.jpg",
    "assets/backgrounds/Macbook_6.jpg",
  ],
  cart: [
    "assets/backgrounds/iphone_blue.jpg",
    "assets/backgrounds/Macbook_5.jpg",
    "assets/backgrounds/Macbook_2.jpg",
  ],
  signup: [
    "assets/backgrounds/Macbook_4.jpg",
    "assets/backgrounds/night_city.jpg",
    "assets/backgrounds/camera_test.jpg",
  ],
  login: [
    "assets/backgrounds/Macbook_4.jpg",
    "assets/backgrounds/night_city.jpg",
    "assets/backgrounds/camera_test.jpg",
  ],
};
const bgFiles = bgSets[document.body.dataset.bgPage] || []; // this page's list only
let bgIndex = 0; // which picture is showing
let bgTimer; // the automatic timer
let bgLast = 0; // when we last changed

// Creates one full-screen layer and puts it on the page.
const bgMakeLayer = () => {
  const layer = document.createElement("div");
  layer.className = "bg-layer";
  document.body.prepend(layer);
  return layer;
};
let bgFront = bgMakeLayer(); // visible layer
let bgBack = bgMakeLayer(); // hidden layer

// Waits for a picture to load, then fades it in and the old one out.
const bgShow = (index) => {
  const picture = new Image();
  picture.onload = () => {
    bgBack.style.backgroundImage = `url("${bgFiles[index]}")`;
    bgBack.classList.add("show");
    bgFront.classList.remove("show");
    [bgFront, bgBack] = [bgBack, bgFront]; // swap their jobs
  };
  picture.src = bgFiles[index];
};

// Restarts the countdown: 8 seconds on login and sign up, 2.5 minutes elsewhere.
const bgStartTimer = () => {
  clearInterval(bgTimer);
  const isAuth = ["login", "signup"].includes(document.body.dataset.bgPage);
  bgTimer = setInterval(bgNext, isAuth ? 8000 : 150000);
};

// Moves to the next picture, at most once every 1.5 seconds.
const bgNext = () => {
  if (bgFiles.length < 2 || Date.now() - bgLast < 1500) return;
  bgLast = Date.now();
  bgIndex = (bgIndex + 1) % bgFiles.length; // go back to 0 after the last
  bgShow(bgIndex);
  bgStartTimer();
};

if (bgFiles.length) {
  bgFiles.forEach((file) => { new Image().src = file; }); // preload
  bgShow(0);
  bgStartTimer();
}

// Changes picture on a filter, "Add to Cart" or cart "+" click (your onclick still runs).
document.addEventListener("click", (event) => {
  const trigger = '.category-btn, [onclick^="addToCart"], [onclick^="changeQuantity"][onclick$=", 1)"]';
  if (event.target.closest(trigger)) bgNext();
}, true); // true = check before cart.js redraws and removes the button
