<script setup lang="ts">
const nuxtApp = useNuxtApp();
const isPulsing = ref(false);
let resetTimer: ReturnType<typeof setTimeout> | null = null;

const triggerPulse = () => {
  isPulsing.value = false;
  if (resetTimer) clearTimeout(resetTimer);
  // Force reflow-free animation restart on next frame
  requestAnimationFrame(() => {
    isPulsing.value = true;
    resetTimer = setTimeout(() => {
      isPulsing.value = false;
    }, 1350);
  });
};

// Expose global composable event so inner tab switches can also pulse subtly
const pulseCounter = useState<number>('bg-pulse-trigger', () => 0);

watch(pulseCounter, (val, oldVal) => {
  if (val !== oldVal && import.meta.client) {
    triggerPulse();
  }
});

let stopStart: (() => void) | undefined;

onMounted(() => {
  stopStart = nuxtApp.hook('page:start', () => {
    triggerPulse();
  });
});

onBeforeUnmount(() => {
  stopStart?.();
  if (resetTimer) clearTimeout(resetTimer);
});
</script>

<template>
  <div
    aria-hidden="true"
    class="bg-transition-pulse pointer-events-none fixed inset-0 z-[1] motion-reduce:hidden"
    :class="isPulsing ? 'is-pulsing' : ''"
  />
</template>
