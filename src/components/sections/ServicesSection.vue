<template>
  <section class="section-container py-20 bg-gradient-to-b from-light to-secondary/30">
    <!-- Section Header -->
    <div class="text-center max-w-3xl mx-auto mb-16">
      <span
        class="inline-block px-5 py-2 rounded-full bg-accent/10 text-accent font-semibold text-sm uppercase tracking-wider mb-4">
        {{ sectionState.badge }}
      </span>
      <h2 class="text-4xl md:text-5xl font-bold text-dark mb-6">
        {{ sectionState.title }}
      </h2>
      <p class="text-lg text-coffee-medium">
        {{ sectionState.subtitle }}
      </p>
    </div>

    <!-- Services Grid -->
    <div class="grid md:grid-cols-3 gap-8">
      <div v-for="(service, index) in sectionState.items" :key="index" class="group">
        <div
          class="relative bg-light rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border-2 border-transparent hover:border-accent">
          <!-- Icon -->
          <div class="mb-6 relative">
            <div
              class="w-20 h-20 bg-gradient-to-br from-primary to-accent rounded-2xl flex items-center justify-center group-hover:scale-110 group-hover:rotate-6 transition-all duration-300 shadow-lg shadow-primary/30">
              <i :class="service.icon" class="fa-solid text-3xl text-light"></i>
            </div>
            <!-- Decoration Circle -->
            <div
              class="absolute -top-3 -right-3 w-16 h-16 bg-secondary rounded-full -z-10 group-hover:scale-125 transition-transform">
            </div>
          </div>

          <!-- Content -->
          <h3 class="text-2xl font-bold text-dark mb-4 group-hover:text-primary transition-colors">
            {{ service.title }}
          </h3>
          <p class="text-coffee-medium leading-relaxed">
            {{ service.content }}
          </p>

          <!-- Decorative Element -->
          <div
            class="absolute bottom-0 right-0 w-24 h-24 bg-gradient-to-tl from-accent/10 to-transparent rounded-tl-full">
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
  badge: 'Layanan Kami',
  title: 'Pengalaman Terbaik di Setiap Kunjungan',
  subtitle: 'Kami menyediakan berbagai layanan untuk memenuhi kebutuhan kopi Anda.',
  items: [
    {
      title: 'Dine In',
      content: 'Nikmati kopi favorit Anda di tempat dengan suasana yang nyaman dan menyenangkan.',
      icon: 'fa-mug-hot',
    },
    {
      title: 'Take Away',
      content: 'Pesan dan bawa kopi Anda untuk dinikmati di mana saja dengan kemasan premium.',
      icon: 'fa-bag-shopping',
    },
    {
      title: 'Delivery',
      content: 'Kami antar kopi kesukaan Anda ke tempat Anda dengan cepat dan aman.',
      icon: 'fa-motorcycle',
    },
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

  const badgeObj = getItemByTag('service_badge15', source)[0] || {};
  const mainObj = getItemByTag('service_main15', source)[0] || {};
  const itemsArray = getItemByTag('service_item15', source) || [];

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
