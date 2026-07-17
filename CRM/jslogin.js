// =========================================
// CRM Login System
// =========================================

// Demo Login Credentials
const USERNAME = "admin";
const PASSWORD = "admin123";

// Get Form Elements
const loginForm = document.getElementById("loginForm");
const message = document.getElementById("message");

// Check if user is already logged in
if (localStorage.getItem("isLoggedIn") === "true") {
    window.location.href = "dashboard.html";
}

// Login Form Submission
loginForm.addEventListener("submit", function (event) {

    event.preventDefault();

    // Get Input Values
    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value.trim();

    // Validate Empty Fields
    if (username === "" || password === "") {
        message.style.color = "red";
        message.textContent = "Please enter username and password.";
        return;
    }

    // Check Credentials
    if (username === USERNAME && password === PASSWORD) {

        // Save Login Status
        localStorage.setItem("isLoggedIn", "true");
        localStorage.setItem("loggedInUser", username);

        message.style.color = "green";
        message.textContent = "Login Successful!";

        // Redirect after 1 second
        setTimeout(function () {
            window.location.href = "dashboard.html";
        }, 1000);

    } else {

        message.style.color = "red";
        message.textContent = "Invalid Username or Password.";

    }

});