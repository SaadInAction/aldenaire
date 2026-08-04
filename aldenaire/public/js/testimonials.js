// Testimonials Page Functionality
document.addEventListener('DOMContentLoaded', function() {
  // Initialize testimonials carousel
  initTestimonialCarousel();
  
  // Initialize testimonial form
  initTestimonialForm();
  
  // Initialize animated counters
  initAnimatedCounters();
});

// Testimonial Carousel Functionality
function initTestimonialCarousel() {
  const testimonialCards = document.querySelectorAll('.testimonial-card');
  const dots = document.querySelectorAll('.dot');
  const prevBtn = document.querySelector('.prev-btn');
  const nextBtn = document.querySelector('.next-btn');
  
  let currentIndex = 0;
  const totalTestimonials = testimonialCards.length;
  
  // Show initial testimonial
  showTestimonial(currentIndex);
  
  // Navigation button event listeners
  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      currentIndex = (currentIndex - 1 + totalTestimonials) % totalTestimonials;
      showTestimonial(currentIndex);
    });
  }
  
  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      currentIndex = (currentIndex + 1) % totalTestimonials;
      showTestimonial(currentIndex);
    });
  }
  
  // Dot navigation
  dots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
      currentIndex = index;
      showTestimonial(currentIndex);
    });
  });
  
  // Auto-advance carousel
  setInterval(() => {
    currentIndex = (currentIndex + 1) % totalTestimonials;
    showTestimonial(currentIndex);
  }, 5000);
  
  function showTestimonial(index) {
    // Hide all testimonials
    testimonialCards.forEach(card => {
      card.style.display = 'none';
      card.style.opacity = '0';
      card.style.transform = 'translateX(50px)';
    });
    
    // Remove active class from all dots
    dots.forEach(dot => dot.classList.remove('active'));
    
    // Show current testimonial with animation
    testimonialCards[index].style.display = 'block';
    setTimeout(() => {
      testimonialCards[index].style.opacity = '1';
      testimonialCards[index].style.transform = 'translateX(0)';
    }, 100);
    
    // Activate current dot
    if (dots[index]) {
      dots[index].classList.add('active');
    }
  }
}

// Testimonial Form Functionality
function initTestimonialForm() {
  const form = document.getElementById('testimonial-form');
  
  if (form) {
    form.addEventListener('submit', handleTestimonialSubmit);
    
    // Rating input functionality
    const ratingInputs = document.querySelectorAll('.rating-input input[type="radio"]');
    const ratingLabels = document.querySelectorAll('.rating-input label');
    
    ratingLabels.forEach((label, index) => {
      label.addEventListener('click', () => {
        // Remove all active classes
        ratingLabels.forEach(l => l.classList.remove('active'));
        
        // Add active class to clicked and previous labels
        for (let i = 0; i <= index; i++) {
          ratingLabels[i].classList.add('active');
        }
      });
    });
  }
}

// Handle testimonial form submission
function handleTestimonialSubmit(e) {
  e.preventDefault();
  
  const formData = new FormData(e.target);
  const testimonialData = {
    name: formData.get('name'),
    company: formData.get('company'),
    position: formData.get('position'),
    service: formData.get('service'),
    rating: formData.get('rating'),
    testimonial: formData.get('testimonial'),
    email: formData.get('email'),
    consent: formData.get('consent')
  };
  
  // Validate form data
  if (!validateTestimonialForm(testimonialData)) {
    return;
  }
  
  // Show loading state
  const submitBtn = e.target.querySelector('.submit-btn');
  const originalText = submitBtn.innerHTML;
  submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Submitting...';
  submitBtn.disabled = true;
  
  // Simulate form submission (replace with actual API call)
  setTimeout(() => {
    // Show success message
    showSuccessMessage(e.target);
    
    // Reset form
    e.target.reset();
    
    // Reset rating display
    const ratingLabels = document.querySelectorAll('.rating-input label');
    ratingLabels.forEach(label => label.classList.remove('active'));
    
    // Reset button
    submitBtn.innerHTML = originalText;
    submitBtn.disabled = false;
    
    // Store testimonial in localStorage for demo purposes
    storeTestimonial(testimonialData);
    
  }, 2000);
}

// Validate testimonial form
function validateTestimonialForm(data) {
  const errors = [];
  
  if (!data.name || data.name.trim().length < 2) {
    errors.push('Please enter a valid name (minimum 2 characters)');
  }
  
  if (!data.service) {
    errors.push('Please select a service');
  }
  
  if (!data.rating) {
    errors.push('Please provide a rating');
  }
  
  if (!data.testimonial || data.testimonial.trim().length < 20) {
    errors.push('Please provide a testimonial (minimum 20 characters)');
  }
  
  if (!data.email || !isValidEmail(data.email)) {
    errors.push('Please enter a valid email address');
  }
  
  if (!data.consent) {
    errors.push('Please consent to having your testimonial published');
  }
  
  if (errors.length > 0) {
    showErrorMessage(errors.join('<br>'));
    return false;
  }
  
  return true;
}

// Validate email format
function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

// Show success message
function showSuccessMessage(form) {
  // Remove existing messages
  const existingMessage = form.querySelector('.success-message');
  if (existingMessage) {
    existingMessage.remove();
  }
  
  const successMessage = document.createElement('div');
  successMessage.className = 'success-message';
  successMessage.innerHTML = `
    <i class="fas fa-check-circle"></i>
    Thank you! Your testimonial has been submitted successfully. We'll review it and publish it soon.
  `;
  
  form.insertBefore(successMessage, form.firstChild);
  
  // Remove success message after 5 seconds
  setTimeout(() => {
    successMessage.remove();
  }, 5000);
}

// Show error message
function showErrorMessage(message) {
  // Create error message element
  const errorMessage = document.createElement('div');
  errorMessage.className = 'error-message';
  errorMessage.style.cssText = `
    background: #EF4444;
    color: white;
    padding: 1rem;
    border-radius: 12px;
    margin-bottom: 2rem;
    display: flex;
    align-items: center;
    gap: 0.5rem;
    animation: fadeInUp 0.6s ease forwards;
  `;
  errorMessage.innerHTML = `
    <i class="fas fa-exclamation-circle"></i>
    ${message}
  `;
  
  // Insert error message at the top of the form
  const form = document.getElementById('testimonial-form');
  form.insertBefore(errorMessage, form.firstChild);
  
  // Remove error message after 5 seconds
  setTimeout(() => {
    errorMessage.remove();
  }, 5000);
}

// Store testimonial in localStorage (for demo purposes)
function storeTestimonial(data) {
  const testimonials = JSON.parse(localStorage.getItem('userTestimonials') || '[]');
  testimonials.push({
    ...data,
    id: Date.now(),
    date: new Date().toISOString(),
    status: 'pending'
  });
  localStorage.setItem('userTestimonials', JSON.stringify(testimonials));
}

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

// Add hover effects to testimonial cards
document.querySelectorAll('.testimonial-card').forEach(card => {
  card.addEventListener('mouseenter', function() {
    this.style.transform = 'translateY(-10px) scale(1.02)';
  });
  
  card.addEventListener('mouseleave', function() {
    this.style.transform = 'translateY(0) scale(1)';
  });
});

// Add loading animation to form inputs
document.querySelectorAll('.form-group input, .form-group select, .form-group textarea').forEach(input => {
  input.addEventListener('focus', function() {
    this.parentElement.style.transform = 'scale(1.02)';
  });
  
  input.addEventListener('blur', function() {
    this.parentElement.style.transform = 'scale(1)';
  });
});

// Add CSS for additional animations
const additionalStyles = `
  .testimonial-card {
    transition: all 0.3s ease;
  }
  
  .form-group {
    transition: transform 0.3s ease;
  }
  
  .error-message {
    background: #EF4444;
    color: white;
    padding: 1rem;
    border-radius: 12px;
    margin-bottom: 2rem;
    display: flex;
    align-items: center;
    gap: 0.5rem;
    animation: fadeInUp 0.6s ease forwards;
  }
  
  .rating-input label.active {
    color: #FFD700;
  }
`;

// Inject additional styles
const styleSheet = document.createElement('style');
styleSheet.textContent = additionalStyles;
document.head.appendChild(styleSheet); 