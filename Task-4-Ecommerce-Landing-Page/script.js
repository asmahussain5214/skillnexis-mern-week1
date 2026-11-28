
// ============================================
// LOOM & LEAF — E-COMMERCE INTERACTIONS
// ============================================

const products = [
    {
        id: 1,
        name: "Sculpted Ceramic Vase",
        category: "Decor",
        price: 1299,
        rating: "★★★★★",
        tag: "BESTSELLER",
        image: "https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=700&q=80"
    },
    {
        id: 2,
        name: "The Willow Table Lamp",
        category: "Lighting",
        price: 2499,
        rating: "★★★★★",
        tag: "NEW ARRIVAL",
        image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=700&q=80"
    },
    {
        id: 3,
        name: "Everyday Linen Throw",
        category: "Textiles",
        price: 1899,
        rating: "★★★★☆",
        tag: "CUSTOMER FAVOURITE",
        image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=700&q=80"
    },
    {
        id: 4,
        name: "Organic Stoneware Bowl",
        category: "Decor",
        price: 899,
        rating: "★★★★★",
        tag: "HANDCRAFTED",
        image: "https://images.unsplash.com/photo-1490312278390-ab64016e0aa9?auto=format&fit=crop&w=700&q=80"
    },
    {
        id: 5,
        name: "Natural Woven Basket",
        category: "Accessories",
        price: 1599,
        rating: "★★★★☆",
        tag: "THOUGHTFUL PICK",
        image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=700&q=80"
    },
    {
        id: 6,
        name: "Soft Cotton Cushion",
        category: "Textiles",
        price: 1099,
        rating: "★★★★★",
        tag: "EVERYDAY ESSENTIAL",
        image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=700&q=80"
    }
];

// Application state
let activeCategory = "All";
let searchQuery = "";
let sortMode = "featured";

let cart = [];
let wishlist = [];

const productGrid = document.getElementById("productGrid");
const productTotal = document.getElementById("productTotal");
const resultsMessage = document.getElementById("resultsMessage");

const cartDrawer = document.getElementById("cartDrawer");
const wishlistDrawer = document.getElementById("wishlistDrawer");
const overlay = document.getElementById("overlay");

const toast = document.getElementById("toast");

// Format prices in Indian Rupees
function formatPrice(amount) {
    return new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 0
    }).format(amount);
}

// Show feedback message
let toastTimeout;

function showToast(message) {
    toast.textContent = message;
    toast.classList.add("show");

    clearTimeout(toastTimeout);

    toastTimeout = setTimeout(() => {
        toast.classList.remove("show");
    }, 2400);
}

// ============================================
// PRODUCT RENDERING
// ============================================

function getVisibleProducts() {

    let visible = products.filter(product => {

        const matchesCategory =
            activeCategory === "All" ||
            product.category === activeCategory;

        const matchesSearch =
            product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            product.category.toLowerCase().includes(searchQuery.toLowerCase());

        return matchesCategory && matchesSearch;
    });

    if (sortMode === "low") {
        visible.sort((a, b) => a.price - b.price);
    }

    if (sortMode === "high") {
        visible.sort((a, b) => b.price - a.price);
    }

    if (sortMode === "name") {
        visible.sort((a, b) => a.name.localeCompare(b.name));
    }

    return visible;
}

function renderProducts() {

    const visibleProducts = getVisibleProducts();

    productGrid.replaceChildren();

    productTotal.textContent =
        `${String(visibleProducts.length).padStart(2, "0")} PIECES`;

    resultsMessage.textContent =
        `${visibleProducts.length} product(s) found`;

    if (visibleProducts.length === 0) {

        const empty = document.createElement("div");
        empty.className = "empty-products";
        empty.textContent = "No pieces found. Try another search or category.";

        productGrid.appendChild(empty);
        return;
    }

    visibleProducts.forEach(product => {

        const isSaved = wishlist.includes(product.id);

        const article = document.createElement("article");
        article.className = "product-card";

        const imageContainer = document.createElement("div");
        imageContainer.className = "product-image";

        const image = document.createElement("img");
        image.src = product.image;
        image.alt = product.name;
        image.loading = "lazy";

        const tag = document.createElement("span");
        tag.className = "product-tag";
        tag.textContent = product.tag;

        const wishButton = document.createElement("button");
        wishButton.className = `wish-button ${isSaved ? "active" : ""}`;
        wishButton.textContent = isSaved ? "♥" : "♡";
        wishButton.setAttribute(
            "aria-label",
            isSaved ? "Remove from wishlist" : "Add to wishlist"
        );
        wishButton.addEventListener("click", () => toggleWishlist(product.id));

        const addButton = document.createElement("button");
        addButton.className = "quick-add";
        addButton.textContent = "ADD TO BAG +";
        addButton.addEventListener("click", () => addToCart(product.id));

        imageContainer.append(image, tag, wishButton, addButton);

        const info = document.createElement("div");
        info.className = "product-info";

        const category = document.createElement("p");
        category.className = "product-category";
        category.textContent = product.category;

        const name = document.createElement("h3");
        name.textContent = product.name;

        const meta = document.createElement("div");
        meta.className = "product-meta";

        const price = document.createElement("span");
        price.className = "product-price";
        price.textContent = formatPrice(product.price);

        const rating = document.createElement("span");
        rating.className = "product-rating";
        rating.textContent = product.rating;

        meta.append(price, rating);
        info.append(category, name, meta);

        article.append(imageContainer, info);
        productGrid.appendChild(article);

        image.addEventListener("error", () => {
            image.alt = `${product.name} image unavailable`;
        });

    });
}

// Category filter
document.getElementById("filterList").addEventListener("click", event => {

    const button = event.target.closest("[data-filter]");

    if (!button) return;

    activeCategory = button.dataset.filter;

    document.querySelectorAll(".filter-button").forEach(item => {
        item.classList.toggle("active", item === button);
    });

    renderProducts();
});

// Category cards
document.querySelectorAll(".category-card").forEach(card => {

    card.addEventListener("click", () => {

        activeCategory = card.dataset.category;
        searchQuery = "";

        document.getElementById("searchInput").value = "";

        document.querySelectorAll(".filter-button").forEach(button => {
            button.classList.toggle(
                "active",
                button.dataset.filter === activeCategory
            );
        });

        renderProducts();

        document.getElementById("shop").scrollIntoView({
            behavior: "smooth"
        });

    });

});

// Sort products
document.getElementById("sortSelect").addEventListener("change", event => {

    sortMode = event.target.value;
    renderProducts();

});

// ============================================
// SEARCH
// ============================================

const searchPanel = document.getElementById("searchPanel");
const searchInput = document.getElementById("searchInput");

document.getElementById("searchToggle").addEventListener("click", () => {

    searchPanel.hidden = !searchPanel.hidden;

    if (!searchPanel.hidden) {
        searchInput.focus();
    }

});

document.getElementById("closeSearch").addEventListener("click", () => {

    searchPanel.hidden = true;

});

searchInput.addEventListener("input", event => {

    searchQuery = event.target.value.trim();

    activeCategory = "All";

    document.querySelectorAll(".filter-button").forEach(button => {
        button.classList.toggle(
            "active",
            button.dataset.filter === "All"
        );
    });

    renderProducts();

});

// ============================================
// WISHLIST
// ============================================

function toggleWishlist(productId) {

    if (wishlist.includes(productId)) {

        wishlist = wishlist.filter(id => id !== productId);
        showToast("Removed from your wishlist.");

    } else {

        wishlist.push(productId);
        showToast("Saved to your wishlist.");

    }

    updateWishlist();
    renderProducts();

}

function updateWishlist() {

    document.getElementById("wishlistCount").textContent = wishlist.length;

    const container = document.getElementById("wishlistItems");

    container.replaceChildren();

    if (wishlist.length === 0) {

        const empty = document.createElement("p");
        empty.className = "empty-drawer";
        empty.textContent = "Your saved pieces will live here.";

        container.appendChild(empty);
        return;
    }

    wishlist.forEach(id => {

        const product = products.find(item => item.id === id);

        if (!product) return;

        const item = document.createElement("div");
        item.className = "wishlist-item";

        const image = document.createElement("img");
        image.src = product.image;
        image.alt = product.name;

        const details = document.createElement("div");

        const name = document.createElement("h3");
        name.textContent = product.name;

        const price = document.createElement("p");
        price.textContent = formatPrice(product.price);

        details.append(name, price);

        const actions = document.createElement("div");

        const addButton = document.createElement("button");
        addButton.textContent = "Add to bag";
        addButton.addEventListener("click", () => addToCart(id));

        const removeButton = document.createElement("button");
        removeButton.textContent = "Remove";
        removeButton.addEventListener("click", () => toggleWishlist(id));

        actions.append(addButton, removeButton);
        item.append(image, details, actions);

        container.appendChild(item);

    });

}

// ============================================
// SHOPPING CART
// ============================================

function addToCart(productId) {

    const existing = cart.find(item => item.id === productId);

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({
            id: productId,
            quantity: 1
        });
    }

    updateCart();
    showToast("Added to your shopping bag.");

}

function changeQuantity(productId, change) {

    const item = cart.find(item => item.id === productId);

    if (!item) return;

    item.quantity += change;

    if (item.quantity <= 0) {
        cart = cart.filter(item => item.id !== productId);
    }

    updateCart();

}

function removeFromCart(productId) {

    cart = cart.filter(item => item.id !== productId);

    updateCart();
    showToast("Item removed from your bag.");

}

function updateCart() {

    const container = document.getElementById("cartItems");

    container.replaceChildren();

    const totalQuantity = cart.reduce(
        (sum, item) => sum + item.quantity,
        0
    );

    const subtotal = cart.reduce((sum, item) => {

        const product = products.find(product => product.id === item.id);

        return sum + (product ? product.price * item.quantity : 0);

    }, 0);

    document.getElementById("cartCount").textContent = totalQuantity;
    document.getElementById("drawerCount").textContent = `(${totalQuantity})`;
    document.getElementById("cartSubtotal").textContent = formatPrice(subtotal);

    if (cart.length === 0) {

        const empty = document.createElement("p");
        empty.className = "empty-drawer";
        empty.textContent = "Your bag is waiting for something lovely.";

        container.appendChild(empty);
        return;
    }

    cart.forEach(item => {

        const product = products.find(product => product.id === item.id);

        if (!product) return;

        const cartItem = document.createElement("div");
        cartItem.className = "cart-item";

        const image = document.createElement("img");
        image.src = product.image;
        image.alt = product.name;

        const details = document.createElement("div");

        const name = document.createElement("h3");
        name.textContent = product.name;

        const price = document.createElement("p");
        price.textContent = formatPrice(product.price);

        const controls = document.createElement("div");
        controls.className = "quantity-controls";

        const minus = document.createElement("button");
        minus.textContent = "−";
        minus.setAttribute("aria-label", `Decrease ${product.name} quantity`);
        minus.addEventListener("click", () => changeQuantity(item.id, -1));

        const quantity = document.createElement("span");
        quantity.textContent = item.quantity;
        quantity.setAttribute("aria-label", "Quantity");

        const plus = document.createElement("button");
        plus.textContent = "+";
        plus.setAttribute("aria-label", `Increase ${product.name} quantity`);
        plus.addEventListener("click", () => changeQuantity(item.id, 1));

        controls.append(minus, quantity, plus);
        details.append(name, price, controls);

        const remove = document.createElement("button");
        remove.className = "remove-button";
        remove.textContent = "Remove";
        remove.addEventListener("click", () => removeFromCart(item.id));

        cartItem.append(image, details, remove);
        container.appendChild(cartItem);

    });

}

// ============================================
// DRAWER CONTROLS
// ============================================

function openDrawer(type) {

    closeDrawers();

    const drawer = type === "cart" ? cartDrawer : wishlistDrawer;

    drawer.classList.add("open");
    drawer.setAttribute("aria-hidden", "false");

    overlay.hidden = false;
    document.body.classList.add("drawer-open");

    drawer.querySelector(".close-drawer").focus();

}

function closeDrawers() {

    [cartDrawer, wishlistDrawer].forEach(drawer => {
        drawer.classList.remove("open");
        drawer.setAttribute("aria-hidden", "true");
    });

    overlay.hidden = true;
    document.body.classList.remove("drawer-open");

}

document.getElementById("cartToggle").addEventListener("click", () => {
    openDrawer("cart");
});

document.getElementById("wishlistToggle").addEventListener("click", () => {
    openDrawer("wishlist");
});

overlay.addEventListener("click", closeDrawers);

document.querySelectorAll(".close-drawer").forEach(button => {
    button.addEventListener("click", closeDrawers);
});

document.addEventListener("keydown", event => {

    if (event.key === "Escape") {
        closeDrawers();
        searchPanel.hidden = true;
    }

});

// Demo checkout
document.getElementById("checkoutButton").addEventListener("click", () => {

    if (cart.length === 0) {
        showToast("Your shopping bag is empty.");
        return;
    }

    showToast("Demo checkout — no payment has been processed.");

});

// ============================================
// MOBILE NAVIGATION
// ============================================

const menuToggle = document.getElementById("menuToggle");
const mobileNav = document.getElementById("mobileNav");

menuToggle.addEventListener("click", () => {

    const isOpen = !mobileNav.hidden;

    mobileNav.hidden = isOpen;

    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Open navigation" : "Close navigation"
    );

});

mobileNav.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", () => {

        mobileNav.hidden = true;
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation");

    });

});

// ============================================
// NEWSLETTER VALIDATION
// ============================================

document.getElementById("newsletterForm").addEventListener("submit", event => {

    event.preventDefault();

    const emailInput = document.getElementById("newsletterEmail");
    const message = document.getElementById("newsletterMessage");

    const email = emailInput.value.trim();

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    if (!emailPattern.test(email)) {

        message.textContent = "Please enter a valid email address.";
        return;

    }

    message.textContent = "Thank you! This is a demo subscription.";
    emailInput.value = "";

});

// ============================================
// INITIALIZE STORE
// ============================================

renderProducts();
updateCart();
updateWishlist();
