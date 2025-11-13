const products = [
    {
        id: 1,
        name: "Wireless Headphones",
        price: 2499,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=500&fit=crop",
        category: "Electronics"
    },
    {
        id: 2,
        name: "Smart Watch",
        price: 4999,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&h=500&fit=crop",
        category: "Electronics"
    },
    {
        id: 3,
        name: "Running Shoes",
        price: 3499,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&h=500&fit=crop",
        category: "Fashion"
    },
    {
        id: 4,
        name: "Backpack",
        price: 1799,
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&h=500&fit=crop",
        category: "Accessories"
    },
    {
        id: 5,
        name: "Coffee Maker",
        price: 5999,
        image: "https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=500&h=500&fit=crop",
        category: "Home"
    },
    {
        id: 6,
        name: "Yoga Mat",
        price: 899,
        image: "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=500&h=500&fit=crop",
        category: "Fitness"
    }
];

// Global State
let cart = [];
let wishlist = [];
let currentUser = null;

// DOM Elements
const loginModal = document.getElementById("loginModal");
const registerModal = document.getElementById("registerModal");
const dashboardModal = document.getElementById("dashboardModal");
const loginBtn = document.getElementById("loginBtn");
const registerBtn = document.getElementById("registerBtn");
const closeLogin = document.getElementById("closeLogin");
const closeRegister = document.getElementById("closeRegister");
const closeDashboard = document.getElementById("closeDashboard");
const loginForm = document.getElementById("loginForm");
const registerForm = document.getElementById("registerForm");
const contactForm = document.getElementById("contactForm");
const switchToRegister = document.getElementById("switchToRegister");
const switchToLogin = document.getElementById("switchToLogin");
const hamburger = document.getElementById("hamburger");
const navMenu = document.getElementById("navMenu");
const cartBtn = document.getElementById("cartBtn");
const cartCount = document.getElementById("cartCount");

// Initialize
document.addEventListener("DOMContentLoaded", function() {
    loadProducts();
    setupEventListeners();
    loadWishlist();
});

// Load Products
function loadProducts() {
    const productsGrid = document.getElementById("productsGrid");
    productsGrid.innerHTML = "";

    products.forEach(product => {
        const productCard = document.createElement("div");
        productCard.className = "product-card";
        productCard.innerHTML = `
            <img src="${product.image}" alt="${product.name}" class="product-image">
            <div class="product-info">
                <h3 class="product-name">${product.name}</h3>
                <p class="product-price">₹${product.price.toLocaleString()}</p>
                <div class="product-actions">
                    <button class="btn-primary" onclick="addToCart(${product.id})">Add to Cart</button>
                    <button class="btn-wishlist" onclick="addToWishlist(${product.id})">♥</button>
                </div>
            </div>
        `;
        productsGrid.appendChild(productCard);
    });
}

// Load Wishlist
function loadWishlist() {
    const wishlistItems = document.getElementById("wishlistItems");
    wishlistItems.innerHTML = "";

    if (wishlist.length === 0) {
        wishlistItems.innerHTML = "<p>Your wishlist is empty</p>";
        return;
    }

    wishlist.forEach(productId => {
        const product = products.find(p => p.id === productId);
        if (product) {
            const wishlistItem = document.createElement("div");
            wishlistItem.className = "wishlist-item";
            wishlistItem.innerHTML = `
                <img src="${product.image}" alt="${product.name}">
                <h4>${product.name}</h4>
                <p>₹${product.price.toLocaleString()}</p>
                <button class="btn-primary" onclick="addToCart(${product.id})">Add to Cart</button>
            `;
            wishlistItems.appendChild(wishlistItem);
        }
    });
}

// Add to Cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (product) {
        cart.push(product);
        updateCartCount();
        showNotification("Product added to cart!", "success");
    }
}

// Add to Wishlist
function addToWishlist(productId) {
    if (!wishlist.includes(productId)) {
        wishlist.push(productId);
        showNotification("Product added to wishlist!", "success");
        loadWishlist();
    } else {
        showNotification("Product already in wishlist!", "info");
    }
}

// Update Cart Count
function updateCartCount() {
    cartCount.textContent = cart.length;
}

// Setup Event Listeners
function setupEventListeners() {
    // Modal Controls
    loginBtn.addEventListener("click", () => openModal(loginModal));
    registerBtn.addEventListener("click", () => openModal(registerModal));
    closeLogin.addEventListener("click", () => closeModal(loginModal));
    closeRegister.addEventListener("click", () => closeModal(registerModal));
    closeDashboard.addEventListener("click", () => closeModal(dashboardModal));

    // Switch Between Login/Register
    switchToRegister.addEventListener("click", (e) => {
        e.preventDefault();
        closeModal(loginModal);
        openModal(registerModal);
    });

    switchToLogin.addEventListener("click", (e) => {
        e.preventDefault();
        closeModal(registerModal);
        openModal(loginModal);
    });

    // Forms
    loginForm.addEventListener("submit", handleLogin);
    registerForm.addEventListener("submit", handleRegister);
    contactForm.addEventListener("submit", handleContactForm);

    // Hamburger Menu
    hamburger.addEventListener("click", () => {
        navMenu.classList.toggle("active");
    });

    // Navigation Links
    document.querySelectorAll(".nav-link").forEach(link => {
        link.addEventListener("click", (e) => {
            e.preventDefault();
            const target = link.getAttribute("href").substring(1);
            scrollToSection(target);
            navMenu.classList.remove("active");
            document.querySelectorAll(".nav-link").forEach(l => l.classList.remove("active"));
            link.classList.add("active");
        });
    });

    // Dashboard Tabs
    document.querySelectorAll(".tab-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            const tabName = btn.getAttribute("data-tab");
            switchTab(tabName);
        });
    });

    // Close modal when clicking outside
    window.addEventListener("click", (e) => {
        if (e.target === loginModal) closeModal(loginModal);
        if (e.target === registerModal) closeModal(registerModal);
        if (e.target === dashboardModal) closeModal(dashboardModal);
    });

    // Cart Button
    cartBtn.addEventListener("click", () => {
        if (currentUser) {
            openModal(dashboardModal);
            switchTab("orders");
        } else {
            showNotification("Please login to view cart", "warning");
            openModal(loginModal);
        }
    });
}

// Modal Functions
function openModal(modal) {
    modal.classList.add("show");
}

function closeModal(modal) {
    modal.classList.remove("show");
}

// Switch Dashboard Tabs
function switchTab(tabName) {
    document.querySelectorAll(".tab-btn").forEach(btn => {
        btn.classList.remove("active");
    });
    document.querySelectorAll(".tab-content").forEach(content => {
        content.classList.remove("active");
    });

    const activeBtn = document.querySelector(`[data-tab="${tabName}"]`);
    const activeContent = document.getElementById(`${tabName}Tab`);

    if (activeBtn) activeBtn.classList.add("active");
    if (activeContent) activeContent.classList.add("active");
}

// Form Validation
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function validatePassword(password) {
    const hasUpperCase = /[A-Z]/.test(password);
    const hasLowerCase = /[a-z]/.test(password);
    const hasNumber = /[0-9]/.test(password);
    const hasMinLength = password.length >= 8;
    return hasUpperCase && hasLowerCase && hasNumber && hasMinLength;
}

function validatePhone(phone) {
    const re = /^[6-9]\d{9}$/;
    return re.test(phone);
}

function showError(inputId, errorId, message) {
    const errorElement = document.getElementById(errorId);
    const inputElement = document.getElementById(inputId);
    errorElement.textContent = message;
    inputElement.style.borderColor = "var(--error-color)";
}

function clearError(inputId, errorId) {
    const errorElement = document.getElementById(errorId);
    const inputElement = document.getElementById(inputId);
    errorElement.textContent = "";
    inputElement.style.borderColor = "var(--border-color)";
}

// Handle Login
function handleLogin(e) {
    e.preventDefault();
    const email = document.getElementById("loginEmail").value.trim();
    const password = document.getElementById("loginPassword").value;
    let isValid = true;

    // Validate Email
    if (!email) {
        showError("loginEmail", "loginEmailError", "Email is required");
        isValid = false;
    } else if (!validateEmail(email)) {
        showError("loginEmail", "loginEmailError", "Please enter a valid email address");
        isValid = false;
    } else {
        clearError("loginEmail", "loginEmailError");
    }

    // Validate Password
    if (!password) {
        showError("loginPassword", "loginPasswordError", "Password is required");
        isValid = false;
    } else {
        clearError("loginPassword", "loginPasswordError");
    }

    if (isValid) {
        currentUser = { email: email };
        showNotification("Login successful! Welcome back.", "success");
        closeModal(loginModal);
        updateUIAfterLogin();
    }
}

// Handle Register
function handleRegister(e) {
    e.preventDefault();
    const name = document.getElementById("registerName").value.trim();
    const email = document.getElementById("registerEmail").value.trim();
    const phone = document.getElementById("registerPhone").value.trim();
    const password = document.getElementById("registerPassword").value;
    const confirmPassword = document.getElementById("registerConfirmPassword").value;
    let isValid = true;

    // Validate Name
    if (!name) {
        showError("registerName", "registerNameError", "Name is required");
        isValid = false;
    } else if (name.length < 3) {
        showError("registerName", "registerNameError", "Name must be at least 3 characters");
        isValid = false;
    } else {
        clearError("registerName", "registerNameError");
    }

    // Validate Email
    if (!email) {
        showError("registerEmail", "registerEmailError", "Email is required");
        isValid = false;
    } else if (!validateEmail(email)) {
        showError("registerEmail", "registerEmailError", "Please enter a valid email address");
        isValid = false;
    } else {
        clearError("registerEmail", "registerEmailError");
    }

    // Validate Phone
    if (!phone) {
        showError("registerPhone", "registerPhoneError", "Phone number is required");
        isValid = false;
    } else if (!validatePhone(phone)) {
        showError("registerPhone", "registerPhoneError", "Please enter a valid 10-digit Indian phone number");
        isValid = false;
    } else {
        clearError("registerPhone", "registerPhoneError");
    }

    // Validate Password
    if (!password) {
        showError("registerPassword", "registerPasswordError", "Password is required");
        isValid = false;
    } else if (!validatePassword(password)) {
        showError("registerPassword", "registerPasswordError", "Password must be 8+ characters with uppercase, lowercase, and number");
        isValid = false;
    } else {
        clearError("registerPassword", "registerPasswordError");
    }

    // Validate Confirm Password
    if (!confirmPassword) {
        showError("registerConfirmPassword", "registerConfirmPasswordError", "Please confirm your password");
        isValid = false;
    } else if (password !== confirmPassword) {
        showError("registerConfirmPassword", "registerConfirmPasswordError", "Passwords do not match");
        isValid = false;
    } else {
        clearError("registerConfirmPassword", "registerConfirmPasswordError");
    }

    if (isValid) {
        currentUser = { name: name, email: email, phone: phone };
        showNotification("Registration successful! Welcome to ShopEasy.", "success");
        closeModal(registerModal);
        updateUIAfterLogin();
    }
}

// Handle Contact Form
function handleContactForm(e) {
    e.preventDefault();
    const name = document.getElementById("contactName").value.trim();
    const email = document.getElementById("contactEmail").value.trim();
    const message = document.getElementById("contactMessage").value.trim();
    let isValid = true;

    // Validate Name
    if (!name) {
        showError("contactName", "contactNameError", "Name is required");
        isValid = false;
    } else {
        clearError("contactName", "contactNameError");
    }

    // Validate Email
    if (!email) {
        showError("contactEmail", "contactEmailError", "Email is required");
        isValid = false;
    } else if (!validateEmail(email)) {
        showError("contactEmail", "contactEmailError", "Please enter a valid email address");
        isValid = false;
    } else {
        clearError("contactEmail", "contactEmailError");
    }

    // Validate Message
    if (!message) {
        showError("contactMessage", "contactMessageError", "Message is required");
        isValid = false;
    } else if (message.length < 10) {
        showError("contactMessage", "contactMessageError", "Message must be at least 10 characters");
        isValid = false;
    } else {
        clearError("contactMessage", "contactMessageError");
    }

    if (isValid) {
        showNotification("Thank you for your message! We will get back to you soon.", "success");
        contactForm.reset();
    }
}

// Update UI After Login
function updateUIAfterLogin() {
    loginBtn.textContent = "Dashboard";
    loginBtn.onclick = () => openModal(dashboardModal);
    registerBtn.style.display = "none";
}

// Scroll to Section
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: "smooth", block: "start" });
    }
}

// Add New Review Function
function addNewReview() {
    const reviewsList = document.getElementById("reviewsList");
    const newReview = document.createElement("div");
    newReview.className = "review-item";
    newReview.innerHTML = `
        <div class="review-header">
            <strong>New Product</strong>
            <div class="rating">★★★★★</div>
        </div>
        <p class="review-text">This is a placeholder for a new review. Click to edit and add your thoughts.</p>
        <small>Posted on ${new Date().toLocaleDateString("en-IN")}</small>
    `;
    reviewsList.insertBefore(newReview, reviewsList.firstChild);
    showNotification("Review added successfully!", "success");
}

// Report Form Submission
const reportForm = document.getElementById("reportForm");
if (reportForm) {
    reportForm.addEventListener("submit", (e) => {
        e.preventDefault();
        showNotification("Report submitted successfully! Our team will review it shortly.", "success");
        reportForm.reset();
    });
}

// Notification System
function showNotification(message, type = "info") {
    const notification = document.createElement("div");
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 1rem 1.5rem;
        background: ${type === "success" ? "var(--success-color)" : type === "error" ? "var(--error-color)" : type === "warning" ? "var(--warning-color)" : "var(--primary-color)"};
        color: white;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        z-index: 3000;
        animation: slideInRight 0.3s ease-out;
        max-width: 300px;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);
    setTimeout(() => {
        notification.style.animation = "slideOutRight 0.3s ease-out";
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Add animation styles
const style = document.createElement("style");
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);
