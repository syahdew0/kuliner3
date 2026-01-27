<template>
  <section class="section-container">
    <div class="text-center max-w-2xl mx-auto">
      <span class="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent text-xs uppercase tracking-widest text-primary">
        {{ sectionState.badge }}
      </span>
      <h2 class="mt-4 text-3xl font-bold text-slate-900">{{ sectionState.title }}</h2>
      <p class="mt-3 text-slate-600">{{ sectionState.subtitle }}</p>
    </div>

    <div class="mt-10 grid gap-6 md:grid-cols-3">
      <div
        v-for="item in sectionState.items"
        :key="item.title"
        class="group p-6 rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
      >
        <div class="h-12 w-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
          <i class="fa-solid" :class="item.icon"></i>
        </div>
        <h3 class="mt-4 text-lg font-semibold text-slate-900">{{ item.title }}</h3>
        <p class="mt-2 text-sm text-slate-600">{{ item.content }}</p>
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
  badge: 'Keunggulan Kami',
  title: 'Layanan lengkap untuk pecinta kopi',
  subtitle: 'Dari biji terbaik, seduhan presisi, hingga ruang nyaman untuk produktif.',
  items: [
    { title: 'Roastery Lab', content: 'Roasting harian untuk menjaga kesegaran dan aroma.', icon: 'fa-fire' },
    { title: 'Brew Bar', content: 'Metode seduh lengkap: V60, Aeropress, hingga cold brew.', icon: 'fa-mug-hot' },
    { title: 'Community Space', content: 'Ruang meeting kecil, wifi cepat, dan suasana hangat.', icon: 'fa-people-group' },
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

  const badgeObj = getItemByTag('service_badge14', source)[0] || {};
  const mainObj = getItemByTag('service_main14', source)[0] || {};
  const itemsArray = getItemByTag('service_item14', source) || [];

  const items = itemsArray.map((item) => ({
    title: item.title || item.name || '',
    content: item.content || item.description || '',
    icon: item.icon || 'fa-star',
  }));

  sectionState.value = {
    badge: getField(badgeObj, 'title', 'content') || baseSection.badge,
    title: getField(mainObj, 'title', 'heading') || baseSection.title,
    subtitle: getField(mainObj, 'content', 'subtitle') || baseSection.subtitle,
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
