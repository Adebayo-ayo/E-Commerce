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
  }, 2000);
}

const register = () => {
  userFullname = document.getElementById("fullName").value
  userEmail = document.getElementById("email").value.toLowerCase()
  userPassword = document.getElementById("password").value
  userConfirmPassword = document.getElementById("confirmPassword").value
  const user = { userFullname: userFullname.trim(), userEmail: userEmail.trim, userPassword:userPassword.trim() }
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


