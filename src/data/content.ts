export const WHATSAPP_NUMBER = '6285183103489';
export const WHATSAPP_BASE_URL = `https://wa.me/${WHATSAPP_NUMBER}`;

export function buildWhatsAppUrl(message: string): string {
  return `${WHATSAPP_BASE_URL}?text=${encodeURIComponent(message)}`;
}

export interface NavItem {
  label: string;
  href: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'Layanan', href: '#layanan' },
  { label: 'Portofolio', href: '#portofolio' },
  { label: 'Paket Harga', href: '#paket-harga' },
  { label: 'Proses Kerja', href: '#proses-kerja' },
  { label: 'FAQ', href: '#faq' },
];

export const TECH_STACK = [
  { name: 'MySQL', tag: 'Backend' },
  { name: 'Laravel', tag: 'Backend' },
  { name: 'Next.js', tag: 'Fullstack' },
  { name: 'Tailwind CSS', tag: 'Styling' },
  { name: 'WordPress', tag: 'CMS' },
] as const;

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: 'building' | 'megaphone' | 'store' | 'layers';
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'company-profile',
    title: 'Company Profile',
    description:
      'Tingkatkan kredibilitas perusahaan di mata mitra B2B dan pelanggan korporat dengan profil resmi yang rapi.',
    icon: 'building',
  },
  {
    id: 'landing-page',
    title: 'Landing Page',
    description:
      'Halaman penawaran tunggal berfokus konversi tinggi untuk kampanye iklan Meta Ads dan Google Ads.',
    icon: 'megaphone',
  },
  {
    id: 'toko-online',
    title: 'Toko Online / E-Commerce',
    description:
      'Katalog produk lengkap dengan keranjang belanja, hitung ongkir otomatis, dan pembayaran QRIS maupun virtual account.',
    icon: 'store',
  },
  {
    id: 'sistem-web',
    title: 'Sistem Web Custom / POS',
    description:
      'Aplikasi web kasir, manajemen stok, portal booking, hingga sistem informasi internal sesuai alur kerja Anda.',
    icon: 'layers',
  },
];

export type PortfolioCategory = 'Semua' | 'Company Profile' | 'Landing Page' | 'Sistem Web';

export interface PortfolioProject {
  id: string;
  title: string;
  category: Exclude<PortfolioCategory, 'Semua'>;
  categoryDetail: string;
  shortDescription: string;
  fullSummary: string;
  image: string;
  client: string;
  duration: string;
  techStack: string;
  liveUrl: string;
  metrics: {
    value: string;
    label: string;
    detail: string;
  }[];
  challenge: string;
  solution: string;
  features: string[];
}

export const PORTFOLIO_CATEGORIES: PortfolioCategory[] = [
  'Semua',
  'Company Profile',
  'Landing Page',
  'Sistem Web',
];

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'rolling-door-jabodetabek',
    title: 'Rolling Door Jabodetabek',
    category: 'Company Profile',
    categoryDetail: 'Company Profile & Katalog Layanan',
    shortDescription:
      'Website profil usaha dan katalog layanan pemasangan serta perbaikan rolling door industri se-Jabodetabek dengan tombol penawaran cepat.',
    fullSummary:
      'Transformasi digital untuk spesialis fabrikasi, pemasangan, dan servis darurat rolling door industri se-Jabodetabek dengan fokus pada kemudahan permintaan survei lokasi.',
    image: '/images/rolling-door.png',
    client: 'Pangkalan Jaya Teknik ',
    duration: '8 Hari Kerja',
    techStack: 'Next.js & Tailwind CSS',
    liveUrl: 'https://www.rollingdoorjabodetabek.com/',
    metrics: [
      {
        value: '+185%',
        label: 'Permintaan Survei WhatsApp',
        detail: 'Peningkatan calon klien pabrik, gudang, dan ruko dalam 60 hari pertama.',
      },
      {
        value: '0,9 dtk',
        label: 'Kecepatan Muat Halaman',
        detail: 'Skor performa optimal di jaringan seluler 4G sehingga pengunjung tidak kabur.',
      },
      {
        value: '3 Besar',
        label: 'Peringkat Pencarian Lokal',
        detail: 'Muncul di halaman pertama Google untuk kata kunci rolling door Jabodetabek.',
      },
    ],
    challenge:
      'Sebelumnya hanya mengandalkan pemasaran mulut ke mulut dan media sosial yang tersebar sehingga calon klien korporat kesulitan melihat spesifikasi material serta bukti proyek.',
    solution:
      'Merancang company profile terstruktur dengan dokumentasi proyek asli, katalog spesifikasi transparan, dan tombol permintaan survei lokasi gratis yang terhubung langsung ke WhatsApp teknisi.',
    features: [
      'Katalog Spesifikasi Material',
      'Formulir Survei Lokasi Gratis',
      'Galeri Dokumentasi Proyek Nyata',
      'Optimasi SEO Lokal Jabodetabek',
    ],
  },
 {
    id: 'sistem-informasi-seni-budaya',
    title: 'Sistem Informasi Seni Budaya Nusantara',
    category: 'Sistem Web',
    categoryDetail: 'Edukasi & Katalog Budaya Interaktif',
    shortDescription:
      'Portal informasi kebudayaan Indonesia yang menyajikan ensiklopedia ragam kesenian daerah, galeri visual, serta formulir partisipasi publik berbasis web.',
    fullSummary:
      'Platform web interaktif yang dirancang untuk memperkenalkan dan mendokumentasikan kekayaan seni serta budaya Nusantara secara terstruktur, responsif, dan mudah diakses lintas perangkat.',
    image: '/images/senibudaya.png',
    client: 'Proyek Sistem Informasi (Unindra)',
    duration: '14 Hari Kerja',
    techStack: 'HTML5, Tailwind CSS, JavaScript & Vercel',
    liveUrl: 'https://seni-budaya-sistem-informasi.vercel.app/',
    metrics: [
      {
        value: '100%',
        label: 'Responsif Lintas Perangkat',
        detail: 'Tampilan bersih dan nyaman dibaca di layar smartphone, tablet, maupun desktop.',
      },
      {
        value: '< 1 dtk',
        label: 'Kecepatan Muat Halaman',
        detail: 'Arsitektur front-end ringan yang di-deploy di Vercel untuk akses instan.',
      },
      {
        value: 'Interaktif',
        label: 'Formulir Kontribusi Publik',
        detail: 'Terintegrasi dengan FormSubmit untuk menerima masukan dan data budaya dari pengunjung.',
      },
    ],
    challenge:
      'Informasi mengenai ragam seni tradisional dan warisan budaya sering kali tersebar dalam format teks panjang yang kurang menarik dan sulit dinavigasi oleh generasi muda.',
    solution:
      'Membangun portal web modern berbasis Tailwind CSS dan JavaScript dengan navigasi kategori yang jelas, tata letak editorial yang rapi, serta formulir umpan balik langsung.',
    features: [
      'Katalog Ragam Seni & Budaya Daerah',
      'Desain Responsif & Navigasi Cepat',
      'Formulir Masukan & Kontribusi Pengunjung',
      'Optimasi Performa & Hosting Cloud Vercel',
    ],
  },
  {
    id: 'gado-gado-prapatan',
    title: 'Gado Gado Prapatan Senen',
    category: 'Landing Page',
    categoryDetail: 'Landing Page Kuliner & Order Online',
    shortDescription:
      'Landing page kuliner legendaris khas Jakarta Pusat dengan katalog menu interaktif dan alur pemesanan langsung ke WhatsApp.',
    fullSummary:
      'Website profil dan pemesanan online untuk kuliner Gado Gado Prapatan yang berdiri sejak 2020 di Jakarta Pusat, menghadirkan kisah racikan bumbu kacang turun-temurun, daftar menu lengkap, ulasan pelanggan, dan tombol pesan cepat via WhatsApp.',
    image: '/images/gadogado.png',
    client: 'Gado Gado Prapatan (Jakarta Pusat)',
    duration: '7 Hari Kerja',
    techStack: 'React, Tailwind CSS & Vercel',
    liveUrl: 'https://gado-gado-prapatan-senen.vercel.app/',
    metrics: [
      {
        value: '1 Klik',
        label: 'Akses Menu & Order WA',
        detail: 'Pengunjung bisa langsung melihat daftar menu dan memesan lewat WhatsApp tanpa aplikasi tambahan.',
      },
      {
        value: '< 1 dtk',
        label: 'Kecepatan Muat Halaman',
        detail: 'Tampilan bersih dan ringan di perangkat seluler saat pelanggan memesan di jam makan siang.',
      },
      {
        value: '100%',
        label: 'Identitas Brand Lokal',
        detail: 'Desain editorial hangat yang menonjolkan cita rasa otentik dan cerita racikan sejak 2020.',
      },
    ],
    challenge:
      'Pelanggan baru yang mencari informasi menu, lokasi di kawasan Prapatan Senen, maupun jam operasional sebelumnya harus bertanya langsung satu per satu lewat pesan singkat.',
    solution:
      'Merancang landing page kuliner yang hangat dan menggugah selera dengan navigasi Cerita, Menu, Order Online, Ulasan, serta tombol floating Chat WhatsApp yang selalu mudah dijangkau.',
    features: [
      'Katalog Menu & Harga Lengkap',
      'Cerita Brand & Ulasan Pelanggan',
      'Tombol Order Online & Chat WhatsApp',
      'Info Lokasi & Kontak Jakarta Pusat',
    ],
  },
 {
    id: 'mytask-sisfor',
    title: 'MyTask — Sistem Manajemen Tugas & Kelas',
    category: 'Sistem Web',
    categoryDetail: 'Aplikasi Web Dashboard & Monitoring Akademik',
    shortDescription:
      'Aplikasi web dashboard untuk mengelola data kelas, siswa, distribusi tugas, serta pemantauan tenggat waktu secara terpusat dan real-time.',
    fullSummary:
      'Platform manajemen tugas berbasis web dengan antarmuka dark mode modern yang memudahkan admin atau pengajar memantau statistik kelas, distribusi tugas per kelas, riwayat aktivitas, serta daftar deadline terdekat dalam satu layar.',
    image: '/images/mystack.png',
    client: 'Sistem Informasi Akademik (Unindra)',
    duration: '10 Hari Kerja',
    techStack: 'Python, Streamlit & Interactive Data Visualization',
    liveUrl: 'https://mytask-sisfor.streamlit.app/',
    metrics: [
      {
        value: 'Real-Time',
        label: 'Ringkasan Statistik Kelas',
        detail: 'Menampilkan total kelas, jumlah siswa, tugas aktif, dan grafik distribusi secara langsung.',
      },
      {
        value: '4 Modul',
        label: 'Navigasi Terintegrasi',
        detail: 'Pengelolaan Dashboard, Kelas, Siswa, Tugas, dan History tersusun rapi dalam satu sidebar.',
      },
      {
        value: '100%',
        label: 'Akses Cloud Tanpa Instalasi',
        detail: 'Dapat diakses langsung melalui browser desktop maupun smartphone via Streamlit Cloud.',
      },
    ],
    challenge:
      'Rekapitulasi tugas per kelas, jumlah siswa aktif, dan jadwal deadline sering kali tercecer sehingga menyulitkan pemantauan progres secara cepat.',
    solution:
      'Membangun dashboard admin interaktif berbasis Python dan Streamlit dengan filter per kelas, grafik batang distribusi tugas, serta panel pengingat deadline terdekat.',
    features: [
      'Dashboard Statistik & Grafik Tugas per Kelas',
      'Manajemen Data Kelas & Siswa Terpadu',
      'Pelacakan Tugas Aktif & Deadline Terdekat',
      'Riwayat Aktivitas (History) & Filter Cepat',
    ],
  },
];

export interface AdvantageItem {
  id: string;
  title: string;
  description: string;
  icon: 'palette' | 'zap' | 'shield' | 'sliders';
}

export const ADVANTAGES: AdvantageItem[] = [
  {
    id: 'custom-responsive',
    title: 'Desain Custom & Responsif',
    description:
      'Tampilan eksklusif tanpa template pasaran, tampil rapi di smartphone, tablet, maupun desktop.',
    icon: 'palette',
  },
  {
    id: 'fast-seo',
    title: 'Cepat & SEO Friendly',
    description:
      'Kode bersih, waktu muat ringan, dan struktur tag ramah mesin pencari Google agar mudah ditemukan.',
    icon: 'zap',
  },
  {
    id: 'domain-ssl',
    title: 'Gratis Domain & SSL',
    description:
      'Sudah termasuk domain resmi .com/.id, sertifikat keamanan HTTPS, dan email bisnis profesional.',
    icon: 'shield',
  },
  {
    id: 'flexible-revision',
    title: 'Revisi Fleksibel',
    description:
      'Diskusi terbuka selama pengerjaan hingga tata letak dan konten benar-benar sesuai harapan Anda.',
    icon: 'sliders',
  },
];

export interface PricingPlan {
  id: string;
  name: string;
  tagline: string;
  price: string;
  priceNote: string;
  badge?: string;
  featured?: boolean;
  features: string[];
  waMessage: string;
}

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'starter',
    name: 'Starter',
    tagline: 'Ideal untuk UMKM, kuliner, jasa lokal, dan kampanye iklan',
    price: 'Rp 650.000',
    priceNote: 'Sekali bayar tahun pertama',
    features: [
      'Landing page 1 halaman panjang responsif',
      'Gratis domain .my.id & sertifikat SSL (upgrade .com +150rb)',
      'Integrasi tombol WhatsApp & Google Maps',
      '2x revisi desain & konten',
    ],
    waMessage:
      'Halo Nexora Web, saya tertarik dengan Paket Starter (Rp 650.000). Boleh konsultasi untuk kebutuhan website bisnis saya?',
  },
  {
    id: 'business',
    name: 'Business',
    tagline: 'Untuk usaha & perusahaan yang butuh kredibilitas penuh',
    price: 'Rp 1.650.000',
    priceNote: 'Sekali bayar tahun pertama',
    badge: 'Paling Diminati',
    featured: true,
    features: [
      'Hingga 5 halaman Company Profile custom',
      'Gratis domain .com, cloud hosting & SSL',
      'Optimasi SEO On-Page & Google Search Console',
      'Formulir kontak / survei langsung ke WhatsApp',
      'Revisi fleksibel & garansi maintenance 3 bulan',
    ],
    waMessage:
      'Halo Nexora Web, saya tertarik dengan Paket Business (Rp 1.650.000). Boleh diskusi detail struktur halaman dan jadwal pengerjaannya?',
  },
  {
    id: 'custom',
    name: 'Custom / Sistem Web',
    tagline: 'Solusi toko online, katalog besar, atau aplikasi web khusus',
    price: 'Mulai Rp 3.200.000',
    priceNote: 'Mulai dari, sesuai kompleksitas fitur',
    features: [
      'Toko online, portal data, atau sistem kasir/POS custom',
      'Dashboard admin untuk kelola produk/konten mandiri',
      'Integrasi pembayaran & notifikasi otomatis',
      'Garansi bug & dukungan teknis 6 bulan',
    ],
    waMessage:
      'Halo Nexora Web, saya ingin konsultasi untuk Paket Custom / Sistem Web (Mulai Rp 3.200.000). Berikut gambaran kebutuhan sistem kami:',
  },
];

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  icon: 'message' | 'code' | 'check' | 'rocket';
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '1',
    title: 'Konsultasi & Briefing',
    description:
      'Diskusi kebutuhan bisnis, target pelanggan, serta pengumpulan materi teks dan foto.',
    icon: 'message',
  },
  {
    number: '2',
    title: 'Desain & Pengembangan',
    description:
      'Tim kami menyusun tata letak UI/UX dan membangun website dengan performa tinggi.',
    icon: 'code',
  },
  {
    number: '3',
    title: 'Revisi & Pengujian',
    description:
      'Anda meninjau hasil sementara, lalu kami uji kecepatan dan responsivitas di semua perangkat.',
    icon: 'check',
  },
  {
    number: '4',
    title: 'Serah Terima & Go Live',
    description:
      'Website resmi mengudara dengan domain Anda, disertai panduan singkat pengelolaan konten.',
    icon: 'rocket',
  },
];

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  rating: number;
}

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'hendra',
    quote:
      'Sejak website Rolling Door Jabodetabek diluncurkan, permintaan survei proyek pabrik dan ruko lewat WhatsApp meningkat hampir dua kali lipat.',
    author: 'Hendra Wijaya',
    role: 'Pemilik, Rolling Door Jabodetabek',
    rating: 5,
  },
  {
    id: 'ratna',
    quote:
      'Tim Nexora sangat sabar mendengarkan kebutuhan pendataan sanggar kami. Sistemnya mudah dipakai oleh admin maupun pengunjung.',
    author: 'Ratna Sari',
    role: 'Koordinator, Sistem Informasi Seni Budaya',
    rating: 5,
  },
  {
    id: 'budi',
    quote:
      'Desainnya hangat dan bersih sekali, pas dengan karakter merek kopi kami. Proses revisi juga cepat dan komunikatif.',
    author: 'Budi Santoso',
    role: 'Founder, Kopi Nusantara Roastery',
    rating: 5,
  },
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'lama-proses',
    question: 'Berapa lama proses pembuatan website di Nexora Web?',
    answer:
      'Untuk paket Starter (Landing Page) estimasi pengerjaan 3–5 hari kerja. Paket Business (Company Profile) selesai dalam 7–14 hari kerja setelah seluruh materi kami terima. Untuk sistem web custom atau E-Commerce menyesuaikan kompleksitas fitur.',
  },
  {
    id: 'materi-konten',
    question: 'Apakah saya perlu menyiapkan teks dan gambar sendiri?',
    answer:
      'Tidak harus lengkap dari awal. Anda cukup mengirimkan profil singkat usaha, daftar layanan/produk, serta foto asli bila ada. Tim kami akan membantu menyusun copywriting yang persuasif serta melengkapi aset visual yang selaras.',
  },
  {
    id: 'pembayaran-domain',
    question: 'Bagaimana sistem pembayaran dan kepemilikan domain?',
    answer:
      'Pembayaran dilakukan dalam dua tahap: DP 50% di awal pengerjaan dan pelunasan 50% setelah website siap tayang (Go Live). Domain, hosting, dan seluruh akses akun didaftarkan sepenuhnya atas nama bisnis Anda.',
  },
  {
    id: 'dukungan-teknis',
    question: 'Apakah tersedia dukungan jika ada kendala setelah website rilis?',
    answer:
      'Ya, setiap paket sudah termasuk garansi teknis dan pendampingan pasca-peluncuran (1 bulan untuk Starter, 3 bulan untuk Business, dan 6 bulan untuk Custom). Tim kami siap membantu pembaruan ringan, pengecekan keamanan, maupun konsultasi pengembangan fitur baru.',
  },
];
