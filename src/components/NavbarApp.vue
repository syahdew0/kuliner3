<template>
  <header class="sticky top-0 z-50 transition-all duration-300"
    :class="scrolled ? 'bg-light/95 backdrop-blur-md shadow-lg border-b border-coffee-light/30' : 'bg-light/90 backdrop-blur-sm border-b border-transparent'">
    <nav class="section-container flex items-center justify-between py-5">
      <RouterLink to="/" class="flex items-center gap-3 group">
        <div v-if="logo" class="relative">
          <img :src="logo" alt="Logo" class="h-12 w-auto transition-transform group-hover:scale-105" />
        </div>
        <span class="text-xl font-bold bg-gradient-to-r from-primary to-coffee-dark bg-clip-text text-transparent">
          {{ siteTitle }}
        </span>
      </RouterLink>

      <button
        class="md:hidden text-primary hover:text-coffee-dark transition-colors p-2 rounded-lg hover:bg-secondary/50"
        @click="toggleMenu" aria-label="Toggle navigation">
        <i class="fa-solid text-xl" :class="isOpen ? 'fa-xmark' : 'fa-bars'"></i>
      </button>

      <ul class="hidden md:flex items-center gap-8 text-sm font-semibold">
        <li v-for="item in topMenus" :key="item.id">
          <a :href="item.path" :target="item.target"
            class="relative text-coffee-dark hover:text-primary transition-colors py-2 group">
            {{ item.title }}
            <span class="absolute bottom-0 left-0 w-0 h-0.5 bg-primary transition-all group-hover:w-full"></span>
          </a>
        </li>
      </ul>

      <div class="hidden md:flex items-center gap-3">
        <RouterLink
          class="px-5 py-2.5 rounded-full border-2 border-primary text-primary font-semibold hover:bg-primary hover:text-light transition-all duration-300 hover:shadow-lg hover:shadow-primary/30"
          to="/listing">
          Outlet
        </RouterLink>
        <RouterLink
          class="px-5 py-2.5 rounded-full bg-gradient-to-r from-primary to-coffee-dark text-light font-semibold hover:shadow-xl hover:shadow-primary/40 transition-all duration-300 hover:scale-105"
          to="/contact">
          Reservasi
        </RouterLink>
      </div>
    </nav>

    <transition enter-active-class="transition ease-out duration-200" enter-from-class="opacity-0 -translate-y-1"
      enter-to-class="opacity-100 translate-y-0" leave-active-class="transition ease-in duration-150"
      leave-from-class="opacity-100 translate-y-0" leave-to-class="opacity-0 -translate-y-1">
      <div v-if="isOpen" class="md:hidden border-t border-coffee-light/30 bg-secondary/50 backdrop-blur-md">
        <div class="px-6 py-4 flex flex-col gap-3">
          <a v-for="item in topMenus" :key="item.id" :href="item.path" :target="item.target"
            class="text-coffee-dark font-semibold py-2 px-4 rounded-lg hover:bg-light/70 transition-colors"
            @click="isOpen = false">
            {{ item.title }}
          </a>
          <div class="flex gap-2 pt-2">
            <RouterLink
              class="flex-1 px-4 py-2.5 rounded-lg border-2 border-primary text-primary font-semibold text-center hover:bg-primary hover:text-light transition-all"
              to="/listing">
              Outlet
            </RouterLink>
            <RouterLink
              class="flex-1 px-4 py-2.5 rounded-lg bg-gradient-to-r from-primary to-coffee-dark text-light font-semibold text-center hover:shadow-lg transition-all"
              to="/contact">
              Reservasi
            </RouterLink>
          </div>
        </div>
      </div>
    </transition>
  </header>
</template>

<script setup>
import { ref, computed, inject, onMounted, onUnmounted } from 'vue';
import { RouterLink } from 'vue-router';
import axios from 'axios';
import API_ENDPOINTS, { API_URL } from '@/config/api';

/* global defineProps */
const props = defineProps({
  settings: { type: Object, default: () => ({}) },
  menuItems: { type: Array, default: () => [] },
});

const siteInfo = inject('siteInfo', {});
const logo = ref('');
const menus = ref([]);
const isOpen = ref(false);
const scrolled = ref(false);

const siteTitle = computed(() => props.settings?.site_title || siteInfo?.site_title || 'Coffee Shop');
const topMenus = computed(() => menus.value.filter((item) => !item.parent_id));

const joinUrl = (base, path) => {
  if (!base || !path) return path || '';
  if (/^https?:\/\//i.test(path)) return path;
  return `${base.replace(/\/$/, '')}/${String(path).replace(/^\//, '')}`;
};

const defaultMenuItems = [
  { id: 1, title: 'Home', path: '#home', target: '_self', parent_id: null },
  { id: 2, title: 'About', path: '#about', target: '_self', parent_id: null },
  { id: 3, title: 'Menu', path: '#properties', target: '_self', parent_id: null },
  { id: 4, title: 'Contact', path: '#contact', target: '_self', parent_id: null },
];

const handleScroll = () => {
  scrolled.value = window.scrollY > 20;
};

const fetchLogo = async () => {
  try {
    const res = await axios.get(API_ENDPOINTS.settingLogo);
    const raw = res?.data?.data || res?.data || {};
    const candidate = raw.logo || raw.icon || raw.value;
    if (candidate) {
      logo.value = /^https?:\/\//i.test(candidate) ? candidate : joinUrl(API_URL, candidate);
    }
  } catch (error) {
    logo.value = props.settings?.logo || siteInfo?.logo || '';
  }
};

const fetchMenu = async () => {
  try {
    const menuGroup = window.MENU_GROUP_SLUG || 'main';
    const response = await axios.get(API_ENDPOINTS.menuListByGroup(menuGroup));
    const items = response?.data?.data || response?.data || [];

    if (items.length > 0) {
      menus.value = items.map((item) => ({
        id: item.id,
        title: item.title || item.label || item.name,
        path: item.path || item.url || item.link || '/',
        target: item.target || '_self',
        parent_id: item.parent_id || null,
      }));
    } else {
      menus.value = defaultMenuItems;
    }
  } catch (error) {
    console.warn('Failed to fetch menu, using defaults', error);
    menus.value = defaultMenuItems;
  }
};

const toggleMenu = () => {
  isOpen.value = !isOpen.value;
};

onMounted(() => {
  menus.value = props.menuItems?.length ? props.menuItems : defaultMenuItems;
  fetchMenu();
  fetchLogo();
  window.addEventListener('scroll', handleScroll);
});

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll);
});
</script>
