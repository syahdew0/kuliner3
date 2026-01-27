<template>
  <div class="min-h-screen bg-slate-50">
    <!-- Hero Header -->
    <div class="bg-gradient-to-r from-slate-900 via-slate-800 to-primary text-white py-16">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <span class="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/15 text-xs uppercase tracking-widest">
          {{ sectionState.badge }}
        </span>
        <h1 class="text-4xl md:text-5xl font-bold mb-4 mt-4">{{ sectionState.title }}</h1>
        <p class="text-xl text-white/90">{{ sectionState.subtitle }}</p>
      </div>
    </div>

    <!-- Content -->
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <!-- Contact Info -->
        <div class="space-y-6">
          <div class="bg-white rounded-2xl shadow-lg p-8">
            <h2 class="text-2xl font-bold text-slate-900 mb-6">Informasi Kontak</h2>

            <div class="space-y-6">
              <div v-for="info in sectionState.info" :key="info.title" class="flex items-start gap-4">
                <div class="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <img v-if="isImageIcon(info.icon)" :src="info.icon" :alt="info.title" class="h-6 w-6 object-contain" />
                  <i v-else class="fas text-primary text-xl" :class="info.icon"></i>
                </div>
                <div>
                  <h3 class="font-bold text-slate-900 mb-1">{{ info.title }}</h3>
                  <a v-if="info.link" :href="info.link" class="text-slate-600 hover:text-primary">
                    {{ info.content }}
                  </a>
                  <p v-else class="text-slate-600">{{ info.content }}</p>
                </div>
              </div>
            </div>
          </div>

          <!-- Social Media -->
          <div class="bg-white rounded-2xl shadow-lg p-8">
            <h2 class="text-2xl font-bold text-slate-900 mb-6">Ikuti Kami</h2>
            <div class="flex gap-4">
              <a
                v-for="social in sectionState.socials"
                :key="social.icon"
                :href="social.link"
                class="w-12 h-12 rounded-full bg-primary/10 hover:bg-primary text-primary hover:text-white flex items-center justify-center transition-colors"
              >
                <i class="fab" :class="social.icon"></i>
              </a>
            </div>
          </div>
        </div>

        <!-- Contact Form -->
        <div class="bg-white rounded-2xl shadow-lg p-8">
          <h2 class="text-2xl font-bold text-slate-900 mb-6">Kirim Pesan</h2>

          <form @submit.prevent="handleSubmit" class="space-y-6">
            <div>
              <label class="block text-sm font-semibold text-slate-900 mb-2">Nama Lengkap</label>
              <input
                v-model="form.name"
                type="text"
                required
                class="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition"
                placeholder="Masukkan nama Anda"
              />
            </div>

            <div>
              <label class="block text-sm font-semibold text-slate-900 mb-2">Email</label>
              <input
                v-model="form.email"
                type="email"
                required
                class="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition"
                placeholder="nama@email.com"
              />
            </div>

            <div>
              <label class="block text-sm font-semibold text-slate-900 mb-2">No. Telepon</label>
              <input
                v-model="form.phone"
                type="tel"
                class="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition"
                placeholder="08123456789"
              />
            </div>

            <div>
              <label class="block text-sm font-semibold text-slate-900 mb-2">Subjek</label>
              <select
                v-model="form.subject"
                required
                class="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition"
              >
                <option value="">Pilih Subjek</option>
                <option v-for="subject in sectionState.subjects" :key="subject" :value="subject">
                  {{ subject }}
                </option>
              </select>
            </div>

            <div>
              <label class="block text-sm font-semibold text-slate-900 mb-2">Pesan</label>
              <textarea
                v-model="form.message"
                required
                rows="6"
                class="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition resize-none"
                placeholder="Tulis pesan Anda..."
              ></textarea>
            </div>

            <button type="submit" class="btn-primary w-full justify-center">
              <i class="fas fa-paper-plane"></i>
              Kirim Pesan
            </button>
          </form>
        </div>
      </div>

      <!-- Map (Optional) -->
      <div class="mt-8 bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-100">
        <iframe
          v-if="sectionState.mapUrl"
          class="w-full h-64 lg:h-80"
          frameborder="0"
          scrolling="no"
          marginheight="0"
          marginwidth="0"
          :src="sectionState.mapUrl"
        ></iframe>
        <div v-else class="h-64 lg:h-80 bg-slate-200 flex items-center justify-center">
          <div class="text-center">
            <i class="fas fa-map-marked-alt text-4xl text-slate-400 mb-2"></i>
            <p class="text-slate-500">Peta Lokasi</p>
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
  title: 'Mari terhubung dengan Arunika Coffeehouse',
  subtitle: 'Kami siap membantu Anda. Hubungi kami melalui salah satu cara di bawah ini.',
  mapUrl: '',
  info: [
    {
      title: 'Telepon',
      content: '+62 812-3456-7890',
      link: 'tel:+6281234567890',
      icon: 'fa-phone',
    },
    {
      title: 'Email',
      content: 'info@coffeeshop.id',
      link: 'mailto:info@coffeeshop.id',
      icon: 'fa-envelope',
    },
    {
      title: 'Alamat',
      content: 'Jl. Raya No. 123, Jakarta Selatan, Indonesia',
      link: '#',
      icon: 'fa-map-marker-alt',
    },
    {
      title: 'Jam Operasional',
      content: 'Senin - Jumat: 08:00 - 21:00 | Sabtu - Minggu: 09:00 - 22:00',
      link: '',
      icon: 'fa-clock',
    },
  ],
  subjects: ['Pertanyaan Umum', 'Reservasi', 'Kerja Sama', 'Karier', 'Lainn'],
  socials: [
    { icon: 'fa-facebook-f', link: '#' },
    { icon: 'fa-instagram', link: '#' },
    { icon: 'fa-twitter', link: '#' },
    { icon: 'fa-youtube', link: '#' },
    { icon: 'fa-whatsapp', link: '#' },
  ],
};

const form = ref({
  name: '',
  email: '',
  phone: '',
  subject: '',
  message: '',
});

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

  const badgeObj = getItemByTag('contact_home_badge14', source)[0] || {};
  const mainObj = getItemByTag('contact_home_main14', source)[0] || {};
  const infoArray = getItemByTag('contact_home_info14', source) || [];
  const optionArray = getItemByTag('contact_home_optionCafe14', source) || [];
  const mapObj = getItemByTag('contact_home_map14', source)[0] || {};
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

  const subjects = optionArray.map((item) =>
    item.title || item.name || ''
  ).filter(Boolean);

  sectionState.value = {
    badge: getField(badgeObj, 'title', 'content') || baseSection.badge,
    title: getField(mainObj, 'title', 'heading') || baseSection.title,
    subtitle: getField(mainObj, 'content', 'subtitle') || baseSection.subtitle,
    mapUrl: getField(mapObj, 'link', 'Link') || baseSection.mapUrl,
    info: info.length ? info : baseSection.info,
    subjects: subjects.length ? subjects.filter(Boolean) : baseSection.subjects,
    socials: baseSection.socials,
  };
};

const handleSubmit = () => {
  alert('Terima kasih! Pesan Anda telah dikirim. Tim kami akan segera menghubungi Anda.');
  form.value = { name: '', email: '', phone: '', subject: '', message: '' };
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
