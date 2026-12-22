const products = [
  // ELECTRONICS 
  {
    id: 1,
    name: "PlayStation 5 Console",
    price: 499.99,
    category: "Electronics",
    image: "https://placehold.co/600x450/18181b/f4f4f5?text=PS5+Console"
  },
  {
    id: 2,
    name: "iPhone 17 Pro Max",
    price: 1199.0,
    category: "Electronics",
    image: "https://placehold.co/600x450/18181b/f4f4f5?text=iPhone+17+Pro+Max"
  },
  {
    id: 3,
    name: "MacBook Pro M3 32GB/1TB 2024",
    price: 1099.0,
    category: "Electronics",
    image: "https://placehold.co/600x450/18181b/f4f4f5?text=MacBook+Air+M3",
    stock:5
  
  },
  {
    id: 4,
    name: "Samsung Galaxy S25",
    price: 899.99,
    category: "Electronics",
    image: "https://placehold.co/600x450/18181b/f4f4f5?text=Samsung+Galaxy+S25"
  },
  {
    id: 5,
    name: "Huawei Pura 70 Ultra",
    price: 949.0,
    category: "Electronics",
    image: "https://placehold.co/600x450/18181b/f4f4f5?text=Huawei+Pura+70+Ultra"
  },

  // ACCESSORIES 
  {
    id: 6,
    name: "Apple AirPods Pro",
    price: 249.0,
    category: "Accessories",
    image: "https://placehold.co/600x450/18181b/f4f4f5?text=AirPods+Pro"
  },
  {
    id: 7,
    name: "Beats Studio Pro Headphones",
    price: 349.99,
    category: "Accessories",
    image: "https://placehold.co/600x450/18181b/f4f4f5?text=Beats+Headphones"
  },
  {
    id: 8,
    name: "Bose SoundLink Speaker",
    price: 149.0,
    category: "Accessories",
    image: "https://placehold.co/600x450/18181b/f4f4f5?text=Bose+Speaker"
  },
  {
    id: 9,
    name: "Apple Pencil Pro",
    price: 129.0,
    category: "Accessories",
    image: "https://placehold.co/600x450/18181b/f4f4f5?text=Apple+Pencil"
  },

  // FASHION
  {
    id: 10,
    name: "Air Jordan 1 Retro High",
    price: 185.0,
    category: "Fashion",
    image: "https://placehold.co/600x450/18181b/f4f4f5?text=Jordan+Sneakers"
  },
  {
    id: 11,
    name: "Nexa Heavyweight Hoodie",
    price: 75.0,
    category: "Fashion",
    image: "https://placehold.co/600x450/18181b/f4f4f5?text=Streetwear+Hoodie"
  },
  {
    id: 12,
    name: "Nexa Varsity Bomber Jacket",
    price: 120.0,
    category: "Fashion",
    image: "https://placehold.co/600x450/18181b/f4f4f5?text=Varsity+Jacket"
  }
];

// let show = document.getElementById("itemsPace")


// const foods = [{ name: "egg", category: "protein" },
//   { name: "rice", category: "carbohydrate" },
//   { name: "rice", category: "protein" },
//   { name: "water", category: "water" },
//   { name: "palmoil", category: "fats&oil" },
//   { name: "beans", category: "protein" },
//   { name: "Yam", category: "carbohydrate" }]


// let key = document.getElementById("sayHiBtn")
// key.addEventListener("click", () => {
//   show.innerHTML= ""
//   foods.forEach((item,index) => {
//     if (item.category === "carbohydrate") {
//       show.innerHTML += `<p>${index+1}. ${item.name} ${item.category}</p>`
//       console.log(item.name);
//     }
//     else {
//       console.log("no");
//     }
//   })

// })

// let wantedprotein = (type) => {
//   let proteins = foods.filter((food) => { return food.category === type })
//   if (proteins.length <= 0) {
//     console.log("item not found");
    
//   }
//   else{  console.log(proteins);
//   console.log(proteins.length);}

// }                  
// wantedprotein("protein")
// wantedprotein("carbohydrate")
// wantedprotein("water")
// wantedprotein("fats&oil")
// wantedprotein("nothing")