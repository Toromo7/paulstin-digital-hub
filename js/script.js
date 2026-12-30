/* ============================================
   PAULSTIN DIGITAL HUB - VANILLA JAVASCRIPT
   ============================================ */

// ============================================
// CONFIGURATION
// ============================================
const CONFIG = {
  // Replace with actual WhatsApp number (country code + number, no + or spaces)
  // Example: US +1 (555) 123-4567 becomes 15551234567
  WHATSAPP_NUMBER: '1234567890',
  WHATSAPP_MESSAGE: 'Hi! I\'m interested in learning more about Paulstin Digital Hub and affiliate marketing opportunities.'
};

// ============================================
// DOM ELEMENTS
// ============================================
const elements = {
  header: document.getElementById('header'),
  mobileMenuBtn: document.getElementById('mobile-menu-btn'),
  mobileMenu: document.getElementById('mobile-menu'),
  mobileMenuIcon: document.getElementById('mobile-menu-icon'),
  mobileMenuClose: document.getElementById('mobile-menu-close'),
  navLinks: document.querySelectorAll('.nav-link'),
  mobileLinks: document.querySelectorAll('.mobile-link'),
  whatsappButtons: document.querySelectorAll('[data-whatsapp]'),
  sections: document.querySelectorAll('section[id]')
};

// ============================================
// MOBILE MENU FUNCTIONALITY
// ============================================
function toggleMobileMenu() {
  const isOpen = elements.mobileMenu.classList.contains('hidden');
  
  if (isOpen) {
    // Open menu
    elements.mobileMenu.classList.remove('hidden');
    elements.mobileMenuIcon.classList.add('hidden');
    elements.mobileMenuClose.classList.remove('hidden');
    elements.mobileMenuBtn.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  } else {
    // Close menu
    elements.mobileMenu.classList.add('hidden');
    elements.mobileMenuIcon.classList.remove('hidden');
    elements.mobileMenuClose.classList.add('hidden');
    elements.mobileMenuBtn.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }
}

function closeMobileMenu() {
  if (!elements.mobileMenu.classList.contains('hidden')) {
    toggleMobileMenu();
  }
}

// Event Listeners
if (elements.mobileMenuBtn) {
  elements.mobileMenuBtn.addEventListener('click', toggleMobileMenu);
}

// Close menu when clicking mobile nav links
elements.mobileLinks.forEach(link => {
  link.addEventListener('click', closeMobileMenu);
});

// Close menu on Escape key
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeMobileMenu();
  }
});

// Close menu when clicking outside
document.addEventListener('click', (e) => {
  if (!elements.mobileMenu.classList.contains('hidden') && 
      !elements.mobileMenu.contains(e.target) && 
      !elements.mobileMenuBtn.contains(e.target)) {
    closeMobileMenu();
  }
});

// ============================================
// STICKY HEADER ON SCROLL
// ============================================
let lastScroll = 0;

function handleScroll() {
  const currentScroll = window.pageYOffset;
  
  // Add scrolled class when scrolled past 100px
  if (currentScroll > 100) {
    elements.header.classList.add('scrolled');
  } else {
    elements.header.classList.remove('scrolled');
  }
  
  lastScroll = currentScroll;
}

window.addEventListener('scroll', handleScroll, { passive: true });

// ============================================
// SMOOTH SCROLLING
// ============================================
function smoothScroll(target) {
  const headerHeight = elements.header.offsetHeight;
  const targetElement = document.querySelector(target);
  
  if (targetElement) {
    const targetPosition = targetElement.offsetTop - headerHeight;
    
    window.scrollTo({
      top: targetPosition,
      behavior: 'smooth'
    });
  }
}

// Add smooth scroll to all anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const targetId = this.getAttribute('href');
    
    // Don't prevent default for empty hash
    if (targetId === '#') return;
    
    e.preventDefault();
    smoothScroll(targetId);
  });
});

// ============================================
// ACTIVE NAVIGATION HIGHLIGHTING
// ============================================
function updateActiveNav() {
  let current = '';
  const headerHeight = elements.header.offsetHeight;
  
  elements.sections.forEach(section => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;
    
    if (window.pageYOffset >= (sectionTop - headerHeight - 100)) {
      current = section.getAttribute('id');
    }
  });
  
  elements.navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${current}`) {
      link.classList.add('active');
    }
  });
}

window.addEventListener('scroll', updateActiveNav, { passive: true });

// ============================================
// WHATSAPP INTEGRATION
// ============================================
function openWhatsApp() {
  const message = encodeURIComponent(CONFIG.WHATSAPP_MESSAGE);
  const whatsappURL = `https://wa.me/${CONFIG.WHATSAPP_NUMBER}?text=${message}`;
  window.open(whatsappURL, '_blank', 'noopener,noreferrer');
}

// Add click handlers to all WhatsApp buttons
elements.whatsappButtons.forEach(button => {
  button.addEventListener('click', openWhatsApp);
});

// ============================================
// INTERSECTION OBSERVER FOR ANIMATIONS
// ============================================
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('fade-in');
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

// Observe feature cards
document.querySelectorAll('.feature-card').forEach(card => {
  observer.observe(card);
});

// Observe step items
document.querySelectorAll('.step-item').forEach(step => {
  observer.observe(step);
});

// ============================================
// PAGE LOAD ANIMATIONS
// ============================================
window.addEventListener('load', () => {
  // Animate hero content
  const heroContent = document.querySelector('.hero-content');
  const heroImageWrapper = document.querySelector('.hero-image-wrapper');
  
  if (heroContent) {
    heroContent.style.opacity = '0';
    heroContent.style.transform = 'translateY(30px)';
    
    setTimeout(() => {
      heroContent.style.transition = 'all 0.8s ease-out';
      heroContent.style.opacity = '1';
      heroContent.style.transform = 'translateY(0)';
    }, 100);
  }
  
  if (heroImageWrapper) {
    heroImageWrapper.style.opacity = '0';
    heroImageWrapper.style.transform = 'translateX(30px)';
    
    setTimeout(() => {
      heroImageWrapper.style.transition = 'all 0.8s ease-out';
      heroImageWrapper.style.opacity = '1';
      heroImageWrapper.style.transform = 'translateX(0)';
    }, 300);
  }
});

// ============================================
// PERFORMANCE OPTIMIZATION
// ============================================

// Debounce function for scroll events
function debounce(func, wait = 10) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

// Apply debouncing to scroll-heavy functions
const debouncedScroll = debounce(handleScroll, 10);
const debouncedNavUpdate = debounce(updateActiveNav, 10);

window.removeEventListener('scroll', handleScroll);
window.removeEventListener('scroll', updateActiveNav);
window.addEventListener('scroll', debouncedScroll, { passive: true });
window.addEventListener('scroll', debouncedNavUpdate, { passive: true });

// ============================================
// UTILITY FUNCTIONS
// ============================================

// Check if element is in viewport
function isInViewport(element) {
  const rect = element.getBoundingClientRect();
  return (
    rect.top >= 0 &&
    rect.left >= 0 &&
    rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
    rect.right <= (window.innerWidth || document.documentElement.clientWidth)
  );
}

// Get scroll position
function getScrollPosition() {
  return window.pageYOffset || document.documentElement.scrollTop;
}

// Scroll to top function (useful for future enhancements)
function scrollToTop() {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
}

// ============================================
// CONSOLE MESSAGE
// ============================================
console.log('%cPaulstin Digital Hub', 'color: #FF8500; font-size: 24px; font-weight: bold;');
console.log('%cLearn Smart. Earn Smart. Grow Financially.', 'color: #0759C7; font-size: 14px;');
console.log('%cWebsite built with ❤️ using pure HTML, CSS, and JavaScript', 'color: #64748B; font-size: 12px;');

// ============================================
// DEVELOPER TOOLS
// ============================================

// Log configuration (for testing - remove in production)
if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
  console.log('Development Mode - Configuration:', CONFIG);
  console.log('Update WhatsApp number in js/script.js (CONFIG.WHATSAPP_NUMBER)');
}

// ============================================
// ERROR HANDLING
// ============================================

// Global error handler
window.addEventListener('error', (e) => {
  console.error('An error occurred:', e.message);
  // You can add error tracking here (e.g., send to analytics)
});

// Handle unhandled promise rejections
window.addEventListener('unhandledrejection', (e) => {
  console.error('Unhandled promise rejection:', e.reason);
});

// ============================================
// ACCESSIBILITY ENHANCEMENTS
// ============================================

// Skip to main content (useful for keyboard navigation)
function skipToMainContent() {
  const mainContent = document.querySelector('main') || document.querySelector('#home');
  if (mainContent) {
    mainContent.focus();
    mainContent.scrollIntoView({ behavior: 'smooth' });
  }
}

// Add keyboard navigation support
document.addEventListener('keydown', (e) => {
  // Alt + H: Go to home
  if (e.altKey && e.key === 'h') {
    e.preventDefault();
    smoothScroll('#home');
  }
  
  // Alt + C: Open WhatsApp contact
  if (e.altKey && e.key === 'c') {
    e.preventDefault();
    openWhatsApp();
  }
});

// ============================================
// ANALYTICS PLACEHOLDER
// ============================================

// Track button clicks (integrate with Google Analytics if needed)
function trackEvent(category, action, label) {
  // Placeholder for analytics tracking
  // Example: gtag('event', action, { 'event_category': category, 'event_label': label });
  console.log(`Event tracked: ${category} - ${action} - ${label}`);
}

// Track WhatsApp button clicks
elements.whatsappButtons.forEach((button, index) => {
  button.addEventListener('click', () => {
    trackEvent('CTA', 'Click', `WhatsApp Button ${index + 1}`);
  });
});

// ============================================
// INITIALIZATION
// ============================================

// Initialize on DOM ready
document.addEventListener('DOMContentLoaded', () => {
  console.log('Paulstin Digital Hub initialized successfully');
  
  // Initial scroll position check
  handleScroll();
  updateActiveNav();
  
  // Check if images are loaded
  const images = document.querySelectorAll('img');
  images.forEach(img => {
    if (!img.complete) {
      img.addEventListener('load', () => {
        console.log(`Image loaded: ${img.alt}`);
      });
      img.addEventListener('error', () => {
        console.error(`Image failed to load: ${img.src}`);
      });
    }
  });
});

// ============================================
// EXPORT FOR TESTING (Optional)
// ============================================
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    toggleMobileMenu,
    smoothScroll,
    openWhatsApp,
    isInViewport,
    getScrollPosition
  };
}
