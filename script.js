// Toggle Mobile Menu
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('nav ul');

menuToggle.addEventListener('click', () => {
  navLinks.classList.toggle('active');
});

// Simple form submit
function sendMessage(e) {
  e.preventDefault();
  alert("✅ Thank you! Your message has been sent.");
  e.target.reset();
}
