const themeToggle = document.getElementById("themeToggle");

// Check the saved theme
const savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {
    document.documentElement.classList.add("dark-mode");
}

// Update the button
if (themeToggle) {
    themeToggle.textContent =
        document.documentElement.classList.contains("dark-mode")
        ? "Switch to Light Mode"
        : "Switch to Dark Mode";

    themeToggle.addEventListener("click", function() {
        document.documentElement.classList.toggle("dark-mode");

        const isDark = document.documentElement.classList.contains("dark-mode");

        localStorage.setItem("theme", isDark ? "dark" : "light");

        themeToggle.textContent = isDark
            ? "Switch to Light Mode"
            : "Switch to Dark Mode";
    });
}


const contactForm = document.getElementById("contactForm");

if (contactForm) {
    contactForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const message = document.getElementById("message").value.trim();

        if (name === "" || email === "" || message === "") {
            alert("Please fill in all the fields.");
            return;
        }

        if (!email.includes("@") || !email.includes(".")) {
            alert("Please enter a valid email address.");
            return;
        }

        alert("Thank you, " + name + "! Your message has been received.");

        contactForm.reset();
    });
}

