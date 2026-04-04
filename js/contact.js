// contact.js
document.addEventListener("DOMContentLoaded", () => {
  const cards = document.querySelectorAll('.contact-card');

  const observerOptions = {
    threshold: 0.2
  };

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.style.opacity = 1;
          entry.target.style.transform = 'translateY(0)';
        }, index * 80); // 80ms stagger, faster than thesis
        observer.unobserve(entry.target); // animate once
      }
    });
  }, observerOptions);

  cards.forEach(card => {
    card.style.opacity = 0;
    card.style.transform = 'translateY(40px)';
    card.style.transition = 'all 0.4s ease-out';
    observer.observe(card);
  });
});
