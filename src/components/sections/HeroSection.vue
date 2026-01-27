<template>
  <section class="relative overflow-hidden bg-slate-950 text-white">
    <div class="absolute -top-24 -left-24 h-72 w-72 rounded-full bg-primary/30 blur-3xl"></div>
    <div class="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-secondary/20 blur-3xl"></div>
    <div class="section-container grid gap-10 lg:grid-cols-[1.1fr,0.9fr] items-center py-16">
      <div class="space-y-6">
        <span
          class="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 text-xs uppercase tracking-widest">
          {{ sectionState.badge }}
        </span>
        <h1 class="text-4xl sm:text-5xl font-bold leading-tight">
          {{ sectionState.title }}
          <span class="text-secondary">{{ sectionState.highlight }}</span>
        </h1>
        <p class="text-slate-200 text-lg max-w-xl">{{ sectionState.subtitle }}</p>

        <div class="flex flex-wrap gap-3">
          <a class="btn-primary" :href="sectionState.primaryButton.link">{{ sectionState.primaryButton.text }}</a>
          <a class="btn-secondary" :href="sectionState.secondaryButton.link">{{ sectionState.secondaryButton.text }}</a>
        </div>

        <div class="flex flex-wrap gap-6">
          <div v-for="attr in sectionState.attributes" :key="attr.label" class="rounded-2xl bg-white/5 px-4 py-3">
            <div class="text-2xl font-bold">{{ attr.value }}</div>
            <div class="text-slate-300 text-sm">{{ attr.label }}</div>
          </div>
        </div>
      </div>

      <div class="relative">
        <div class="absolute -top-6 -left-6 bg-white/10 backdrop-blur px-4 py-2 rounded-xl text-xs">
          {{ sectionState.imageBadges[0] }}
        </div>
        <img :src="sectionState.image" :alt="sectionState.imageTitle"
          class="rounded-3xl shadow-2xl w-full object-cover" />
        <div class="absolute -bottom-6 right-4 bg-white text-slate-900 px-4 py-3 rounded-2xl shadow-lg text-sm">
          <div class="font-semibold">{{ sectionState.imageTitle }}</div>
          <div class="text-xs text-slate-500">{{ sectionState.imageInfo[0] }}</div>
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
  badge: 'Coffeehouse Artisan Sejak 2014',
  title: 'Selamat Datang di',
  highlight: 'Arunika Coffeehouse',
  subtitle: 'Ruang hangat untuk bekerja, berbincang, dan menikmati kopi single origin terbaik setiap hari.',
  primaryButton: { text: 'Lihat Menu', link: '/#/listing' },
  secondaryButton: { text: 'Reservasi Meja', link: '/#/contact' },
  image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=900&q=80',
  imageTitle: 'Signature Latte',
  attributes: [
    { value: '12+', label: 'Cabang di Indonesia' },
    { value: '50+', label: 'Menu Specialty' },
    { value: '4.9', label: 'Rating Rata-rata' },
  ],
  imageBadges: ['Roasted Daily'],
  imageInfo: ['Single origin & house blend'],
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

const normalizeArray = (items) => {
  if (!items) return [];
  if (Array.isArray(items)) return items;
  return [items];
};

const getItemByTag = (tag, allData) => {
  const section = allData?.[tag];
  if (!section) return [];
  const parseItem = (item) => parse(item) || {};
  return Array.isArray(section) ? section.map(parseItem) : [parseItem(section)];
};

const splitTitleHighlight = (title) => {
  const cleanTitle = (title || '').trim();
  if (!cleanTitle) return { title: '', highlight: '' };
  const words = cleanTitle.split(/\s+/);
  if (words.length <= 2) {
    return { title: '', highlight: cleanTitle };
  }
  return {
    title: words.slice(0, -2).join(' '),
    highlight: words.slice(-2).join(' '),
  };
};

const applyContentFromProps = () => {
  const cached = getCachedHomeData();
  const source =
    (props.pageData && Object.keys(props.pageData || {}).length && props.pageData) || cached || {};
  const getField = (obj, key1, key2) => (obj ? obj[key1] || obj[key2] || '' : '');

  const badgeObj = getItemByTag('home_badge14', source)[0] || {};
  const mainObj = getItemByTag('home_main14', source)[0] || {};
  const primaryBtn = getItemByTag('home_buttonDaftar14', source)[0] || {};
  const secondaryBtn = getItemByTag('home_buttonKonsul14', source)[0] || {};
  const imageObj = getItemByTag('home_image_title14', source)[0] || {};
  const attributesArray = getItemByTag('home_atribut14', source) || [];
  const imageBadgesObj = getItemByTag('home_badge_image14', source)[0] || {};
  const imageInfoObj = getItemByTag('home_image_info14', source)[0] || {};

  const attrArray = attributesArray.map((item) => {
    return {
      value: item.title || item.value || item.name || '',
      label: item.content || item.label || ''
    };
  });

  const titleValue = getField(mainObj, 'title', 'heading') || baseSection.title;
  const { title, highlight } = splitTitleHighlight(titleValue);

  sectionState.value = {
    badge: getField(badgeObj, 'title', 'content') || baseSection.badge,
    title,
    highlight,
    subtitle: getField(mainObj, 'content', 'subtitle') || baseSection.subtitle,
    primaryButton: {
      text: getField(primaryBtn, 'title', 'text') || baseSection.primaryButton.text,
      link: primaryBtn.link || primaryBtn.Link || baseSection.primaryButton.link,
    },
    secondaryButton: {
      text: getField(secondaryBtn, 'title', 'text') || baseSection.secondaryButton.text,
      link: secondaryBtn.link || secondaryBtn.Link || baseSection.secondaryButton.link,
    },
    image: imageObj.image || baseSection.image,
    imageTitle: getField(imageObj, 'title', 'content') || baseSection.imageTitle,
    attributes: attrArray.length ? attrArray : baseSection.attributes,
    imageBadges: normalizeArray(imageBadgesObj.title).filter(Boolean).length
      ? normalizeArray(imageBadgesObj.title)
      : baseSection.imageBadges,
    imageInfo: normalizeArray(imageInfoObj.title).filter(Boolean).length
      ? normalizeArray(imageInfoObj.title)
      : baseSection.imageInfo,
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
