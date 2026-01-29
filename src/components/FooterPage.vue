<template>
  <footer class="relative bg-gradient-to-br from-dark via-coffee-dark to-primary text-light overflow-hidden">
    <!-- Decorative Background -->
    <div class="absolute inset-0 opacity-10">
      <div class="absolute top-20 left-10 w-40 h-40 bg-accent rounded-full blur-3xl"></div>
      <div class="absolute bottom-20 right-10 w-32 h-32 bg-secondary rounded-full blur-3xl"></div>
    </div>

    <!-- Main Footer Content -->
    <div class="section-container relative z-10 pt-16 pb-8">
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
        <!-- Company Info -->
        <div class="space-y-6">
          <div class="flex items-center gap-3">
            <img v-if="logo" :src="logo" alt="Logo" class="h-12 w-auto" />
            <span class="text-2xl font-bold text-secondary">{{ siteTitle }}</span>
          </div>
          <p class="text-secondary/80 leading-relaxed">
            {{ footerDescription }}
          </p>
          <!-- Social Media -->
          <div class="flex gap-3">
            <a v-for="social in socialLinks" :key="social.icon" :href="social.link"
              class="w-11 h-11 rounded-xl bg-light/10 hover:bg-accent text-light flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-accent/30">
              <i class="fab" :class="social.icon"></i>
            </a>
          </div>
        </div>

        <!-- Quick Links -->
        <div>
          <h3 class="text-xl font-bold text-secondary mb-6 flex items-center gap-2">
            <i class="fa-solid" :class="sectionTitles.quickLinks.icon"></i>
            {{ sectionTitles.quickLinks.title }}
          </h3>
          <ul class="space-y-3">
            <li v-for="item in quickLinks" :key="item.title">
              <a :href="item.path"
                class="text-secondary/80 hover:text-accent transition-colors flex items-center gap-2 group">
                <i class="fa-solid fa-chevron-right text-xs group-hover:translate-x-1 transition-transform"></i>
                {{ item.title }}
              </a>
            </li>
          </ul>
        </div>

        <!-- Our Services -->
        <div>
          <h3 class="text-xl font-bold text-secondary mb-6 flex items-center gap-2">
            <i class="fa-solid" :class="sectionTitles.services.icon"></i>
            {{ sectionTitles.services.title }}
          </h3>
          <ul class="space-y-3">
            <li v-for="service in services" :key="service">
              <div class="text-secondary/80 flex items-center gap-2">
                <i class="fa-solid fa-check text-accent text-sm"></i>
                {{ service }}
              </div>
            </li>
          </ul>
        </div>

        <!-- Contact Info -->
        <div>
          <h3 class="text-xl font-bold text-secondary mb-6 flex items-center gap-2">
            <i class="fa-solid" :class="sectionTitles.contact.icon"></i>
            {{ sectionTitles.contact.title }}
          </h3>
          <ul class="space-y-4">
            <li v-for="info in contactInfo" :key="info.title" class="flex items-start gap-3">
              <i class="fa-solid text-accent mt-1" :class="info.icon"></i>
              <a v-if="info.link" :href="info.link" class="text-secondary/80 hover:text-accent transition-colors">
                {{ info.title }}
              </a>
              <span v-else class="text-secondary/80">
                {{ info.title }}
              </span>
            </li>
          </ul>
        </div>
      </div>

      <!-- Newsletter Section -->
      <!-- <div class="border-t-2 border-light/10 pt-12 pb-8">
        <div class="max-w-2xl mx-auto text-center">
          <h3 class="text-2xl font-bold text-secondary mb-4">
            <i class="fa-solid fa-bell mr-2"></i>
            Subscribe Newsletter
          </h3>
          <p class="text-secondary/80 mb-6">
            Dapatkan update terbaru tentang promo dan menu baru kami
          </p>
          <form @submit.prevent="handleNewsletter" class="flex gap-3 max-w-md mx-auto">
            <input v-model="newsletterEmail" type="email" required placeholder="your@email.com"
              class="flex-1 px-5 py-3 rounded-full bg-light/10 backdrop-blur-sm border-2 border-light/20 focus:border-accent focus:ring-4 focus:ring-accent/20 outline-none text-light placeholder-secondary/50 transition-all" />
            <button type="submit"
              class="px-6 py-3 rounded-full bg-gradient-to-r from-accent to-accent-600 text-dark font-bold hover:shadow-xl hover:shadow-accent/30 hover:scale-105 transition-all duration-300">
              <i class="fa-solid fa-paper-plane"></i>
            </button>
          </form>
        </div>
      </div> -->

      <!-- Bottom Bar -->
      <div class="border-t-2 border-light/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
        <p class="text-secondary/70 text-sm">
          &copy; {{ currentYear }} {{ siteTitle }}. All rights reserved.
        </p>
        <div class="flex gap-6 text-sm">
          <a href="#" class="text-secondary/70 hover:text-accent transition-colors">Privacy Policy</a>
          <a href="#" class="text-secondary/70 hover:text-accent transition-colors">Terms of Service</a>
          <a href="#" class="text-secondary/70 hover:text-accent transition-colors">Cookie Policy</a>
        </div>
      </div>
    </div>

    <!-- Coffee Bean Decoration -->
    <div class="absolute bottom-0 left-0 text-light/5 text-9xl transform -rotate-12">
      <i class="fa-solid fa-mug-hot"></i>
    </div>
  </footer>
</template>

<script setup>
import { ref, computed, inject, onMounted, watch } from 'vue';
import axios from 'axios';
import API_ENDPOINTS, { API_URL } from '@/config/api';

const FOOTER_PAGE = 'Footer';
const FOOTER_STORAGE_KEY = `customPageData:${FOOTER_PAGE}`;

/* global defineProps */
const props = defineProps({
  settings: { type: Object, default: () => ({}) },
  menuItems: { type: Array, default: () => [] },
  pageData: { type: Object, default: () => ({}) },
});

const siteInfo = inject('siteInfo', {});
const logo = ref('');
// const newsletterEmail = ref('');
const footerDescription = ref('Menghadirkan dimsum mentai dengan bahan segar berkualitas dan resep autentik sejak 2018.');

const currentYear = computed(() => new Date().getFullYear());
const siteTitle = computed(() => props.settings?.site_title || siteInfo?.site_title || 'Dimsum Mentai Sisi');

// Default values
const defaultQuickLinks = [
  { title: 'Homes', path: '#' },
  { title: 'About', path: '/#/#about' },
  { title: 'Outlet', path: '/#/listing' },
  { title: 'FAQ', path: '/#/faq' },
  { title: 'Contact', path: '/#/contact' },
];

const defaultServices = [
  'Dine Ins',
  'Take Away',
  'Delivery Service',
  'Catering',
  'Private Events',
];

const defaultSocialLinks = [
  { icon: 'fa-facebook-f', link: '#' },
  { icon: 'fa-instagram', link: '#' },
  { icon: 'fa-twitter', link: '#' },
  { icon: 'fa-youtube', link: '#' },
  { icon: 'fa-whatsapp', link: '#' },
];

const defaultContactInfo = [
  { title: 'info@dimsummentaisisi.id', link: 'mailto:info@dimsummentaisisi.id', icon: 'fa-envelope' },
  { title: '+62 812-3456-7890', link: 'tel:+6281234567890', icon: 'fa-phone' },
  { title: 'Jl. Raya No. 123, Jakarta Selatan, Indonesia', icon: 'fa-map-marker-alt' },
];

const quickLinks = ref([...defaultQuickLinks]);
const services = ref([...defaultServices]);
const socialLinks = ref([...defaultSocialLinks]);
const contactInfo = ref([...defaultContactInfo]);

// Section titles with icons
const sectionTitles = ref({
  quickLinks: { title: 'Quick Links', icon: 'fa-link' },
  services: { title: 'Layanan', icon: 'fa-solid fa-concierge-bell' },
  contact: { title: 'Kontak', icon: 'fa-address-book' },
});

// Helper functions
const getCachedFooterData = () => {
  if (typeof window === 'undefined') return null;
  try {
    const raw = localStorage.getItem(FOOTER_STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch (error) {
    console.warn('Failed to read cached footer data', error);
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
  const cached = getCachedFooterData();
  const source =
    (props.pageData && Object.keys(props.pageData || {}).length && props.pageData) ||
    cached ||
    {};

  const getField = (obj, key1, key2) => (obj ? obj[key1] || obj[key2] || '' : '');

  // Get footer main description
  const mainObj = getItemByTag('footer_main16', source)[0] || {};
  if (getField(mainObj, 'title', 'content')) {
    footerDescription.value = getField(mainObj, 'title', 'content');
  }

  // Get section titles (Quick Links, Layanan, Kontak)
  const titlesArray = getItemByTag('footer_title16', source) || [];
  if (titlesArray.length > 0) {
    titlesArray.forEach(item => {
      const title = item.title || '';
      const icon = item.icon || '';

      // Map based on title content
      if (title.toLowerCase().includes('quick') || title.toLowerCase().includes('link')) {
        sectionTitles.value.quickLinks = { title, icon: icon || 'fa-link' };
      } else if (title.toLowerCase().includes('layanan') || title.toLowerCase().includes('service')) {
        sectionTitles.value.services = { title, icon: icon || 'fa-concierge-bell' };
      } else if (title.toLowerCase().includes('kontak') || title.toLowerCase().includes('contact')) {
        sectionTitles.value.contact = { title, icon: icon || 'fa-address-book' };
      }
    });
  }

  // Get social icons
  const iconsArray = getItemByTag('footer_icon16', source) || [];
  if (iconsArray.length > 0) {
    socialLinks.value = iconsArray.map(item => ({
      icon: item.icon || 'fa-circle',
      link: item.link || item.Link || '#',
    }));
  }

  // Get quick links
  const linksArray = getItemByTag('footer_links16', source) || [];
  if (linksArray.length > 0) {
    quickLinks.value = linksArray.map(item => ({
      title: item.title || item.name || '',
      path: item.link || item.Link || '#',
    }));
  }

  // Get services/layanan
  const servicesArray = getItemByTag('footer_layanan16', source) || [];
  if (servicesArray.length > 0) {
    services.value = servicesArray.map(item => item.title || item.name || '').filter(Boolean);
  }

  // Get contact info
  const kontakArray = getItemByTag('footer_kontak16', source) || [];
  if (kontakArray.length > 0) {
    contactInfo.value = kontakArray.map(item => ({
      title: item.title || item.content || '',
      link: item.link || item.Link || '',
      icon: item.icon || 'fa-circle',
    }));
  }
};

const joinUrl = (base, path) => {
  if (!base || !path) return path || '';
  if (/^https?:\/\//i.test(path)) return path;
  return `${base.replace(/\/$/, '')}/${String(path).replace(/^\//, '')}`;
};

const fetchLogo = async () => {
  try {
    const res = await axios.get(API_ENDPOINTS.settingLogo);
    const raw = res?.data?.data || res?.data || {};
    const candidate = raw.logo || raw.icon || raw.value;
    if (candidate) {
      logo.value = /^https?:\/\//i.test(candidate) ? candidate : joinUrl(API_URL, candidate);
    }
  } catch (error) {
    logo.value = props.settings?.logo || siteInfo?.logo || '';
  }
};

// const handleNewsletter = () => {
//   alert('Terima kasih sudah subscribe! Kami akan mengirimkan update terbaru ke email Anda.');
//   newsletterEmail.value = '';
// };

watch(
  () => props.pageData,
  () => applyContentFromProps(),
  { deep: true, immediate: true }
);

onMounted(() => {
  fetchLogo();
  applyContentFromProps();
});
</script>
