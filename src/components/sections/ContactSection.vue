<template>
  <div id="contact" class="min-h-screen bg-gradient-to-br from-light via-secondary/20 to-light">
    <!-- Hero Header -->
    <div class="relative bg-gradient-to-r from-dark via-primary to-coffee-dark text-light py-20 overflow-hidden">
      <!-- Decorative Elements -->
      <div class="absolute inset-0 opacity-10">
        <div class="absolute top-10 left-10 w-40 h-40 bg-accent rounded-full blur-3xl"></div>
        <div class="absolute bottom-10 right-10 w-32 h-32 bg-secondary rounded-full blur-3xl"></div>
      </div>

      <div class="section-container relative z-10">
        <span
          class="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-accent/20 backdrop-blur-sm border border-accent/30 text-accent font-semibold text-sm uppercase tracking-wider mb-6">
          <i class="fa-solid fa-ring mr-2"></i>
          {{ sectionState.badge }}
        </span>
        <h1 class="text-5xl md:text-6xl font-bold mb-6">
          {{ sectionState.title }}
        </h1>
        <p class="text-xl text-secondary/90 max-w-2xl">
          {{ sectionState.subtitle }}
        </p>
      </div>
    </div>

    <!-- Content -->
    <div class="section-container py-16">
      <div class="max-w-4xl mx-auto">
        <!-- Contact Info -->
        <div class="space-y-6">
          <!-- Contact Cards -->
          <div class="bg-light rounded-3xl shadow-xl p-8 border-2 border-coffee-light/20">
            <h2 class="text-3xl font-bold text-dark mb-8 flex items-center gap-3">
              <i class="fa-solid fa-address-book text-primary"></i>
              Informasi Kontak
            </h2>

            <div class="space-y-6">
              <div v-for="info in sectionState.info" :key="info.title"
                class="flex items-start gap-4 p-4 rounded-2xl hover:bg-secondary/30 transition-colors group">
                <div
                  class="w-14 h-14 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform shadow-lg">
                  <img v-if="isImageIcon(info.icon)" :src="info.icon" :alt="info.title"
                    class="h-7 w-7 object-contain" />
                  <i v-else class="fas text-light text-xl" :class="info.icon"></i>
                </div>
                <div class="flex-1">
                  <h3 class="font-bold text-dark mb-1 text-lg">{{ info.title }}</h3>
                  <a v-if="info.link" :href="info.link" class="text-coffee-medium hover:text-accent transition-colors">
                    {{ info.content }}
                  </a>
                  <p v-else class="text-coffee-medium">{{ info.content }}</p>
                </div>
              </div>
            </div>
          </div>

          <!-- Social Media & Map -->
          <div class="bg-light rounded-3xl shadow-xl p-8 border-2 border-coffee-light/20">
            <h2 class="text-2xl font-bold text-dark mb-6 flex items-center gap-3">
              <i class="fa-solid fa-share-nodes text-primary"></i>
              Ikuti Kami
            </h2>
            <div class="flex gap-3 mb-8">
              <a v-for="social in sectionState.socials" :key="social.icon" :href="social.link"
                class="w-14 h-14 rounded-xl bg-gradient-to-br from-primary/10 to-accent/10 hover:from-primary hover:to-accent text-primary hover:text-light flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-lg">
                <i class="fab text-xl" :class="social.icon"></i>
              </a>
            </div>

            <!-- Map -->
            <div v-if="sectionState.mapUrl"
              class="rounded-2xl overflow-hidden shadow-lg border-2 border-coffee-light/20">
              <iframe :src="sectionState.mapUrl" width="100%" height="250" style="border:0;" allowfullscreen=""
                loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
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
  badge: 'Hubungi Kami',
  title: 'Mari Berbincang Seputar Dimsum Mentai',
  subtitle: 'Kami siap melayani Anda. Hubungi kami untuk pertanyaan, reservasi, atau kerjasama bisnis dimsum mentai.',
  mapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d126920.25351692876!2d106.68942834335937!3d-6.229386800000001!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f3e945e34b9d%3A0x5371bf0fdad786a2!2sJakarta!5e0!3m2!1sen!2sid!4v1234567890123!5m2!1sen!2sid',
  info: [
    {
      title: 'Email',
      content: 'info@dimsummentaisisi.id',
      link: 'mailto:info@dimsummentaisisi.id',
      icon: 'fa-envelope',
    },
    {
      title: 'Telepon',
      content: '+62 812-3456-7890',
      link: 'tel:+6281234567890',
      icon: 'fa-phone',
    },
    {
      title: 'Alamat',
      content: '  ',
      link: '#',
      icon: 'fa-map-marker-alt',
    },
  ],

  socials: [
    { icon: 'fa-facebook-f', link: '#' },
    { icon: 'fa-instagram', link: '#' },
    { icon: 'fa-twitter', link: '#' },
    { icon: 'fa-youtube', link: '#' },
    { icon: 'fa-whatsapp', link: '#' },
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

const buildLink = (title, content, link) => {
  if (link) return link;
  if (!content) return '';
  if (title.toLowerCase().includes('email') || content.includes('@')) return `mailto:${content}`;
  if (title.toLowerCase().includes('telepon') || title.toLowerCase().includes('phone')) {
    const digits = content.replace(/[^0-9+]/g, '');
    return digits ? `tel:${digits}` : '';
  }
  return '';
};

const isImageIcon = (icon) => typeof icon === 'string' && icon.startsWith('http');

const applyContentFromProps = () => {
  const cached = getCachedHomeData();
  const source =
    (props.pageData && Object.keys(props.pageData || {}).length && props.pageData) || cached || {};
  const getField = (obj, key1, key2) => (obj ? obj[key1] || obj[key2] || '' : '');

  const badgeObj = getItemByTag('contact_home_badge16', source)[0] || {};
  const mainObj = getItemByTag('contact_home_main16', source)[0] || {};
  const infoArray = getItemByTag('contact_home_info16', source) || [];

  const mapObj = getItemByTag('contact_home_map16', source)[0] || {};

  const info = infoArray.map((item) => {
    const title = item.title || item.label || item.name || 'Info';
    const content = item.content || item.value || item.description || '';
    const link = buildLink(title, content, item.link || item.Link || '');
    return {
      title,
      content,
      link,
      icon: item.icon || 'fa-circle-info',
    };
  });



  sectionState.value = {
    badge: getField(badgeObj, 'title', 'content') || baseSection.badge,
    title: getField(mainObj, 'title', 'heading') || baseSection.title,
    subtitle: getField(mainObj, 'content', 'subtitle') || baseSection.subtitle,
    mapUrl: getField(mapObj, 'link', 'Link') || baseSection.mapUrl,
    info: info.length ? info : baseSection.info,

    socials: baseSection.socials,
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
