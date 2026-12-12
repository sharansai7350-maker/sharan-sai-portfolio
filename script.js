// 1. DARK / LIGHT MODE
const themeButton = document.createElement('button');
themeButton.textContent = '🌙 Dark Mode';
themeButton.id = 'themeButton';
themeButton.type = 'button';
document.querySelector('.site-header').appendChild(themeButton);

themeButton.addEventListener('click', function () {
  document.body.classList.toggle('dark-mode');
  if (document.body.classList.contains('dark-mode')) {
    themeButton.textContent = '☀️ Light Mode';
  } else {
    themeButton.textContent = '🌙 Dark Mode';
  }
});

// 2. CONTACT FORM EMAIL VALIDATION
const contactForm = document.querySelector('#contactForm');
const emailInput = document.querySelector('#email');
const formMessage = document.querySelector('#formMessage');

contactForm.addEventListener('submit', function (event) {
  event.preventDefault();
  const email = emailInput.value.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  formMessage.classList.remove('success');

  if (email === '') {
    formMessage.textContent = 'Please enter your email address.';
    emailInput.focus();
  } else if (!emailPattern.test(email)) {
    formMessage.textContent = 'Please enter a valid email address.';
    emailInput.focus();
  } else {
    formMessage.textContent = 'Your email address is valid. Thank you!';
    formMessage.classList.add('success');
  }
});

// 3. BACK TO TOP BUTTON
const backToTopButton = document.createElement('button');
backToTopButton.textContent = '↑ Back to Top';
backToTopButton.id = 'backToTop';
backToTopButton.type = 'button';
document.body.appendChild(backToTopButton);

window.addEventListener('scroll', function () {
  if (window.scrollY > 250) {
    backToTopButton.classList.add('visible');
  } else {
    backToTopButton.classList.remove('visible');
  }
});

backToTopButton.addEventListener('click', function () {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});
