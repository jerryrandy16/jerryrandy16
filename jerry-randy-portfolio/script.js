// =====================================
// JERRY RANDY OCHIENG - PORTFOLIO
// JavaScript functionality
// =====================================


// 1. MOBILE NAVIGATION MENU

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", function () {
        const isOpen = navLinks.classList.toggle("active");

        menuToggle.setAttribute("aria-expanded", String(isOpen));
        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation menu" : "Open navigation menu"
        );
        menuToggle.textContent = isOpen ? "✕" : "☰";
    });

    // Close the mobile menu when a navigation link is selected.
    document.querySelectorAll(".nav-links a").forEach(function (link) {
        link.addEventListener("click", function () {
            navLinks.classList.remove("active");
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute("aria-label", "Open navigation menu");
            menuToggle.textContent = "☰";
        });
    });
}


// 2. DARK AND LIGHT MODE

const themeToggle = document.getElementById("theme-toggle");

// Load the previously selected theme. If storage is unavailable,
// the page safely keeps its default dark theme.
let savedTheme = null;

try {
    savedTheme = localStorage.getItem("portfolio-theme");
} catch (error) {
    console.warn("Theme preference could not be read from browser storage.");
}

if (savedTheme === "light") {
    document.body.classList.add("light-theme");
}

function updateThemeButton() {
    if (!themeToggle) return;

    const isLight = document.body.classList.contains("light-theme");
    themeToggle.textContent = isLight ? "☾" : "☀";
    themeToggle.setAttribute(
        "aria-label",
        isLight ? "Switch to dark theme" : "Switch to light theme"
    );
}

updateThemeButton();

if (themeToggle) {
    themeToggle.addEventListener("click", function () {
        document.body.classList.toggle("light-theme");

        const isLight = document.body.classList.contains("light-theme");

        try {
            localStorage.setItem(
                "portfolio-theme",
                isLight ? "light" : "dark"
            );
        } catch (error) {
            console.warn("Theme preference could not be saved.");
        }

        updateThemeButton();
    });
}


// 3. PROFILE IMAGE FALLBACK MESSAGE

const profileImage = document.querySelector(".profile-photo");

if (profileImage) {
    profileImage.addEventListener("error", function () {
        console.error(
            "Profile image could not be loaded. Check that assets/profile.jpg exists."
        );
        profileImage.alt = "Profile photograph unavailable";
    });
}


// 4. CONTACT FORM VALIDATION

const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");

function showError(message) {
    if (!formStatus) return;

    formStatus.textContent = message;
    formStatus.classList.add("error");
}

if (contactForm && formStatus) {
    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();

        formStatus.textContent = "";
        formStatus.classList.remove("error");

        // Get form values.
        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const subject = document.getElementById("subject").value.trim();
        const message = document.getElementById("message").value.trim();

        // Validate name.
        if (name.length < 2) {
            showError("Please enter a valid name.");
            return;
        }

        // Validate email.
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {
            showError("Please enter a valid email address.");
            return;
        }

        // Validate subject.
        if (subject.length < 3) {
            showError("Please enter a valid subject.");
            return;
        }

        // Validate message.
        if (message.length < 10) {
            showError("Your message must contain at least 10 characters.");
            return;
        }

        // Prepare an email using the visitor's default email application.
        const mailSubject = encodeURIComponent(subject);
        const mailBody = encodeURIComponent(
            "Name: " + name +
            "\nEmail: " + email +
            "\n\nMessage:\n" + message
        );

        const mailtoLink =
            "mailto:jerryrandy16@gmail.com" +
            "?subject=" + mailSubject +
            "&body=" + mailBody;

        formStatus.textContent =
            "Your details are valid. Opening your email application...";

        window.location.href = mailtoLink;
    });
}


// 5. AUTOMATIC COPYRIGHT YEAR

const currentYear = document.getElementById("current-year");

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}
