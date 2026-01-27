<template>
  <main class="section-container">
    <div class="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
      <div>
        <h1 class="text-3xl font-bold text-slate-900">Daftar Menu</h1>
        <p class="mt-2 text-slate-600">Temukan kopi dan pastry favorit Anda.</p>
      </div>
      <div class="flex gap-2 flex-wrap">
        <button
          v-for="cat in categories"
          :key="cat.id || 'all'"
          class="px-4 py-2 rounded-full text-sm border"
          :class="selectedCategory === cat.id ? 'bg-primary text-white border-primary' : 'border-slate-200 text-slate-700'"
          @click="selectCategory(cat.id)"
        >
          {{ cat.name }}
        </button>
      </div>
    </div>

    <div class="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      <div v-for="item in pagedListings" :key="item.post_id" class="rounded-2xl border border-slate-200 overflow-hidden bg-white shadow-sm">
        <img :src="item.post?.thumbnail_url" :alt="item.post?.title" class="h-48 w-full object-cover" />
        <div class="p-5">
          <h3 class="text-lg font-semibold text-slate-900">{{ item.post?.title }}</h3>
          <p class="mt-2 text-sm text-slate-600 line-clamp-2">{{ item.post?.excerpt }}</p>
          <div class="mt-3 text-sm text-slate-500">
            {{ item.kecamatan }}, {{ item.kabupaten }}
          </div>
          <div class="mt-4 flex items-center justify-between">
            <span class="font-semibold text-primary">{{ item.price }}</span>
            <RouterLink class="text-sm font-semibold text-secondary" :to="`/listing/${item.post_id}`">
              Detail
            </RouterLink>
          </div>
        </div>
      </div>
    </div>

    <div v-if="pageCount > 1" class="mt-10 flex justify-center gap-2">
      <button
        v-for="page in pageCount"
        :key="page"
        class="h-10 w-10 rounded-full text-sm border"
        :class="page === currentPage ? 'bg-primary text-white border-primary' : 'border-slate-200 text-slate-700'"
        @click="currentPage = page"
      >
        {{ page }}
      </button>
    </div>
  </main>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import { RouterLink } from 'vue-router';
import axios from 'axios';
import { API_ENDPOINTS } from '@/config/api';

const LISTING_TYPE = Number(window.LISTING_TYPE) || 1;
const LISTING_DISPLAY_IN = Number(window.LISTING_DISPLAY_IN) || 8;

const listings = ref([]);
const categories = ref([{ id: null, name: 'Semua' }]);
const selectedCategory = ref(null);
const currentPage = ref(1);
const pageSize = 6;

const fetchListings = async () => {
  try {
    const response = await axios.get(API_ENDPOINTS.listings, {
      params: { listing_type: LISTING_TYPE },
    });
    const data = response?.data?.data || response?.data || [];
    listings.value = data.filter((listing) => listing.listing_type === LISTING_TYPE);
  } catch (error) {
    console.warn('Failed to fetch listings', error);
  }
};

const fetchCategories = async () => {
  try {
    const response = await axios.get(API_ENDPOINTS.listings, {
      params: { listing_type: LISTING_TYPE },
    });
    const data = response?.data?.data || response?.data || [];

    const categoriesMap = {};
    data
      .filter((listing) => listing.listing_type === LISTING_TYPE)
      .forEach((listing) => {
        (listing.post?.categories || []).forEach((cat) => {
          if (cat.display_in === LISTING_DISPLAY_IN) {
            categoriesMap[cat.id] = {
              id: cat.id,
              name: cat.name,
              slug: cat.slug,
            };
          }
        });
      });

    categories.value = [{ id: null, name: 'Semua' }, ...Object.values(categoriesMap)];
  } catch (error) {
    console.error('Error fetching categories:', error);
  }
};

const filteredListings = computed(() => {
  if (!selectedCategory.value) return listings.value;
  return listings.value.filter((listing) =>
    (listing.post?.categories || []).some((cat) => cat.id === selectedCategory.value)
  );
});

const pageCount = computed(() => Math.ceil(filteredListings.value.length / pageSize));

const pagedListings = computed(() => {
  const start = (currentPage.value - 1) * pageSize;
  return filteredListings.value.slice(start, start + pageSize);
});

const selectCategory = (id) => {
  selectedCategory.value = id;
  currentPage.value = 1;
};

onMounted(() => {
  fetchListings();
  fetchCategories();
});
</script>
