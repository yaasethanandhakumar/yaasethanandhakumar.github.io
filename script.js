
// ======================================
// PORTFOLIO JAVASCRIPT
// ======================================

// MOBILE NAVIGATION

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
        const isOpen = navLinks.classList.toggle("active");

        menuToggle.setAttribute("aria-expanded", isOpen);
        menuToggle.textContent = isOpen ? "✕" : "☰";
    });

    navLinks.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("active");
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.textContent = "☰";
        });
    });
}


// LIGHT AND DARK MODE

const themeToggle = document.getElementById("themeToggle");
const html = document.documentElement;

// Load saved theme, or use light mode by default
const savedTheme = localStorage.getItem("portfolio-theme") || "light";

html.setAttribute("data-theme", savedTheme);

if (themeToggle) {
    themeToggle.textContent = savedTheme === "dark" ? "☀" : "◐";

    themeToggle.addEventListener("click", () => {
        const currentTheme = html.getAttribute("data-theme");
        const newTheme = currentTheme === "dark" ? "light" : "dark";

        html.setAttribute("data-theme", newTheme);
        localStorage.setItem("portfolio-theme", newTheme);

        themeToggle.textContent = newTheme === "dark" ? "☀" : "◐";
    });
}


// AUTOMATIC FOOTER YEAR

const currentYear = document.getElementById("currentYear");

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}
