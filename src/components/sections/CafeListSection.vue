<template>
  <section class="section-container">
    <div class="rounded-3xl bg-slate-900 text-white px-8 py-10 relative overflow-hidden">
      <div class="absolute -top-20 -right-10 h-48 w-48 rounded-full bg-primary/40 blur-3xl"></div>
      <div class="relative flex flex-col md:flex-row md:items-end md:justify-between gap-6">
        <div>
          <span class="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 text-xs uppercase tracking-widest">
            {{ sectionState.badge }}
          </span>
          <h2 class="mt-4 text-3xl font-bold">{{ sectionState.title }}</h2>
          <p class="mt-3 text-slate-200">{{ sectionState.subtitle }}</p>
          <div class="mt-6 flex flex-wrap gap-2">
            <span v-for="chip in sectionState.chips" :key="chip" class="px-3 py-1 rounded-full bg-white/10 text-xs">
              {{ chip }}
            </span>
          </div>
        </div>
        <a class="btn-primary" :href="sectionState.button.link">{{ sectionState.button.text }}</a>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, watch, onMounted } from 'vue';
import axios from 'axios';
import { API_ENDPOINTS } from '@/config/api';

const HOME_PAGE = 'Home';
const HOME_STORAGE_KEY = `customPageData:${HOME_PAGE}`;
const LISTING_TYPE = Number(window.LISTING_TYPE) || 1;

/* global defineProps */
const props = defineProps({
  pageData: {
    type: Object,
    default: () => ({}),
  },
});

const baseSection = {
  badge: 'Cabang & Outlet',
  title: 'Temukan Arunika Coffeehouse di kotamu',
  subtitle: 'Jelajahi lokasi dengan suasana berbeda dan menu khas di seap outlet.',
  button: { text: 'Lihat Semua Outlet', link: '/#/listing' },
  chips: ['Jakarta', 'Bandung', 'Surabaya', 'Bali'],
};

const sectionState = ref({ ...baseSection });

const getCachedHomeData = () => {
  if (typeof window === 'undefined') return null;
  try {
    const raw = localStorage.getItem(HOME_STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch (error) {
    console.warn('Failed to read cached home data', error);
    return null;
  }
};

const parse = (data) => {
  if (!data) return null;
  if (typeof data === 'string') {
    try {
      return JSON.parse(data);
    } catch (err) {
      return null;
    }
  }
  return data;
};

const getItemByTag = (tag, allData) => {
  const section = allData?.[tag];
  if (!section) return [];
  const parseItem = (item) => parse(item) || {};
  return Array.isArray(section) ? section.map(parseItem) : [parseItem(section)];
};

const fetchUniqueKecamatan = async () => {
  try {
    const response = await axios.get(API_ENDPOINTS.listings, {
      params: { listing_type: LISTING_TYPE },
    });
    const data = response?.data?.data || response?.data || [];
    
    const kecamatanSet = new Set();
    data
      .filter((listing) => listing.listing_type === LISTING_TYPE)
      .forEach((listing) => {
        if (listing.kecamatan) {
          kecamatanSet.add(listing.kecamatan);
        }
      });
    
    const uniqueKecamatan = Array.from(kecamatanSet);
    
    if (uniqueKecamatan.length > 0) {
      sectionState.value.chips = uniqueKecamatan;
    }
  } catch (error) {
    console.warn('Failed to fetch kecamatan data', error);
  }
};

const applyContentFromProps = () => {
  const cached = getCachedHomeData();
  const source =
    (props.pageData && Object.keys(props.pageData || {}).length && props.pageData) || cached || {};
  const getField = (obj, key1, key2) => (obj ? obj[key1] || obj[key2] || '' : '');

  const badgeObj = getItemByTag('cafeList_badge14', source)[0] || {};
  const mainObj = getItemByTag('cafeList_main14', source)[0] || {};
  const buttonObj = getItemByTag('cafeList_button14', source)[0] || {};

  sectionState.value = {
    badge: getField(badgeObj, 'title', 'content') || baseSection.badge,
    title: getField(mainObj, 'title', 'heading') || baseSection.title,
    subtitle: getField(mainObj, 'content', 'subtitle') || baseSection.subtitle,
    button: {
      text: getField(buttonObj, 'title', 'text') || baseSection.button.text,
      link: buttonObj.link || buttonObj.Link || baseSection.button.link,
    },
    chips: sectionState.value.chips,
  };
};

watch(
  () => props.pageData,
  () => applyContentFromProps(),
  { deep: true, immediate: true }
);

onMounted(() => {
  applyContentFromProps();
  fetchUniqueKecamatan();
});
</script>