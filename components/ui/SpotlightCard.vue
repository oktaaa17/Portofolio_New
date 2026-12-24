<script setup lang="ts">
interface Props {
  as?: 'div' | 'article' | 'li' | 'section' | 'a';
  interactive?: boolean;
  paddingClass?: string;
}

const props = withDefaults(defineProps<Props>(), {
  as: 'article',
  interactive: true,
  paddingClass: '',
});

const cardRef = ref<HTMLElement | null>(null);
const isHovered = ref(false);
const localX = ref(-250);
const localY = ref(-250);
let rafId: number | null = null;
let cachedRect: DOMRect | null = null;
let finePointer = false;
let reducedMotion = false;

const checkCapabilities = () => {
  if (!import.meta.client) return false;
  finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  return finePointer && !reducedMotion;
};

const handlePointerEnter = () => {
  if (!props.interactive || !cardRef.value) return;
  if (!checkCapabilities()) return;
  cachedRect = cardRef.value.getBoundingClientRect();
  isHovered.value = true;
};

const handlePointerMove = (event: PointerEvent) => {
  if (!props.interactive || !isHovered.value || !cardRef.value) return;
  const rect = cachedRect ?? cardRef.value.getBoundingClientRect();
  const nextX = event.clientX - rect.left;
  const nextY = event.clientY - rect.top;

  if (rafId !== null) return;
  rafId = requestAnimationFrame(() => {
    localX.value = nextX;
    localY.value = nextY;
    rafId = null;
  });
};

const handlePointerLeave = () => {
  isHovered.value = false;
  cachedRect = null;
  localX.value = -250;
  localY.value = -250;
};

const cardStyle = computed(() =>
  isHovered.value
    ? { '--card-x': `${localX.value}px`, '--card-y': `${localY.value}px` }
    : undefined
);

onBeforeUnmount(() => {
  if (rafId !== null) cancelAnimationFrame(rafId);
});
</script>

<template>
  <component
    :is="as"
    ref="cardRef"
    class="spotlight-card group overflow-hidden rounded-xl backdrop-blur-sm"
    :class="[interactive ? 'hover:border-slate-300/90 dark:hover:border-white/20' : '']"
    :style="cardStyle"
    @pointerenter="handlePointerEnter"
    @pointermove="handlePointerMove"
    @pointerleave="handlePointerLeave"
  >
    <!-- Reactive 1px cursor border highlight -->
    <div
      v-if="interactive"
      aria-hidden="true"
      class="spotlight-border-glow pointer-events-none absolute inset-0 z-20 rounded-xl opacity-0 transition-opacity duration-300 group-hover:opacity-100 motion-reduce:hidden"
    />
    <!-- Soft inner cursor radial sheen -->
    <div
      v-if="interactive"
      aria-hidden="true"
      class="spotlight-surface-glow pointer-events-none absolute inset-0 z-0 rounded-xl opacity-0 transition-opacity duration-300 group-hover:opacity-100 motion-reduce:hidden"
    />
    <div class="relative z-10 h-full" :class="paddingClass">
      <slot />
    </div>
  </component>
</template>
