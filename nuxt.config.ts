// nuxt.config.ts
export default defineNuxtConfig({
  devtools: { enabled: false },
  modules: [
    '@pinia/nuxt',
    '@nuxtjs/tailwindcss',
    'shadcn-nuxt',
  ],
  shadcn: {
    prefix: 'Ui',
    componentDir: './components/ui',
  },
  runtimeConfig: {
    dbHost: process.env.DATABASE_HOST || '127.0.0.1',
    dbPort: process.env.DATABASE_PORT || '3306',
    dbUser: process.env.DATABASE_USER || 'reepot_user',
    dbPassword: process.env.DATABASE_PASSWORD || '',
    dbName: process.env.DATABASE_NAME || 'reepot2026',
    jwtSecret: process.env.JWT_SECRET || 'dev-secret-change-in-prod',
    public: {},
  },
  app: {
    head: {
      link: [
        {
          rel: 'stylesheet',
          href: 'https://cdn.jsdelivr.net/gh/orioncactus/pretendard/dist/web/static/pretendard.css',
        },
      ],
    },
  },
  typescript: { strict: true },
})
