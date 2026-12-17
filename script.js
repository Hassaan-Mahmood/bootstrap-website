// Form handling for Positivus.
// The navbar, accordion and modal are powered by the Bootstrap bundle.

function showAlert(alertBox, message, isSuccess) {
  alertBox.textContent = message;
  alertBox.className =
    "alert " + (isSuccess ? "alert-success-custom" : "alert-error-custom") +
    (alertBox.id === "newsletterAlert" ? " mt-3 mb-0" : "");
}

function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

// Contact form
const contactForm = document.getElementById("contactForm");
const contactAlert = document.getElementById("contactAlert");

contactForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const name = document.getElementById("contactName");
  const email = document.getElementById("contactEmail");
  const message = document.getElementById("contactMessage");
  const type = contactForm.querySelector('input[name="enquiryType"]:checked');

  name.classList.toggle("is-invalid", name.value.trim() === "");
  email.classList.toggle("is-invalid", !isValidEmail(email.value));
  message.classList.toggle("is-invalid", message.value.trim() === "");

  if (name.value.trim() === "" || !isValidEmail(email.value) || message.value.trim() === "") {
    showAlert(contactAlert, "Please fill in your name, a valid email and a message.", false);
    return;
  }

  const firstName = name.value.trim().split(" ")[0];
  const thanks =
    type && type.value === "Get a Quote"
      ? "Thanks, " + firstName + "! Your quote request is in. We will reply to " + email.value.trim() + " soon."
      : "Thanks, " + firstName + "! Your message has been sent. We will get back to you soon.";

  showAlert(contactAlert, thanks, true);
  contactForm.reset();
  document.getElementById("sayHi").checked = true;
  [name, email, message].forEach(function (field) {
    field.classList.remove("is-invalid");
  });
});

// Clear the error styling as soon as a field is fixed
["contactName", "contactEmail", "contactMessage", "newsletterEmail"].forEach(function (id) {
  const field = document.getElementById(id);
  field.addEventListener("input", function () {
    field.classList.remove("is-invalid");
  });
});

// Newsletter form
const newsletterForm = document.getElementById("newsletterForm");
const newsletterAlert = document.getElementById("newsletterAlert");
const newsletterEmail = document.getElementById("newsletterEmail");

newsletterForm.addEventListener("submit", function (event) {
  event.preventDefault();

  if (!isValidEmail(newsletterEmail.value)) {
    newsletterEmail.classList.add("is-invalid");
    showAlert(newsletterAlert, "Please enter a valid email address to subscribe.", false);
    return;
  }

  newsletterEmail.classList.remove("is-invalid");
  showAlert(
    newsletterAlert,
    "You are subscribed! Marketing tips will land in " + newsletterEmail.value.trim() + ".",
    true
  );
  newsletterForm.reset();
});
