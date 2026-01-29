<template>
  <section class="section-container py-20">
    <div
      class="relative rounded-4xl bg-gradient-to-br from-primary via-coffee-dark to-dark overflow-hidden p-12 md:p-16">
      <!-- Background Pattern -->
      <div class="absolute inset-0 opacity-10">
        <div class="absolute top-10 right-10 w-40 h-40 bg-accent rounded-full blur-3xl"></div>
        <div class="absolute bottom-10 left-10 w-32 h-32 bg-secondary rounded-full blur-3xl"></div>
      </div>

      <!-- Content -->
      <div class="relative z-10 flex flex-col md:flex-row md:items-end md:justify-between gap-8">
        <div class="flex-1 space-y-6">
          <span
            class="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-accent/20 backdrop-blur-sm border border-accent/30 text-accent font-semibold text-sm uppercase tracking-wider">
            <i class="fa-solid fa-fire"></i>
            {{ sectionState.badge }}
          </span>

          <h2 class="text-4xl md:text-5xl font-bold text-light leading-tight">
            {{ sectionState.title }}
          </h2>

          <p class="text-lg text-secondary/90 max-w-2xl">
            {{ sectionState.subtitle }}
          </p>

          <!-- Tags -->
          <div class="flex flex-wrap gap-3 pt-4">
            <span v-for="tag in sectionState.tags" :key="tag"
              class="px-5 py-2.5 rounded-full bg-light/10 backdrop-blur-sm border border-light/20 text-light font-medium hover:bg-light/20 hover:border-accent transition-all cursor-default">
              {{ tag }}
            </span>
          </div>
        </div>

        <!-- CTA Button -->
        <!-- <a :href="sectionState.button.link"
          class="px-8 py-4 rounded-full bg-accent text-dark font-bold text-lg shadow-xl shadow-accent/30 hover:shadow-2xl hover:shadow-accent/50 hover:scale-105 transition-all duration-300 whitespace-nowrap flex items-center gap-3 group">
          {{ sectionState.button.text }}
          <i class="fa-solid fa-arrow-right group-hover:translate-x-1 transition-transform"></i>
        </a> -->
      </div>

      <!-- Decorative Food Pattern -->
      <div class="absolute -bottom-4 -left-4 text-light/5 text-9xl">
        <i class="fa-solid fa-bowl-food"></i>
      </div>
      <div class="absolute -top-8 -right-8 text-light/5 text-9xl transform rotate-45">
        <i class="fa-solid fa-utensils"></i>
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
  badge: 'Menu Unggulan',
  title: 'Kreasi Terbaik dari Chef Kami',
  subtitle: 'Dimsum pilihan dengan topping mentai premium, diracik oleh chef berpengalaman dengan bahan berkualitas tinggi.',
  button: { text: 'Lihat Menu', link: '/#/listing' },
  tags: ['Best Seller', 'Pedas Nikmat', 'Topping Premium'],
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

  const badgeObj = getItemByTag('recommend_badge16', source)[0] || {};
  const mainObj = getItemByTag('recommend_main16', source)[0] || {};
  const itemsArray = getItemByTag('recommend_item16', source) || [];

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
