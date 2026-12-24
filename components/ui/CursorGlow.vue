<script setup lang="ts">
const { isEnabled, isVisible, isPressed, x, y, trailX, trailY } = useCursorSpotlight();

const trailingAuraStyle = computed(() => {
  const scale = isPressed.value ? 1.18 : 1;
  return {
    transform: `translate3d(${trailX.value - 320}px, ${trailY.value - 320}px, 0) scale(${scale})`,
    opacity: isEnabled.value && isVisible.value ? '1' : '0',
  };
});

const innerGlowStyle = computed(() => {
  const scale = isPressed.value ? 0.85 : 1;
  return {
    transform: `translate3d(${x.value - 120}px, ${y.value - 120}px, 0) scale(${scale})`,
    opacity: isEnabled.value && isVisible.value ? '1' : '0',
  };
});
</script>

<template>
  <div
    aria-hidden="true"
    class="pointer-events-none fixed inset-0 z-0 overflow-hidden motion-reduce:hidden"
  >
    <!-- Smooth inertia-trailing background shadow/aura -->
    <div
      class="cursor-aura-outer will-change-transform transition-opacity duration-500"
      :style="trailingAuraStyle"
    />
    <!-- Focused inner glow tracking the cursor tip -->
    <div
      class="cursor-aura-inner will-change-transform transition-opacity duration-300"
      :style="innerGlowStyle"
    />
  </div>
</template>
