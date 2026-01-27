<template>
  <section class="section-container">
    <div class="grid gap-10 lg:grid-cols-2 items-center">
      <div class="relative">
        <img :src="sectionState.image" alt="About" class="rounded-3xl shadow-2xl w-full object-cover" />
        <div class="absolute -bottom-6 left-6 bg-white rounded-2xl shadow-lg px-5 py-4">
          <div class="text-xs uppercase tracking-widest text-slate-500">Our Craft</div>
          <div class="text-lg font-semibold text-slate-900">Small batch roasting every day</div>
        </div>
      </div>
      <div>
        <span
          class="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent text-xs uppercase tracking-widest text-primary">
          {{ sectionState.badge }}
        </span>
        <h2 class="mt-4 text-3xl font-bold text-slate-900">{{ sectionState.title }}</h2>
        <p class="mt-4 text-slate-600">{{ sectionState.subtitle }}</p>

        <ul class="mt-6 space-y-4 text-sm text-slate-600">
          <li v-for="item in sectionState.attributes" :key="item.title" class="flex items-start gap-3">
            <i class="fa-solid fa-check text-secondary mt-1"></i>
            <div>
              <div class="font-semibold text-slate-900">{{ item.title }}</div>
              <div class="text-slate-600">{{ item.content }}</div>
            </div>
          </li>
        </ul>

        <div class="mt-8 grid grid-cols-2 gap-4">
          <div v-for="stat in sectionState.stats" :key="stat.label"
            class="rounded-2xl bg-white shadow-sm border border-slate-200 px-4 py-3">
            <div class="text-xl font-bold text-slate-900">{{ stat.value }}</div>
            <div class="text-xs text-slate-500 uppercase tracking-widest">{{ stat.label }}</div>
          </div>
        </div>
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
  badge: 'Tentang Kami',
  title: 'Coffeehouse dengan standar roastery modern',
  subtitle:
    'Arunika Coffeehouse berdiri untuk merayakan kopi lokal. Kami meracik biji terbaik, menyeduh dengan presisi, dan menyajikan pengalaman hangat setiap kunjungan.',
  image: 'https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=900&q=80',
  attributes: [
    { title: 'Single origin terkurasi', content: 'Biji kopi pilihan dari berbagai daerah' },
    { title: 'Roasting harian di central lab', content: 'Kesegaran terjaga setiap waktu' },
    { title: 'Barista tersertifikasi', content: 'Tim profesional dengan standar tinggi' }
  ],
  stats: [
    { value: '2014', label: 'Berdiri' },
    { value: '12', label: 'Cabang' },
    { value: '25', label: 'Barista' },
    { value: '1200+', label: 'Member aktif' },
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

  const badgeObj = getItemByTag('about_badge14', source)[0] || {};
  const mainObj = getItemByTag('about_main14', source)[0] || {};
  const attributesArray = getItemByTag('about_atribut14', source) || [];

  const attrArray = attributesArray.map((item) => ({
    title: item.title || item.name || '',
    content: item.content || item.description || ''
  }));

  sectionState.value = {
    badge: getField(badgeObj, 'title', 'content') || baseSection.badge,
    title: getField(mainObj, 'title', 'heading') || baseSection.title,
    subtitle: getField(mainObj, 'content', 'subtitle') || baseSection.subtitle,
    image: mainObj.image || baseSection.image,
    attributes: attrArray.length ? attrArray : baseSection.attributes,
    stats: baseSection.stats,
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
