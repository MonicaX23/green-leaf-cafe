// Green Leaf Café - main script
// This file handles the active navigation link and the contact form.

// Wait until the page has fully loaded before running any code.
document.addEventListener("DOMContentLoaded", function () {
  highlightActiveNavLink();
  setUpContactForm();
});

// 1. Highlight the navigation link for the current page.
// Each page already has the "active" class in the HTML,
// but this function adds it automatically as a backup.
function highlightActiveNavLink() {
  // Get the file name of the current page, for example "menu.html".
  // If the path ends in "/", the page is index.html.
  var path = window.location.pathname;
  var currentPage = path.substring(path.lastIndexOf("/") + 1);

  if (currentPage === "") {
    currentPage = "index.html";
  }

  // Look at every navigation link and mark the matching one.
  var navLinks = document.querySelectorAll(".main-nav a");

  navLinks.forEach(function (link) {
    if (link.getAttribute("href") === currentPage) {
      link.classList.add("active");
      // Tell screen readers which page is the current one.
      link.setAttribute("aria-current", "page");
    }
  });
}

// 2. Handle the contact form on contact.html.
function setUpContactForm() {
  var form = document.getElementById("contact-form");

  // Only run this code if the form exists on the page.
  if (!form) {
    return;
  }

  var successMessage = document.getElementById("success-message");

  form.addEventListener("submit", function (event) {
    // Stop the page from reloading when the form is submitted.
    event.preventDefault();

    // checkValidity() returns true only if every required
    // field is filled in correctly (HTML5 validation).
    if (form.checkValidity()) {
      // 3. Show the success message.
      successMessage.classList.add("visible");

      // Clear the form fields for the next message.
      form.reset();

      // Move keyboard focus to the message so it is announced.
      successMessage.focus();
    }
  });
}
