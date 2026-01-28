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
            Menghadirkan pengalaman kopi terbaik dengan biji pilihan dan barista berpengalaman sejak 2014.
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
            <i class="fa-solid fa-link"></i>
            Quick Links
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
            <i class="fa-solid fa-mug-hot"></i>
            Layanan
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
            <i class="fa-solid fa-address-book"></i>
            Kontak
          </h3>
          <ul class="space-y-4">
            <li class="flex items-start gap-3">
              <i class="fa-solid fa-envelope text-accent mt-1"></i>
              <a href="mailto:info@coffeeshop.id" class="text-secondary/80 hover:text-accent transition-colors">
                info@coffeeshop.id
              </a>
            </li>
            <li class="flex items-start gap-3">
              <i class="fa-solid fa-phone text-accent mt-1"></i>
              <a href="tel:+6281234567890" class="text-secondary/80 hover:text-accent transition-colors">
                +62 812-3456-7890
              </a>
            </li>
            <li class="flex items-start gap-3">
              <i class="fa-solid fa-map-marker-alt text-accent mt-1"></i>
              <span class="text-secondary/80">
                Jl. Raya No. 123<br />Jakarta Selatan, Indonesia
              </span>
            </li>
          </ul>
        </div>
      </div>

      <!-- Newsletter Section -->
      <div class="border-t-2 border-light/10 pt-12 pb-8">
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
      </div>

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
import { ref, computed, inject, onMounted } from 'vue';
import axios from 'axios';
import API_ENDPOINTS, { API_URL } from '@/config/api';

/* global defineProps */
const props = defineProps({
  settings: { type: Object, default: () => ({}) },
  menuItems: { type: Array, default: () => [] },
});

const siteInfo = inject('siteInfo', {});
const logo = ref('');
const newsletterEmail = ref('');

const currentYear = computed(() => new Date().getFullYear());
const siteTitle = computed(() => props.settings?.site_title || siteInfo?.site_title || 'Coffee Shop');

const quickLinks = ref([
  { title: 'Home', path: '#' },
  { title: 'About', path: '/#/#about' },
  { title: 'Menu', path: '#' },
  { title: 'Outlet', path: '/#/listing' },
  { title: 'Contact', path: '/#/contact' },
]);

const services = ref([
  'Dine In',
  'Take Away',
  'Delivery Service',
  'Catering',
  'Private Events',
]);

const socialLinks = ref([
  { icon: 'fa-facebook-f', link: '#' },
  { icon: 'fa-instagram', link: '#' },
  { icon: 'fa-twitter', link: '#' },
  { icon: 'fa-youtube', link: '#' },
  { icon: 'fa-whatsapp', link: '#' },
]);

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

const handleNewsletter = () => {
  alert('Terima kasih sudah subscribe! Kami akan mengirimkan update terbaru ke email Anda.');
  newsletterEmail.value = '';
};

onMounted(() => {
  fetchLogo();
});
</script>
