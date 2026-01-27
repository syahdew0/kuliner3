<template>
  <section class="section-container">
    <div class="text-center max-w-2xl mx-auto">
      <span class="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent text-xs uppercase tracking-widest text-primary">
        {{ sectionState.badge }}
      </span>
      <h2 class="mt-4 text-3xl font-bold text-slate-900">{{ sectionState.title }}</h2>
    </div>

    <div class="mt-10 max-w-3xl mx-auto space-y-4">
      <details
        v-for="(item, index) in sectionState.items"
        :key="item.question"
        class="group rounded-2xl border border-slate-200 bg-white p-5"
        :open="index === 0"
      >
        <summary class="flex cursor-pointer list-none items-center justify-between font-semibold text-slate-900">
          {{ item.question }}
          <span class="text-slate-400 group-open:rotate-45 transition">+</span>
        </summary>
        <p class="mt-3 text-sm text-slate-600">{{ item.answer }}</p>
      </details>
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
  badge: 'FAQ',
  title: 'Pertanyaan seputar Arunika Coffeehouse',
  items: [
    { question: 'Apakah tersedia pilihan non-coffee?', answer: 'Tersedia signature tea, cokelat, dan minuman musiman.' },
    { question: 'Apakah bisa reservasi meja?', answer: 'Bisa, hubungi tim kami melalui form atau WhatsApp.' },
    { question: 'Apakah tersedia beans untuk dibawa pulang?', answer: 'Ada, tersedia house blend dan single origin pilihan.' },
  ],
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

  const titleObj = getItemByTag('faq_title14', source)[0] || {};
  const itemsArray = getItemByTag('faq_item14', source) || [];

  const items = itemsArray.map((item) => ({
    question: item.title || item.question || '',
    answer: item.content || item.answer || '',
  }));

  sectionState.value = {
    badge: getField(titleObj, 'title', 'badge') || baseSection.badge,
    title: getField(titleObj, 'content', 'title') || baseSection.title,
    items: items.length ? items : baseSection.items,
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
