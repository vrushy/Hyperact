import { useEffect } from 'react';

export default function useScrollAnimation() {
  useEffect(() => {
    const activeElements = new Set();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('active');
            activeElements.add(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px',
      }
    );

    const elements = document.querySelectorAll('.reveal-fade-up');
    elements.forEach((el) => observer.observe(el));

    // Monitor elements to ensure React re-renders don't strip the 'active' class
    const mutationObserver = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        if (mutation.type === 'attributes' && mutation.attributeName === 'class') {
          const target = mutation.target;
          if (activeElements.has(target) && !target.classList.contains('active')) {
            target.classList.add('active');
          }
        }
      });
    });

    elements.forEach((el) => {
      mutationObserver.observe(el, { attributes: true, attributeFilter: ['class'] });
    });

    return () => {
      elements.forEach((el) => observer.unobserve(el));
      mutationObserver.disconnect();
    };
  }, []);
}
