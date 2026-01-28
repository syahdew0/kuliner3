<template>
  <main class="bg-white text-slate-900">
    <section id="home">
      <HeroSection :page-data="pageData" />
    </section>
    <section id="about">
      <AboutSection :page-data="pageData" />
    </section>
    <section id="properties">
      <CafeListSection :page-data="pageData" />
    </section>
    <section id="featured">
      <FeaturedCafeSection :page-data="pageData" />
    </section>
    <section id="services">
      <ServicesSection :page-data="pageData" />
    </section>
    <section id="testimonials">
      <TestimonialsSection />
    </section>
    <section id="faq">
      <FAQSection :page-data="pageData" />
    </section>
    <section id="contact">
      <ContactSection :page-data="pageData" />
    </section>
  </main>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import axios from 'axios';
import { API_ENDPOINTS } from '@/config/api';
import HeroSection from '@/components/sections/HeroSection.vue';
import AboutSection from '@/components/sections/AboutSection.vue';
import CafeListSection from '@/components/sections/CafeListSection.vue';
import FeaturedCafeSection from '@/components/sections/FeaturedCafeSection.vue';
import ServicesSection from '@/components/sections/ServicesSection.vue';
import TestimonialsSection from '@/components/sections/TestimonialsSection.vue';
import FAQSection from '@/components/sections/FAQSection.vue';
import ContactSection from '@/components/sections/ContactSection.vue';

const HOME_PAGE = 'Home';
const HOME_STORAGE_KEY = `customPageData:${HOME_PAGE}`;

const pageData = ref({});

const cachePageData = (data) => {
  try {
    localStorage.setItem(HOME_STORAGE_KEY, JSON.stringify(data));
  } catch (error) {
    console.warn('Failed to cache page data', error);
  }
};

const loadCachedPageData = () => {
  try {
    const raw = localStorage.getItem(HOME_STORAGE_KEY);
    if (raw) {
      pageData.value = JSON.parse(raw);
    }
  } catch (error) {
    console.warn('Failed to read cached page data', error);
  }
};

const fetchPageData = async () => {
  try {
    const response = await axios.get(API_ENDPOINTS.customPages, {
      params: { isFrontend: true, page: HOME_PAGE },
    });
    const data = response?.data?.data || response?.data || {};
    pageData.value = data;
    cachePageData(data);
  } catch (error) {
    console.warn('Failed to fetch page data, using cached', error);
    loadCachedPageData();
  }
};

onMounted(() => {
  loadCachedPageData();
  fetchPageData();
});
</script>
