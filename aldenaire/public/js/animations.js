// Advanced Animations and Interactions for Aldenaire Solutions

class AnimationManager {
  constructor() {
    this.animatedElements = [];
    this.intersectionObserver = null;
    this.isInitialized = false;
    this.init();
  }

  init() {
    this.setupIntersectionObserver();
    this.setupScrollAnimations();
    this.setupHoverEffects();
    this.setupParallaxEffects();
    this.setupCounterAnimations();
    this.setupTypingAnimations();
    this.setupParticleEffects();
    this.setupFormAnimations();
    this.setupModalAnimations();
    this.setupNavigationAnimations();
    this.setupServiceCardAnimations();
    this.setupTestimonialAnimations();
    this.setupProgressBars();
    this.setupFloatingElements();
    this.isInitialized = true;
  }

  setupIntersectionObserver() {
    this.intersectionObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          this.animateElement(entry.target);
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    });
  }

  setupScrollAnimations() {
    const elements = document.querySelectorAll('.scroll-fade-in, .scroll-slide-in-left, .scroll-slide-in-right, .scroll-scale-in');
    elements.forEach(element => {
      this.intersectionObserver.observe(element);
    });
  }

  animateElement(element) {
    const animationType = element.dataset.animation || 'fade-in';
    
    switch (animationType) {
      case 'fade-in':
        element.classList.add('animate-fade-in-up');
        break;
      case 'slide-left':
        element.classList.add('animate-fade-in-left');
        break;
      case 'slide-right':
        element.classList.add('animate-fade-in-right');
        break;
      case 'scale-in':
        element.classList.add('animate-scale-in');
        break;
      case 'bounce-in':
        element.classList.add('animate-bounce-in');
        break;
      case 'rotate-in':
        element.classList.add('animate-rotate-in');
        break;
    }

    element.classList.add('visible');
  }

  setupHoverEffects() {
    // Add hover effects to cards and buttons
    const hoverElements = document.querySelectorAll('.service-card, .testimonial-card, .project-card, .cta');
    hoverElements.forEach(element => {
      element.classList.add('hover-lift');
    });

    // Add scale hover effects to icons
    const iconElements = document.querySelectorAll('.service-icon, .feature-icon, .tech-item');
    iconElements.forEach(element => {
      element.classList.add('hover-scale');
    });

    // Add glow effects to primary buttons
    const primaryButtons = document.querySelectorAll('.primary-cta, .submit-btn');
    primaryButtons.forEach(button => {
      button.classList.add('hover-glow');
    });
  }

  setupParallaxEffects() {
    const parallaxElements = document.querySelectorAll('.parallax-bg');
    
    window.addEventListener('scroll', () => {
      const scrolled = window.pageYOffset;
      parallaxElements.forEach(element => {
        const speed = element.dataset.speed || 0.5;
        const yPos = -(scrolled * speed);
        element.style.transform = `translateY(${yPos}px)`;
      });
    });
  }

  setupCounterAnimations() {
    const counters = document.querySelectorAll('.stat-number');
    
    const animateCounter = (counter) => {
      const target = parseInt(counter.dataset.target);
      const duration = 2000;
      const step = target / (duration / 16);
      let current = 0;

      const updateCounter = () => {
        current += step;
        if (current < target) {
          counter.textContent = Math.floor(current);
          requestAnimationFrame(updateCounter);
        } else {
          counter.textContent = target;
          counter.classList.add('animate');
        }
      };

      updateCounter();
    };

    const counterObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          counterObserver.unobserve(entry.target);
        }
      });
    });

    counters.forEach(counter => {
      counterObserver.observe(counter);
    });
  }

  setupTypingAnimations() {
    const typingElements = document.querySelectorAll('.typing-animation');
    
    typingElements.forEach(element => {
      const text = element.textContent;
      element.textContent = '';
      element.classList.add('animate-typing');
      
      let i = 0;
      const typeWriter = () => {
        if (i < text.length) {
          element.textContent += text.charAt(i);
          i++;
          setTimeout(typeWriter, 100);
        }
      };
      
      const typingObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            typeWriter();
            typingObserver.unobserve(entry.target);
          }
        });
      });
      
      typingObserver.observe(element);
    });
  }

  setupParticleEffects() {
    const particleContainers = document.querySelectorAll('.particles');
    
    particleContainers.forEach(container => {
      const particleCount = 50;
      
      for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 20 + 's';
        particle.style.animationDuration = (Math.random() * 10 + 10) + 's';
        container.appendChild(particle);
      }
    });
  }

  setupFormAnimations() {
    const formInputs = document.querySelectorAll('input, textarea, select');
    
    formInputs.forEach(input => {
      input.classList.add('form-input-animate');
      
      // Add focus animations
      input.addEventListener('focus', () => {
        input.parentElement.classList.add('focused');
      });
      
      input.addEventListener('blur', () => {
        if (!input.value) {
          input.parentElement.classList.remove('focused');
        }
      });
    });
  }

  setupModalAnimations() {
    const modals = document.querySelectorAll('.modal');
    
    modals.forEach(modal => {
      modal.addEventListener('show', () => {
        modal.classList.add('modal-animate');
      });
      
      modal.addEventListener('hide', () => {
        modal.classList.remove('modal-animate');
      });
    });
  }

  setupNavigationAnimations() {
    const navLinks = document.querySelectorAll('.main-nav a');
    
    navLinks.forEach(link => {
      link.classList.add('nav-link-animate');
    });
  }

  setupServiceCardAnimations() {
    const serviceCards = document.querySelectorAll('.service-card');
    
    serviceCards.forEach(card => {
      card.classList.add('service-card-animate');
      
      // Add staggered animation delay
      const index = Array.from(serviceCards).indexOf(card);
      card.style.animationDelay = `${index * 0.1}s`;
    });
  }

  setupTestimonialAnimations() {
    const testimonialSlides = document.querySelectorAll('.testimonial-slide');
    let currentSlide = 0;
    
    const showSlide = (index) => {
      testimonialSlides.forEach((slide, i) => {
        slide.classList.remove('active', 'prev', 'next');
        if (i === index) {
          slide.classList.add('active');
        } else if (i < index) {
          slide.classList.add('prev');
        } else {
          slide.classList.add('next');
        }
      });
    };
    
    // Auto-advance testimonials
    setInterval(() => {
      currentSlide = (currentSlide + 1) % testimonialSlides.length;
      showSlide(currentSlide);
    }, 5000);
  }

  setupProgressBars() {
    const progressBars = document.querySelectorAll('.progress-bar-animate');
    
    const progressObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const progressBar = entry.target;
          const width = progressBar.dataset.progress || '100';
          progressBar.style.setProperty('--progress-width', width + '%');
          progressBar.classList.add('animate');
        }
      });
    });
    
    progressBars.forEach(bar => {
      progressObserver.observe(bar);
    });
  }

  setupFloatingElements() {
    const floatingElements = document.querySelectorAll('.floating-element');
    
    floatingElements.forEach((element, index) => {
      element.style.animationDelay = `${index * 0.5}s`;
    });
  }

  // Utility methods
  addAnimationClass(element, className) {
    element.classList.add(className);
    setTimeout(() => {
      element.classList.remove(className);
    }, 1000);
  }

  smoothScrollTo(target) {
    const element = document.querySelector(target);
    if (element) {
      element.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  }

  // Performance optimization
  debounce(func, wait) {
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

  // Throttle for scroll events
  throttle(func, limit) {
    let inThrottle;
    return function() {
      const args = arguments;
      const context = this;
      if (!inThrottle) {
        func.apply(context, args);
        inThrottle = true;
        setTimeout(() => inThrottle = false, limit);
      }
    };
  }
}

// Enhanced cursor effects
class CursorEffects {
  constructor() {
    this.cursor = null;
    this.init();
  }

  init() {
    this.createCursor();
    this.bindEvents();
  }

  createCursor() {
    this.cursor = document.createElement('div');
    this.cursor.className = 'custom-cursor';
    this.cursor.innerHTML = '<div class="cursor-dot"></div><div class="cursor-ring"></div>';
    document.body.appendChild(this.cursor);
  }

  bindEvents() {
    document.addEventListener('mousemove', (e) => {
      this.cursor.style.left = e.clientX + 'px';
      this.cursor.style.top = e.clientY + 'px';
    });

    // Add hover effects for interactive elements
    const interactiveElements = document.querySelectorAll('a, button, .service-card, .testimonial-card');
    
    interactiveElements.forEach(element => {
      element.addEventListener('mouseenter', () => {
        this.cursor.classList.add('cursor-hover');
      });
      
      element.addEventListener('mouseleave', () => {
        this.cursor.classList.remove('cursor-hover');
      });
    });
  }
}

// Page transition effects
class PageTransitions {
  constructor() {
    this.init();
  }

  init() {
    this.createTransitionOverlay();
    this.bindEvents();
  }

  createTransitionOverlay() {
    const overlay = document.createElement('div');
    overlay.className = 'page-transition-overlay';
    document.body.appendChild(overlay);
  }

  bindEvents() {
    const links = document.querySelectorAll('a[href^="#"], a[href^="./"], a[href^="/"]');
    
    links.forEach(link => {
      link.addEventListener('click', (e) => {
        if (link.href && !link.href.includes('#')) {
          e.preventDefault();
          this.transitionToPage(link.href);
        }
      });
    });
  }

  transitionToPage(url) {
    const overlay = document.querySelector('.page-transition-overlay');
    overlay.classList.add('active');
    
    setTimeout(() => {
      window.location.href = url;
    }, 300);
  }
}

// Initialize animations when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  // Initialize animation manager
  window.animationManager = new AnimationManager();
  
  // Initialize cursor effects (optional)
  if (window.innerWidth > 768) {
    window.cursorEffects = new CursorEffects();
  }
  
  // Initialize page transitions
  window.pageTransitions = new PageTransitions();
  
  // Add loading animation
  const loader = document.querySelector('.loader');
  if (loader) {
    setTimeout(() => {
      loader.classList.add('loaded');
      setTimeout(() => {
        loader.style.display = 'none';
      }, 500);
    }, 1000);
  }
});

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { AnimationManager, CursorEffects, PageTransitions };
} 