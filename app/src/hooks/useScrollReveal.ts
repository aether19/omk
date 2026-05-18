import { useEffect } from 'react';

export function useScrollReveal(threshold = 0.12) {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const children = entry.target.querySelectorAll('[data-reveal]');
            children.forEach((el, i) => {
              (el as HTMLElement).style.transitionDelay = `${i * 80}ms`;
              el.classList.add('revealed');
            });
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold }
    );

    const sections = document.querySelectorAll('[data-scroll-reveal]');
    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);
}
