<script setup lang="ts">
interface FaqItem {
  question: string;
  answer: string;
  link?: string;
  linkLabel?: string;
}

const faqs: FaqItem[] = [
  {
    question: 'Siapa Dimas Oktavian?',
    answer:
      'Dimas Oktavian adalah lulusan SMK Kawung 1 Surabaya jurusan Rekayasa Perangkat Lunak (2023) yang kini menempuh pendidikan Sistem Informasi di Universitas Terbuka, dengan fokus kuat di bidang Front-end Development.',
  },
  {
    question: 'Sejak kapan menggeluti Front-end Development?',
    answer:
      'Mulai mengenal Front-end Development sejak kelas 10, dan mulai menekuni secara serius sejak Oktober 2021 hingga sekarang.',
  },
  {
    question: 'Di mana domisili saat ini?',
    answer:
      'Berdomisili di Surabaya, Indonesia — dan terbuka untuk peluang remote maupun relokasi sesuai kebutuhan tim.',
  },
  {
    question: 'Bagaimana proses belajarnya?',
    answer:
      'Mengombinasikan pendidikan formal dengan belajar otodidak melalui dokumentasi resmi, YouTube, artikel teknis, forum komunitas, dan praktik langsung membangun project nyata.',
  },
  {
    question: 'Apa saja skill yang dikuasai?',
    answer:
      'Berfokus pada ekosistem Front-end modern seperti HTML5, CSS3, Tailwind CSS, JavaScript, TypeScript, Vue 3, dan Nuxt 3. Lihat daftar lengkapnya di halaman',
    link: '/stack',
    linkLabel: 'Tech Stack',
  },
  {
    question: 'Mengapa bekerja sama dengan Dimas Oktavian?',
    answer:
      'Memiliki portofolio project nyata, terbiasa belajar mandiri dan beradaptasi cepat dengan teknologi baru, serta peduli pada performa dan pengalaman pengguna.',
  },
];
</script>

<template>
  <section aria-labelledby="faq-heading" class="space-y-4">
    <h2
      id="faq-heading"
      class="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400"
    >
      FAQ
    </h2>

    <div class="space-y-3">
      <details
        v-for="(item, index) in faqs"
        :key="item.question"
        :open="index === 0"
        class="group surface-panel overflow-hidden transition-colors"
      >
        <summary
          class="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-left text-sm font-semibold text-slate-900 sm:text-base dark:text-white"
        >
          <span>{{ item.question }}</span>
          <Icon
            name="mdi:chevron-down"
            class="h-5 w-5 shrink-0 text-slate-400 transition-transform duration-200 group-open:rotate-180"
            aria-hidden="true"
          />
        </summary>
        <div class="border-t border-slate-200/70 px-5 py-4 text-sm leading-relaxed text-slate-600 dark:border-white/[0.06] dark:text-slate-300">
          <p>
            {{ item.answer }}
            <NuxtLink
              v-if="item.link"
              :to="item.link"
              class="font-semibold text-indigo-600 hover:underline dark:text-violet-400"
            >
              {{ item.linkLabel }}
            </NuxtLink>
          </p>
        </div>
      </details>
    </div>
  </section>
</template>
