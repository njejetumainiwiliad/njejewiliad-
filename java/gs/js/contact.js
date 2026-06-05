// contact.js - Collaborative Client-Side Form Validation for contact.html

document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('contactForm');
    if (form) {
        form.addEventListener('submit', validateContactForm);
    }
});

// Main validation function triggered upon submission attempt
function validateContactForm(event) {
    // Clear all existing custom error messages before re-validating
    const errorDisplays = document.querySelectorAll('.error-msg');
    errorDisplays.forEach(function(span) {
        span.textContent = "";
    });

    let isValid = true;

    // 1. Validate Name Field
    const nameInput = document.getElementById('userName');
    if (nameInput.value.trim() === "") {
        document.getElementById('nameError').textContent = "Name is required.";
        isValid = false;
    }

    // 2. Validate Email Field using Regex
    const emailInput = document.getElementById('userEmail');
    const emailValue = emailInput.value.trim();
    if (emailValue === "") {
        document.getElementById('emailError').textContent = "Email is required.";
        isValid = false;
    } else if (!isValidEmail(emailValue)) {
        document.getElementById('emailError').textContent = "Please enter a valid email address.";
        isValid = false;
    }

    // 3. Validate Message Textarea
    const messageInput = document.getElementById('userMessage');
    if (messageInput.value.trim() === "") {
        document.getElementById('messageError').textContent = "Message field cannot be left blank.";
        isValid = false;
    }

    // Block standard HTML submission timeline if any JavaScript check fails
    if (!isValid) {
        event.preventDefault();
    }
}

// Regular Expression utility function checking general email configuration
function isValidEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}