<script setup>
import { computed, onMounted, onUnmounted, ref, watch } from 'vue'
import { useData, useRoute, withBase } from 'vitepress'

const { page, frontmatter } = useData()
const route = useRoute()
const currentPage = computed(() => page.value.relativePath)
const menuOpen = ref(false)
const menuButton = ref(null)
const navigation = ref(null)
let mobileLayout

const links = [
  { label: 'Главная', href: '/', page: 'index.md' },
  { label: 'О проекте', href: '/#project' },
  { label: 'Технологии', href: '/technologies', page: 'technologies.md' },
]
const technologies = [
  { label: 'Modbus', href: '/technologies#modbus' },
  { label: 'MQTT', href: '/technologies#mqtt' },
  { label: 'Zigbee', href: '/zigbee', page: 'zigbee.md' },
]
const outline = computed(() => frontmatter.value.outline ?? page.value.headers ?? [])

function closeMenu() {
  menuOpen.value = false
}

function onKeydown(event) {
  if (event.key === 'Escape' && menuOpen.value) {
    closeMenu()
    menuButton.value?.focus()
  }
}

function onOutsideClick(event) {
  if (menuOpen.value && !navigation.value?.contains(event.target) && !menuButton.value?.contains(event.target)) {
    closeMenu()
  }
}

watch(() => route.path, closeMenu)
onMounted(() => {
  mobileLayout = window.matchMedia('(max-width: 700px)')
  mobileLayout.addEventListener('change', closeMenu)
  document.addEventListener('keydown', onKeydown)
  document.addEventListener('click', onOutsideClick)
})
onUnmounted(() => {
  mobileLayout?.removeEventListener('change', closeMenu)
  document.removeEventListener('keydown', onKeydown)
  document.removeEventListener('click', onOutsideClick)
})
</script>

<template>
  <div class="nav-ready">
    <a class="skip" href="#main">К содержанию</a>
    <header class="bar">
      <div class="bar-inner">
        <a class="brand" :href="withBase('/')">
          <img class="mark" :src="withBase('/nexus.svg')" alt="" width="34" height="34">NEXUS
        </a>
        <a class="repo-link" href="https://github.com/K3nshI87/nexus_wiki"
          aria-label="Репозиторий K3nshI87/nexus_wiki на GitHub">
          <img :src="withBase('/github.svg')" alt="" width="20" height="20">
          <span>K3nshI87/nexus_wiki</span>
        </a>
        <button ref="menuButton" class="nav-toggle" type="button" aria-label="Меню"
          aria-controls="wiki-nav" :aria-expanded="menuOpen" @click="menuOpen = !menuOpen">
          <span class="nav-toggle-icon" aria-hidden="true"></span>
        </button>
      </div>
    </header>
    <div class="shell">
      <nav id="wiki-nav" ref="navigation" class="side" :class="{ 'is-open': menuOpen }" aria-label="Навигация по вики">
        <span class="meta">Навигация</span>
        <a v-for="link in links" :key="link.href" :href="withBase(link.href)"
          :class="{ current: currentPage === link.page }" :aria-current="currentPage === link.page ? 'page' : undefined"
          @click="closeMenu">{{ link.label }}</a>
        <div class="subnav">
          <a v-for="link in technologies" :key="link.href" :href="withBase(link.href)"
            :class="{ current: currentPage === link.page }" :aria-current="currentPage === link.page ? 'page' : undefined"
            @click="closeMenu">{{ link.label }}</a>
        </div>
      </nav>
      <main id="main" tabindex="-1">
        <article v-if="page.isNotFound" class="guide">
          <h1>Страница не найдена</h1>
          <p><a :href="withBase('/')">Вернуться на главную</a></p>
        </article>
        <Content v-else :class="frontmatter.article ? 'guide' : undefined" />
        <footer>NEXUS · Вики проекта</footer>
      </main>
      <nav v-if="outline.length" class="toc" aria-label="Содержание страницы">
        <span class="meta">{{ frontmatter.article ? 'В статье' : 'На странице' }}</span>
        <a v-for="heading in outline" :key="heading.slug" :href="'#' + heading.slug">{{ heading.title }}</a>
      </nav>
    </div>
  </div>
</template>
