<template>
  <div class="ambient-bg relative min-h-screen w-full overflow-x-clip">
    <!-- Subtle slowly drifting aurora mesh (GPU-composited) -->
    <div aria-hidden="true" class="ambient-drift-layer pointer-events-none fixed inset-0 z-0 motion-reduce:hidden" />

    <!-- Atmospheric 1.2s background blink/pulse on route & tab transitions -->
    <UiBgTransitionPulse />

    <!-- Smooth inertia-following cursor shadow/aura -->
    <UiCursorGlow />

    <!-- Global Cmd+K / Ctrl+K Command Palette -->
    <UiCommandPalette />

    <a
      href="#main-content"
      class="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[1000] focus:rounded-lg focus:bg-slate-900 focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white dark:focus:bg-white dark:focus:text-slate-950"
    >
      Skip to main content
    </a>

    <div class="relative z-10 flex min-h-screen flex-col">
      <Navbar />
      <main id="main-content" class="flex-1">
        <slot />
      </main>
      <Footerr />
    </div>
  </div>
</template>
