<script setup lang="ts">
const email = 'mailto:dimas.ooktavian.17@gmail.com';
const urlLight = '/v1681651613/portofolio/contactLight.svg';
const urlDark = '/v1681651613/portofolio/contactDark.svg';
</script>

<template>
  <section aria-labelledby="contact-heading" class="pt-20">
    <UiSpotlightCard as="div" padding-class="p-6 sm:p-10">
      <div class="flex flex-col-reverse items-center justify-between gap-8 md:flex-row">
        <div class="flex max-w-lg flex-col items-start gap-4 text-left">
          <h2
            id="contact-heading"
            class="text-3xl font-bold tracking-tight sm:text-4xl"
          >
            <span class="brand-gradient-text">Say hi!</span>
          </h2>
          <p class="text-base leading-relaxed text-slate-600 dark:text-slate-300">
            Ingin bekerja sama dalam Front-end Development atau ada peluang
            kolaborasi menarik? Jangan ragu untuk menghubungi saya melalui surel.
          </p>
          <div class="flex flex-wrap items-center gap-3 pt-1">
            <a :href="email" class="btn-primary px-5 py-2.5">
              <Icon name="mdi:gmail" class="h-4 w-4" aria-hidden="true" />
              <span>Send Email</span>
            </a>
            <a
              href="https://www.linkedin.com/in/dimas-oktavian/"
              target="_blank"
              rel="noopener noreferrer"
              class="btn-secondary px-5 py-2.5"
            >
              <Icon name="mdi:linkedin" class="h-4 w-4" aria-hidden="true" />
              <span>LinkedIn</span>
            </a>
          </div>
        </div>

        <div class="w-48 shrink-0 sm:w-56 md:w-64">
          <NuxtImg
            provider="cloudinary"
            :src="urlLight"
            alt="Contact illustration"
            width="256"
            height="200"
            loading="lazy"
            decoding="async"
            class="block h-auto w-full dark:hidden"
          />
          <NuxtImg
            provider="cloudinary"
            :src="urlDark"
            alt="Contact illustration"
            width="256"
            height="200"
            loading="lazy"
            decoding="async"
            class="hidden h-auto w-full dark:block"
          />
        </div>
      </div>
    </UiSpotlightCard>
  </section>
</template>
