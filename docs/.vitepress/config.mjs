import { defineConfig } from 'vitepress'

export default defineConfig({
  lang: 'ru',
  title: 'NEXUS',
  description: 'База знаний об умном доме на Home Assistant.',
  titleTemplate: ':title · NEXUS',
  base: '/nexus_wiki/',
  cleanUrls: false,
  head: [['link', { rel: 'icon', type: 'image/svg+xml', href: '/nexus_wiki/nexus.svg' }]],
  markdown: { headers: { level: [2] } },
})
