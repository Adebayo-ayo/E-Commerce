let allUsers = JSON.parse(localStorage.getItem('registeredUser')) || []
// let user = {}
let userFullname;
let userEmail;
let userPassword;
let userConfirmPassword;
const nameRegex = /^[a-zA-Z ]{3,}$/;
const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
const passwordRegex = /^\S{6,}$/;
const checkName = (name) => nameRegex.test(name.trim());
const checkEmail = (email) => emailRegex.test(email.trim());
const checkPassword = (password) => passwordRegex.test(password);


const showAlert = (animationType, elementId, message, color) => {
  const error = document.getElementById(elementId)
  error.innerHTML = `<span class="alert alert-${color} py-2 animate__animated ${animationType} text-center"
      role="alert">${message}</span>`
  error.style.display = 'block'
  setTimeout(() => {
    error.style.display = 'none'
  }, 3000);
}

const register = () => {
  userFullname = document.getElementById("fullName").value
  userEmail = document.getElementById("email").value.toLowerCase()
  userPassword = document.getElementById("password").value
  userConfirmPassword = document.getElementById("confirmPassword").value
  const user = { userFullname: userFullname.trim(), userEmail: userEmail.trim(), userPassword:userPassword.trim() }
  if (!userFullname.trim() || !userEmail.trim() || !userPassword.trim() || !userConfirmPassword.trim()) {
    showAlert("animate__bounceIn", "checkEmpty", "kindly fill Your info", "danger")
  }
  else if (!checkName(userFullname)) {
    showAlert("animate__bounceIn", "nameerror", "Invalid Format", "danger")
  } else if (!checkEmail(userEmail)) {
    showAlert("animate__bounceIn", "emailerror", "Invalid Format", "danger")
  } else if (!checkPassword(userPassword)) {
    showAlert("animate__bounceIn", "passworderror", "Invalid Format", "danger")
  } else if (userPassword !== userConfirmPassword) {
    showAlert("animate__bounceIn", "confirmerror", "incorrect ", "danger")
  }
  else if (allUsers.some((savedUser) => savedUser.userEmail === userEmail.trim())) {
    showAlert("animate__bounceIn", "emailerror", "Email already exist,Try Login instead.", "danger")
    
}
  else {
    showAlert("animate__heartBeat", "checkEmpty", "Done!!", "success")
    allUsers.push(user)
    localStorage.setItem("registeredUser", JSON.stringify(allUsers))
    setTimeout(() => {
      window.location.href = "login.html";
    }, 1500);
    
  }
}



let userLoginEmail
let userLoginPassword

const login = () => {
  userLoginEmail = document.getElementById("loginEmail").value.trim().toLowerCase()
  userLoginPassword = document.getElementById("loginPassword").value
  const found = allUsers.find((savedUser) => savedUser.userEmail === userLoginEmail && savedUser.userPassword === userLoginPassword)
  if (userLoginEmail.trim().toLowerCase() === "") {
    showAlert("animate__shakeY", "loginErrorEmail", "Email can not be empty", "danger")
  }
  else if (userLoginPassword === "") {
    showAlert("animate__shakeY", "loginErrorPass", "Kindly enter your password", "danger")
    
  }
  else if (found) {
    localStorage.setItem("loggedIn", JSON.stringify(found))
    // showAlert("animate__shakeY", "loginError", "Login Successful", "info")
    showAlert("animate__shakeY", "loginError", "Welcome Back!! " + found.userFullname, "info")
    // alert(found.userFullname)
    setTimeout(() => {
      window.location.href = "index.html"
    }, 1000);
  }
  else {
    showAlert("animate__shakeY", "loginError", "Wrong Info", "danger")
   }
}