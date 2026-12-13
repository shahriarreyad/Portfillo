// thesis.js
document.addEventListener("DOMContentLoaded", () => {
  const boxes = document.querySelectorAll('.feature-card, .thesis-gallery img');

  const observerOptions = {
    threshold: 0.2
  };

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.style.opacity = 1;
          entry.target.style.transform = 'translateY(0)';
        }, index * 100); // 100ms stagger
        observer.unobserve(entry.target); // animate once
      }
    });
  }, observerOptions);

  boxes.forEach(box => {
    box.style.opacity = 0;
    box.style.transform = 'translateY(40px)';
    box.style.transition = 'all 0.5s ease-out';
    observer.observe(box);
  });
});
