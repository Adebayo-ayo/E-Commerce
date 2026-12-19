
const addToCart = ((productId) => {
  const includeProduct = products.find((product) => product.id === productId);
  const alreadyInCart = cart.find((item) => item.id === productId);

  if (alreadyInCart) {
  alreadyInCart.quantity+=1
  } else {
    cart.push({id: includeProduct.id,
    name: includeProduct.name,
    price: includeProduct.price,
    image: includeProduct.image,
    quantity: 1})
  }
    localStorage.setItem("cart", JSON.stringify(cart));
  console.log(cart);
})







