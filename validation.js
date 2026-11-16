alert("JavaScript is connected!");
document.addEventListener("DOMContentLoaded", function () {

  const form = document.getElementById("feedbackForm");

  form.addEventListener("submit", function (event) {

    // Prevent the form from submitting immediately
    event.preventDefault();

    // Get user input
    const firstName = document.getElementById("first-name").value.trim();
    const lastName = document.getElementById("last-name").value.trim();
    const email = document.getElementById("email").value.trim();
    const likes = document.getElementById("likes").value.trim();

    // Get error message elements
    const firstNameError = document.getElementById("firstNameError");
    const lastNameError = document.getElementById("lastNameError");
    const emailError = document.getElementById("emailError");
    const likesError = document.getElementById("likesError");

    const successMessage = document.getElementById("successMessage");

    // Clear previous messages
    firstNameError.textContent = "";
    lastNameError.textContent = "";
    emailError.textContent = "";
    likesError.textContent = "";
    successMessage.textContent = "";

    let isValid = true;

    // Name validation
    const namePattern = /^[\p{L}\p{M} '-]+$/u;

    if (firstName === "") {
      firstNameError.textContent = "Please enter your first name.";
      isValid = false;
    } else if (!namePattern.test(firstName)) {
      firstNameError.textContent = "Please enter a valid first name.";
      isValid = false;
    }

    if (lastName === "") {
      lastNameError.textContent = "Please enter your last name.";
      isValid = false;
    } else if (!namePattern.test(lastName)) {
      lastNameError.textContent = "Please enter a valid last name.";
      isValid = false;
    }

    // Email validation
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (email === "") {
      emailError.textContent = "Please enter your email address.";
      isValid = false;
    } else if (!emailPattern.test(email)) {
      emailError.textContent = "Please enter a valid email address.";
      isValid = false;
    }

    // Feedback validation
    if (likes === "") {
      likesError.textContent = "Please provide your feedback.";
      isValid = false;
    } else if (likes.length < 10) {
      likesError.textContent =
        "Your feedback must contain at least 10 characters.";
      isValid = false;
    }

    // Show confirmation when all fields are valid
    if (isValid) {
      successMessage.textContent =
        "Thank you! Your feedback has passed validation.";

      form.reset();
    }

  });

});