<template>
  <section class="section-container">
    <div class="rounded-3xl bg-gradient-to-br from-amber-50 to-slate-50 border border-slate-200 px-8 py-10">
      <div class="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
        <div>
          <span
            class="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white text-xs uppercase tracking-widest text-primary">
            {{ sectionState.badge }}
          </span>
          <h2 class="mt-4 text-3xl font-bold text-slate-900">{{ sectionState.title }}</h2>
          <p class="mt-3 text-slate-600">{{ sectionState.subtitle }}</p>
          <div class="mt-4 flex flex-wrap gap-2">
            <span v-for="tag in sectionState.tags" :key="tag"
              class="px-3 py-1 rounded-full bg-white text-xs text-slate-600 border border-slate-200">
              {{ tag }}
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

const HOME_PAGE = 'Home';
const HOME_STORAGE_KEY = `customPageData:${HOME_PAGE}`;

/* global defineProps */
const props = defineProps({
  pageData: {
    type: Object,
    default: () => ({}),
  },
});

const baseSection = {
  badge: 'Signature Menu',
  title: 'Racikan terbaik dari barista kami',
  subtitle: 'Kombinasi house blend, susu pilihan, dan teknik seduh presisi.',
  button: { text: 'Explore Menu', link: '/#/listing' },
  tags: ['Seasonall', 'Best Seller', 'Limited Brew'],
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

const applyContentFromProps = () => {
  const cached = getCachedHomeData();
  const source =
    (props.pageData && Object.keys(props.pageData || {}).length && props.pageData) || cached || {};
  const getField = (obj, key1, key2) => (obj ? obj[key1] || obj[key2] || '' : '');

  const badgeObj = getItemByTag('recommend_badge14', source)[0] || {};
  const mainObj = getItemByTag('recommend_main14', source)[0] || {};
  const itemsArray = getItemByTag('recommend_item14', source) || [];

  const tags = itemsArray.map((item) => item.title || item.name || '').filter(Boolean);
  sectionState.value = {
    badge: getField(badgeObj, 'title', 'content') || baseSection.badge,
    title: getField(mainObj, 'title', 'heading') || baseSection.title,
    subtitle: getField(mainObj, 'content', 'subtitle') || baseSection.subtitle,
    button: baseSection.button,
    tags: tags.length ? tags : baseSection.tags,
  };
};

watch(
  () => props.pageData,
  () => applyContentFromProps(),
  { deep: true, immediate: true }
);

onMounted(() => {
  applyContentFromProps();
});
</script>
