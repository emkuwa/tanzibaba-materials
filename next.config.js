/** @type {import('next').NextConfig} */
// Previously broken legacy ward routes (observed noindex/not-found HTML).
// Keep reversible HTTP redirects, rather than duplicate pages.
const legacyReadyMixWards = [
  "mbezi-beach",
  "tegeta",
  "bunju",
  "kawe",
  "masaki",
  "mikocheni",
  "sinza",
  "kijitonyama",
  "magomeni",
  "mwananyamala",
  "tandale",
  "manzese",
  "kunduchi",
  "msasani",
  "mabibo",
  "kimara",
  "goba",
  "kibamba",
  "ubungo-makati",
  "mbezi-juu",
  "mbezi-luis",
  "gongo-la-mboto",
  "saranga",
  "kwembe",
  "ukonga",
  "tabata",
  "kinyerezi",
  "kariakoo",
  "upanga",
  "buguruni",
  "kipawa",
  "pugu",
  "chanika",
  "vingunguti",
  "mbagala",
  "chamazi",
  "kurasini",
  "mtoni",
  "tandika",
  "charambe",
  "toangoma",
  "mjimwema",
  "kibada",
  "vijibweni",
  "tungi",
  "mkuranga"
];

const nextConfig = {
  async redirects() {
    return [...legacyReadyMixWards.map(ward => ({
      source: '/ready-mix-concrete-' + ward,
      destination: '/ready-mix-concrete-dar-es-salaam',
      permanent: false,
    })), ...['hotel-verde-zanzibar','viva-towers','vijana-towers'].map(slug => ({
      source: '/projects/' + slug, destination: '/projects', permanent: false,
    }))];
  },
  images: {
    formats: ['image/webp', 'image/avif'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    remotePatterns: [
      { protocol: 'https', hostname: 'images.unsplash.com' },
    ],
  },
};

module.exports = nextConfig;
