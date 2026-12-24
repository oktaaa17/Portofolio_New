<script setup lang="ts">
import { useClipboard } from '@vueuse/core';

const props = withDefaults(
  defineProps<{
    code?: string;
    language?: string | null;
    filename?: string | null;
    highlights?: Array<number>;
  }>(),
  { code: '', language: null, filename: null }
);

const { copy, copied } = useClipboard({ source: () => props.code });

const languageMap: Record<string, string> = {
  js: 'JavaScript',
  javascript: 'JavaScript',
  ts: 'TypeScript',
  typescript: 'TypeScript',
  vue: 'Vue',
  html: 'HTML',
  css: 'CSS',
  json: 'JSON',
  bash: 'Bash',
  sh: 'Shell',
  shell: 'Shell',
  java: 'Java',
  python: 'Python',
  py: 'Python',
  md: 'Markdown',
  yaml: 'YAML',
};

const displayLabel = computed(() => {
  if (props.filename) return props.filename;
  if (!props.language) return null;
  return languageMap[props.language.toLowerCase()] ?? props.language.toUpperCase();
});
</script>

<template>
  <div class="group relative my-5 overflow-hidden rounded-xl border border-slate-200/80 bg-[#0d1117] dark:border-white/10">
    <div
      v-if="displayLabel || code"
      class="flex items-center justify-between border-b border-white/10 bg-white/[0.03] px-4 py-2"
    >
      <span class="font-mono text-xs font-medium text-slate-400">
        {{ displayLabel || 'code' }}
      </span>
      <button
        v-if="code"
        type="button"
        :aria-label="copied ? 'Code copied' : 'Copy code to clipboard'"
        class="inline-flex items-center gap-1.5 rounded-md border border-white/10 bg-white/5 px-2 py-1 text-xs font-medium text-slate-300 transition-colors hover:bg-white/10 hover:text-white"
        @click="copy(code)"
      >
        <Icon
          :name="copied ? 'mdi:check' : 'mdi:content-copy'"
          class="h-3.5 w-3.5"
          aria-hidden="true"
        />
        <span>{{ copied ? 'Copied' : 'Copy' }}</span>
      </button>
    </div>

    <div class="overflow-x-auto text-sm leading-relaxed">
      <slot />
    </div>
  </div>
</template>
