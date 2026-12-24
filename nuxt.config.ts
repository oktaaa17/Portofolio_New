// https://nuxt.com/docs/api/configuration/nuxt-config

export default defineNuxtConfig({
  site: {
    url: process.env.NUXT_PUBLIC_SITE_URL || undefined,
    name: 'realdms — Front-end Developer & Web Designer',
    description: 'Portfolio Dimas Oktavian (realdms): Front-end Development, Vue/Nuxt engineering, UI/UX design, and case studies.',
    defaultLocale: 'id',
  },
  icon: {
    mode: 'css',
    cssLayer: 'base',
    serverBundle: {
      collections: [
        'codicon',
        'logos',
        'material-symbols',
        'mdi',
        'simple-icons',
        'skill-icons',
        'teenyicons',
      ],
    },
    clientBundle: {
      scan: true,
      sizeLimitKb: 256,
    },
  },
  devtools: { enabled: true },
  postcss: {
    plugins: {
      tailwindcss: {},
      autoprefixer: {},
    },
  },
  app: {
    head: {
      htmlAttrs: { lang: 'id' },
      meta: [
        { name: 'theme-color', content: '#fafafa', media: '(prefers-color-scheme: light)' },
        { name: 'theme-color', content: '#090b11', media: '(prefers-color-scheme: dark)' },
      ],
    },
    pageTransition: {
      name: 'page',
      mode: 'out-in',
    },
  },
  runtimeConfig: {
    public: {
      cloudinaryCloudName: process.env.CLOUDINARY_CLOUD_NAME || 'duvpel2np',
    },
  },
  modules: [
    '@nuxt/image',
    '@nuxtjs/color-mode',
    '@nuxt/icon',
    '@vueuse/nuxt',
    '@nuxt/content',
    '@nuxtjs/seo',
    '@nuxtjs/cloudinary',
  ],
  colorMode: {
    classSuffix: '',
    preference: 'system',
    fallback: 'dark',
  },
  css: ['~/assets/css/tailwind.css'],
  image: {
    cloudinary: {
      baseURL: 'https://res.cloudinary.com/duvpel2np/image/upload/',
    },
    presets: {
      projectCard: {
        modifiers: {
          format: 'webp',
          quality: 80,
          fit: 'fill',
        },
      },
      projectHero: {
        modifiers: {
          format: 'webp',
          quality: 82,
        },
      },
    },
  },
  ssr: true,
  experimental: {
    payloadExtraction: false,
    appManifest: false,
  },
  router: {
    options: {
      strict: false,
    },
  },
  nitro: {
    compressPublicAssets: true,
    routeRules: {
      '/_nuxt/**': {
        headers: {
          'cache-control': 'public, max-age=31536000, immutable',
        },
      },
    },
  },
  sourcemap: false,
  content: {
    highlight: {
      theme: 'github-dark',
      preload: ['diff', 'json', 'js', 'ts', 'css', 'shell', 'html', 'md', 'yaml'],
    },
    markdown: {
      rehypePlugins: [
        [
          'rehype-external-links',
          {
            target: '_blank',
            rel: 'noopener noreferrer',
          },
        ],
      ],
    },
  },
});
