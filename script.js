// ---------- Feature 1: Menu toggle ----------
// On a phone, clicking the Menu button shows or hides the links.

var menuButton = document.getElementById("menu-button");
var menu = document.getElementById("menu");

menuButton.addEventListener("click", function () {
  menu.classList.toggle("open");
});


// ---------- Feature 2: Form validation ----------
// This checks the contact form before it is "sent".

var form = document.getElementById("contact-form");

// The form only exists on the contact page, so we check first.
if (form) {
  form.addEventListener("submit", function (event) {
    // Stop the page from reloading
    event.preventDefault();

    var name = document.getElementById("name").value;
    var email = document.getElementById("email").value;
    var message = document.getElementById("message").value;
    var feedback = document.getElementById("form-message");

    if (name === "" || email === "" || message === "") {
      feedback.textContent = "Please fill in all the fields.";
      feedback.className = "error";
    } else if (email.indexOf("@") === -1) {
      feedback.textContent = "Please enter a valid email address.";
      feedback.className = "error";
    } else {
      feedback.textContent = "Thank you! Your message has been sent.";
      feedback.className = "success";
      form.reset();
    }
  });
}
