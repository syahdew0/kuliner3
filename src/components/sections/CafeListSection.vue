<template>
  <section class="relative py-20 bg-gradient-to-b from-secondary/20 to-light overflow-hidden">
    <!-- Wave Top -->
    <div class="absolute top-0 left-0 right-0 transform -translate-y-1">
      <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" class="w-full">
        <path
          d="M0 0L60 10C120 20 240 40 360 46.7C480 53 600 47 720 43.3C840 40 960 40 1080 46.7C1200 53 1320 67 1380 73.3L1440 80V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0V0Z"
          fill="currentColor" class="text-light" />
      </svg>
    </div>

    <div class="section-container relative z-10">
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

      <!-- Location Chips Carousel -->
      <div v-if="sectionState.chips && sectionState.chips.length > 0" class="mb-10">
        <div class="flex flex-wrap justify-center gap-3">
          <button v-for="chip in sectionState.chips" :key="chip"
            class="px-6 py-3 rounded-full bg-light border-2 border-coffee-light text-coffee-dark font-semibold hover:border-accent hover:bg-accent hover:text-light transition-all duration-300 hover:scale-105 hover:shadow-lg">
            <i class="fa-solid fa-location-dot mr-2"></i>
            {{ chip }}
          </button>
        </div>
      </div>

      <!-- Cafe Cards Grid -->
      <div v-if="filteredListings.length > 0" class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        <div v-for="listing in paginatedListings" :key="listing.post_id" class="group cursor-pointer"
          @click="goToDetail(listing.post_id)">
          <div
            class="bg-light rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border-2 border-transparent hover:border-accent">
            <!-- Image -->
            <div class="relative h-56 overflow-hidden">
              <img
                :src="listing.post?.thumbnail_url || 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=600&h=400&fit=crop'"
                :alt="listing.post?.title"
                class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
              <div class="absolute inset-0 bg-gradient-to-t from-dark/60 to-transparent"></div>
              <div class="absolute bottom-4 left-4 right-4">
                <h3 class="text-2xl font-bold text-light mb-1 line-clamp-1">{{ listing.post?.title }}</h3>
                <p class="text-secondary text-sm flex items-center gap-2">
                  <i class="fa-solid fa-location-dot"></i>
                  {{ listing.kabupaten || listing.kecamatan || 'Jakarta' }}
                </p>
              </div>
            </div>

            <!-- Content -->
            <div class="p-6">
              <p class="text-coffee-medium mb-4 line-clamp-2">
                {{ listing.post?.excerpt || 'Kunjungi outlet dimsum kami dan nikmati dimsum mentai terbaik.' }}</p>
              <div class="flex items-center justify-between">
                <div class="flex items-center gap-2 text-sm text-coffee-medium">
                  <i class="fa-solid fa-clock"></i>
                  <span>08:00 - 22:00</span>
                </div>
                <button
                  class="w-10 h-10 rounded-full bg-primary/10 text-primary hover:bg-primary hover:text-light transition-all group-hover:scale-110">
                  <i class="fa-solid fa-arrow-right"></i>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Empty State -->
      <div v-else class="text-center py-16">
        <i class="fa-solid fa-mug-hot text-6xl text-coffee-light mb-4"></i>
        <p class="text-coffee-medium text-lg">Belum ada outlet tersedia</p>
      </div>

      <!-- Pagination -->
      <div v-if="totalPages > 1" class="flex justify-center gap-2 mt-12">
        <button v-for="page in totalPages" :key="page" @click="currentPage = page" :class="[
          'w-10 h-10 rounded-lg font-semibold transition-all',
          currentPage === page
            ? 'bg-primary text-light'
            : 'bg-light text-coffee-dark hover:bg-coffee-light'
        ]">
          {{ page }}
        </button>
      </div>

      <!-- View All Button -->
      <div class="text-center mt-12">
        <a :href="sectionState.button.link"
          class="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-gradient-to-r from-primary to-coffee-dark text-light font-bold text-lg shadow-xl shadow-primary/30 hover:shadow-2xl hover:shadow-primary/50 hover:scale-105 transition-all duration-300">
          {{ sectionState.button.text }}
          <i class="fa-solid fa-arrow-right"></i>
        </a>
      </div>
    </div>

    <!-- Decorative Coffee Cup -->
    <div class="absolute bottom-10 right-10 text-primary/5 text-9xl hidden lg:block">
      <i class="fa-solid fa-mug-hot"></i>
    </div>
  </section>
</template>

<script setup>
import { ref, computed, watch, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import axios from 'axios';
import API_ENDPOINTS from '@/config/api';

const HOME_PAGE = 'Home';
const HOME_STORAGE_KEY = `customPageData:${HOME_PAGE}`;
const LISTING_TYPE = window.LISTING_TYPE || 4;
const LISTING_DISPLAY_IN = window.LISTING_DISPLAY_IN || 9;

const router = useRouter();

/* global defineProps */
const props = defineProps({
  pageData: {
    type: Object,
    default: () => ({}),
  },
});

const baseSection = {
  badge: 'Lokasi Kami',
  title: 'Temukan Outlet Dimsum Mentai Terdekat',
  subtitle: 'Kunjungi outlet kami di berbagai lokasi dan nikmati dimsum mentai segar dan lezat.',
  chips: ['Jakarta', 'Bandung', 'Surabaya', 'Bali'],
  button: { text: 'Lihat Semua Outlet', link: '/#/listing' },
};

const sectionState = ref({ ...baseSection });
const listings = ref([]);
const categories = ref([{ id: null, name: 'Semua' }]);
const selectedCategory = ref(null);
const currentPage = ref(1);
const itemsPerPage = 6;

const filteredListings = computed(() => {
  if (!selectedCategory.value) return listings.value;
  return listings.value.filter(listing => {
    const cats = listing.post?.categories || [];
    return cats.some(cat => cat.id === selectedCategory.value);
  });
});

const paginatedListings = computed(() => {
  const start = (currentPage.value - 1) * itemsPerPage;
  const end = start + itemsPerPage;
  return filteredListings.value.slice(start, end);
});

const totalPages = computed(() => {
  return Math.ceil(filteredListings.value.length / itemsPerPage);
});

const goToDetail = (id) => {
  router.push(`/listing/${id}`);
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

const fetchUniqueKecamatan = async () => {
  try {
    const response = await axios.get(API_ENDPOINTS.listings, {
      params: { listing_type: LISTING_TYPE },
    });
    const data = response?.data?.data || response?.data || [];

    const kecamatanSet = new Set();
    data
      .filter((listing) => listing.listing_type === LISTING_TYPE)
      .forEach((listing) => {
        if (listing.kecamatan) {
          kecamatanSet.add(listing.kecamatan);
        }
      });

    const uniqueKecamatan = Array.from(kecamatanSet);

    if (uniqueKecamatan.length > 0) {
      sectionState.value.chips = uniqueKecamatan;
    }
  } catch (error) {
    console.warn('Failed to fetch kecamatan data', error);
  }
};

const fetchCategories = async () => {
  try {
    const response = await axios.get(API_ENDPOINTS.listings, {
      params: { listing_type: LISTING_TYPE }
    });
    const data = response.data.data || response.data || [];

    const categoriesMap = {};
    data
      .filter(listing => listing.listing_type === LISTING_TYPE)
      .forEach(listing => {
        (listing.post?.categories || []).forEach(cat => {
          if (cat.display_in === LISTING_DISPLAY_IN) {
            categoriesMap[cat.id] = {
              id: cat.id,
              name: cat.name,
              slug: cat.slug
            };
          }
        });
      });

    categories.value = [
      { id: null, name: 'Semua' },
      ...Object.values(categoriesMap)
    ];
  } catch (error) {
    console.error('Error fetching categories:', error);
  }
};

const fetchListings = async () => {
  try {
    const response = await axios.get(API_ENDPOINTS.listings, {
      params: { listing_type: LISTING_TYPE }
    });
    const data = response?.data?.data || response?.data || [];
    listings.value = data.filter(listing => listing.listing_type === LISTING_TYPE);
  } catch (error) {
    console.warn('Failed to fetch listings', error);
  }
};

const applyContentFromProps = () => {
  const cached = getCachedHomeData();
  const source =
    (props.pageData && Object.keys(props.pageData || {}).length && props.pageData) || cached || {};
  const getField = (obj, key1, key2) => (obj ? obj[key1] || obj[key2] || '' : '');

  const badgeObj = getItemByTag('cafeList_badge16', source)[0] || {};
  const mainObj = getItemByTag('cafeList_main16', source)[0] || {};
  const buttonObj = getItemByTag('cafeList_button16', source)[0] || {};

  sectionState.value = {
    ...sectionState.value,
    badge: getField(badgeObj, 'title', 'content') || baseSection.badge,
    title: getField(mainObj, 'title', 'heading') || baseSection.title,
    subtitle: getField(mainObj, 'content', 'description') || baseSection.subtitle,
    button: {
      text: getField(buttonObj, 'title', 'text') || baseSection.button.text,
      link: getField(buttonObj, 'link', 'Link') || baseSection.button.link,
    },
  };
};

watch(
  () => props.pageData,
  () => applyContentFromProps(),
  { deep: true, immediate: true }
);

watch(selectedCategory, () => {
  currentPage.value = 1;
});

onMounted(() => {
  applyContentFromProps();
  fetchCategories();
  fetchListings();
  fetchUniqueKecamatan();
});
</script>
