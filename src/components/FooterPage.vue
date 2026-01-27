<template>
  <footer class="bg-slate-900 text-slate-100 mt-auto">
    <div class="section-container grid gap-10 md:grid-cols-3">
      <div>
        <div class="flex items-center gap-3">
          <img v-if="logo" :src="logo" alt="Logo" class="h-10 w-auto" />
          <span class="text-lg font-bold">{{ siteTitle }}</span>
        </div>
        <p class="mt-4 text-sm text-slate-300">
          {{ description }}
        </p>
      </div>

      <div>
        <h4 class="text-sm uppercase tracking-widest text-slate-400">Menu</h4>
        <ul class="mt-4 space-y-2 text-sm">
          <li v-for="item in menus" :key="item.id">
            <a :href="item.path" :target="item.target" class="hover:text-secondary transition">
              {{ item.title }}
            </a>
          </li>
        </ul>
      </div>

      <div>
        <h4 class="text-sm uppercase tracking-widest text-slate-400">Kontak</h4>
        <div class="mt-4 space-y-2 text-sm text-slate-300">
          <p><i class="fa-solid fa-location-dot mr-2"></i>{{ address }}</p>
          <p><i class="fa-solid fa-envelope mr-2"></i>{{ email }}</p>
          <p><i class="fa-solid fa-phone mr-2"></i>{{ phone }}</p>
        </div>
      </div>
    </div>
    <div class="border-t border-slate-700 text-center text-xs text-slate-400 py-4">
      © {{ new Date().getFullYear() }} {{ siteTitle }}. All rights reserved.
    </div>
  </footer>
</template>

<script setup>
import { ref, computed, inject, onMounted } from 'vue';
import axios from 'axios';
import API_ENDPOINTS, { API_URL } from '@/config/api';

/* global defineProps */
const props = defineProps({
  settings: { type: Object, default: () => ({}) },
  menuItems: { type: Array, default: () => [] },
});

const siteInfo = inject('siteInfo', {});
const menus = ref([]);
const logo = ref('');

const siteTitle = computed(() => props.settings?.site_title || siteInfo?.site_title || 'Coffee Shop');
const description = computed(() => props.settings?.site_description || siteInfo?.site_description || 'Coffee shop dengan biji terbaik dan suasana hangat.');
const address = computed(() => props.settings?.address || siteInfo?.address || 'Jakarta, Indonesia');
const email = computed(() => props.settings?.email || siteInfo?.email || 'info@example.com');
const phone = computed(() => props.settings?.phone || siteInfo?.phone || '+62 812-0000-0000');

const joinUrl = (base, path) => {
  if (!base || !path) return path || '';
  if (/^https?:\/\//i.test(path)) return path;
  return `${base.replace(/\/$/, '')}/${String(path).replace(/^\//, '')}`;
};

const defaultMenuItems = [
  { id: 1, title: 'Home', path: '#home', target: '_self' },
  { id: 2, title: 'Menu', path: '#properties', target: '_self' },
  { id: 3, title: 'Contact', path: '#contact', target: '_self' },
];

const fetchFooterMenu = async () => {
  try {
    const response = await axios.get(API_ENDPOINTS.FOOTER_MENU);
    const items = response?.data?.data || response?.data || [];
    menus.value = items.length
      ? items.map((item) => ({
          id: item.id,
          title: item.title || item.label || item.name,
          path: item.path || item.url || item.link || '/',
          target: item.target || '_self',
        }))
      : defaultMenuItems;
  } catch (error) {
    console.warn('Failed to fetch footer menu', error);
    menus.value = defaultMenuItems;
  }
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

onMounted(() => {
  menus.value = props.menuItems?.length ? props.menuItems : defaultMenuItems;
  fetchFooterMenu();
  fetchLogo();
});
</script>
