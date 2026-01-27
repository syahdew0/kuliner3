<template>
  <header class="bg-white/90 backdrop-blur border-b border-slate-200 sticky top-0 z-50">
    <nav class="section-container flex items-center justify-between py-4">
      <RouterLink to="/" class="flex items-center gap-3">
        <img v-if="logo" :src="logo" alt="Logo" class="h-10 w-auto" />
        <span class="text-lg font-bold text-slate-900">{{ siteTitle }}</span>
      </RouterLink>

      <button class="md:hidden text-slate-700" @click="toggleMenu" aria-label="Toggle navigation">
        <i class="fa-solid" :class="isOpen ? 'fa-xmark' : 'fa-bars'"></i>
      </button>

      <ul class="hidden md:flex items-center gap-6 text-sm font-semibold text-slate-700">
        <li v-for="item in topMenus" :key="item.id">
          <a :href="item.path" :target="item.target" class="hover:text-primary transition">
            {{ item.title }}
          </a>
        </li>
      </ul>

      <div class="hidden md:flex items-center gap-3">
        <RouterLink class="btn-secondary" to="/listing">Outlet</RouterLink>
        <RouterLink class="btn-primary" to="/contact">Reservasi</RouterLink>
      </div>
    </nav>

    <div v-if="isOpen" class="md:hidden border-t border-slate-200 bg-white">
      <div class="px-6 py-4 flex flex-col gap-3">
        <a v-for="item in topMenus" :key="item.id" :href="item.path" :target="item.target" class="text-slate-700 font-semibold">
          {{ item.title }}
        </a>
        <div class="flex gap-2 pt-2">
          <RouterLink class="btn-secondary" to="/listing">Menu</RouterLink>
          <RouterLink class="btn-primary" to="/contact">Reservasi</RouterLink>
        </div>
      </div>
    </div>
  </header>
</template>

<script setup>
import { ref, computed, inject, onMounted } from 'vue';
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
});
</script>
