document.addEventListener("DOMContentLoaded", () => {
  const navbar = document.querySelector(".navbar");
  const menuBtn = document.getElementById("menu-btn");
  const mobileMenu = document.getElementById("mobile-menu");

  // Hamburger slide-in on page load
  menuBtn.classList.add("slide-in");

  let hasAnimated = false; // navbar slide-in on first scroll

  // Hamburger toggle
  menuBtn.addEventListener("click", () => {
    // Hamburger cross animation
    menuBtn.classList.toggle("open");
    const spans = menuBtn.querySelectorAll("span");
    if (menuBtn.classList.contains("open")) {
      spans[0].classList.add("rotate-45", "translate-y-2.5");
      spans[1].classList.add("opacity-0");
      spans[2].classList.add("-rotate-45", "-translate-y-2.5");
    } else {
      spans[0].classList.remove("rotate-45", "translate-y-2.5");
      spans[1].classList.remove("opacity-0");
      spans[2].classList.remove("-rotate-45", "-translate-y-2.5");
    }

    // Mobile menu fade + slide toggle
    if (mobileMenu.classList.contains("open")) {
      mobileMenu.classList.remove("open");
      setTimeout(() => mobileMenu.classList.add("hidden"), 400);
    } else {
      mobileMenu.classList.remove("hidden");
      void mobileMenu.offsetWidth; // trigger reflow
      mobileMenu.classList.add("open");
    }
  });

  // Navbar slide-in on first scroll
  window.addEventListener("scroll", () => {
    if (!hasAnimated && window.scrollY > 0) {
      navbar.classList.add("slide-in");
      hasAnimated = true;
    }
  });
});
const form = document.getElementById("contactForm");

// Inputs
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const mobileInput = document.getElementById("mobile_number");
const messageInput = document.getElementById("message");
const apartmentError = document.getElementById("apartmentError");

// Error elements
const nameError = document.getElementById("nameError");
const emailError = document.getElementById("emailError");
const mobileError = document.getElementById("mobileError");
const messageError = document.getElementById("messageError");

// Regex
const nameRegex = /^[A-Za-z.\s]*$/;
const emailRegex = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;
const phoneRegex = /^[6-9][0-9]{9}$/;
const urlRegex = /(https?:\/\/[^\s]+)/gi;

// Utility
function showError(element, msg) {
  element.textContent = msg;
  element.classList.remove("invisible");
}

function hideError(element) {
  element.textContent = "";
  element.classList.add("invisible");
}

// Real-time validation
nameInput.addEventListener("input", () => {
  const value = nameInput.value.trim();
  if (!value) hideError(nameError);
  else if (!nameRegex.test(value) || value.length < 2 || value.length > 50)
    showError(
      nameError,
      "Please enter a valid name (only letters, spaces, and dots)."
    );
  else hideError(nameError);
});

emailInput.addEventListener("input", () => {
  const value = emailInput.value.trim();
  if (!value) hideError(emailError);
  else if (!emailRegex.test(value) || value.length < 3 || value.length > 50)
    showError(
      emailError,
      "Please enter a valid email (must include '@', 3–50 characters)."
    );
  else hideError(emailError);
});

mobileInput.addEventListener("input", () => {
  const value = mobileInput.value.trim();
  if (!value) hideError(mobileError);
  else if (!phoneRegex.test(value))
    showError(
      mobileError,
      "Please enter a valid 10-digit phone number starting with 6, 7, 8, or 9."
    );
  else hideError(mobileError);
});

// Prevent URLs while typing in message
messageInput.addEventListener("input", () => {
  let value = messageInput.value;
  if (urlRegex.test(value)) {
    value = value.replace(urlRegex, "");
    messageInput.value = value;
    showError(messageError, "Message cannot contain URLs.");
  } else if (!value) hideError(messageError);
  else hideError(messageError);
});

// Form submit
form.addEventListener("submit", (e) => {
  e.preventDefault();
  let valid = true;

  // Name validation
  const nameVal = nameInput.value.trim();
  if (
    !nameVal ||
    !nameRegex.test(nameVal) ||
    nameVal.length < 2 ||
    nameVal.length > 50
  ) {
    showError(
      nameError,
      "Please enter a valid name (only letters, spaces, and dots)."
    );
    valid = false;
  } else hideError(nameError);

  // Email validation
  const emailVal = emailInput.value.trim();
  if (
    !emailVal ||
    !emailRegex.test(emailVal) ||
    emailVal.length < 3 ||
    emailVal.length > 50
  ) {
    showError(
      emailError,
      "Please enter a valid email (must include '@' and two letters after (.) , 3–50 characters)."
    );
    valid = false;
  } else hideError(emailError);

  // Mobile validation
  const mobileVal = mobileInput.value.trim();
  if (!mobileVal || !phoneRegex.test(mobileVal)) {
    showError(
      mobileError,
      "Please enter a valid 10-digit phone number starting with 6, 7, 8, or 9."
    );
    valid = false;
  } else hideError(mobileError);

  // Checkbox validation
  const checkboxes = document.querySelectorAll('input[name="apartment"]');
  const isChecked = Array.from(checkboxes).some((c) => c.checked);
  if (!isChecked) {
    showError(apartmentError, "Please select at least one apartment size.");
    valid = false;
  } else hideError(apartmentError);

  // Message validation
  const messageVal = messageInput.value.trim();
  if (!messageVal || urlRegex.test(messageVal) || messageVal.length > 150) {
    showError(
      messageError,
      "Message cannot contain URLs and max 150 characters."
    );
    valid = false;
  } else hideError(messageError);

  if (!valid) return;

  // Prepare form data
  const formData = {
    name: nameVal,
    email: emailVal,
    mobile: mobileVal,
    apartment: Array.from(checkboxes)
      .filter((c) => c.checked)
      .map((c) => c.value),
    message: messageVal,
  };

  console.log("Form Data:", formData);

  fetch("https://example.com/submit", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(formData),
  })
    .then((res) => res.json())
    .then((data) => {
      // console.log("Server Response:", data);

      // Clear form fields and errors
      form.reset();
      hideError(nameError);
      hideError(emailError);
      hideError(mobileError);
      hideError(messageError);
      hideError(apartmentError);
    })
    .catch((err) => console.error("Error:", err));
});
