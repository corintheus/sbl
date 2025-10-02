document.addEventListener("DOMContentLoaded", () => {
  const box = document.querySelector('.reveal-box');

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        box.classList.add('revealed');
        observer.unobserve(box); // only animate once
      }
    });
  }, {
    threshold: 0.2
  });

  observer.observe(box);
});