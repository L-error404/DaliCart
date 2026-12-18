const DELIVERY_FEE = 49;

// PRODUCT DATABASE

const products = [
    // FOOD
    {
        id: 1,
        type: "food",
        name: "Cheese Burger",
        category: "Burger",
        restaurant: "Burger House",
        price: 99,
        stock: 425,
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500"
    },
    {
        id: 2,
        type: "food",
        name: "Pepperoni Pizza",
        category: "Pizza",
        restaurant: "Pizza Corner",
        price: 249,
        stock: 525,
        image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500"
    },
    {
        id: 3,
        type: "food",
        name: "Fried Chicken",
        category: "Chicken",
        restaurant: "Chicken House",
        price: 129,
        stock: 250,
        image: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=500"
    },
    {
        id: 4,
        type: "food",
        name: "Chicken Rice Meal",
        category: "Rice Meals",
        restaurant: "Pinoy Meals",
        price: 115,
        stock: 205,
        image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=500"
    },
    {
        id: 5,
        type: "food",
        name: "Iced Coffee",
        category: "Drinks",
        restaurant: "Coffee Time",
        price: 85,
        stock: 95,
        image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=500"
    },
    {
        id: 6,
        type: "food",
        name: "Chocolate Cake",
        category: "Dessert",
        restaurant: "Sweet Treats",
        price: 110,
        stock: 915,
        image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500"
    },
    {
        id: 7,
        type: "food",
        name: "French Fries",
        category: "Burger",
        restaurant: "Burger House",
        price: 69,
        stock: 815,
        image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=500"
    },
    {
        id: 8,
        type: "food",
        name: "Chicken Nuggets",
        category: "Chicken",
        restaurant: "Chicken House",
        price: 99,
        stock: 995,
        image: "https://images.unsplash.com/photo-1562967914-608f82629710?w=500"
    },

    // GROCERY
    {
        id: 9,
        type: "grocery",
        name: "Fresh Apples",
        category: "Fruits",
        restaurant: "DaliCart Grocery",
        price: 120,
        stock: 1095,
        unit: "per pack",
        image: "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=500"
    },
    {
        id: 10,
        type: "grocery",
        name: "Fresh Bananas",
        category: "Fruits",
        restaurant: "DaliCart Grocery",
        price: 65,
        stock: 1050,
        unit: "per bunch",
        image: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=500"
    },
    {
        id: 11,
        type: "grocery",
        name: "Fresh Broccoli",
        category: "Vegetables",
        restaurant: "DaliCart Grocery",
        price: 85,
        stock: 1150,
        unit: "per piece",
        image: "https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?w=500"
    },
    {
        id: 12,
        type: "grocery",
        name: "Fresh Carrots",
        category: "Vegetables",
        restaurant: "DaliCart Grocery",
        price: 55,
        stock: 3150,
        unit: "per pack",
        image: "https://images.unsplash.com/photo-1445282768818-728615cc910a?w=500"
    },
    {
        id: 13,
        type: "grocery",
        name: "Fresh Chicken",
        category: "Meat",
        restaurant: "DaliCart Grocery",
        price: 210,
        stock: 215,
        unit: "per kilo",
        image: "https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=500"
    },
    {
        id: 14,
        type: "grocery",
        name: "Fresh Milk",
        category: "Drinks",
        restaurant: "DaliCart Grocery",
        price: 95,
        stock: 1500,
        unit: "per bottle",
        image: "https://images.unsplash.com/photo-1563636619-e9143da7973b?w=500"
    },
    {
        id: 15,
        type: "grocery",
        name: "Potato Chips",
        category: "Snacks",
        restaurant: "DaliCart Grocery",
        price: 45,
        stock: 100,
        unit: "per pack",
        image: "https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=500"
    },
    {
        id: 16,
        type: "grocery",
        name: "Laundry Detergent",
        category: "Household",
        restaurant: "DaliCart Grocery",
        price: 110,
        stock: 250,
        unit: "per pack",
        image: "https://images.unsplash.com/photo-1585421514284-efb74c2b69ba?w=500"
    }
];

// APP DATA

let cart = JSON.parse(localStorage.getItem("DaliCart") || "[]");
let orders = JSON.parse(localStorage.getItem("DaliCartOrders") || "[]");
let users = JSON.parse(localStorage.getItem("DaliCartUsers") || "[]");
let currentUser = JSON.parse(localStorage.getItem("DaliCartCurrentUser")) || null;

if (!Array.isArray(cart)) cart = [];
if (!Array.isArray(orders)) orders = [];

let currentPage = "home";
let activeFoodCategory = "All";
let activeGroceryCategory = "All";

// HELPER FUNCTIONS

function money(amount) {
    return "₱" + amount.toFixed(2);
}
// PREVENT HTML INJECTION
function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, function(char) {
        const characters = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        };

        return characters[char];
    });
}

function saveData() {
    localStorage.setItem("DaliCartCart", JSON.stringify(cart));
    localStorage.setItem("DaliCartOrders", JSON.stringify(orders));
    localStorage.setItem("DaliCartUsers", JSON.stringify(users));
    localStorage.setItem("DaliCartCurrentUser", JSON.stringify(currentUser));
}

// STOCK MANAGEMENT

const LOW_STOCK_LIMIT = 20;

let inventory = JSON.parse(
    localStorage.getItem("DaliCartInventory") || "{}"
);

if (!inventory || typeof inventory !== "object" || Array.isArray(inventory)) {
    inventory = {};
}

// Get the current stock of a product
function getStock(product) {
    if (!product) return 0;

    return inventory[product.id] !== undefined
        ? Number(inventory[product.id])
        : product.stock;
}

// Determine stock status
function getStockStatus(stock) {
    if (stock <= 0) {
        return "Out of Stock";
    }

    if (stock <= LOW_STOCK_LIMIT) {
        return "Low Stock";
    }

    return "In Stock";
}

// Save inventory
function saveInventory() {
    localStorage.setItem(
        "DaliCartInventory",
        JSON.stringify(inventory)
    );
}

// DISPLAY PRODUCTS

function createProductCard(product) {

    const stock = getStock(product);
    const status = getStockStatus(stock);

    const existing = cart.find(item => item.id === product.id);
    const quantityInCart = existing ? existing.quantity : 0;

    const remaining = stock - quantityInCart;
    const unavailable = remaining <= 0;

    const statusClass = status.toLowerCase().replaceAll(" ", "-");

    return `
        <article class="product-card">

            <img
                src="${product.image}"
                alt="${product.name}"
                loading="lazy"
                onerror="this.src='https://placehold.co/500x300?text=Product'"
            >

            <div class="product-info">

                <h3>${product.name}</h3>

                <p class="restaurant">
                    ${product.restaurant}
                </p>

                <p class="category">
                    ${product.category}
                    ${product.unit ? " • " + product.unit : ""}
                </p>

                <span class="stock-badge ${statusClass}">
                    ${status}
                </span>

                <p class="stock-quantity">
                    ${stock} available
                </p>

                <div class="product-bottom">

                    <span class="price">
                        ${money(product.price)}
                    </span>

                    <button
                        class="add-btn"
                        onclick="addToCart(${product.id})"
                        ${unavailable ? "disabled" : ""}
                    >
                        ${unavailable ? "Unavailable" : "+ Add"}
                    </button>

                </div>

            </div>
        </article>
    `;
}

/*function createProductCard(product) {
    return `
        <article class="product-card">
            <img
                src="${product.image}"
                alt="${product.name}"
                loading="lazy"
                onerror="this.src='https://placehold.co/500x300?text=GoDash+Product'"
            >

            <div class="product-info">
                <h3>${product.name}</h3>

                <p class="restaurant">
                    ${product.restaurant}
                </p>

                <p class="category">
                    ${product.category}
                    ${product.unit ? " • " + product.unit : ""}
                </p>

                <div class="product-bottom">
                    <span class="price">${money(product.price)}</span>

                    <button class="add-btn"
                        onclick="addToCart(${product.id})">
                        + Add
                    </button>
                </div>
            </div>
        </article>
    `;
}*/

function renderProducts(elementId, items) {
    const container = document.getElementById(elementId);

    if (!items.length) {
        container.innerHTML =
            '<p class="empty-message">No products found.</p>';
        return;
    }

    container.innerHTML = items.map(createProductCard).join("");
}

function displayHome() {
    const food = products.filter(p => p.type === "food");
    const grocery = products.filter(p => p.type === "grocery");

    renderProducts("homeFood", food.slice(0, 4));
    renderProducts("homeGrocery", grocery.slice(0, 4));
}

// DISPLAY FOOD AND GROCERY

function filterAndSortProducts(type, category, sortId, stockId) {

    const search = document.getElementById("searchInput")
        .value.toLowerCase().trim();

    const sort = document.getElementById(sortId).value;
    const stockFilter = document.getElementById(stockId).value;

    let filtered = products.filter(product => {

        const matchesType = product.type === type;

        const matchesCategory =
            category === "All" || product.category === category;

        const searchableText = [
            product.name,
            product.restaurant,
            product.category,
            product.unit || ""
        ].join(" ").toLowerCase();

        const matchesSearch = searchableText.includes(search);

        const stock = getStock(product);

        let matchesStock = true;

        if (stockFilter === "in") {
            matchesStock = stock > LOW_STOCK_LIMIT;
        } else if (stockFilter === "low") {
            matchesStock = stock > 0 && stock <= LOW_STOCK_LIMIT;
        } else if (stockFilter === "out") {
            matchesStock = stock === 0;
        }

        return matchesType &&
            matchesCategory &&
            matchesSearch &&
            matchesStock;
    });

    // SORT PRODUCTS
    if (sort === "low-high") {
        filtered.sort((a, b) => a.price - b.price);
    } else if (sort === "high-low") {
        filtered.sort((a, b) => b.price - a.price);
    } else if (sort === "newest") {
        filtered.sort((a, b) => b.id - a.id);
    }

    return filtered;
}

function displayFood() {

    const filtered = filterAndSortProducts(
        "food",
        activeFoodCategory,
        "foodSort",
        "foodStockFilter"
    );

    renderProducts("foodProducts", filtered);

    document.getElementById("foodResultCount").textContent =
        filtered.length + " products found";
}

function displayGrocery() {

    const filtered = filterAndSortProducts(
        "grocery",
        activeGroceryCategory,
        "grocerySort",
        "groceryStockFilter"
    );

    renderProducts("groceryProducts", filtered);

    document.getElementById("groceryResultCount").textContent =
        filtered.length + " products found";
}

/*function displayFood() {
    const search = document.getElementById("searchInput")
        .value.toLowerCase();

    const filtered = products.filter(product =>
        product.type === "food" &&
        (activeFoodCategory === "All" ||
         product.category === activeFoodCategory) &&
        (
            product.name.toLowerCase().includes(search) ||
            product.restaurant.toLowerCase().includes(search) ||
            product.category.toLowerCase().includes(search)
        )
    );

    renderProducts("foodProducts", filtered);

    document.getElementById("foodResultCount").textContent =
        filtered.length + " products found";
}

function displayGrocery() {
    const search = document.getElementById("searchInput")
        .value.toLowerCase();

    const filtered = products.filter(product =>
        product.type === "grocery" &&
        (activeGroceryCategory === "All" ||
         product.category === activeGroceryCategory) &&
        (
            product.name.toLowerCase().includes(search) ||
            product.category.toLowerCase().includes(search)
        )
    );

    renderProducts("groceryProducts", filtered);

    document.getElementById("groceryResultCount").textContent =
        filtered.length + " products found";
}*/

// CATEGORY FILTER

function setCategory(type, category) {
    if (type === "food") {
        activeFoodCategory = category;

        document.querySelectorAll("#foodCategories button")
            .forEach(button => button.classList.remove("active"));

        const buttons = document.querySelectorAll("#foodCategories button");

        buttons.forEach(button => {
            if (button.textContent.includes(
                category === "All" ? "All" : category
            )) {
                button.classList.add("active");
            }
        });

        displayFood();
    } else {
        activeGroceryCategory = category;

        document.querySelectorAll("#groceryCategories button")
            .forEach(button => button.classList.remove("active"));

        const buttons = document.querySelectorAll("#groceryCategories button");

        buttons.forEach(button => {
            if (button.textContent.includes(
                category === "All" ? "All" : category
            )) {
                button.classList.add("active");
            }
        });

        displayGrocery();
    }
}

// SEARCH

document.getElementById("searchInput").addEventListener("input", () => {
    if (currentPage === "food") {
        displayFood();
    } else if (currentPage === "grocery") {
        displayGrocery();
    } else if (currentPage === "home") {
        const search = document.getElementById("searchInput")
            .value.toLowerCase();

        const food = products.filter(p =>
            p.type === "food" &&
            (p.name.toLowerCase().includes(search) ||
             p.restaurant.toLowerCase().includes(search))
        );

        const grocery = products.filter(p =>
            p.type === "grocery" &&
            (p.name.toLowerCase().includes(search) ||
             p.category.toLowerCase().includes(search))
        );

        renderProducts("homeFood", food);
        renderProducts("homeGrocery", grocery);
    }
});

// NAVIGATION

function showPage(page) {
    currentPage = page;

    // Hide all pages first
    document.getElementById("homePage").classList.add("hidden");
    document.getElementById("foodPage").classList.add("hidden");
    document.getElementById("groceryPage").classList.add("hidden");
    document.getElementById("ordersPage").classList.add("hidden");
    document.getElementById("confirmationPage").classList.add("hidden");
    document.getElementById("loginPage").classList.add("hidden");
    document.getElementById("registerPage").classList.add("hidden");
    document.getElementById("accountPage").classList.add("hidden");

    // Display selected page
    if (page === "home") {
        document.getElementById("homePage").classList.remove("hidden");
        displayHome();

    } else if (page === "food") {
        document.getElementById("foodPage").classList.remove("hidden");
        displayFood();

    } else if (page === "grocery") {
        document.getElementById("groceryPage").classList.remove("hidden");
        displayGrocery();

    } else if (page === "orders") {
        document.getElementById("ordersPage").classList.remove("hidden");
        displayOrders();

    } else if (page === "confirmation") {
        document.getElementById("confirmationPage").classList.remove("hidden");
    }
    else if (page === "login") {
        document.getElementById("loginPage").classList.remove("hidden");
    }
    else if (page === "register") {
        document.getElementById("registerPage").classList.remove("hidden");
    }
    else if (page === "account") {
        document.getElementById("accountPage").classList.remove("hidden");
        displayAccount();
}

    window.scrollTo(0, 0);
}
/*function showPage(page) {
    currentPage = page;

    document.getElementById("homePage").classList.add("hidden");
    document.getElementById("foodPage").classList.add("hidden");
    document.getElementById("groceryPage").classList.add("hidden");
    document.getElementById("ordersPage").classList.add("hidden");
    document.getElementById("confirmationPage").classList.add("hidden");

    if (page === "home") {
        document.getElementById("homePage").classList.remove("hidden");
        displayHome();
    }

    if (page === "food") {
        document.getElementById("foodPage").classList.remove("hidden");
        displayFood();
    }

    if (page === "grocery") {
        document.getElementById("groceryPage").classList.remove("hidden");
        displayGrocery();
    }

    if (page === "orders") {
        document.getElementById("ordersPage").classList.remove("hidden");
        displayOrders();
    }
    if (page === "confirmation") {
    document.getElementById("confirmationPage")
        .classList.remove("hidden");
}

    window.scrollTo(0, 0);
}*/

// ADD TO CART

function addToCart(id) {

    const product = products.find(p => p.id === id);

    if (!product) return;

    const stock = getStock(product);

    const existing = cart.find(item => item.id === id);

    const quantityInCart = existing ? existing.quantity : 0;

    if (stock <= 0) {
        alert("Sorry! This product is out of stock.");
        return;
    }

    if (quantityInCart >= stock) {
        alert("Sorry! You have reached the available stock limit.");
        return;
    }

    // Keep food and grocery in separate orders.
    if (cart.length > 0 && cart[0].type !== product.type) {
        alert("Please finish or clear your current cart before ordering from another category.");
        return;
    }

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    saveData();
    updateCart();

    if (currentPage === "food") {
        displayFood();
    } else if (currentPage === "grocery") {
        displayGrocery();
    }

    alert(product.name + " added to your cart!");
}

/*function addToCart(id) {
    const product = products.find(p => p.id === id);

    if (!product) return;

    const existing = cart.find(item => item.id === id);

    // Keep food and grocery in separate orders.
    if (cart.length > 0 && cart[0].type !== product.type) {
        alert("Please finish or clear your current cart before ordering from another category.");
        return;
    }

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    saveData();
    updateCart();

    alert(product.name + " added to your cart!");
}*/

// CART TOTALS

function getSubtotal() {
    return cart.reduce(
        (total, item) => total + item.price * item.quantity,
        0
    );
}

function getDeliveryFee() {
    return cart.length > 0 ? DELIVERY_FEE : 0;
}

function updateCart() {
    const count = cart.reduce(
        (total, item) => total + item.quantity,
        0
    );

    document.getElementById("cartCount").textContent = count;

    const container = document.getElementById("cartItems");

    if (cart.length === 0) {
        container.innerHTML =
            '<p class="empty-message">Your cart is empty. Start shopping!</p>';
    } else {
        container.innerHTML = cart.map(item => `
            <div class="cart-row">
                <div>
                    <strong>${item.name}</strong>
                    <small>${money(item.price)} each</small>
                </div>

                <div class="quantity-controls">
                    <button onclick="changeQuantity(${item.id}, -1)">−</button>
                    <span>${item.quantity}</span>
                    <button onclick="changeQuantity(${item.id}, 1)">+</button>
                </div>

                <strong>${money(item.price * item.quantity)}</strong>
            </div>
        `).join("");
    }

    const subtotal = getSubtotal();
    const delivery = getDeliveryFee();
    const total = subtotal + delivery;

    document.getElementById("cartSubtotal").textContent = money(subtotal);
    document.getElementById("cartDelivery").textContent = money(delivery);
    document.getElementById("cartTotal").textContent = money(total);
    document.getElementById("checkoutTotal").textContent = money(total);
}

// CHANGE QUANTITY

function changeQuantity(id, amount) {

    const item = cart.find(p => p.id === id);

    if (!item) return;

    const product = products.find(p => p.id === id);

    if (amount > 0 && item.quantity >= getStock(product)) {
        alert("You cannot add more than the available stock.");
        return;
    }

    item.quantity += amount;

    if (item.quantity <= 0) {
        cart = cart.filter(p => p.id !== id);
    }

    saveData();
    updateCart();
}

/*function changeQuantity(id, amount) {
    const item = cart.find(p => p.id === id);

    if (!item) return;

    item.quantity += amount;

    if (item.quantity <= 0) {
        cart = cart.filter(p => p.id !== id);
    }

    saveData();
    updateCart();
}*/

// OPEN AND CLOSE CART

function openCart() {
    updateCart();
    document.getElementById("cartOverlay").classList.remove("hidden");
}

function closeCart() {
    document.getElementById("cartOverlay").classList.add("hidden");
}

function closeCartOutside(event) {
    if (event.target.id === "cartOverlay") {
        closeCart();
    }
}

// CHECKOUT

function goToCheckout() {

    if (!currentUser) {
    alert("Please login before checking out.");
    closeCart();
    showPage("login");
    return;
}
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    closeCart();
    updateCart();

    document.getElementById("checkoutOverlay").classList.remove("hidden");
}

function closeCheckout() {
    document.getElementById("checkoutOverlay").classList.add("hidden");
}

// PLACE ORDER


// PLACE ORDER

const checkoutForm = document.getElementById("checkoutForm");

checkoutForm.addEventListener("submit", function(event) {
    event.preventDefault();

    if (cart.length === 0) {
        alert("Your cart is empty!");
        closeCheckout();
        return;
    }

    const fullName = document.getElementById("fullName").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const address = document.getElementById("customerAddress").value.trim();
    const payment = document.getElementById("paymentMethod").value;

    // Validate information
    const namePattern = /^[A-Za-zÀ-ÿ]+(?:[ '-][A-Za-zÀ-ÿ]+)*(?:\s+[A-Za-zÀ-ÿ]+(?:[ '-][A-Za-zÀ-ÿ]+)*)+$/;

    if (!namePattern.test(fullName)) {
        alert("Please enter your valid first and last name.");
        return;
    }

    if (!/^09\d{9}$/.test(phone)) {
        alert("Please enter a valid 11-digit phone number.");
        return;
    }

    if (address.length < 10) {
        alert("Please enter a complete delivery address.");
        return;
    }

    if (!payment) {
        alert("Please select a payment method.");
        return;
    }

    // Calculate order total
    const subtotal = getSubtotal();
    const delivery = getDeliveryFee();
    const total = subtotal + delivery;

    // Create order
    const order = {
        reference: "GD" + Date.now().toString().slice(-8),
        name: fullName,
        email: currentUser.email,
        phone: phone,
        address: address,
        payment: payment,

        items: cart.map(item => ({
            name: item.name,
            quantity: item.quantity,
            price: item.price
        })),

        subtotal: subtotal,
        delivery: delivery,
        total: total,
        date: new Date().toLocaleString(),
        status: "Order Placed"
    };

    // Save order
orders.unshift(order);

// Deduct purchased quantities from inventory
cart.forEach(item => {
    inventory[item.id] = getStock(
        products.find(p => p.id === item.id)
    ) - item.quantity;
});

saveInventory();
saveData();
    /*orders.unshift(order);
    saveData();*/

    // Display confirmation details
    document.getElementById("confirmationDetails").innerHTML = `
        <div class="order-details">
            <p><strong>Order Number:</strong> ${order.reference}</p>
            <p><strong>Name:</strong> ${escapeHTML(order.name)}</p>
            <p><strong>Phone:</strong> ${escapeHTML(order.phone)}</p>
            <p><strong>Address:</strong> ${escapeHTML(order.address)}</p>
            <p><strong>Payment:</strong> ${escapeHTML(order.payment)}</p>
            <p><strong>Subtotal:</strong> ${money(order.subtotal)}</p>
            <p><strong>Delivery Fee:</strong> ${money(order.delivery)}</p>
            <p><strong>Total:</strong> ${money(order.total)}</p>
        </div>
    `;

    // Clear cart
    cart = [];
    saveData();
    updateCart();

    // Reset checkout form
    checkoutForm.reset();

    // Close checkout modal
    closeCheckout();

    // Display confirmation page
    showPage("confirmation");

});


/*document.getElementById("checkoutForm").addEventListener("submit", function(event) {
    event.preventDefault();

    if (cart.length === 0) {
        alert("Your cart is empty!");
        closeCheckout();
        return;
    }

    const name = document.getElementById("customerName").value.trim();
    const phone = document.getElementById("customerPhone").value.trim();
    const address = document.getElementById("customerAddress").value.trim();
    const payment = document.getElementById("paymentMethod").value;

    if (!name || !phone || !address) {
        alert("Please complete all delivery information.");
        return;
    }

    const subtotal = getSubtotal();
    const delivery = getDeliveryFee();
    const total = subtotal + delivery;

    const order = {
        reference: "GD" + Date.now().toString().slice(-8),
        name: name,
        phone: phone,
        address: address,
        payment: payment,
        items: cart.map(item => ({
            name: item.name,
            quantity: item.quantity,
            price: item.price
        })),
        subtotal: subtotal,
        delivery: delivery,
        total: total,
        date: new Date().toLocaleString(),
        status: "Order Placed"
    };

    orders.unshift(order);

    // Show confirmation
    document.getElementById("confirmationDetails").innerHTML = `
        <p><strong>Order Number:</strong> ${order.reference}</p>
        <p><strong>Name:</strong> ${order.name}</p>
        <p><strong>Phone:</strong> ${order.phone}</p>
        <p><strong>Address:</strong> ${order.address}</p>
        <p><strong>Payment:</strong> ${order.payment}</p>
        <p><strong>Total:</strong> ${money(order.total)}</p>
    `;

    cart = [];

    saveData();
    updateCart();
    closeCheckout();

    document.getElementById("checkoutForm").reset();

    showPage("confirmation");

    document.getElementById("confirmationPage")
        .classList.remove("hidden");

    // Keep the confirmation page visible.
    currentPage = "confirmation";
});*/

// ORDER HISTORY

function displayOrders() {
    const container = document.getElementById("orderHistory");

    if (orders.length === 0) {
        container.innerHTML =
            '<p class="empty-message">You have no orders yet.</p>';
        return;
    }

    container.innerHTML = "";

    orders.forEach(order => {
        const card = document.createElement("div");
        card.className = "order-card";

        const heading = document.createElement("h3");
        heading.textContent = "Order #" + order.reference;

        const status = document.createElement("p");
        status.className = "order-status";
        status.textContent = order.status;

        const date = document.createElement("p");
        date.textContent = "Date: " + order.date;

        const items = document.createElement("p");
        items.textContent = "Items: " + order.items
            .map(item => item.name + " x" + item.quantity)
            .join(", ");

        const total = document.createElement("p");
        total.textContent = "Total: " + money(order.total);

        const payment = document.createElement("p");
        payment.textContent = "Payment: " + order.payment;

        card.append(heading, status, date, items, total, payment);
        container.appendChild(card);
    });
}

// REGISTER ACCOUNT
function registerUser(event) {
    event.preventDefault();

    const name = document.getElementById("regName").value.trim();
    const email = document.getElementById("regEmail").value.trim().toLowerCase();
    const password = document.getElementById("regPassword").value;

    if (name.length < 2) {
        alert("Please enter your full name.");
        return;
    }

    if (users.some(user => user.email === email)) {
        alert("This email is already registered!");
        return;
    }

    users.push({
        name: name,
        email: email,
        password: password
    });

    saveData();

    alert("Account successfully created!");

    event.target.reset();
    showPage("login");
}


// LOGIN ACCOUNT
function loginUser(event) {
    event.preventDefault();

    const email = document.getElementById("loginEmail").value.trim().toLowerCase();
    const password = document.getElementById("loginPassword").value;

    const user = users.find(user =>
        user.email === email && user.password === password
    );

    if (!user) {
        alert("Invalid email or password!");
        return;
    }

    currentUser = {
        name: user.name,
        email: user.email
    };

    saveData();
    updateAccountButton();

    alert("Welcome back, " + user.name + "!");

    event.target.reset();
    showPage("home");
}

//TOGGLE PASSWORD

function togglePassword(inputId, button) {
    const passwordInput = document.getElementById(inputId);

    if (passwordInput.type === "password") {
        passwordInput.type = "text";
        button.setAttribute("aria-label", "Hide password");

        // Closed eye
        button.innerHTML = `
            <svg viewBox="0 0 24 24" width="20" height="20"
                 fill="none" stroke="currentColor"
                 stroke-width="2" stroke-linecap="round"
                 stroke-linejoin="round">
                <path d="m3 3 18 18"/>
                <path d="M10.6 10.6a2 2 0 0 0 2.8 2.8"/>
                <path d="M9.9 5.2A10.5 10.5 0 0 1 12 5c6.4 0 10 7 10 7a16 16 0 0 1-4 4.5"/>
                <path d="M6.6 6.6C3.7 8.3 2 12 2 12s3.6 7 10 7c1.1 0 2.1-.2 3-.5"/>
            </svg>
        `;
    } else {
        passwordInput.type = "password";
        button.setAttribute("aria-label", "Show password");

        // Open eye
        button.innerHTML = `
            <svg viewBox="0 0 24 24" width="20" height="20"
                 fill="none" stroke="currentColor"
                 stroke-width="2" stroke-linecap="round"
                 stroke-linejoin="round">
                <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7Z"/>
                <circle cx="12" cy="12" r="3"/>
            </svg>
        `;
    }
}

/*function togglePassword(inputId, button) {
    const passwordInput = document.getElementById(inputId);

    if (passwordInput.type === "password") {
        passwordInput.type = "text";
        button.textContent = "🙈";
    } else {
        passwordInput.type = "password";
        button.textContent = "👁";
    }
}*/

// UPDATE ACCOUNT BUTTON
function updateAccountButton() {
    const button = document.getElementById("accountBtn");

    if (!button) return;

    if (currentUser) {
        button.textContent = "My Account";
        button.onclick = () => showPage("account");
    } else {
        button.textContent = "Login";
        button.onclick = () => showPage("login");
    }
}
// LOGOUT
function logoutUser() {
    currentUser = null;

    saveData();
    updateAccountButton();

    alert("You have logged out successfully!");

    showPage("home");
}


// DISPLAY ACCOUNT INFORMATION
function displayAccount() {
    if (!currentUser) {
        showPage("login");
        return;
    }

    document.getElementById("accountName").textContent = currentUser.name;
    document.getElementById("accountEmail").textContent = currentUser.email;
}


// CONNECT FORMS
document.getElementById("registerForm").addEventListener("submit", registerUser);
document.getElementById("loginForm").addEventListener("submit", loginUser);

// INITIALIZE WEBSITE

displayHome();
displayFood();
displayGrocery();
updateCart();
updateAccountButton();