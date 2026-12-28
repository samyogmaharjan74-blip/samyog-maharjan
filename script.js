
// Welcome message
console.log("Welcome to Saket Dutraj's Portfolio!");

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", function(e) {
        const target = document.querySelector(this.getAttribute("href"));

        if (target) {
            e.preventDefault();
            target.scrollIntoView({
                behavior: "smooth"
            });
        }
    });
});

// Welcome animation in console
window.addEventListener("load", function() {
    console.log("Portfolio website loaded successfully!");
});
