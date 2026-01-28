<template>
  <section class="section-container py-20 bg-gradient-to-b from-light to-secondary/20">
    <!-- Section Header -->
    <div class="text-center max-w-3xl mx-auto mb-16">
      <span
        class="inline-block px-5 py-2 rounded-full bg-primary/10 text-primary font-semibold text-sm uppercase tracking-wider mb-4">
        {{ sectionState.badge }}
      </span>
      <h2 class="text-4xl md:text-5xl font-bold text-dark mb-6">
        {{ sectionState.title }}
      </h2>
      <p class="text-lg text-coffee-medium">
        {{ sectionState.subtitle }}
      </p>
    </div>

    <!-- FAQ Accordion -->
    <div class="max-w-4xl mx-auto space-y-4">
      <div v-for="(item, index) in sectionState.items" :key="index" class="group">
        <div
          class="bg-light rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 border-2 border-transparent hover:border-accent overflow-hidden"
          :class="{ 'ring-2 ring-accent': activeIndex === index }">
          <!-- Question -->
          <button @click="toggleItem(index)"
            class="w-full px-8 py-6 flex items-center justify-between gap-4 text-left group-hover:bg-secondary/20 transition-colors">
            <div class="flex items-center gap-4 flex-1">
              <!-- Icon -->
              <div
                class="flex-shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center text-light transition-transform"
                :class="{ 'rotate-180': activeIndex === index }">
                <i class="fa-solid fa-mug-hot text-xl"></i>
              </div>
              <!-- Question Text -->
              <h3 class="text-lg md:text-xl font-bold text-dark group-hover:text-primary transition-colors">
                {{ item.question }}
              </h3>
            </div>
            <!-- Toggle Icon -->
            <div
              class="flex-shrink-0 w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center text-accent transition-all"
              :class="{ 'rotate-180 bg-accent text-light': activeIndex === index }">
              <i class="fa-solid fa-chevron-down text-lg"></i>
            </div>
          </button>

          <!-- Answer -->
          <transition enter-active-class="transition-all duration-300 ease-out" enter-from-class="opacity-0 max-h-0"
            enter-to-class="opacity-100 max-h-96" leave-active-class="transition-all duration-200 ease-in"
            leave-from-class="opacity-100 max-h-96" leave-to-class="opacity-0 max-h-0">
            <div v-show="activeIndex === index" class="overflow-hidden">
              <div class="px-8 pb-6 pt-2 pl-24">
                <p class="text-coffee-medium leading-relaxed">
                  {{ item.answer }}
                </p>
              </div>
            </div>
          </transition>
        </div>
      </div>
    </div>

    <!-- Contact CTA -->
    <div class="text-center mt-12">
      <p class="text-coffee-medium mb-4">Masih ada pertanyaan?</p>
      <a href="/#/contact"
        class="inline-flex items-center gap-3 px-8 py-4 rounded-full border-2 border-primary text-primary font-bold text-lg hover:bg-primary hover:text-light transition-all duration-300 hover:shadow-lg">
        <i class="fa-solid fa-comment-dots"></i>
        Hubungi Kami
      </a>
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
  title: 'Pertanyaan yang Sering Diajukan',
  subtitle: 'Temukan jawaban atas pertanyaan umum seputar layanan kami.',
  items: [
    {
      question: 'Jam operasional outlet?',
      answer: 'Sebagian besar outlet kami buka dari pukul 08:00 hingga 22:00. Namun, jam operasional dapat berbeda untuk setiap lokasi. Silakan cek informasi detail di halaman outlet masing-masing.',
    },
    {
      question: 'Apakah tersedia layanan delivery?',
      answer: 'Ya, kami menyediakan layanan delivery melalui berbagai platform seperti GoFood, GrabFood, dan ShopeeFood. Anda juga bisa pesan langsung melalui website kami.',
    },
    {
      question: 'Apakah bisa reservasi tempat?',
      answer: 'Tentu! Anda bisa melakukan reservasi melalui website kami atau menghubungi outlet langsung. Reservasi sangat direkomendasikan untuk acara khusus atau kunjungan grup.',
    },
    {
      question: 'Apakah ada menu untuk vegetarian?',
      answer: 'Ya, kami menyediakan berbagai pilihan menu vegetarian dan vegan. Silakan tanyakan kepada barista kami untuk rekomendasi menu sesuai preferensi Anda.',
    },
  ],
};

const sectionState = ref({ ...baseSection });
const activeIndex = ref(null);

const toggleItem = (index) => {
  activeIndex.value = activeIndex.value === index ? null : index;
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

  const badgeObj = getItemByTag('faq_badge15', source)[0] || {};
  const mainObj = getItemByTag('faq_main15', source)[0] || {};
  const itemsArray = getItemByTag('faq_item15', source) || [];

  const items = itemsArray.map((item) => ({
    question: item.title || item.question || '',
    answer: item.content || item.answer || '',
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
