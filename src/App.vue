<template>
  <div id="app" class="min-h-screen flex flex-col">
    <NavbarApp :settings="siteInfo" />
    <main class="flex-1">
      <router-view />
    </main>
    <FooterPage :settings="siteInfo" :page-data="footerPageData" />
  </div>
</template>

<script setup>
import { inject, ref, onMounted } from 'vue';
import axios from 'axios';
import { API_ENDPOINTS } from '@/config/api';
import NavbarApp from './components/NavbarApp.vue';
import FooterPage from './components/FooterPage.vue';

const siteInfo = inject('siteInfo', {});

const FOOTER_PAGE = 'Footer';
const FOOTER_STORAGE_KEY = `customPageData:${FOOTER_PAGE}`;
const footerPageData = ref({});

const cacheFooterData = (data) => {
  try {
    localStorage.setItem(FOOTER_STORAGE_KEY, JSON.stringify(data));
  } catch (error) {
    console.warn('Failed to cache footer data', error);
  }
};

const loadCachedFooterData = () => {
  try {
    const raw = localStorage.getItem(FOOTER_STORAGE_KEY);
    if (raw) {
      footerPageData.value = JSON.parse(raw);
    }
  } catch (error) {
    console.warn('Failed to read cached footer data', error);
  }
};

const fetchFooterData = async () => {
  try {
    const response = await axios.get(API_ENDPOINTS.customPages, {
      params: { isFrontend: true, page: FOOTER_PAGE },
    });
    const data = response?.data?.data || response?.data || {};
    footerPageData.value = data;
    cacheFooterData(data);
  } catch (error) {
    console.warn('Failed to fetch footer data, using cached', error);
    loadCachedFooterData();
  }
};

onMounted(() => {
  loadCachedFooterData();
  fetchFooterData();
});
</script>

<style>
#app {
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}
</style>
