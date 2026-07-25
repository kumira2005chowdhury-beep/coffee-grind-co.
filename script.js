// ===== MOBILE MENU TOGGLE =====
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('active');
});

// Close mobile menu when a link is clicked
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('active');
  });
});

// ===== ROTATING TESTIMONIALS =====
const testimonials = [
  { text: '"Best cold brew in town, hands down."', author: '— Sarah M.' },
  { text: '"The croissants alone are worth the trip."', author: '— James T.' },
  { text: '"My daily stop before work. Never disappoints."', author: '— Priya K.' },
  { text: '"Cozy spot, friendly staff, great coffee."', author: '— Daniel R.' }
];

let currentTestimonial = 0;
const testimonialText = document.getElementById('testimonialText');
const testimonialAuthor = document.getElementById('testimonialAuthor');

function rotateTestimonials() {
  currentTestimonial = (currentTestimonial + 1) % testimonials.length;
  testimonialText.textContent = testimonials[currentTestimonial].text;
  testimonialAuthor.textContent = testimonials[currentTestimonial].author;
}

setInterval(rotateTestimonials, 4000);

// ===== CONTACT FORM VALIDATION =====
const contactForm = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();

  if (name === '' || email === '' || message === '') {
    formStatus.textContent = 'Please fill in all fields.';
    formStatus.style.color = 'red';
    return;
  }

  // Simple email format check
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) {
    formStatus.textContent = 'Please enter a valid email address.';
    formStatus.style.color = 'red';
    return;
  }

  // If everything looks good
  formStatus.textContent = `Thanks, ${name}! Your message has been sent.`;
  formStatus.style.color = 'green';
  contactForm.reset();
});

// ===== SMOOTH SCROLL FOR NAV LINKS =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});