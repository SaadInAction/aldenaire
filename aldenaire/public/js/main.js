// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
  // Ensure logo is always visible
  ensureLogoVisibility();
  
  // Initialize all components
  initDarkMode();
  initMobileMenu();
  initTestimonials();
  initCounters();
  initFAQ();
  initScrollAnimations();
  initContactForm();
  initLiveChat();
  initServiceCards();
});

// Ensure logo is always visible
function ensureLogoVisibility() {
  const logos = document.querySelectorAll('.logo, .logo-img');
  logos.forEach(logo => {
    logo.style.display = 'flex';
    logo.style.opacity = '1';
    logo.style.visibility = 'visible';
  });
  
  // Re-ensure visibility after a short delay
  setTimeout(() => {
    logos.forEach(logo => {
      logo.style.display = 'flex';
      logo.style.opacity = '1';
      logo.style.visibility = 'visible';
    });
  }, 100);
}

// Debug mobile menu
function debugMobileMenu() {
  const mobileToggle = document.querySelector('.mobile-menu-toggle');
  const nav = document.querySelector('.main-nav');
  
  console.log('=== Mobile Menu Debug ===');
  console.log('Mobile toggle found:', !!mobileToggle);
  console.log('Navigation found:', !!nav);
  
  if (mobileToggle) {
    console.log('Mobile toggle HTML:', mobileToggle.outerHTML);
    console.log('Mobile toggle display:', window.getComputedStyle(mobileToggle).display);
  }
  
  if (nav) {
    console.log('Navigation HTML:', nav.outerHTML);
    console.log('Navigation display:', window.getComputedStyle(nav).display);
    console.log('Navigation classes:', nav.className);
  }
  
  // Test click event
  if (mobileToggle) {
    mobileToggle.addEventListener('click', (e) => {
      console.log('Mobile toggle clicked!');
      console.log('Event:', e);
    });
  }
}

// Dark Mode Toggle
function initDarkMode() {
  const darkToggle = document.getElementById('dark-toggle');
  const body = document.body;
  
  if (!darkToggle) return;
  
  // Load saved preference
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme === 'dark' || (!savedTheme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
    body.classList.add('dark');
    darkToggle.innerHTML = '<i class="fas fa-sun"></i>';
  }
  
  darkToggle.addEventListener('click', () => {
    body.classList.toggle('dark');
    const isDark = body.classList.contains('dark');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
    darkToggle.innerHTML = isDark ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
    
    // Animate toggle
    darkToggle.style.transform = 'rotate(180deg)';
    setTimeout(() => {
      darkToggle.style.transform = '';
    }, 300);
  });
}

// Mobile Menu
function initMobileMenu() {
  const mobileToggle = document.querySelector('.mobile-menu-toggle');
  const nav = document.querySelector('.main-nav');
  
  if (!mobileToggle || !nav) {
    return;
  }
  

  
  mobileToggle.addEventListener('click', function(e) {
    e.preventDefault();
    e.stopPropagation();
    
    nav.classList.toggle('active');
    const isActive = nav.classList.contains('active');
    mobileToggle.innerHTML = isActive 
      ? '<i class="fas fa-times"></i>' 
      : '<i class="fas fa-bars"></i>';
  });
  
  // Close menu when clicking outside
  document.addEventListener('click', (e) => {
    if (!nav.contains(e.target) && !mobileToggle.contains(e.target) && nav.classList.contains('active')) {
      nav.classList.remove('active');
      mobileToggle.innerHTML = '<i class="fas fa-bars"></i>';

    }
  });
  
  // Close menu when clicking on a nav link
  const navLinks = nav.querySelectorAll('a');
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      nav.classList.remove('active');
      mobileToggle.innerHTML = '<i class="fas fa-bars"></i>';

    });
  });
}

// Enhanced Testimonials
function initTestimonials() {
  const testimonials = document.querySelectorAll('.testimonial-card');
  const dots = document.querySelectorAll('.testimonial-dots .dot');
  let currentIndex = 0;
  
  if (testimonials.length === 0) return;
  
  function showTestimonial(index) {
    testimonials.forEach((testimonial, i) => {
      testimonial.classList.toggle('active', i === index);
    });
    
    dots.forEach((dot, i) => {
      dot.classList.toggle('active', i === index);
    });
  }
  
  function nextTestimonial() {
    currentIndex = (currentIndex + 1) % testimonials.length;
    showTestimonial(currentIndex);
  }
  
  // Auto-rotate testimonials
  const interval = setInterval(nextTestimonial, 5000);
  
  // Manual navigation with dots
  dots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
      currentIndex = index;
      showTestimonial(currentIndex);
      clearInterval(interval);
    });
  });
  
  // Pause auto-rotation on hover
  const testimonialGrid = document.querySelector('.testimonial-grid');
  if (testimonialGrid) {
    testimonialGrid.addEventListener('mouseenter', () => clearInterval(interval));
    testimonialGrid.addEventListener('mouseleave', () => setInterval(nextTestimonial, 5000));
  }
  
  // Show first testimonial
  showTestimonial(0);
}

// Animated Counters
function initCounters() {
  const counters = document.querySelectorAll('.stat-number');
  let animated = false;
  
  function animateCounter(counter) {
    const target = parseInt(counter.getAttribute('data-target'));
    const duration = 2000; // 2 seconds
    const step = target / (duration / 16); // 60fps
    let current = 0;
    
    const timer = setInterval(() => {
      current += step;
      if (current >= target) {
        counter.textContent = target;
        clearInterval(timer);
      } else {
        counter.textContent = Math.floor(current);
      }
    }, 16);
  }
  
  function checkCounters() {
    const statsSection = document.querySelector('.stats-section');
    if (!statsSection || animated) return;
    
    const rect = statsSection.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      counters.forEach(animateCounter);
      animated = true;
    }
  }
  
  window.addEventListener('scroll', checkCounters);
  checkCounters(); // Check on load
}

// FAQ Accordion
function initFAQ() {
  const faqItems = document.querySelectorAll('.faq-item');
  
  faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    const answer = item.querySelector('.faq-answer');
    
    if (!question || !answer) return;
    
    question.addEventListener('click', () => {
      const isActive = item.classList.contains('active');
      
      // Close all other items
      faqItems.forEach(otherItem => {
        if (otherItem !== item) {
          otherItem.classList.remove('active');
        }
      });
      
      // Toggle current item
      item.classList.toggle('active');
    });
  });
}

// Scroll Animations
function initScrollAnimations() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, observerOptions);
  
  // Observe elements for animation
  const animatedElements = document.querySelectorAll('.service-card, .testimonial-card, .stat-item, .faq-item');
  animatedElements.forEach(el => observer.observe(el));
}

// Service Cards Animation
function initServiceCards() {
  const serviceCards = document.querySelectorAll('.service-card');
  
  serviceCards.forEach((card, index) => {
    // Add stagger delay
    card.style.animationDelay = `${index * 0.1}s`;
    
    // Add hover effects
    card.addEventListener('mouseenter', () => {
      card.style.transform = 'translateY(-10px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
}

// Contact form submission
function initContactForm() {
  const contactForm = document.getElementById('contact-form');
  
  if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();
      
      const formData = new FormData(this);
      const submitBtn = this.querySelector('.submit-btn');
      const originalText = submitBtn.innerHTML;
      
      // Show loading state
      submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
      submitBtn.disabled = true;
      
      // Simulate form submission (replace with actual API call)
      setTimeout(() => {
        // Show success message
        showSuccessMessage('Thank you! Your message has been sent successfully. We\'ll get back to you within 24 hours.');
        
        // Reset form
        this.reset();
        
        // Reset button
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
      }, 2000);
    });
  }
}

// Show success message
function showSuccessMessage(message) {
  const successDiv = document.createElement('div');
  successDiv.className = 'success-message';
  successDiv.innerHTML = `
    <div class="success-content">
      <i class="fas fa-check-circle"></i>
      <p>${message}</p>
    </div>
  `;
  
  // Add styles for success message
  const styles = `
    .success-message {
      position: fixed;
      top: 20px;
      right: 20px;
      background: linear-gradient(135deg, #28a745, #20c997);
      color: white;
      padding: 1rem 1.5rem;
      border-radius: 12px;
      box-shadow: 0 8px 25px rgba(40, 167, 69, 0.3);
      z-index: 1000;
      animation: slideInRight 0.5s ease;
    }
    
    .success-content {
      display: flex;
      align-items: center;
      gap: 0.75rem;
    }
    
    .success-content i {
      font-size: 1.2rem;
    }
    
    @keyframes slideInRight {
      from {
        transform: translateX(100%);
        opacity: 0;
      }
      to {
        transform: translateX(0);
        opacity: 1;
      }
    }
  `;
  
  // Inject styles if not already present
  if (!document.querySelector('#success-message-styles')) {
    const styleSheet = document.createElement('style');
    styleSheet.id = 'success-message-styles';
    styleSheet.textContent = styles;
    document.head.appendChild(styleSheet);
  }
  
  document.body.appendChild(successDiv);
  
  // Remove message after 5 seconds
  setTimeout(() => {
    successDiv.style.animation = 'slideOutRight 0.5s ease';
    setTimeout(() => {
      document.body.removeChild(successDiv);
    }, 500);
  }, 5000);
}

// Initialize contact form
document.addEventListener('DOMContentLoaded', function() {
  initContactForm();
});

// Field validation
function validateField(field) {
  const value = field.value.trim();
  let isValid = true;
  let message = '';
  
  switch (field.type) {
    case 'email':
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      isValid = emailRegex.test(value);
      message = 'Please enter a valid email address';
      break;
    case 'text':
      isValid = value.length >= 2;
      message = 'This field is required';
      break;
    case 'textarea':
      isValid = value.length >= 10;
      message = 'Message must be at least 10 characters';
      break;
  }
  
  // Show/hide error message
  let errorElement = field.parentNode.querySelector('.error-message');
  if (!errorElement) {
    errorElement = document.createElement('div');
    errorElement.className = 'error-message';
    errorElement.style.color = '#ef4444';
    errorElement.style.fontSize = '0.875rem';
    errorElement.style.marginTop = '0.25rem';
    field.parentNode.appendChild(errorElement);
  }
  
  if (!isValid && value) {
    errorElement.textContent = message;
    field.style.borderColor = '#ef4444';
  } else {
    errorElement.textContent = '';
    field.style.borderColor = '';
  }
  
  return isValid;
}

// Live Chat
function initLiveChat() {
  const chatBubble = document.getElementById('livechat-bubble');
  const chatWindow = document.getElementById('livechat-window');
  const chatClose = document.getElementById('livechat-close');
  const chatForm = document.getElementById('livechat-form');
  const chatInput = document.getElementById('livechat-input');
  const chatMessages = document.getElementById('livechat-messages');
  
  if (!chatBubble || !chatWindow) return;
  
  // Toggle chat window
  chatBubble.addEventListener('click', () => {
    chatWindow.classList.toggle('open');
  });
  
  chatClose.addEventListener('click', () => {
    chatWindow.classList.remove('open');
  });
  
  // Handle chat form submission
  if (chatForm && chatInput) {
    chatForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const message = chatInput.value.trim();
      if (!message) return;
      
      // Add user message
      addChatMessage(message, 'user');
      chatInput.value = '';
      
      // Simulate AI response
      setTimeout(() => {
        const responses = [
          "Thanks for your message! Our team will get back to you shortly.",
          "Great question! Let me connect you with our expert team.",
          "I'm here to help! What specific service are you interested in?",
          "Thanks for reaching out! We'd love to discuss your project."
        ];
        const randomResponse = responses[Math.floor(Math.random() * responses.length)];
        addChatMessage(randomResponse, 'ai');
      }, 1000);
    });
  }
}

// Add chat message
function addChatMessage(message, type) {
  const chatMessages = document.getElementById('livechat-messages');
  if (!chatMessages) return;
  
  const messageDiv = document.createElement('div');
  messageDiv.className = `livechat-msg ${type}`;
  messageDiv.textContent = message;
  
  chatMessages.appendChild(messageDiv);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

// Notification system
function showNotification(message, type = 'info') {
  const notification = document.createElement('div');
  notification.className = `notification ${type}`;
  notification.textContent = message;
  
  // Style the notification
  Object.assign(notification.style, {
    position: 'fixed',
    top: '20px',
    right: '20px',
    padding: '1rem 1.5rem',
    borderRadius: '8px',
    color: 'white',
    fontWeight: '600',
    zIndex: '10000',
    transform: 'translateX(100%)',
    transition: 'transform 0.3s ease',
    maxWidth: '300px'
  });
  
  // Set background color based on type
  const colors = {
    success: '#10b981',
    error: '#ef4444',
    info: '#3b82f6'
  };
  notification.style.backgroundColor = colors[type] || colors.info;
  
  document.body.appendChild(notification);
  
  // Animate in
  setTimeout(() => {
    notification.style.transform = 'translateX(0)';
  }, 100);
  
  // Remove after 5 seconds
  setTimeout(() => {
    notification.style.transform = 'translateX(100%)';
    setTimeout(() => {
      document.body.removeChild(notification);
    }, 300);
  }, 5000);
}

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});

// Add CSS for mobile menu
const mobileMenuCSS = `
  @media (max-width: 768px) {
    .main-nav {
      position: fixed;
      top: 100%;
      left: 0;
      right: 0;
      background: rgba(255, 255, 255, 0.95);
      backdrop-filter: blur(10px);
      padding: 1rem;
      transform: translateY(-100%);
      transition: transform 0.3s ease;
      border-top: 1px solid rgba(0, 0, 0, 0.1);
    }
    
    body.dark .main-nav {
      background: rgba(15, 15, 35, 0.95);
      border-color: rgba(255, 255, 255, 0.1);
    }
    
    .main-nav.active {
      transform: translateY(0);
    }
    
    .main-nav ul {
      flex-direction: column;
      gap: 0.5rem;
    }
    
    .main-nav a {
      padding: 0.75rem 1rem;
      border-radius: 8px;
    }
  }
`;

// Inject mobile menu CSS
const style = document.createElement('style');
style.textContent = mobileMenuCSS;
document.head.appendChild(style);

// Performance optimization: Debounce scroll events
function debounce(func, wait) {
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

// Apply debouncing to scroll events
const debouncedScrollHandler = debounce(() => {
  // Re-run scroll-based functions
  initCounters();
}, 100);

window.addEventListener('scroll', debouncedScrollHandler);

// Add loading animation for images
document.addEventListener('DOMContentLoaded', () => {
  const images = document.querySelectorAll('img');
  images.forEach(img => {
    img.addEventListener('load', () => {
      img.style.opacity = '1';
    });
    img.style.opacity = '0';
    img.style.transition = 'opacity 0.3s ease';
  });
});

// Add keyboard navigation for accessibility
document.addEventListener('keydown', (e) => {
  // Escape key closes mobile menu and chat
  if (e.key === 'Escape') {
    const nav = document.querySelector('.main-nav');
    const chatWindow = document.getElementById('livechat-window');
    
    if (nav && nav.classList.contains('active')) {
      nav.classList.remove('active');
      document.querySelector('.mobile-menu-toggle').innerHTML = '<i class="fas fa-bars"></i>';
    }
    
    if (chatWindow && chatWindow.classList.contains('open')) {
      chatWindow.classList.remove('open');
    }
  }
});

// Add focus management for accessibility
document.addEventListener('DOMContentLoaded', () => {
  const focusableElements = document.querySelectorAll(
    'a, button, input, textarea, select, [tabindex]:not([tabindex="-1"])'
  );
  
  // Skip to main content for screen readers
  const skipLink = document.createElement('a');
  skipLink.href = '#main-content';
  skipLink.textContent = 'Skip to main content';
  skipLink.style.cssText = `
    position: absolute;
    top: -40px;
    left: 6px;
    background: #2563eb;
    color: white;
    padding: 8px;
    text-decoration: none;
    border-radius: 4px;
    z-index: 10001;
  `;
  skipLink.addEventListener('focus', () => {
    skipLink.style.top = '6px';
  });
  skipLink.addEventListener('blur', () => {
    skipLink.style.top = '-40px';
  });
  
  document.body.insertBefore(skipLink, document.body.firstChild);
});

// Add main content landmark
const mainContent = document.querySelector('.hero');
if (mainContent) {
  mainContent.id = 'main-content';
  mainContent.setAttribute('role', 'main');
} 