// FAQ Toggle Functionality
document.addEventListener('DOMContentLoaded', function() {
  const faqItems = document.querySelectorAll('.faq-item');
  
  faqItems.forEach(item => {
      const question = item.querySelector('.faq-question');
      const answer = item.querySelector('.faq-answer');
      const toggle = item.querySelector('.faq-toggle');
      
      question.addEventListener('click', () => {
          const isActive = answer.classList.contains('active');
          
          // Close all other FAQ items
          faqItems.forEach(otherItem => {
              const otherAnswer = otherItem.querySelector('.faq-answer');
              const otherToggle = otherItem.querySelector('.faq-toggle');
              otherAnswer.classList.remove('active');
              otherToggle.textContent = '+';
          });
          
          // Toggle current item
          if (!isActive) {
              answer.classList.add('active');
              toggle.textContent = '−';
          }
      });
  });
  
  // Smooth scrolling for navigation links
  const navLinks = document.querySelectorAll('.nav-link');
  navLinks.forEach(link => {
      link.addEventListener('click', (e) => {
          e.preventDefault();
          const targetId = link.getAttribute('href');
          const targetSection = document.querySelector(targetId);
          
          if (targetSection) {
              targetSection.scrollIntoView({
                  behavior: 'smooth',
                  block: 'start'
              });
          }
      });
  });
  
  // CTA Button functionality
  const ctaButtons = document.querySelectorAll('.cta-button-primary, .cta-button-nav');
  ctaButtons.forEach(button => {
      button.addEventListener('click', () => {
          // In a real implementation, this would redirect to enrollment page
          alert('Enrollment functionality would be implemented here. This is a demo landing page.');
      });
  });
  
  // Preview button functionality
  const previewButton = document.querySelector('.cta-button-secondary');
  if (previewButton) {
      previewButton.addEventListener('click', () => {
          alert('Course preview video would open here. This is a demo landing page.');
      });
  }
});