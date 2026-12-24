export function useCursorSpotlight() {
  const isEnabled = ref(false);
  const isVisible = ref(false);
  const isPressed = ref(false);
  const x = ref(-600);
  const y = ref(-600);
  const trailX = ref(-600);
  const trailY = ref(-600);

  let targetX = -600;
  let targetY = -600;
  let rafId: number | null = null;
  let mediaFine: MediaQueryList | null = null;
  let mediaReduced: MediaQueryList | null = null;

  const LERP = 0.12;

  const step = () => {
    const dx = targetX - trailX.value;
    const dy = targetY - trailY.value;

    x.value = targetX;
    y.value = targetY;

    if (Math.abs(dx) < 0.4 && Math.abs(dy) < 0.4) {
      trailX.value = targetX;
      trailY.value = targetY;
      rafId = null;
      return;
    }

    trailX.value += dx * LERP;
    trailY.value += dy * LERP;
    rafId = requestAnimationFrame(step);
  };

  const ensureLoop = () => {
    if (rafId === null && isEnabled.value) {
      rafId = requestAnimationFrame(step);
    }
  };

  const updateCapability = () => {
    if (!import.meta.client) {
      isEnabled.value = false;
      return;
    }
    const fine = mediaFine?.matches ?? false;
    const reduced = mediaReduced?.matches ?? false;
    isEnabled.value = fine && !reduced;
    if (!isEnabled.value) {
      isVisible.value = false;
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    }
  };

  const handlePointerMove = (event: PointerEvent) => {
    if (!isEnabled.value) return;
    targetX = event.clientX;
    targetY = event.clientY;
    if (!isVisible.value) {
      // Snap on initial entry so orb doesn't fly from off-screen corner
      x.value = targetX;
      y.value = targetY;
      trailX.value = targetX;
      trailY.value = targetY;
      isVisible.value = true;
    }
    ensureLoop();
  };

  const handlePointerDown = () => {
    if (isEnabled.value) isPressed.value = true;
  };

  const handlePointerUp = () => {
    isPressed.value = false;
  };

  const handlePointerLeave = () => {
    isVisible.value = false;
    isPressed.value = false;
  };

  onMounted(() => {
    if (!import.meta.client) return;
    mediaFine = window.matchMedia('(hover: hover) and (pointer: fine)');
    mediaReduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    updateCapability();

    mediaFine.addEventListener?.('change', updateCapability);
    mediaReduced.addEventListener?.('change', updateCapability);
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerdown', handlePointerDown, { passive: true });
    window.addEventListener('pointerup', handlePointerUp, { passive: true });
    document.addEventListener('pointerleave', handlePointerLeave, { passive: true });
  });

  onBeforeUnmount(() => {
    if (rafId !== null) cancelAnimationFrame(rafId);
    mediaFine?.removeEventListener?.('change', updateCapability);
    mediaReduced?.removeEventListener?.('change', updateCapability);
    if (import.meta.client) {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('pointerup', handlePointerUp);
      document.removeEventListener('pointerleave', handlePointerLeave);
    }
  });

  return {
    isEnabled: readonly(isEnabled),
    isVisible: readonly(isVisible),
    isPressed: readonly(isPressed),
    x: readonly(x),
    y: readonly(y),
    trailX: readonly(trailX),
    trailY: readonly(trailY),
  };
}
