// ==================== DOM Elements ==================== //

const navbar = document.getElementById('navbar');
const mobileMenuBtn = document.getElementById('menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
const navLinks = document.querySelectorAll('.nav-link');
const bioElement = document.querySelector('#hero p'); // Hero 섹션의 bio 텍스트
const contactForm = document.getElementById('contact-form');

// ==================== Navigation Bar Scroll Effect ==================== //

window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }

  // Update active nav link based on current section
  updateActiveNavLink();
});

// ==================== Mobile Menu Toggle ==================== //

mobileMenuBtn.addEventListener('click', () => {
  mobileMenu.classList.toggle('hidden');
});

// Close mobile menu when a link is clicked
const mobileMenuLinks = mobileMenu.querySelectorAll('a');
mobileMenuLinks.forEach(link => {
  link.addEventListener('click', () => {
    mobileMenu.classList.add('hidden');
  });
});

// ==================== Smooth Scroll Navigation ==================== //

navLinks.forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    const targetId = link.getAttribute('href').substring(1);
    const targetSection = document.getElementById(targetId);

    if (targetSection) {
      targetSection.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});

// ==================== Update Active Navigation Link ==================== //

function updateActiveNavLink() {
  const sections = document.querySelectorAll('section');
  let currentSection = '';

  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;
    const scrollPosition = window.scrollY + 100; // Offset for fixed navbar

    if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
      currentSection = section.getAttribute('id');
    }
  });

  navLinks.forEach(link => {
    const linkTarget = link.getAttribute('href').substring(1);
    if (linkTarget === currentSection) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });
}

// ==================== Typing Animation for Bio ==================== //

function typeWriter(element, text, speed = 50) {
  element.textContent = '';
  let index = 0;

  function type() {
    if (index < text.length) {
      element.textContent += text.charAt(index);
      index++;
      setTimeout(type, speed);
    }
  }

  type();
}

// Start typing animation when page loads
window.addEventListener('load', () => {
  const bioText = 'AI를 자유롭게 다루고 비즈니스 임팩트를 만드는 PM입니다';
  typeWriter(bioElement, bioText, 50);
});

// ==================== Intersection Observer for Animations ==================== //

const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.animation = 'slideInUp 0.8s ease-out forwards';
    }
  });
}, observerOptions);

// Observe all sections
document.querySelectorAll('section').forEach(section => {
  observer.observe(section);
});

// ==================== Form Validation & Submission ==================== //

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();

  // Get form values
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();

  // Basic validation
  if (!name || !email || !message) {
    alert('모든 필드를 입력해주세요.');
    return;
  }

  // Email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    alert('올바른 이메일 주소를 입력해주세요.');
    return;
  }

  // Show success message
  const submitBtn = contactForm.querySelector('button[type="submit"]');
  const originalText = submitBtn.textContent;

  submitBtn.textContent = 'Sending...';
  submitBtn.disabled = true;

  // Simulate sending email (in production, this would be a real API call)
  setTimeout(() => {
    alert('메시지를 받았습니다! 빠른 시일 내에 연락드리겠습니다.');
    contactForm.reset();
    submitBtn.textContent = originalText;
    submitBtn.disabled = false;
  }, 1000);
});

// ==================== Card Tilt Effect (Hover) ==================== //

const skillCards = document.querySelectorAll('.skill-card');
const projectCards = document.querySelectorAll('.project-card');

function addTiltEffect(cards) {
  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = (y - centerY) / 10;
      const rotateY = (centerX - x) / 10;

      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale(1)';
    });
  });
}

addTiltEffect(skillCards);
addTiltEffect(projectCards);

// ==================== Scroll to Top Button ==================== //

const scrollTopBtn = document.createElement('button');
scrollTopBtn.id = 'scroll-top-btn';
scrollTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
scrollTopBtn.style.cssText = `
  position: fixed;
  bottom: 30px;
  right: 30px;
  width: 50px;
  height: 50px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  border-radius: 50%;
  font-size: 20px;
  cursor: pointer;
  display: none;
  z-index: 40;
  box-shadow: 0 4px 15px rgba(102, 126, 234, 0.3);
  transition: all 0.3s ease;
`;

document.body.appendChild(scrollTopBtn);

window.addEventListener('scroll', () => {
  if (window.scrollY > 300) {
    scrollTopBtn.style.display = 'flex';
    scrollTopBtn.style.justifyContent = 'center';
    scrollTopBtn.style.alignItems = 'center';
  } else {
    scrollTopBtn.style.display = 'none';
  }
});

scrollTopBtn.addEventListener('click', () => {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
});

scrollTopBtn.addEventListener('mouseover', () => {
  scrollTopBtn.style.transform = 'scale(1.1)';
  scrollTopBtn.style.boxShadow = '0 6px 25px rgba(102, 126, 234, 0.5)';
});

scrollTopBtn.addEventListener('mouseout', () => {
  scrollTopBtn.style.transform = 'scale(1)';
  scrollTopBtn.style.boxShadow = '0 4px 15px rgba(102, 126, 234, 0.3)';
});

// ==================== Parallax Effect on Hero Section ==================== //

const heroSection = document.getElementById('hero');

window.addEventListener('scroll', () => {
  const scrollPosition = window.scrollY;
  const parallaxSpeed = 0.5;
  heroSection.style.backgroundPosition = `0 ${scrollPosition * parallaxSpeed}px`;
});

// ==================== Prevent Body Scroll When Mobile Menu is Open ==================== //

function toggleBodyScroll(isOpen) {
  if (isOpen) {
    document.body.style.overflow = 'hidden';
  } else {
    document.body.style.overflow = 'auto';
  }
}

mobileMenuBtn.addEventListener('click', () => {
  const isOpen = !mobileMenu.classList.contains('hidden');
  toggleBodyScroll(isOpen);
});

// ==================== Initialize Page ==================== //

document.addEventListener('DOMContentLoaded', () => {
  // Add animation class to elements
  const elements = document.querySelectorAll('.skill-card, .project-card');
  elements.forEach((el, index) => {
    el.style.opacity = '0';
    el.style.animation = `slideInUp 0.8s ease-out forwards`;
    el.style.animationDelay = `${index * 0.1}s`;
  });

  // Log that page is loaded
  console.log('Profile website loaded successfully! 🚀');
});

// ==================== Keyboard Navigation ==================== //

document.addEventListener('keydown', (e) => {
  // Keyboard shortcut: Home key to go to top
  if (e.key === 'Home') {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  }

  // Keyboard shortcut: End key to go to contact
  if (e.key === 'End') {
    e.preventDefault();
    document.getElementById('contact').scrollIntoView({
      behavior: 'smooth'
    });
  }
});

// ==================== Accessibility: Focus Management ==================== //

function manageFocus() {
  const focusableElements = document.querySelectorAll('a, button, input, textarea');

  focusableElements.forEach(element => {
    element.addEventListener('focus', () => {
      element.style.outline = '2px solid #667eea';
      element.style.outlineOffset = '2px';
    });

    element.addEventListener('blur', () => {
      element.style.outline = 'none';
    });
  });
}

document.addEventListener('DOMContentLoaded', manageFocus);
