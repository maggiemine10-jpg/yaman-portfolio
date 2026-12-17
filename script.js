const revealTargets = document.querySelectorAll(".project-card, .section-head, .about-copy, .contact-section");
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("revealed");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

revealTargets.forEach((el) => {
  el.classList.add("reveal-ready");
  observer.observe(el);
});

const style = document.createElement("style");
style.textContent = `
  .reveal-ready { opacity: 0; transform: translateY(22px); transition: opacity .65s ease, transform .65s ease; }
  .reveal-ready.revealed { opacity: 1; transform: translateY(0); }
  @media (prefers-reduced-motion: reduce) {
    .reveal-ready { opacity: 1; transform: none; transition: none; }
    html { scroll-behavior: auto; }
  }
`;
document.head.appendChild(style);
