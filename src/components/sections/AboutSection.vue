<template>
  <section class="section-container py-20">
    <!-- Section Header -->
    <div class="text-center max-w-3xl mx-auto mb-16 animate-fade-in">
      <span
        class="inline-block px-5 py-2 rounded-full bg-secondary text-primary font-semibold text-sm uppercase tracking-wider mb-4">
        {{ sectionState.badge }}
      </span>
      <h2 class="text-4xl md:text-5xl font-bold text-dark mb-6">
        {{ sectionState.title }}
      </h2>
      <p class="text-lg text-coffee-medium leading-relaxed">
        {{ sectionState.subtitle }}
      </p>
    </div>

    <!-- Content Grid -->
    <div class="grid lg:grid-cols-2 gap-12 items-center">
      <!-- Left: Image -->
      <div class="relative animate-slide-up">
        <div class="relative rounded-3xl overflow-hidden shadow-2xl">
          <img :src="sectionState.image" :alt="sectionState.imageTitle"
            class="w-full h-[500px] object-cover hover:scale-105 transition-transform duration-700" />
          <div class="absolute inset-0 bg-gradient-to-tr from-primary/30 to-transparent"></div>
        </div>
        <!-- Floating Badge -->
        <!-- <div class="absolute -bottom-6 -right-6 bg-accent text-light px-8 py-6 rounded-2xl shadow-2xl">
          <div class="text-4xl font-bold">{{ sectionState.imageCaption }}</div>
          <div class="text-sm mt-1">Years of Excellence</div>
        </div> -->
      </div>

      <!-- Right: Attributes -->
      <div class="space-y-6 animate-slide-in-right">
        <div v-for="(item, index) in sectionState.attributes" :key="index" class="group">
          <div
            class="bg-gradient-to-br from-light to-secondary rounded-2xl p-6 border-2 border-transparent hover:border-accent transition-all duration-300 hover:shadow-xl hover:shadow-accent/20">
            <div class="flex items-start gap-4">
              <div
                class="flex-shrink-0 w-14 h-14 bg-gradient-to-br from-primary to-accent rounded-xl flex items-center justify-center text-light text-2xl group-hover:scale-110 transition-transform">
                <i :class="getAttributeIcon(index)" class="fa-solid"></i>
              </div>
              <div class="flex-1">
                <h3 class="text-xl font-bold text-dark mb-2 group-hover:text-primary transition-colors">
                  {{ item.title }}
                </h3>
                <p class="text-coffee-medium leading-relaxed">
                  {{ item.content }}
                </p>
              </div>
            </div>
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
  title: 'Passion untuk Dimsum Mentai Berkualitas',
  subtitle: 'Kami berkomitmen menghadirkan dimsum mentai terbaik dengan bahan segar berkualitas dan resep autentik.',
  image: 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?w=800&h=600&fit=crop',
  imageTitle: 'Kisah Kami',
  imageCaption: '6+',
  attributes: [
    {
      title: 'Bahan Segar Berkualitas',
      content: 'Hanya menggunakan bahan segar pilihan terbaik dari supplier terpercaya.',
    },
    {
      title: 'Resep Autentik',
      content: 'Dimsum dengan resep autentik dan saus mentai spesial yang khas.',
    },
    {
      title: 'Higienis & Halal',
      content: 'Proses pembuatan yang higienis dengan sertifikasi halal terjamin.',
    },
    {
      title: 'Harga Terjangkau',
      content: 'Kualitas premium dengan harga yang terjangkau untuk semua kalangan.',
    },
  ],
};

const sectionState = ref({ ...baseSection });

const attributeIcons = ['fa-seedling', 'fa-user-tie', 'fa-couch', 'fa-tag'];

const getAttributeIcon = (index) => {
  return attributeIcons[index] || 'fa-check-circle';
};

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

  const badgeObj = getItemByTag('about_badge16', source)[0] || {};
  const mainObj = getItemByTag('about_main16', source)[0] || {};
  const attributesArray = getItemByTag('about_atribut16', source) || [];

  const attributes = attributesArray.map((item) => ({
    title: item.title || item.name || '',
    content: item.content || item.description || '',
  }));

  sectionState.value = {
    badge: getField(badgeObj, 'title', 'content') || baseSection.badge,
    title: getField(mainObj, 'title', 'heading') || baseSection.title,
    subtitle: getField(mainObj, 'content', 'subtitle') || baseSection.subtitle,
    image: mainObj.image || mainObj.file || mainObj.src || baseSection.image,
    imageTitle: getField(mainObj, 'title', 'heading') || baseSection.imageTitle,
    imageCaption: mainObj.caption || mainObj.description || baseSection.imageCaption,
    attributes: attributes.length ? attributes : baseSection.attributes,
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
