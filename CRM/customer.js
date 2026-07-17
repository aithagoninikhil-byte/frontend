// =========================================
// Customer Management
// =========================================

// Check Login
if (localStorage.getItem("isLoggedIn") !== "true") {
    window.location.href = "index.html";
}

// Load Customers
let customers = JSON.parse(localStorage.getItem("customers")) || [];

// Form Elements
const form = document.getElementById("customerForm");
const customerTable = document.getElementById("customerTable");

// Display Customers
displayCustomers();

// ===============================
// Add / Update Customer
// ===============================

form.addEventListener("submit", function (e) {

    e.preventDefault();

    const id = document.getElementById("customerId").value;

    const name = document.getElementById("name").value.trim();

    const email = document.getElementById("email").value.trim();

    const phone = document.getElementById("phone").value.trim();

    if (name === "" || email === "" || phone === "") {

        alert("Please fill all fields.");

        return;
    }

    if (id === "") {

        // Add New Customer

        const customer = {

            id: Date.now(),

            name: name,

            email: email,

            phone: phone

        };

        customers.push(customer);

        alert("Customer Added Successfully!");

    } else {

        // Update Customer

        customers = customers.map(customer => {

            if (customer.id == id) {

                customer.name = name;
                customer.email = email;
                customer.phone = phone;

            }

            return customer;

        });

        alert("Customer Updated Successfully!");

    }

    // Save Data
    localStorage.setItem("customers", JSON.stringify(customers));

    // Refresh Table
    displayCustomers();

    // Clear Form
    form.reset();

    document.getElementById("customerId").value = "";

});

// ===============================
// Display Customer Table
// ===============================

function displayCustomers() {

    customerTable.innerHTML = "";

    if (customers.length === 0) {

        customerTable.innerHTML = `

        <tr>

            <td colspan="5">

                No Customers Found

            </td>

        </tr>

        `;

        return;

    }

    customers.forEach(customer => {

        customerTable.innerHTML += `

        <tr>

            <td>${customer.id}</td>

            <td>${customer.name}</td>

            <td>${customer.email}</td>

            <td>${customer.phone}</td>

            <td>

                <button
                class="btn edit-btn"
                onclick="editCustomer(${customer.id})">

                Edit

                </button>

                <button
                class="btn delete-btn"
                onclick="deleteCustomer(${customer.id})">

                Delete

                </button>

            </td>

        </tr>

        `;

    });

}

// ===============================
// Delete Customer
// ===============================

function deleteCustomer(id) {

    if (confirm("Delete this customer?")) {

        customers = customers.filter(customer => customer.id !== id);

        localStorage.setItem("customers", JSON.stringify(customers));

        displayCustomers();

    }

}

// ===============================
// Edit Customer
// ===============================

function editCustomer(id) {

    const customer = customers.find(customer => customer.id === id);

    document.getElementById("customerId").value = customer.id;

    document.getElementById("name").value = customer.name;

    document.getElementById("email").value = customer.email;

    document.getElementById("phone").value = customer.phone;

}

// ===============================
// Search Customer
// ===============================

function searchCustomer() {

    const keyword = document
        .getElementById("search")
        .value
        .toLowerCase();

    const filtered = customers.filter(customer =>

        customer.name.toLowerCase().includes(keyword)

        ||

        customer.email.toLowerCase().includes(keyword)

        ||

        customer.phone.includes(keyword)

    );

    customerTable.innerHTML = "";

    if (filtered.length === 0) {

        customerTable.innerHTML = `

        <tr>

            <td colspan="5">

                No Matching Customer

            </td>

        </tr>

        `;

        return;

    }

    filtered.forEach(customer => {

        customerTable.innerHTML += `

        <tr>

            <td>${customer.id}</td>

            <td>${customer.name}</td>

            <td>${customer.email}</td>

            <td>${customer.phone}</td>

            <td>

                <button
                class="btn edit-btn"
                onclick="editCustomer(${customer.id})">

                Edit

                </button>

                <button
                class="btn delete-btn"
                onclick="deleteCustomer(${customer.id})">

                Delete

                </button>

            </td>

        </tr>

        `;

    });

}

// ===============================
// Logout
// ===============================

function logout() {

    localStorage.removeItem("isLoggedIn");

    localStorage.removeItem("loggedInUser");

    window.location.href = "index.html";

}