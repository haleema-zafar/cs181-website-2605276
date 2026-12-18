// Mobile Navigation Toggle
const menuToggle = document.getElementById("menu-toggle");
const mainNav = document.getElementById("main-nav");

if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", () => {
        mainNav.classList.toggle("open");
    });
}

// Dark Mode with localStorage
const themeToggle = document.getElementById("theme-toggle");
const savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {
    document.body.classList.add("dark");
    if (themeToggle) {
        themeToggle.textContent = "Light Mode";
    }
}

if (themeToggle) {
    themeToggle.addEventListener("click", () => {
        document.body.classList.toggle("dark");
        const isDark = document.body.classList.contains("dark");
        localStorage.setItem("theme", isDark ? "dark" : "light");
        themeToggle.textContent = isDark ? "Light Mode" : "Dark Mode";
    });
}

// BOM Features: Current Year & Back to Top Button
const yearSpan = document.getElementById("current-year");
if (yearSpan) {
    yearSpan.textContent = String(new Date().getFullYear());
}

const backToTopBtn = document.getElementById("back-to-top");
if (backToTopBtn) {
    backToTopBtn.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
}

// Fetch & Render Collections Items
const itemsGrid = document.getElementById("items-grid");
const searchInput = document.getElementById("search-input");
const filterButtons = document.querySelectorAll(".filter-btn");

let allItems = [];
let activeCategory = "All";

const renderItems = (items) => {
    if (!itemsGrid) {
        return;
    }

    itemsGrid.innerHTML = "";

    if (items.length === 0) {
        const emptyMessage = document.createElement("p");
        emptyMessage.textContent = "No items match your search.";
        itemsGrid.append(emptyMessage);
        return;
    }

    items.forEach((item) => {
        const card = document.createElement("article");
        card.className = "item-card";

        const img = document.createElement("img");
        img.src = item.image;
        img.alt = item.name;

        const title = document.createElement("h3");
        title.textContent = item.name;

        const category = document.createElement("p");
        category.textContent = `Category: ${item.category}`;

        const desc = document.createElement("p");
        desc.textContent = item.description;

        const price = document.createElement("p");
        price.className = "item-price";
        price.textContent = `PKR ${item.price}`;

        card.append(img, title, category, desc, price);
        itemsGrid.append(card);
    });
};

const applyFilters = () => {
    const query = searchInput ? searchInput.value.trim().toLowerCase() : "";
    const filtered = allItems.filter((item) => {
        const matchesCategory = activeCategory === "all" || item.category === activeCategory;
        const matchesSearch = item.name.toLowerCase().includes(query);
        return matchesCategory && matchesSearch;
    });
    renderItems(filtered);
};

const loadItems = async () => {
    if (!itemsGrid) {
        return;
    }

    try {
        const response = await fetch("data/items.json");
        if (!response.ok) {
            throw new Error("Could not load items.");
        }
        allItems = await response.json();
        applyFilters();
    } catch (error) {
        const errorMsg = document.createElement("p");
        errorMsg.textContent = "Unable to load collection items right now.";
        itemsGrid.append(errorMsg);
    }
};

if (searchInput) {
    searchInput.addEventListener("input", applyFilters);
}

filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
        filterButtons.forEach((btn) => btn.classList.remove("active"));
        button.classList.add("active");
        activeCategory = button.dataset.category || "All";
        applyFilters();
    });
});

loadItems();

// Contact Form Validation
const contactForm = document.getElementById("contact-form");
const formFeedback = document.getElementById("form-feedback");

if (contactForm && formFeedback) {
    contactForm.addEventListener("submit", (event) => {
        event.preventDefault();

        const nameVal = document.getElementById("name").value.trim();
        const emailVal = document.getElementById("email").value.trim();
        const topicVal = document.getElementById("topic").value.trim();
        const messageVal = document.getElementById("message").value.trim();

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        formFeedback.classList.remove("error", "success");

        if (nameVal === "" || emailVal === "" || topicVal === "" || messageVal === "") {
            formFeedback.textContent = "Please fill out all fields before submitting.";
            formFeedback.classList.add("error");
            return;
        }

        if (!emailPattern.test(emailVal)) {
            formFeedback.textContent = "Please enter a valid email address.";
            formFeedback.classList.add("error");
            return;
        }

        formFeedback.textContent = `Thank you, ${nameVal}! Your message has been received.`;
        formFeedback.classList.add("success");
        contactForm.reset();
    });
}
