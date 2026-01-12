import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import {
  getAuth,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

/* 🔴 PASTE YOUR FIREBASE CONFIG HERE */
const firebaseConfig = {
  apiKey: "YOUR_KEY",
  authDomain: "YOUR_DOMAIN",
  projectId: "YOUR_PROJECT_ID",
  appId: "YOUR_APP_ID"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

/* ELEMENTS */
const email = document.getElementById("email");
const password = document.getElementById("password");
const loginBtn = document.getElementById("loginBtn");
const registerBtn = document.getElementById("registerBtn");
const toggleText = document.getElementById("toggleText");
const authMsg = document.getElementById("authMsg");
const formTitle = document.getElementById("formTitle");

/* AUTO REDIRECT IF LOGGED IN */
onAuthStateChanged(auth, user => {
  if (user) {
    window.location.replace("home.html");
  }
});

/* LOGIN */
loginBtn.addEventListener("click", () => {
  signInWithEmailAndPassword(auth, email.value, password.value)
    .then(() => {
      window.location.replace("home.html");
    })
    .catch(err => {
      authMsg.innerText = err.message;
    });
});

/* REGISTER */
registerBtn.addEventListener("click", () => {
  createUserWithEmailAndPassword(auth, email.value, password.value)
    .then(() => {
      window.location.replace("home.html");
    })
    .catch(err => {
      authMsg.innerText = err.message;
    });
});

/* TOGGLE FORM */
toggleText.addEventListener("click", () => {
  if (registerBtn.style.display === "none") {
    registerBtn.style.display = "block";
    loginBtn.style.display = "none";
    formTitle.innerText = "Create Account";
    toggleText.innerText = "Already have an account?";
  } else {
    registerBtn.style.display = "none";
    loginBtn.style.display = "block";
    formTitle.innerText = "Welcome Back";
    toggleText.innerText = "New user? Register";
  }
});
