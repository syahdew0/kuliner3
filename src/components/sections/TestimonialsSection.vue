

<template>
  <section class="relative py-16 px-4 sm:py-20 lg:py-24 bg-gradient-to-br from-slate-50 via-amber-50 to-orange-100 overflow-hidden">
    <!-- Background Decorations -->
    <div class="absolute inset-0 overflow-hidden pointer-events-none">
      <div class="absolute -top-40 -right-40 w-80 h-80 bg-amber-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob"></div>
      <div class="absolute -bottom-40 -left-40 w-80 h-80 bg-orange-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000"></div>
      <div class="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-rose-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-4000"></div>
    </div>

    <div class="relative max-w-7xl mx-auto">
      <!-- Section Header -->
      <div class="text-center mb-12 sm:mb-16 lg:mb-20">
        <span 
          v-if="sectionState.badge" 
          class="inline-block px-4 py-2 sm:px-6 sm:py-2 mb-4 text-xs sm:text-sm font-semibold tracking-wider text-white uppercase bg-gradient-to-r from-amber-600 to-orange-600 rounded-full shadow-lg transform hover:scale-105 transition-transform duration-300"
        >
          {{ sectionState.badge }}
        </span>
        
        <h2 class="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 mb-4 sm:mb-6 leading-tight">
          {{ sectionState.title }}
        </h2>
        
        <p class="text-base sm:text-lg lg:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed px-4">
          {{ sectionState.subtitle }}
        </p>
      </div>

      <!-- Loading State -->
      <div v-if="isLoading" class="flex flex-col items-center justify-center py-16 sm:py-20">
        <div class="relative">
          <div class="w-16 h-16 border-4 border-amber-200 border-t-amber-600 rounded-full animate-spin"></div>
          <div class="absolute top-0 left-0 w-16 h-16 border-4 border-transparent border-t-orange-400 rounded-full animate-spin" style="animation-duration: 1.5s;"></div>
        </div>
        <p class="mt-6 text-gray-600 font-medium">Memuat testimoni...</p>
      </div>

      <!-- Error State -->
      <div 
        v-else-if="error && !hasTestimonials" 
        class="flex flex-col items-center justify-center py-16 sm:py-20 px-4"
      >
        <div class="bg-red-50 border border-red-200 rounded-lg p-6 sm:p-8 max-w-md w-full text-center">
          <svg class="w-12 h-12 text-red-500 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
          </svg>
          <p class="text-red-800 mb-6 font-medium">{{ error }}</p>
          <button 
            @click="fetchTestimonials" 
            class="inline-flex items-center px-6 py-3 bg-gradient-to-r from-amber-600 to-orange-600 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
          >
            <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path>
            </svg>
            Coba Lagi
          </button>
        </div>
      </div>

      <!-- Testimonials Grid -->
      <div 
        v-else-if="hasTestimonials" 
        class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
      >
        <div
          v-for="testimonial in testimonials"
          :key="testimonial.id"
          class="group relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden"
        >
          <!-- Top Gradient Border -->
          <div class="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-amber-500 via-orange-500 to-rose-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
          
          <!-- Card Content -->
          <div class="p-6 sm:p-8 flex flex-col h-full">
            <!-- Quote Icon -->
            <div class="mb-4">
              <svg class="w-10 h-10 text-amber-200 group-hover:text-amber-300 transition-colors duration-300" fill="currentColor" viewBox="0 0 24 24">
                <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z"/>
              </svg>
            </div>
            
            <!-- Testimonial Text -->
            <div class="flex-1 mb-6">
              <p class="text-gray-700 leading-relaxed italic text-sm sm:text-base">
                {{ formatContent(testimonial.content) }}
              </p>
            </div>

            <!-- Footer -->
            <div class="pt-6 border-t border-gray-100">
              <div class="flex items-center justify-between">
                <!-- Author Info -->
                <div class="flex items-center space-x-3">
                  <div class="flex-shrink-0">
                    <img
                      v-if="testimonial.avatar"
                      :src="testimonial.avatar"
                      :alt="testimonial.name"
                      class="w-12 h-12 rounded-full object-cover ring-2 ring-amber-100 group-hover:ring-amber-300 transition-all duration-300"
                      loading="lazy"
                      @error="(e) => handleImageError(e, testimonial.name)"
                    />
                    <div 
                      v-else 
                      class="w-12 h-12 rounded-full bg-gradient-to-br from-amber-600 to-orange-600 flex items-center justify-center text-white font-bold text-lg ring-2 ring-amber-100 group-hover:ring-amber-300 transition-all duration-300"
                    >
                      {{ testimonial.name.charAt(0).toUpperCase() }}
                    </div>
                  </div>
                  
                  <div class="flex-1 min-w-0">
                    <h4 class="text-sm sm:text-base font-bold text-gray-900 truncate">
                      {{ testimonial.name }}
                    </h4>
                    <p v-if="testimonial.role" class="text-xs sm:text-sm text-gray-500 truncate">
                      {{ testimonial.role }}
                    </p>
                  </div>
                </div>

                <!-- Rating Stars -->
                <div class="flex space-x-0.5 flex-shrink-0 ml-2">
                  <svg 
                    v-for="i in 5" 
                    :key="i" 
                    class="w-4 h-4 text-yellow-400 fill-current" 
                    viewBox="0 0 20 20"
                  >
                    <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"/>
                  </svg>
                </div>
              </div>
            </div>
          </div>

          <!-- Hover Effect Overlay -->
          <div class="absolute inset-0 bg-gradient-to-br from-amber-600/5 to-orange-600/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
        </div>
      </div>

      <!-- Empty State -->
      <div 
        v-else 
        class="flex flex-col items-center justify-center py-16 sm:py-20 px-4"
      >
        <div class="text-center max-w-md">
          <svg class="w-20 h-20 text-gray-300 mx-auto mb-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"></path>
          </svg>
          <p class="text-lg text-gray-600 font-medium">Belum ada testimoni tersedia.</p>
          <p class="text-sm text-gray-500 mt-2">Testimoni akan muncul di sini setelah ditambahkan.</p>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
/* Animation for blob backgrounds */
@keyframes blob {
  0%, 100% {
    transform: translate(0, 0) scale(1);
  }
  25% {
    transform: translate(20px, -50px) scale(1.1);
  }
  50% {
    transform: translate(-20px, 20px) scale(0.9);
  }
  75% {
    transform: translate(50px, 50px) scale(1.05);
  }
}

.animate-blob {
  animation: blob 20s infinite;
}

.animation-delay-2000 {
  animation-delay: 2s;
}

.animation-delay-4000 {
  animation-delay: 4s;
}
</style>

<script setup>
import { ref, computed, watch, onMounted } from 'vue';
import axios from 'axios';
import API_ENDPOINTS from '@/config/api';

// Constants
const HOME_PAGE = 'Home';
const HOME_STORAGE_KEY = `customPageData:${HOME_PAGE}`;

const DEFAULT_SECTION = {
  badge: 'Testimoni',
  title: 'Cerita dari pelanggan setia',
  subtitle: 'Pengalaman mereka di Arunika Coffeehouse, dari kopi pagi hingga meeting sore.',
};

const DEFAULT_TESTIMONIALS = [
  {
    id: 1,
    name: 'Nadia Pratama',
    role: 'Product Designer',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop',
    content: 'Latte art-nya konsisten, barista ramah, dan suasananya pas untuk fokus kerja.',
  },
  {
    id: 2,
    name: 'Rafi Mahendra',
    role: 'Founder Startup',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop',
    content: 'Ruang meeting kecilnya nyaman, wifi cepat, dan kopi selalu segar.',
  },
  {
    id: 3,
    name: 'Anya Lestari',
    role: 'Content Creator',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop',
    content: 'Aku suka pilihan single origin-nya. Espresso-nya clean dan fruity.',
  },
];

// Props
/* global defineProps */
// eslint-disable-next-line no-undef
const props = defineProps({
  pageData: {
    type: Object,
    default: () => ({}),
  },
});

// State
const sectionState = ref({ ...DEFAULT_SECTION });
const testimonials = ref([]);
const isLoading = ref(true);
const error = ref(null);

// Computed
const hasTestimonials = computed(() => testimonials.value.length > 0);

// Utilities
const parseJSON = (data) => {
  if (!data) return null;
  if (typeof data === 'string') {
    try {
      return JSON.parse(data);
    } catch {
      return null;
    }
  }
  return data;
};

const getCachedHomeData = () => {
  if (typeof window === 'undefined') return null;
  
  try {
    const raw = localStorage.getItem(HOME_STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch (error) {
    console.warn('[TestimonialsSection] Failed to read cached home data:', error);
    return null;
  }
};

const getItemByTag = (tag, allData) => {
  const section = allData?.[tag];
  if (!section) return [];
  
  const parseItem = (item) => parseJSON(item) || {};
  return Array.isArray(section) ? section.map(parseItem) : [parseItem(section)];
};

const getField = (obj, ...keys) => {
  if (!obj) return '';
  
  for (const key of keys) {
    if (obj[key]) return obj[key];
  }
  
  return '';
};

const stripHtml = (html) => {
  if (!html) return '';
  
  const doc = new DOMParser().parseFromString(html, 'text/html');
  return doc.body.textContent || '';
};

const formatContent = (content) => {
  const text = stripHtml(content);
  return text ? `"${text}"` : '';
};

// Methods
const applyContentFromProps = () => {
  const cached = getCachedHomeData();
  const source = (props.pageData && Object.keys(props.pageData).length > 0) 
    ? props.pageData 
    : cached || {};

  const badgeObj = getItemByTag('testimoni_badge14', source)[0] || {};
  const titleObj = getItemByTag('testimoni_title14', source)[0] || {};

  sectionState.value = {
    badge: getField(badgeObj, 'title', 'content') || DEFAULT_SECTION.badge,
    title: getField(titleObj, 'title', 'heading') || DEFAULT_SECTION.title,
    subtitle: getField(titleObj, 'content', 'subtitle') || DEFAULT_SECTION.subtitle,
  };
};

const mapTestimonialData = (item) => ({
  id: item.id,
  name: item.author_name || item.title || 'Anonim',
  role: item.author_position || item.excerpt || '',
  avatar: item.thumbnail_url || null,
  content: item.content || '',
});

const fetchTestimonials = async () => {
  isLoading.value = true;
  error.value = null;
  
  try {
    const response = await axios.get(API_ENDPOINTS.testimonials);
    const data = response?.data?.data || response?.data || [];

    const rawTestimonials = Array.isArray(data) ? data : [];
    testimonials.value = rawTestimonials.map(mapTestimonialData);
    
    // Fallback to default if no data
    if (testimonials.value.length === 0) {
      testimonials.value = DEFAULT_TESTIMONIALS;
    }
  } catch (err) {
    console.warn('[TestimonialsSection] Failed to fetch testimonials:', err);
    error.value = err.message || 'Failed to load testimonials';
    testimonials.value = DEFAULT_TESTIMONIALS;
  } finally {
    isLoading.value = false;
  }
};

const handleImageError = (event, name) => {
  event.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=667eea&color=fff&bold=true`;
};

// Watchers
watch(
  () => props.pageData,
  () => applyContentFromProps(),
  { deep: true, immediate: true }
);

// Lifecycle
onMounted(() => {
  console.log('[TestimonialsSection] Component mounted with pageData:', props.pageData);
  fetchTestimonials();
});

// Expose for template or testing
// eslint-disable-next-line no-undef
defineExpose({
  fetchTestimonials,
  sectionState,
  testimonials,
  isLoading,
});
</script>

