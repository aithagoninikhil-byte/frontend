// ===============================
// CRM Dashboard JavaScript
// ===============================

// Check Login
if (localStorage.getItem("isLoggedIn") !== "true") {
    window.location.href = "index.html";
}

// Display Logged-in Username
const username = localStorage.getItem("loggedInUser");
document.getElementById("username").textContent = username;

// Get Customers from Local Storage
let customers = JSON.parse(localStorage.getItem("customers")) || [];

// Dashboard Statistics
document.getElementById("totalCustomers").textContent = customers.length;

// Active Customers
// (Every customer is active by default)
document.getElementById("activeCustomers").textContent = customers.length;

// New Customers
// Latest 5 customers
let newCustomers = customers.slice(-5);
document.getElementById("newCustomers").textContent = newCustomers.length;

// Recent Customer Table
const table = document.getElementById("recentCustomers");

function loadRecentCustomers() {

    table.innerHTML = "";

    if (customers.length === 0) {

        table.innerHTML = `
        <tr>
            <td colspan="4">No Customers Found</td>
        </tr>
        `;

        return;
    }

    let recent = customers.slice(-5).reverse();

    recent.forEach(customer => {

        table.innerHTML += `
        <tr>
            <td>${customer.id}</td>
            <td>${customer.name}</td>
            <td>${customer.email}</td>
            <td>${customer.phone}</td>
        </tr>
        `;

    });

}

loadRecentCustomers();

// Logout Function
function logout() {

    if (confirm("Are you sure you want to logout?")) {

        localStorage.removeItem("isLoggedIn");
        localStorage.removeItem("loggedInUser");

        window.location.href = "index.html";
    }

}