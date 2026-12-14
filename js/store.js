let successful = JSON.parse(localStorage.getItem("loggedIn"))
if (!successful) {
  setTimeout(() => {
    window.location.href ="login.html"
  }, 500);
 alert("Please logging as a user")
}
else {
  alert("welcome")
}