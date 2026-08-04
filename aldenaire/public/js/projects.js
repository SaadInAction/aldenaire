// Projects Page Functionality
document.addEventListener('DOMContentLoaded', function() {
  // Initialize animated counters
  initAnimatedCounters();
  
  // Initialize scroll animations
  initScrollAnimations();
  
  // Initialize project interactions
  initProjectInteractions();
  
  // Initialize smooth scrolling
  initSmoothScrolling();
});

// Animated counters for stats section
function initAnimatedCounters() {
  const counters = document.querySelectorAll('.stat-number');
  
  const observerOptions = {
    threshold: 0.5,
    rootMargin: '0px 0px -100px 0px'
  };
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const counter = entry.target;
        const target = parseFloat(counter.getAttribute('data-target'));
        const duration = 2000; // 2 seconds
        const increment = target / (duration / 16); // 60fps
        let current = 0;
        
        const updateCounter = () => {
          current += increment;
          if (current < target) {
            counter.textContent = target.toString().includes('.') ? 
              current.toFixed(1) : Math.floor(current);
            requestAnimationFrame(updateCounter);
          } else {
            counter.textContent = target.toString().includes('.') ? 
              target.toFixed(1) : Math.floor(target);
          }
        };
        
        updateCounter();
        observer.unobserve(counter);
      }
    });
  }, observerOptions);
  
  counters.forEach(counter => {
    observer.observe(counter);
  });
}

// Scroll animations for project elements
function initScrollAnimations() {
  const animatedElements = document.querySelectorAll('.project-card, .detail-card, .process-step, .tech-category');
  
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, observerOptions);
  
  animatedElements.forEach(element => {
    element.style.opacity = '0';
    element.style.transform = 'translateY(30px)';
    element.style.transition = 'all 0.6s ease';
    observer.observe(element);
  });
}

// Project card interactions
function initProjectInteractions() {
  const projectCards = document.querySelectorAll('.project-card');
  
  projectCards.forEach(card => {
    // Add hover effects
    card.addEventListener('mouseenter', function() {
      this.style.transform = 'translateY(-15px) scale(1.02)';
      this.style.boxShadow = '0 25px 70px rgba(0, 61, 143, 0.2)';
    });
    
    card.addEventListener('mouseleave', function() {
      this.style.transform = 'translateY(0) scale(1)';
      this.style.boxShadow = '0 12px 40px rgba(0, 61, 143, 0.1)';
    });
    
    // Add click effects
    card.addEventListener('click', function() {
      this.style.transform = 'scale(0.98)';
      setTimeout(() => {
        this.style.transform = 'scale(1)';
      }, 150);
    });
  });
  
  // Technology item interactions
  const techItems = document.querySelectorAll('.tech-item');
  
  techItems.forEach(item => {
    item.addEventListener('mouseenter', function() {
      this.style.transform = 'scale(1.1) translateY(-2px)';
    });
    
    item.addEventListener('mouseleave', function() {
      this.style.transform = 'scale(1) translateY(0)';
    });
  });
  
  // Process step interactions
  const processSteps = document.querySelectorAll('.process-step');
  
  processSteps.forEach(step => {
    step.addEventListener('mouseenter', function() {
      this.style.transform = 'translateY(-8px) scale(1.02)';
    });
    
    step.addEventListener('mouseleave', function() {
      this.style.transform = 'translateY(0) scale(1)';
    });
  });
}

// Smooth scrolling for anchor links
function initSmoothScrolling() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        const headerHeight = document.querySelector('.site-header').offsetHeight;
        const targetPosition = target.offsetTop - headerHeight - 20;
        
        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });
}

// Mockup device animations
function initMockupAnimations() {
  const mockupDevices = document.querySelectorAll('.mockup-device');
  
  mockupDevices.forEach(device => {
    // Add floating animation
    device.style.animation = 'float 3s ease-in-out infinite';
    
    // Add glow effect on hover
    device.addEventListener('mouseenter', function() {
      this.style.boxShadow = '0 12px 35px rgba(0, 61, 143, 0.4)';
    });
    
    device.addEventListener('mouseleave', function() {
      this.style.boxShadow = '0 8px 25px rgba(0, 0, 0, 0.3)';
    });
  });
}

// Initialize mockup animations
initMockupAnimations();

// Add CSS for additional animations
const additionalStyles = `
  @keyframes float {
    0%, 100% {
      transform: translateY(0px);
    }
    50% {
      transform: translateY(-10px);
    }
  }
  
  .project-card {
    transition: all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94);
  }
  
  .tech-item {
    transition: all 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94);
  }
  
  .process-step {
    transition: all 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94);
  }
  
  .mockup-device {
    transition: all 0.3s ease;
  }
  
  .project-badge {
    animation: pulse 2s infinite;
  }
  
  @keyframes pulse {
    0% {
      box-shadow: 0 0 0 0 rgba(0, 61, 143, 0.7);
    }
    70% {
      box-shadow: 0 0 0 10px rgba(0, 61, 143, 0);
    }
    100% {
      box-shadow: 0 0 0 0 rgba(0, 61, 143, 0);
    }
  }
  
  .metric-number {
    animation: countUp 2s ease-out;
  }
  
  @keyframes countUp {
    from {
      opacity: 0;
      transform: translateY(20px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
  
  .project-title {
    background: linear-gradient(135deg, var(--primary-blue), var(--secondary-blue));
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }
  
  .tech-tag {
    position: relative;
    overflow: hidden;
  }
  
  .tech-tag::before {
    content: '';
    position: absolute;
    top: 0;
    left: -100%;
    width: 100%;
    height: 100%;
    background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent);
    transition: left 0.5s;
  }
  
  .tech-tag:hover::before {
    left: 100%;
  }
`;

// Inject additional styles
const styleSheet = document.createElement('style');
styleSheet.textContent = additionalStyles;
document.head.appendChild(styleSheet);

// Parallax effect for hero section
function initParallaxEffect() {
  const heroSection = document.querySelector('.projects-hero');
  const floatingCards = document.querySelectorAll('.floating-card');
  
  window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const rate = scrolled * -0.5;
    
    floatingCards.forEach((card, index) => {
      const speed = 0.5 + (index * 0.1);
      card.style.transform = `translateY(${rate * speed}px)`;
    });
  });
}

// Initialize parallax effect
initParallaxEffect();

// Add loading animation for project images
function initImageLoading() {
  const projectImages = document.querySelectorAll('.project-image');
  
  projectImages.forEach(image => {
    image.style.opacity = '0';
    image.style.transform = 'scale(0.9)';
    
    setTimeout(() => {
      image.style.transition = 'all 0.8s ease';
      image.style.opacity = '1';
      image.style.transform = 'scale(1)';
    }, 300);
  });
}

// Initialize image loading
initImageLoading();

// Add typing effect for project titles
function initTypingEffect() {
  const projectTitles = document.querySelectorAll('.project-title');
  
  projectTitles.forEach(title => {
    const text = title.textContent;
    title.textContent = '';
    title.style.borderRight = '2px solid var(--primary-blue)';
    
    let i = 0;
    const typeWriter = () => {
      if (i < text.length) {
        title.textContent += text.charAt(i);
        i++;
        setTimeout(typeWriter, 100);
      } else {
        title.style.borderRight = 'none';
      }
    };
    
    // Start typing effect when element is in view
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          typeWriter();
          observer.unobserve(entry.target);
        }
      });
    });
    
    observer.observe(title);
  });
}

// Initialize typing effect
initTypingEffect();

// Add particle effect to hero section
function initParticleEffect() {
  const heroSection = document.querySelector('.projects-hero');
  const particlesContainer = document.querySelector('.hero-particles');
  
  if (particlesContainer) {
    for (let i = 0; i < 50; i++) {
      const particle = document.createElement('div');
      particle.className = 'particle';
      particle.style.cssText = `
        position: absolute;
        width: 2px;
        height: 2px;
        background: rgba(255, 255, 255, 0.5);
        border-radius: 50%;
        animation: float-particle ${3 + Math.random() * 4}s infinite linear;
        left: ${Math.random() * 100}%;
        top: ${Math.random() * 100}%;
      `;
      particlesContainer.appendChild(particle);
    }
  }
}

// Initialize particle effect
initParticleEffect();

// Add CSS for particle animation
const particleStyles = `
  @keyframes float-particle {
    0% {
      transform: translateY(100vh) rotate(0deg);
      opacity: 0;
    }
    10% {
      opacity: 1;
    }
    90% {
      opacity: 1;
    }
    100% {
      transform: translateY(-100px) rotate(360deg);
      opacity: 0;
    }
  }
`;

// Inject particle styles
const particleStyleSheet = document.createElement('style');
particleStyleSheet.textContent = particleStyles;
document.head.appendChild(particleStyleSheet); 