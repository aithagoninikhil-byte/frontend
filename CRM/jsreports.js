// ======================================
// CRM Reports JavaScript
// ======================================

// Check Login
if (localStorage.getItem("isLoggedIn") !== "true") {
    window.location.href = "index.html";
}

// Load Customers
const customers = JSON.parse(localStorage.getItem("customers")) || [];

// Statistics
document.getElementById("totalCustomers").textContent = customers.length;

const activeCustomers = customers.length;
const inactiveCustomers = 0;
const recentCustomers = Math.min(customers.length, 5);

document.getElementById("activeCustomers").textContent = activeCustomers;
document.getElementById("inactiveCustomers").textContent = inactiveCustomers;
document.getElementById("recentCustomersCount").textContent = recentCustomers;

// Report Table
const reportTable = document.getElementById("reportTable");

function loadReportTable() {

    reportTable.innerHTML = "";

    if (customers.length === 0) {

        reportTable.innerHTML = `
            <tr>
                <td colspan="4">No Customers Available</td>
            </tr>
        `;
        return;
    }

    customers.forEach(customer => {

        reportTable.innerHTML += `
            <tr>
                <td>${customer.id}</td>
                <td>${customer.name}</td>
                <td>${customer.email}</td>
                <td>${customer.phone}</td>
            </tr>
        `;

    });

}

loadReportTable();

// Logout
function logout() {

    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("loggedInUser");

    window.location.href = "index.html";

}