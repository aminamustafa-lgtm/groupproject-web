// R4: Validates the contact form without reloading or sending data to a server.
const contactForm = document.querySelector("#contact-form");
const successMessage = document.querySelector("#form-success");
const generalError = document.querySelector("#form-error");
const messageField = document.querySelector("#message");
const messageCount = document.querySelector("#message-count");

function showFieldError(fieldId, message) {
  const field = document.querySelector(`#${fieldId}`);
  const error = document.querySelector(`#${fieldId}-error`);

  error.textContent = message;
  field.setAttribute("aria-invalid", message ? "true" : "false");
}

function validateForm() {
  let isValid = true;

  const name = document.querySelector("#name").value.trim();
  const email = document.querySelector("#email").value.trim();
  const course = document.querySelector("#course").value;
  const message = messageField.value.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  showFieldError("name", "");
  showFieldError("email", "");
  showFieldError("course", "");
  showFieldError("message", "");

  if (name.length === 0) {
    showFieldError("name", "Please enter your name.");
    isValid = false;
  }

  if (email.length === 0) {
    showFieldError("email", "Please enter your email.");
    isValid = false;
  } else if (!emailPattern.test(email)) {
    showFieldError("email", "Enter an email like name@mail.kz.");
    isValid = false;
  }

  // Course selection is the topic-specific check for this education website.
  if (course === "") {
    showFieldError("course", "Please choose the course you are interested in.");
    isValid = false;
  }

  if (message.length === 0) {
    showFieldError("message", "Please enter your message.");
    isValid = false;
  } else if (message.length < 10) {
    showFieldError("message", "Your message must contain at least 10 characters.");
    isValid = false;
  }

  return isValid;
}

if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    successMessage.hidden = true;
    generalError.hidden = true;

    if (!validateForm()) {
      generalError.hidden = false;
      return;
    }

    contactForm.reset();
    updateMessageCount();
    successMessage.hidden = false;
    document.querySelectorAll(".field-error").forEach((error) => {
      error.textContent = "";
    });
    document.querySelectorAll(".form-control").forEach((field) => {
      field.removeAttribute("aria-invalid");
    });
  });
}

// Extra feature: Shows how many characters have been typed into the message field.
function updateMessageCount() {
  const currentLength = messageField.value.length;
  messageCount.textContent = `${currentLength} / 300`;

  messageCount.classList.toggle("counter-warning", currentLength >= 270);
}

messageField.addEventListener("input", updateMessageCount);
updateMessageCount();

// Extra feature: Opens one FAQ answer at a time and closes the others.
const faqButtons = document.querySelectorAll(".faq-question");

faqButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const answer = document.querySelector(`#${button.getAttribute("aria-controls")}`);
    const shouldOpen = button.getAttribute("aria-expanded") !== "true";

    faqButtons.forEach((otherButton) => {
      const otherAnswer = document.querySelector(`#${otherButton.getAttribute("aria-controls")}`);
      otherButton.setAttribute("aria-expanded", "false");
      otherAnswer.hidden = true;
      otherButton.querySelector("span").textContent = "+";
    });

    if (shouldOpen) {
      button.setAttribute("aria-expanded", "true");
      answer.hidden = false;
      button.querySelector("span").textContent = "−";
    }
  });
});
