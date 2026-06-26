document.addEventListener('DOMContentLoaded', () => {
  const navToggle = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.nav-links');
  const backToTop = document.querySelector('.back-to-top');
  const form = document.querySelector('.contact-form');
  const page = document.body.dataset.page;

  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    navLinks.querySelectorAll('a').forEach((link) => {
      if (link.dataset.page === page) {
        link.classList.add('active');
      }
    });
  }

  const handleSmoothScroll = () => {
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener('click', (event) => {
        const targetId = anchor.getAttribute('href');
        if (!targetId || targetId === '#') return;
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
          event.preventDefault();
          targetElement.scrollIntoView({ behavior: 'smooth' });
        }
      });
    });
  };

  handleSmoothScroll();

  const toggleBackToTop = () => {
    if (window.scrollY > 500) {
      backToTop?.classList.add('show');
    } else {
      backToTop?.classList.remove('show');
    }
  };

  window.addEventListener('scroll', toggleBackToTop);
  toggleBackToTop();

  backToTop?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  if (form) {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const inputs = {
        name: form.querySelector('#name'),
        email: form.querySelector('#email'),
        subject: form.querySelector('#subject'),
        message: form.querySelector('#message')
      };

      const status = form.querySelector('.form-status');
      let valid = true;
      let message = '';

      Object.entries(inputs).forEach(([key, field]) => {
        if (!field) return;
        const value = field.value.trim();
        if (!value) {
          valid = false;
          message = 'Please fill out all fields.';
        } else if (key === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
          valid = false;
          message = 'Please enter a valid email address.';
        }
      });

      if (valid) {
        message = 'Thank you! Your message has been sent successfully.';
        status.classList.remove('error');
        status.classList.add('success');
      } else {
        status.classList.remove('success');
        status.classList.add('error');
      }

      status.textContent = message;
      form.reset();
    });
  }
});
