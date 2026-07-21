// ----------------------------
// Mobile Menu Toggle
// ----------------------------
const menuBtn = document.getElementById("menu-btn");
const navMenu = document.getElementById("nav-menu");

if (menuBtn && navMenu) {
    menuBtn.addEventListener("click", function () {
        navMenu.classList.toggle("show");
    });
}

// ----------------------------
// Greeting & Date/Time (Home Page)
// ----------------------------
const greeting = document.getElementById("greeting");
const datetime = document.getElementById("datetime");

if (greeting && datetime) {
    const today = new Date();
    const hour = today.getHours();

    let message = "";

    if (hour < 12) {
        message = "Good Morning!";
    } else if (hour < 18) {
        message = "Good Afternoon!";
    } else {
        message = "Good Evening!";
    }

    greeting.textContent = message;

    datetime.textContent =
        "Today is " +
        today.toLocaleDateString() +
        " | Current Time: " +
        today.toLocaleTimeString();
}

// ----------------------------
// Buy Now Buttons
// ----------------------------
const buyButtons = document.querySelectorAll(".buy-btn");

buyButtons.forEach(function(button) {
    button.addEventListener("click", function() {
        alert("Thank you for shopping at Leanne Glow!");
    });
});

// ----------------------------
// Contact Form Validation
// ----------------------------
const form = document.getElementById("contactForm");

if (form) {

    form.addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const message = document.getElementById("message").value.trim();

        if (name === "" || email === "" || message === "") {
            alert("Please complete all fields.");
            return;
        }

        const emailPattern =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {
            alert("Please enter a valid email address.");
            return;
        }

        alert("Message sent successfully!");

        form.reset();

    });

}
