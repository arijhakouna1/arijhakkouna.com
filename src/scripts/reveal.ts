// Adds "is-revealed" to [data-reveal] elements when they enter the viewport (CSS does the rest).
// With reduced motion the CSS ignores it, so this is harmless.
const targets = document.querySelectorAll<HTMLElement>('[data-reveal]');

if (!('IntersectionObserver' in window)) {
  targets.forEach((el) => el.classList.add('is-revealed'));
} else {
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('is-revealed');
        observer.unobserve(entry.target);
      }
    },
    { threshold: 0.4 },
  );
  targets.forEach((el) => observer.observe(el));
}
