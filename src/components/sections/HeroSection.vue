<template>
  <section class="relative min-h-[90vh] overflow-hidden bg-dark">
    <!-- Diagonal Image Background -->
    <div class="absolute inset-0">
      <!-- Image with diagonal clip -->
      <div class="absolute inset-0 lg:clip-diagonal">
        <img :src="sectionState.image" :alt="sectionState.imageTitle"
          class="w-full h-full object-cover opacity-40 lg:opacity-60" />
        <div class="absolute inset-0 bg-gradient-to-br from-primary/80 via-dark/70 to-accent/60"></div>
      </div>

      <!-- Animated background elements -->
      <div class="absolute inset-0 opacity-10">
        <div class="absolute top-20 left-10 w-32 h-32 bg-accent rounded-full blur-3xl animate-float"></div>
        <div class="absolute bottom-32 right-20 w-40 h-40 bg-secondary rounded-full blur-3xl animate-float"
          style="animation-delay: 1s;"></div>
        <div class="absolute top-1/2 left-1/3 w-24 h-24 bg-light rounded-full blur-2xl animate-pulse-slow"></div>
      </div>
    </div>

    <!-- Content Container -->
    <div class="section-container relative z-10 min-h-[90vh] flex items-center py-20">
      <div class="grid lg:grid-cols-2 gap-12 items-center w-full">
        <!-- Left Content -->
        <div class="space-y-8 animate-slide-up order-2 lg:order-1">
          <span
            class="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-accent/20 backdrop-blur-sm border border-accent/30 text-accent text-sm font-semibold uppercase tracking-wider">
            <i class="fa-solid fa-bowl-rice"></i>
            {{ sectionState.badge }}
          </span>

          <div>
            <h1 class="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight text-light mb-4">
              {{ sectionState.title }}
              <span class="block text-transparent bg-clip-text bg-gradient-to-r from-accent to-secondary mt-2">
                {{ sectionState.highlight }}
              </span>
            </h1>
            <p class="text-lg md:text-xl text-secondary/90 max-w-2xl leading-relaxed">
              {{ sectionState.subtitle }}
            </p>
          </div>

          <!-- CTA Buttons -->
          <div class="flex flex-wrap gap-4">
            <a :href="sectionState.primaryButton.link"
              class="px-8 py-4 rounded-full bg-gradient-to-r from-accent to-accent-600 text-light font-bold text-lg shadow-xl shadow-accent/30 hover:shadow-2xl hover:shadow-accent/50 hover:scale-105 transition-all duration-300">
              {{ sectionState.primaryButton.text }}
            </a>
            <a :href="sectionState.secondaryButton.link"
              class="px-8 py-4 rounded-full border-2 border-secondary text-secondary font-bold text-lg hover:bg-secondary hover:text-dark transition-all duration-300">
              {{ sectionState.secondaryButton.text }}
            </a>
          </div>

          <!-- Stats -->
          <div class="flex flex-wrap gap-6 pt-6">
            <div v-for="attr in sectionState.attributes" :key="attr.label" class="group">
              <div
                class="bg-light/10 backdrop-blur-md rounded-2xl px-6 py-4 border border-light/20 hover:border-accent/50 transition-all hover:scale-105">
                <div class="text-4xl font-bold text-accent group-hover:text-secondary transition-colors">
                  {{ attr.value }}
                </div>
                <div class="text-secondary/80 text-sm mt-1">{{ attr.label }}</div>
              </div>
            </div>
          </div>
        </div>

        <!-- Right - Floating Cards -->
        <div class="relative animate-slide-in-right order-1 lg:order-2 min-h-[400px] lg:min-h-[500px]">
          <!-- Top Badge Card -->
          <div
            class="absolute top-0 right-0 lg:top-10 lg:right-10 z-20 bg-accent text-light px-6 py-3 rounded-2xl shadow-2xl font-semibold backdrop-blur-sm animate-float max-w-xs">
            <div class="flex items-center gap-3">
              <i class="fa-solid fa-star text-2xl"></i>
              <div>
                <div class="text-sm opacity-90">Featured</div>
                <div class="text-lg font-bold">{{ sectionState.imageBadges[0] }}</div>
              </div>
            </div>
          </div>

          <!-- Main Info Card -->
          <div
            class="absolute bottom-0 left-0 lg:bottom-20 lg:left-10 bg-light/95 backdrop-blur-md text-dark px-8 py-6 rounded-3xl shadow-2xl max-w-sm border-2 border-accent/20 animate-float"
            style="animation-delay: 0.5s;">
            <div class="flex items-center gap-4 mb-4">
              <div
                class="w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-2xl flex items-center justify-center flex-shrink-0">
                <i class="fa-solid fa-utensils text-light text-2xl"></i>
              </div>
              <div>
                <div class="font-bold text-2xl text-dark">{{ sectionState.imageTitle }}</div>
                <div class="text-sm text-coffee-medium">{{ sectionState.imageInfo[0] }}</div>
              </div>
            </div>
            <div class="flex gap-2">
              <div class="flex-1 bg-accent/10 rounded-xl px-4 py-2 text-center">
                <div class="text-2xl font-bold text-accent">100%</div>
                <div class="text-xs text-coffee-medium">Halal</div>
              </div>
              <div class="flex-1 bg-primary/10 rounded-xl px-4 py-2 text-center">
                <div class="text-2xl font-bold text-primary">Fresh</div>
                <div class="text-xs text-coffee-medium">Daily</div>
              </div>
            </div>
          </div>

          <!-- Floating decoration circles -->
          <div class="absolute top-1/2 right-1/4 w-32 h-32 bg-accent/20 rounded-full blur-2xl animate-pulse-slow"></div>
          <div class="absolute bottom-1/3 right-10 w-20 h-20 bg-secondary/20 rounded-full blur-xl animate-float"
            style="animation-delay: 1.5s;"></div>
        </div>
      </div>
    </div>

    <!-- Wave Divider -->
    <div class="absolute bottom-0 left-0 right-0 z-20">
      <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" class="w-full">
        <path
          d="M0 0L60 10C120 20 240 40 360 46.7C480 53 600 47 720 43.3C840 40 960 40 1080 46.7C1200 53 1320 67 1380 73.3L1440 80V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0V0Z"
          fill="currentColor" class="text-light" />
      </svg>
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
  badge: 'UMKM Dimsum Mentai Sejak 2018',
  title: 'Dimsum Mentai Lezat untuk Setiap Momen Spesial',
  highlight: 'Setiap Momen Spesial',
  subtitle: 'Dari bahan berkualitas hingga resep autentik, kami menghadirkan dimsum mentai dengan cita rasa yang tak terlupakan di setiap gigitan.',
  primaryButton: { text: 'Lihat Menu', link: '/#/listing' },
  secondaryButton: { text: 'Cari Outlet', link: '/#/listing' },
  attributes: [
    { value: '15+', label: 'Outlet di Indonesia' },
    { value: '30+', label: 'Varian Menu' },
    { value: '4.8', label: 'Rating Pelanggan' },
  ],
  image: 'https://images.unsplash.com/photo-1496116218417-1a781b1c416c?w=800&h=600&fit=crop',
  imageTitle: 'Kualitas Premium',
  imageBadges: ['Dimsum Mentai'],
  imageInfo: ['Bahan Segar & Halal'],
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

const normalizeArray = (items) => {
  if (!items) return [];
  if (Array.isArray(items)) return items;
  return [items];
};

const applyContentFromProps = () => {
  const cached = getCachedHomeData();
  const source =
    (props.pageData && Object.keys(props.pageData || {}).length && props.pageData) || cached || {};
  const getField = (obj, key1, key2) => (obj ? obj[key1] || obj[key2] || '' : '');

  const badgeObj = getItemByTag('home_badge16', source)[0] || {};
  const mainObj = getItemByTag('home_main16', source)[0] || {};
  const primaryBtnObj = getItemByTag('home_buttonDaftar16', source)[0] || {};
  const secondaryBtnObj = getItemByTag('home_buttonKonsul16', source)[0] || {};
  const imageObj = getItemByTag('home_image_title16', source)[0] || {};
  const attributesArray = getItemByTag('home_atribut16', source) || [];
  const imageBadgesObj = getItemByTag('home_badge_image16', source)[0] || {};
  const imageInfoObj = getItemByTag('home_image_info16', source)[0] || {};

  const attrArray = attributesArray.map((item) => {
    return {
      value: item.title || item.value || item.name || '',
      label: item.content || item.label || ''
    };
  });

  // Get the full title and extract last 2 words for highlight
  const fullTitle = getField(mainObj, 'title', 'heading') || baseSection.title;
  const titleWords = fullTitle.trim().split(/\s+/);
  const titleOnly = titleWords.length > 2
    ? titleWords.slice(0, -2).join(' ')
    : fullTitle;
  const highlight = titleWords.length > 2
    ? titleWords.slice(-2).join(' ')
    : baseSection.highlight;

  sectionState.value = {
    badge: getField(badgeObj, 'title', 'content') || baseSection.badge,
    title: titleOnly,
    highlight: highlight,
    subtitle: getField(mainObj, 'content', 'description') || baseSection.subtitle,
    primaryButton: {
      text: getField(primaryBtnObj, 'title', 'text') || baseSection.primaryButton.text,
      link: primaryBtnObj.link || primaryBtnObj.Link || baseSection.primaryButton.link,
    },
    secondaryButton: {
      text: getField(secondaryBtnObj, 'title', 'text') || baseSection.secondaryButton.text,
      link: secondaryBtnObj.link || secondaryBtnObj.Link || baseSection.secondaryButton.link,
    },
    image: imageObj.image || imageObj.file || imageObj.src || baseSection.image,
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

<style scoped>
.clip-diagonal {
  clip-path: polygon(0 0, 100% 0, 70% 100%, 0 100%);
}

@media (max-width: 1023px) {
  .clip-diagonal {
    clip-path: none;
  }
}
</style>
