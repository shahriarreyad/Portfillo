document.addEventListener("DOMContentLoaded", () => {

  /* ===== Scroll Reveal Animation ===== */
  const scrollElements = document.querySelectorAll(".scroll-reveal");

  const elementInView = (el, offset = 0) => {
    const elementTop = el.getBoundingClientRect().top;
    return (
      elementTop <= (window.innerHeight || document.documentElement.clientHeight) - offset
    );
  };

  const displayScrollElement = (el) => {
    el.style.opacity = 1;
    el.style.transform = "translateY(0)";
  };

  const hideScrollElement = (el) => {
    el.style.opacity = 0;
    el.style.transform = "translateY(40px)";
  };

  const handleScrollAnimation = () => {
    scrollElements.forEach((el) => {
      if (elementInView(el, 100)) {
        displayScrollElement(el);
      } else {
        hideScrollElement(el);
      }
    });
  };

  window.addEventListener("scroll", handleScrollAnimation);
  handleScrollAnimation(); // trigger on page load

  /* ===== Lightbox ===== */
  const lightbox = document.getElementById("lightbox");
  const lightboxImage = document.querySelector(".lightbox-img");
  const lightboxClose = document.querySelector(".lightbox .close");
  const galleryImages = document.querySelectorAll(".gallery img");

  galleryImages.forEach(img => {
    img.addEventListener("click", () => {
      lightbox.style.display = "flex";
      lightboxImage.src = img.src;
      lightboxImage.alt = img.alt;
    });
  });

  lightboxClose.addEventListener("click", () => {
    lightbox.style.display = "none";
  });

  // close lightbox on clicking outside the image
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) {
      lightbox.style.display = "none";
    }
  });

});
