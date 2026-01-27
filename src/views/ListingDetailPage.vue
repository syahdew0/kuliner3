<template>
  <main class="section-container">
    <div v-if="loading" class="text-center text-slate-500">Loading...</div>
    <div v-else-if="!detail" class="text-center text-slate-500">Data tidak ditemukan.</div>
    <div v-else class="grid gap-10 lg:grid-cols-[1.1fr,0.9fr]">
      <div>
        <img :src="detail.post?.thumbnail_url" :alt="detail.post?.title" class="rounded-3xl w-full object-cover" />
        <h1 class="mt-6 text-3xl font-bold text-slate-900">{{ detail.post?.title }}</h1>
        <p class="mt-3 text-slate-600">{{ detail.post?.excerpt }}</p>
        <div class="mt-6 prose max-w-none" v-html="detail.post?.content"></div>
      </div>
      <aside class="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
        <div class="text-2xl font-bold text-primary">{{ detail.price }}</div>
        <div class="mt-2 text-sm text-slate-500">{{ detail.kecamatan }}, {{ detail.kabupaten }}, {{ detail.provinsi }}</div>
        <div class="mt-6 space-y-3">
          <div v-for="item in detail.values" :key="item.tag_name" class="flex items-center justify-between text-sm">
            <span class="text-slate-500">{{ item.tag_name }}</span>
            <span class="font-semibold text-slate-900">{{ item.value }}</span>
          </div>
        </div>
        <RouterLink class="btn-primary mt-6 w-full justify-center" to="/contact">Pesan Sekarang</RouterLink>
      </aside>
    </div>
  </main>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useRoute, RouterLink } from 'vue-router';
import axios from 'axios';
import { API_ENDPOINTS } from '@/config/api';

const route = useRoute();
const loading = ref(false);
const detail = ref(null);

const fetchDetail = async () => {
  loading.value = true;
  try {
    const res = await axios.get(API_ENDPOINTS.listingDetail(route.params.id));
    detail.value = res?.data?.data || res?.data || null;
  } catch (error) {
    console.warn('Failed to fetch listing detail', error);
    detail.value = null;
  } finally {
    loading.value = false;
  }
};

onMounted(() => {
  fetchDetail();
});
</script>
