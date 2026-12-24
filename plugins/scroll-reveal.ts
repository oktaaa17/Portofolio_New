export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.vueApp.directive('reveal', {
    getSSRProps() {
      // Keep SSR HTML fully visible for crawlers and instant paint
      return {};
    },
    mounted(el: HTMLElement, binding) {
      if (!import.meta.client) return;

      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reducedMotion || !('IntersectionObserver' in window)) return;

      const rect = el.getBoundingClientRect();
      // Only animate elements that start below the initial viewport fold
      if (rect.top < window.innerHeight * 0.92) return;

      const delay = typeof binding.value === 'number' ? binding.value : 0;
      if (delay > 0) {
        el.style.setProperty('--reveal-delay', `${delay}ms`);
      }

      el.classList.add('scroll-reveal-pending');

      const observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              el.classList.remove('scroll-reveal-pending');
              el.classList.add('scroll-reveal-visible');
              observer.disconnect();
            }
          }
        },
        { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
      );

      observer.observe(el);
      (el as HTMLElement & { __revealObserver?: IntersectionObserver }).__revealObserver = observer;
    },
    beforeUnmount(el: HTMLElement) {
      const target = el as HTMLElement & { __revealObserver?: IntersectionObserver };
      target.__revealObserver?.disconnect();
    },
  });
});
