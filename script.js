// ===========================
// HAUS — script.js
// ===========================

// --- Dark Mode Toggle ---
const darkToggle = document.getElementById('dark-toggle');
const body = document.body;

// Persist preference
if (localStorage.getItem('theme') === 'dark') {
  body.classList.add('dark');
}

darkToggle.addEventListener('click', () => {
  body.classList.toggle('dark');
  localStorage.setItem('theme', body.classList.contains('dark') ? 'dark' : 'light');
});


// --- Scroll to Top Button ---
const scrollTopBtn = document.getElementById('scroll-top');

window.addEventListener('scroll', () => {
  if (window.scrollY > 400) {
    scrollTopBtn.classList.add('visible');
  } else {
    scrollTopBtn.classList.remove('visible');
  }
});

scrollTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});


// --- Contact Form Validation ---
const form = document.getElementById('contact-form');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const messageInput = document.getElementById('message');

const nameError = document.getElementById('name-error');
const emailError = document.getElementById('email-error');
const messageError = document.getElementById('message-error');
const successMsg = document.getElementById('success-msg');

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function clearErrors() {
  nameError.textContent = '';
  emailError.textContent = '';
  messageError.textContent = '';
}

form.addEventListener('submit', (e) => {
  e.preventDefault();
  clearErrors();

  let valid = true;

  if (nameInput.value.trim() === '') {
    nameError.textContent = 'Please enter your name.';
    valid = false;
  }

  if (emailInput.value.trim() === '') {
    emailError.textContent = 'Please enter your email.';
    valid = false;
  } else if (!isValidEmail(emailInput.value.trim())) {
    emailError.textContent = 'Please enter a valid email address.';
    valid = false;
  }

  if (messageInput.value.trim() === '') {
    messageError.textContent = 'Please enter a message.';
    valid = false;
  }

  if (valid) {
    successMsg.style.display = 'block';
    form.reset();
    setTimeout(() => { successMsg.style.display = 'none'; }, 5000);
  }
});


// --- Smooth active nav highlight on scroll ---
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 80;
    if (window.scrollY >= sectionTop) {
      current = section.getAttribute('id');
    }
  });

  navLinks.forEach(link => {
    link.style.color = '';
    if (link.getAttribute('href') === `#${current}`) {
      link.style.color = 'var(--accent)';
    }
  });
});