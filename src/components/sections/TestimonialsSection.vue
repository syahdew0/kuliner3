<template>
  <section class="section-container py-20 bg-light">
    <!-- Background Decoration -->
    <div class="absolute inset-0 overflow-hidden pointer-events-none opacity-5">
      <div class="absolute top-20 left-10 text-primary text-9xl">
        <i class="fa-solid fa-quote-left"></i>
      </div>
      <div class="absolute bottom-20 right-10 text-primary text-9xl">
        <i class="fa-solid fa-quote-right"></i>
      </div>
    </div>

    <div class="relative z-10">
      <!-- Section Header -->
      <div class="text-center max-w-3xl mx-auto mb-16">
        <span
          class="inline-block px-5 py-2 rounded-full bg-accent/10 text-accent font-semibold text-sm uppercase tracking-wider mb-4">
          <i class="fa-solid fa-star mr-2"></i>
          {{ sectionState.badge }}
        </span>
        <h2 class="text-4xl md:text-5xl font-bold text-dark mb-6">
          {{ sectionState.title }}
        </h2>
      </div>

      <!-- Testimonials Grid -->
      <div v-if="isLoading" class="text-center py-16">
        <i class="fa-solid fa-spinner fa-spin text-4xl text-primary"></i>
        <p class="text-coffee-medium mt-4">Memuat testimoni...</p>
      </div>
      <div v-else class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        <div v-for="testimonial in testimonials" :key="testimonial.id" class="group">
          <div
            class="relative bg-gradient-to-br from-light to-secondary/30 rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border-2 border-transparent hover:border-accent">
            <!-- Quote Icon -->
            <div
              class="absolute -top-4 -left-4 w-16 h-16 bg-gradient-to-br from-accent to-accent-600 rounded-2xl flex items-center justify-center shadow-lg group-hover:rotate-12 transition-transform">
              <i class="fa-solid fa-quote-left text-2xl text-light"></i>
            </div>

            <!-- Rating -->
            <div class="flex items-center gap-1 mb-4 mt-6">
              <i v-for="star in 5" :key="star" class="fa-solid fa-star text-lg"
                :class="star <= 5 ? 'text-accent' : 'text-coffee-light'"></i>
            </div>

            <!-- Content -->
            <p class="text-coffee-dark leading-relaxed mb-6 italic">
              {{ testimonial.content }}
            </p>

            <!-- Author Info -->
            <div class="flex items-center gap-4 pt-4 border-t-2 border-coffee-light/30">
              <div
                class="w-14 h-14 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-light font-bold text-xl shadow-lg">
                {{ getInitials(testimonial.name) }}
              </div>
              <div>
                <div class="font-bold text-dark">{{ testimonial.name }}</div>
                <div class="text-sm text-coffee-medium">{{ testimonial.role }}</div>
              </div>
            </div>

            <!-- Coffee Stain Decoration -->
            <div class="absolute bottom-4 right-4 w-20 h-20 bg-primary/5 rounded-full blur-xl"></div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, watch, onMounted } from 'vue';
import axios from 'axios';
import API_ENDPOINTS from '@/config/api';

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
  badge: 'Testimoni',
  title: 'Apa Kata Mereka?',
  subtitle: 'Kepuasan klien adalah prioritas utama kami. Berikut pengalaman mereka bersama kami.',
};

const sectionState = ref({ ...baseSection });
const testimonials = ref([]);
const isLoading = ref(true);

const getInitials = (name) => {
  if (!name) return '?';
  const parts = name.split(' ');
  if (parts.length >= 2) {
    return (parts[0][0] + parts[1][0]).toUpperCase();
  }
  return name.substring(0, 2).toUpperCase();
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

const stripHtml = (html) => {
  if (!html) return '';
  const doc = new DOMParser().parseFromString(html, 'text/html');
  return doc.body.textContent || '';
};

const formatContent = (content) => {
  const text = stripHtml(content);
  return `"${text}"`;
};

const applyContentFromProps = () => {
  const cached = getCachedHomeData();
  const source =
    (props.pageData && Object.keys(props.pageData || {}).length && props.pageData) ||
    cached ||
    {};

  const getField = (obj, key1, key2) => (obj ? obj[key1] || obj[key2] || '' : '');

  const badgeObj = getItemByTag('testimoni_badge15', source)[0] || {};
  const titleObj = getItemByTag('testimoni_title15', source)[0] || {};

  sectionState.value = {
    badge: getField(badgeObj, 'title', 'content') || baseSection.badge,
    title: getField(titleObj, 'title', 'heading') || baseSection.title,
    subtitle: getField(titleObj, 'content', 'subtitle') || baseSection.subtitle,
  };
};

const fetchTestimonials = async () => {
  isLoading.value = true;
  try {
    const response = await axios.get(API_ENDPOINTS.testimonials);
    const data = response?.data?.data || response?.data || [];

    testimonials.value = (Array.isArray(data) ? data : []).map(item => ({
      id: item.id,
      name: item.author_name || item.title || 'Anonim',
      role: item.author_position || item.excerpt || '',
      avatar: item.thumbnail_url || null,
      content: formatContent(item.content || ''),
    }));
  } catch (error) {
    console.warn('Failed to fetch testimonials, using defaults', error);
    testimonials.value = [
      {
        id: 1,
        name: 'Sarah Johnson',
        role: 'Coffee Enthusiast',
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop',
        content: '"Kopi terbaik yang pernah saya coba! Barista yang ramah dan suasana yang nyaman membuat saya selalu kembali lagi."',
      },
      {
        id: 2,
        name: 'Michael Chen',
        role: 'Food Blogger',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop',
        content: '"Tempat yang sempurna untuk bekerja sambil menikmati kopi berkualitas. WiFi cepat dan suasana tenang."',
      },
      {
        id: 3,
        name: 'Amanda Rodriguez',
        role: 'Freelancer',
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop',
        content: '"Menu yang beragam dan harga yang reasonable. Saya suka banget cold brew mereka!"',
      },
    ];
  } finally {
    isLoading.value = false;
  }
};

watch(
  () => props.pageData,
  () => applyContentFromProps(),
  { deep: true, immediate: true }
);

onMounted(() => {
  applyContentFromProps();
  fetchTestimonials();
});
</script>
