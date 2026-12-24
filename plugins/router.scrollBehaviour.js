const NAV_HEIGHT = 80; // px offset for fixed header

export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.$router.options.scrollBehavior = async (to, from, savedPosition) => {
    if (savedPosition && !to.hash) {
      return savedPosition;
    }

    const findEl = async (hash, attempt = 0) => {
      const target = document.querySelector(hash);
      if (target) return target;
      if (attempt > 0) return null;
      await new Promise((resolve) => setTimeout(resolve, 250));
      return findEl(hash, 1);
    };

    if (to.hash && to.hash !== '#') {
      const el = await findEl(to.hash);
      if (el) {
        const offset = el.getBoundingClientRect().top + window.scrollY - NAV_HEIGHT;
        return window.scrollTo({ top: Math.max(0, offset), behavior: 'smooth' });
      }
    }

    // Preserve scroll position when only query params change on the same path
    if (to.path === from.path) {
      return false;
    }

    return { left: 0, top: 0, behavior: 'smooth' };
  };
});
