// Small interactive behaviors: welcome page, mobile nav toggle, smooth scroll, contact form handling

document.addEventListener('DOMContentLoaded', function(){
  // Welcome page handler
  const welcomeOverlay = document.getElementById('welcome-overlay');
  const welcomeBtn = document.getElementById('welcome-btn');
  
  if(welcomeBtn && welcomeOverlay){
    welcomeBtn.addEventListener('click', function(){
      welcomeOverlay.classList.add('hide');
      setTimeout(() => {
        welcomeOverlay.style.display = 'none';
      }, 600);
    });
    
    // Also allow click anywhere on the overlay to enter
    welcomeOverlay.addEventListener('click', function(e){
      if(e.target === welcomeOverlay){
        welcomeOverlay.classList.add('hide');
        setTimeout(() => {
          welcomeOverlay.style.display = 'none';
        }, 600);
      }
    });
    
    // Allow keyboard Enter to proceed
    document.addEventListener('keydown', function(e){
      if(e.key === 'Enter' && welcomeOverlay.style.display !== 'none'){
        welcomeOverlay.classList.add('hide');
        setTimeout(() => {
          welcomeOverlay.style.display = 'none';
        }, 600);
      }
    });
  }

  // Year in footer
  const yearEl = document.getElementById('year');
  if(yearEl) yearEl.textContent = new Date().getFullYear();

  // Mobile nav toggle with body scroll lock
  const navToggle = document.querySelector('.nav-toggle');
  const primaryNav = document.getElementById('primary-nav');
  if(navToggle && primaryNav){
    navToggle.addEventListener('click', function(){
      const expanded = this.getAttribute('aria-expanded') === 'true';
      this.setAttribute('aria-expanded', String(!expanded));
      primaryNav.classList.toggle('open');
      // Prevent body scroll when nav is open on mobile
      document.body.style.overflow = !expanded ? 'hidden' : 'auto';
    });
    // Close nav when a link is clicked
    primaryNav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        primaryNav.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = 'auto';
      });
    });
  }

  // Smooth scrolling for internal links
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      if(href.length > 1){
        const target = document.querySelector(href);
        if(target){
          e.preventDefault();
          target.scrollIntoView({behavior:'smooth',block:'start'});
        }
      }
    });
  });

  // Contact form basic handler (no network request)
  const form = document.getElementById('contact-form');
  const status = document.getElementById('form-status');
  if(form && status){
    form.addEventListener('submit', function(e){
      e.preventDefault();
      const formData = new FormData(form);
      const name = formData.get('name')?.toString().trim();
      const email = formData.get('email')?.toString().trim();
      const message = formData.get('message')?.toString().trim();
      if(!name || !email || !message){
        status.textContent = 'Please fill out all fields.';
        status.style.color = '#ff6b6b';
        return;
      }
      // Simulate send
      status.textContent = 'Sending…';
      status.style.color = 'var(--muted)';
      setTimeout(() => {
        status.textContent = 'Thank you — your message has been received.';
        status.style.color = '#68e27b';
        form.reset();
        // Clear message after 3 seconds
        setTimeout(() => {
          status.textContent = '';
          status.style.color = 'var(--muted)';
        }, 3000);
      }, 700);
    });
  }
});