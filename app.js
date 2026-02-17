// Simple contact form interaction
document.addEventListener("DOMContentLoaded", function() {
    const form = document.querySelector(".contact-form");

    if (form) {
        form.addEventListener("submit", function(e) {
            e.preventDefault();
            alert("Message sent successfully!");
            form.reset();
        });
    }
});
