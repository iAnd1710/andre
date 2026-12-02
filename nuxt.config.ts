// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: false },
  modules: ['@nuxtjs/tailwindcss'],
  css: ['~/assets/css/main.css'],
  nitro: {
    preset: 'static',
  },
  app: {
    head: {
      htmlAttrs: {
        lang: 'pt-BR',
        'data-theme': 'apptime',
      },
      title: 'André · Plataformas de IA com a sua marca',
      meta: [
        { charset: 'UTF-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1.0' },
        {
          name: 'description',
          content:
            'Plataformas de IA com a sua marca para agências, criadores de conteúdo e negócios. Conheça meu trabalho na Apptime e os produtos que estou construindo.',
        },
        {
          name: 'keywords',
          content:
            'André, Engenharia Mecatrônica, Data Analytics, plataformas de IA, Apptime',
        },
        { property: 'og:title', content: 'André · Plataformas de IA com a sua marca' },
        {
          property: 'og:description',
          content:
            'Plataformas de IA com a sua marca para agências, criadores de conteúdo e negócios. Conheça meu trabalho na Apptime e os produtos que estou construindo.',
        },
        { property: 'og:type', content: 'website' },
        { property: 'og:url', content: 'https://andre.appti.me/' },
        { property: 'og:image', content: 'https://andre.appti.me/images/og-pessoal-v5.jpg' },
        { property: 'og:image:width', content: '1200' },
        { property: 'og:image:height', content: '630' },
        {
          property: 'og:image:alt',
          content: 'André, com o título Ideias em movimento, com propósito e os projetos Apptime, Cathedra, Kipflow e Foco Station.',
        },
        { name: 'twitter:card', content: 'summary_large_image' },
        { name: 'twitter:image', content: 'https://andre.appti.me/images/og-pessoal-v5.jpg' },
        { name: 'twitter:title', content: 'André · Plataformas de IA com a sua marca' },
        {
          name: 'twitter:description',
          content:
            'Plataformas de IA com a sua marca para agências, criadores de conteúdo e negócios. Conheça meu trabalho na Apptime e os produtos que estou construindo.',
        },
      ],
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        {
          rel: 'preconnect',
          href: 'https://fonts.gstatic.com',
          crossorigin: '',
        },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Archivo:wght@300;400;600;900&display=swap',
        },
        {
          rel: 'stylesheet',
          href: 'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css',
        },
      ],
      script: [
        {
          src: 'https://cdn.apptime.app/apptime.js',
        },
        // { src: 'https://www.googletagmanager.com/gtag/js?id=G-XXXXXX', async: true },
        // {
        //   innerHTML: `
        //     window.dataLayer = window.dataLayer || [];
        //     function gtag() { dataLayer.push(arguments); }
        //     gtag('js', new Date());
        //     gtag('config', 'G-XXXXXX');
        //   `,
        //   type: 'text/javascript'
        // }
      ],
    },
  },
});
