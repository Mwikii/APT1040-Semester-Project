const body = document.body;
const themeToggle = document.getElementById("theme-toggle");
const scrollTopButton = document.getElementById("scroll-top");
const galleryButtons = document.querySelectorAll(".gallery-item");
const modal = document.getElementById("gallery-modal");
const modalImage = document.getElementById("modal-image");
const modalTitle = document.getElementById("modal-title");
const modalClose = document.getElementById("modal-close");
const sections = document.querySelectorAll("main section[id]");
const navLinks = document.querySelectorAll(".nav-links a");

const form = document.getElementById("contact-form");
const fullNameInput = document.getElementById("full-name");
const emailInput = document.getElementById("email");
const phoneInput = document.getElementById("phone");
const packageInput = document.getElementById("package");
const messageInput = document.getElementById("message");
const successMessage = document.getElementById("form-success");

const errorFields = {
  name: document.getElementById("name-error"),
  email: document.getElementById("email-error"),
  phone: document.getElementById("phone-error"),
  package: document.getElementById("package-error"),
  message: document.getElementById("message-error")
};

if (localStorage.getItem("leaf-theme") === "dark") {
  body.classList.add("dark-mode");
  themeToggle.textContent = "Light";
}

themeToggle.addEventListener("click", () => {
  body.classList.toggle("dark-mode");
  const darkModeEnabled = body.classList.contains("dark-mode");
  localStorage.setItem("leaf-theme", darkModeEnabled ? "dark" : "light");
  themeToggle.textContent = darkModeEnabled ? "Light" : "Dark";
});

window.addEventListener("scroll", () => {
  scrollTopButton.classList.toggle("visible", window.scrollY > 350);

  let currentSection = "";
  sections.forEach((section) => {
    const top = section.offsetTop - 120;
    if (window.scrollY >= top) {
      currentSection = section.id;
    }
  });

  navLinks.forEach((link) => {
    const isActive = link.getAttribute("href") === `#${currentSection}`;
    link.classList.toggle("active", isActive);
  });
});

scrollTopButton.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

galleryButtons.forEach((button) => {
  button.addEventListener("click", () => {
    modalImage.src = button.dataset.image;
    modalImage.alt = button.querySelector("img").alt;
    modalTitle.textContent = button.dataset.title;
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
  });
});

function closeModal() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
}

modalClose.addEventListener("click", closeModal);

modal.addEventListener("click", (event) => {
  if (event.target === modal) {
    closeModal();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && modal.classList.contains("open")) {
    closeModal();
  }
});

function clearErrors() {
  Object.values(errorFields).forEach((field) => {
    field.textContent = "";
  });
  successMessage.textContent = "";
}

function validEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function validPhone(phone) {
  return /^[0-9+\-\s]{7,15}$/.test(phone);
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  clearErrors();

  let hasError = false;

  if (fullNameInput.value.trim() === "") {
    errorFields.name.textContent = "Please enter your full name.";
    hasError = true;
  }

  if (emailInput.value.trim() === "") {
    errorFields.email.textContent = "Please enter your email address.";
    hasError = true;
  } else if (!validEmail(emailInput.value.trim())) {
    errorFields.email.textContent = "Please enter a valid email address.";
    hasError = true;
  }

  if (phoneInput.value.trim() === "") {
    errorFields.phone.textContent = "Please enter your phone number.";
    hasError = true;
  } else if (!validPhone(phoneInput.value.trim())) {
    errorFields.phone.textContent = "Please enter a valid phone number.";
    hasError = true;
  }

  if (packageInput.value === "") {
    errorFields.package.textContent = "Please select a package.";
    hasError = true;
  }

  if (messageInput.value.trim() === "") {
    errorFields.message.textContent = "Please describe your project.";
    hasError = true;
  }

  if (!hasError) {
    successMessage.textContent = "Success! Your request has been prepared for submission.";
    form.reset();
  }
});
