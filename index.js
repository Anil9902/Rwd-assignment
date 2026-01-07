function showRegister() {
    document.getElementById("loginForm").style.display = "none";
    document.getElementById("registerForm").style.display = "block";
    document.getElementById("formTitle").innerText = "Register";
}

function showLogin() {
    document.getElementById("registerForm").style.display = "none";
    document.getElementById("loginForm").style.display = "block";
    document.getElementById("formTitle").innerText = "Login";
}

function login() {
    let username = document.getElementById("loginUser").value;
    let password = document.getElementById("loginPass").value;

    if (username === "" || password === "") {
        alert("Please fill all fields");
    } else {
        alert("Login Successful!");
    }
}

function register() {
    let username = document.getElementById("regUser").value;
    let email = document.getElementById("regEmail").value;
    let password = document.getElementById("regPass").value;

    if (username === "" || email === "" || password === "") {
        alert("Please fill all fields");
    } else {
        alert("Registration Successful!");
        showLogin();
    }
}