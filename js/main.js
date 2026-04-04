document.addEventListener("DOMContentLoaded", () => {
  // Select all elements with 'about-text' or 'scroll-reveal' class
  const revealElements = document.querySelectorAll('.about-text, .scroll-reveal');

  const revealOnScroll = () => {
    const triggerBottom = window.innerHeight * 0.8; // 80% of viewport height

    revealElements.forEach(el => {
      const elTop = el.getBoundingClientRect().top;

      if (elTop < triggerBottom) {
        el.style.opacity = 1;
        el.style.transform = 'translateY(0)';
        el.style.transition = 'opacity 0.8s ease-out, transform 0.8s ease-out';
      }
    });
  };

  // Run on scroll
  window.addEventListener('scroll', revealOnScroll);

  // Initial check in case elements are already in view
  revealOnScroll();
});
