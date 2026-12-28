export const WHATSAPP_NUMBER = '6285111408088';
export const WHATSAPP_DISPLAY = '+62 851-114-08088';

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export type PageId =
  | 'beranda'
  | 'pilih-media'
  | 'kelebihan'
  | 'regular'
  | 'platinum'
  | 'premium'
  | 'bundling'
  | 'perbedaan'
  | 'portofolio'
  | 'testimoni'
  | 'charity'
  | 'kontak';

export type MediaTier = 'regular' | 'platinum' | 'premium' | 'bundling';

export type PortfolioCategory =
  | 'Tugas Kuliah'
  | 'Personal Branding'
  | 'Promosi Bisnis/UMKM'
  | 'Perusahaan';

export const PORTFOLIO_CATEGORIES: PortfolioCategory[] = [
  'Tugas Kuliah',
  'Personal Branding',
  'Promosi Bisnis/UMKM',
  'Perusahaan',
];

export interface MediaCatalogItem {
  id: string;
  name: string;
  tier: MediaTier;
  eta: string;
  expressUnder60Min?: boolean;
  supportsExpressAddon?: boolean;
  expressStyle?: 'blue-bg' | 'blue-border';
  isNA?: boolean;
  isBestSeller?: boolean;
}

export interface BundlingPackage {
  id: string;
  name: string;
  mediaIncluded: string[];
  description: string;
  eta: string;
  badge?: string;
}

export interface AdvantageItem {
  number: string;
  title: string;
  summary: string;
  detail: string;
}

export interface MediaComparisonTier {
  id: 'regular' | 'platinum' | 'premium';
  title: string;
  subtitle: string;
  eta: string;
  recommended?: boolean;
  points: { label: string; positive: boolean }[];
}

export interface PortfolioItem {
  id: string;
  mediaName: string;
  mediaDomain: string;
  tier: 'Regular' | 'Platinum' | 'Premium';
  category: PortfolioCategory;
  headline: string;
  publishedDate: string;
  turnaroundActual: string;
  channelPlacement: string;
  reachMetric: string;
  imageSrc?: string;
  imageAlt: string;
  newsUrl: string;
  summary: string;
  articleLead: string;
  clientReview: {
    clientName: string;
    role: string;
    company: string;
    quote: string;
    outcome: string;
    rating: number;
    isRepeatOrder?: boolean;
    showInTestimonialList?: boolean;
  };
}

export interface CharityDocItem {
  id: string;
  tag: string;
  caption: string;
  detail: string;
  imageSrc?: string;
  imageAlt: string;
}

export interface CharityEdition {
  id: string;
  period: string;
  shortPeriod: string;
  title: string;
  packageSummary: string;
  beneficiaries: string;
  nominal: number;
  nominalLabel: string;
  status: 'completed' | 'ongoing';
  location: string;
  summary: string;
  documentation: CharityDocItem[];
}

export interface SocialLinkItem {
  id: string;
  platform: string;
  handle: string;
  coverImage?: string;
  coverAlt?: string;
  url: string;
}

export const HERO_METRICS = [
  { value: '200+', label: 'Pilihan Media Nasional & Lokal' },
  { value: '< 60 Menit', label: 'Opsi Terbit Ekspress Pilihan' },
  { value: 'Ikut Berbagi', label: 'Program Amal Publisinfo Berbagi' },
  { value: '100%', label: 'Bergaransi Tayang Sesuai Pesanan' },
];

export const ADVANTAGES: AdvantageItem[] = [
  {
    number: '01',
    title: 'Penulisan & Pengeditan/Penyuntingan Gratis',
    summary:
      'Belum punya naskah atau masih berupa poin mentah? Tim redaksi siap menuliskan dan menyuntingnya gratis.',
    detail:
      'Setiap pemesanan sudah termasuk penyusunan siaran pers mengikuti kaidah jurnalistik media tujuan dan penyuntingan tata bahasa agar layak muat tanpa biaya tambahan.',
  },
  {
    number: '02',
    title: 'Proses Cepat',
    summary:
      'Estimasi tayang terukur: Regular 5–24 jam, Platinum 1–8 jam (maks 1x24 jam), hingga Ekspress < 60 menit.',
    detail:
      'Alur koordinasi langsung ke meja redaksi membuat proses verifikasi naskah lebih ringkas sehingga berita Anda dapat terbit tepat waktu mengikuti momentum kampanye atau tugas.',
  },
  {
    number: '03',
    title: 'Pendampingan Selama Proses',
    summary:
      'Tim admin dan editor mendampingi dari konsultasi pemilihan media hingga tautan berita terbit.',
    detail:
      'Anda mendapatkan pembaruan status naskah, pratinjau sebelum naik tayang (untuk media dengan seleksi editor), serta bantuan penyesuaian jika ada catatan redaksi.',
  },
  {
    number: '04',
    title: 'Pilihan Media 200+',
    summary:
      'Lebih dari 200 portal berita nasional, regional, ekonomi, teknologi, lifestyle, hingga blog publik.',
    detail:
      'Tersedia lengkap mulai dari kategori Media Regular yang ekonomis, Media Platinum yang paling direkomendasikan untuk promosi & tugas, hingga Media Premium berskala nasional.',
  },
  {
    number: '05',
    title: 'Bergaransi 100%',
    summary:
      'Garansi berupa penerbitan ulang selama 1 bulan apabila terjadi kesalahan dari pihak Publisinfo (tidak berlaku untuk kesalahan pembeli).',
    detail:
      'Jika terjadi kendala tayang atau kesalahan dari pihak Publisinfo dalam kurun waktu 1 bulan sejak artikel terbit, kami berikan garansi penerbitan ulang. Garansi ini tidak berlaku apabila kesalahan berasal dari materi, data, atau kelalaian pihak pembeli.',
  },
];

export const ESTIMASI_TAYANG = [
  {
    tier: 'Media Platinum',
    eta: 'Rata-rata 1 - 8 jam (Maks 1x24 jam)',
    highlight: '7 Media Ekspress terbit di bawah 60 menit',
    pageId: 'platinum' as PageId,
  },
  {
    tier: 'Media Regular',
    eta: '5 - 24 jam',
    highlight: 'Ekspress < 60 Menit tersedia di Kompasiana Ekspress',
    pageId: 'regular' as PageId,
  },
  {
    tier: 'Media Premium',
    eta: '1 - 5 Hari Kerja',
    highlight: 'Media massa nasional ternama dengan seleksi redaksi ketat',
    pageId: 'premium' as PageId,
  },
];

export const REGULAR_MEDIA: MediaCatalogItem[] = [
  {
    id: 'reg-kompasiana',
    name: 'KOMPASIANA.COM',
    tier: 'regular',
    eta: '5 - 24 jam',
  },
  {
    id: 'reg-kompasiana-ekspress',
    name: 'KOMPASIANA.COM EKSPRESS',
    tier: 'regular',
    eta: 'Terbit < 60 menit',
    expressUnder60Min: true,
    expressStyle: 'blue-bg',
  },
];

const PLATINUM_EXPRESS_NAMES = new Set([
  'JATENGKU.COM',
  'JATENG.NET',
  'NASIONALISME.NET',
  'EDISIKINI.COM',
  'BERITAKULIAH.COM',
  'NEWSFEED.ID',
  'LELUASA.COM',
  'JATIMPRO.COM',
]);

const RAW_PLATINUM_MEDIA = [
  'WARTAIDN.COM',
  'EDUKASIUPDATE.COM',
  'SUARATIME.COM',
  'KABARTREN.COM',
  'NALARRAKYAT.COM',
  'RAKYATSIPIL.COM',
  'SABDAGURU.COM',
  'DAILYNUSANTARA.COM',
  'INDONESIAVOX.COM',
  'RADARWAKTU.COM',
  'PORTALDEMOKRASI.COM',
  'WAHGENZ.COM',
  'KITANOTICE.COM',
  'KIRINESIA.ID',
  'VOKTIS.ID',
  'JALANRAKYAT.COM',
  'JATIMRADAR.COM',
  'JATIMPRO.COM',
  'BISNISIAA.COM',
  'IDEALITANEWS.COM',
  'IDNUPDATE.COM',
  'INDOAKTUAL.COM',
  'JOGJAPEKAN.COM',
  'LENSIDN.COM',
  'RADARBARU.COM',
  'KORANSATU.CO',
  'SERIKATPOST.COM',
  'POROSMERDEKA.COM',
  'WARTATIMES.COM',
  'DINAMIKAPOST.COM',
  'KABARBARU.COM',
  'BERITANISIA.COM',
  'DERETAN.COM',
  'HALONUSANTARA.COM',
  'KABARREGIONAL.COM',
  'JATENGKU.COM',
  'JATENG.NET',
  'NASIONALISME.NET',
  'EDISIKINI.COM',
  'BERITAKULIAH.COM',
  'NEWSFEED.ID',
  'LELUASA.COM',
  '5BERITA.ID',
  'SIARAN-BERITA.COM',
  'NETRALNEWS.COM',
  'UPBERITA.COM',
  'IDNEWSUPDATE.COM',
  'KANALBERITA.COM',
  'MEDIAAKSI.COM',
  'BERITAUNGGULAN.COM',
  'HARIANJABAR.ID',
  'JURNALPOST.COM',
  'OPINIREMAJA.COM',
  'HANTARAN.CO',
  'TOPSUMBAR.CO.ID',
  'EXPOSSUMBAR.COM',
  'KONGKRIT.COM',
];

const PLATINUM_BESTSELLER_NAMES = new Set([
  'NASIONALISME.NET',
  'EDISIKINI.COM',
  'JATENGKU.COM',
  'NEWSFEED.ID',
  'SUARATIME.COM',
  'KABARBARU.COM',
  'KITANOTICE.COM',
  'SIARAN-BERITA.COM',
  'TOPSUMBAR.CO.ID',
]);

export const PLATINUM_MEDIA: MediaCatalogItem[] = RAW_PLATINUM_MEDIA.slice()
  .sort((a, b) => a.localeCompare(b, 'id'))
  .map((name) => {
    const isExpressCapable = PLATINUM_EXPRESS_NAMES.has(name);
    return {
      id: `plat-${name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`,
      name,
      tier: 'platinum',
      eta: '1 - 8 jam (Maks 24 jam)',
      expressUnder60Min: isExpressCapable,
      supportsExpressAddon: isExpressCapable,
      expressStyle: isExpressCapable ? 'blue-border' : undefined,
      isBestSeller: PLATINUM_BESTSELLER_NAMES.has(name),
    };
  });

const RAW_PREMIUM_MEDIA = [
  'FOBIZ.ID',
  'RAKYATSULSEL.CO',
  'TIMURNEWS.COM',
  'BACAPESAN.COM',
  'BERITAINDONESIARAYA.COM',
  'MAKASSARTODAY.COM',
  'SULAWESIBERSATU.COM',
  'KABARCELEBES.COM',
  'SIMPULRAKYAT.CO.ID',
  'MEDIABARU.CO.ID',
  'KORANTIMES.COM',
  'KOMPAS.COM (NA)',
  'KOMPAS.TV (NA)',
  'NOVA.GRID.ID (NA)',
  'GRID.ID (NA)',
  'PERAPUAN.CO (NA)',
  'STYLO.GRID.ID (NA)',
  'HAI.GRID.ID (NA)',
  'OTOSEKEN.GRIDOTO.COM (NA)',
  'OTOMANIA.GRIDOTO.COM (NA)',
  'MOTORPLUS-ONLINE.COM (NA)',
  'TRIBUNNEWS.COM',
  'TRIBUNNEWS JAKARTA (NA)',
  'TRIBUNNEWS MEDAN (NA)',
  'TRIBUNNEWS SOLO (NA)',
  'TRIBUNNEWS JOGJA (NA)',
  'TRIBUNNEWS JABAR',
  'MERDEKA.COM',
  'SUARA.COM',
  'LIPUTAN6.COM (ENTERTERTAIN)',
  'CEK AND RICEK',
  'POPMAMA (TOPIK FEMALE)',
  'KONTAN.CO.ID',
  'TVONENEWS.COM',
  'INFOBANK',
  'EMITENNEWS',
  'INDUSTRY',
  'PASARDANA',
  'MEDCOM.ID',
  'KAPANLAGI.COM (ENTERTERTAIN)',
  'INVESTORTRUST.ID',
  'INVESTOR.ID',
  'SINDONEWS.COM',
  'MEGAPOLITAN.ANTARANEWS.COM',
  'BERITASATU.COM',
  'GATRANEWS.ID',
  'WARTAEKONOMI.CO.ID',
  'SWA.CO.ID',
  'JPNN.COM',
  'REPUBLIKA.COM',
  'RMOL.ID',
  'TVRINEWS.COM',
  'METROTVNEWS.COM',
  'BANTEN.TRIBUNNEWS.COM',
  'MEDIAINDONESIA.COM',
  'NAKITA.GRID.ID',
  'INDOZONE.ID',
  'TANGERANGNEWS.COM',
  'SINARHARAPAN.CO',
  'BERNAS.COM',
  'RRI.CO.ID',
  'MERAHPUTIH.COM',
  'BALIPOST.COM',
  'MNCTRIJAYA.COM',
  'ELSHINTA.COM',
  'MIMBARNUSANTARA.COM',
  'WANITAINDONESIA.CO',
  'KABARBISNIS.COM',
  'HARIANTERBIT.COM',
  'LENSAINDONESIA.COM',
  'DUTA.CO',
  'MILI.ID',
  'JURNAS.COM',
  'HERSTORY.CO.ID',
  'DISWAY.ID',
  'OLENKA',
  'KORAN-JAKARTA.COM',
  'MIX.CO.ID',
  'KILASBISNIS.COM',
  'RM.ID',
  'AKURAT.CO',
  'TIMESINDONESIA.CO.ID',
  'BISNISTODAY.CO.ID',
  'CAKRAWALA.CO',
  'WOMENSOBSESSION.COM',
  'DIALOGUEJAKARTA.COM',
  'JURNALGAYA.PIKIRAN-RAKYAT.COM',
  'MITRAJAKARTA.ID',
  'INDOTIMES.CO.ID',
  'SUARAKARYA.ID',
  'INEWS',
];

const PREMIUM_BESTSELLER_NAMES = new Set([
  'FOBIZ.ID',
  'KORANTIMES.COM',
  'LIPUTAN6.COM (ENTERTERTAIN)',
  'SUARA.COM',
  'INEWS',
]);

export const PREMIUM_MEDIA: MediaCatalogItem[] = RAW_PREMIUM_MEDIA.slice()
  .sort((a, b) => a.localeCompare(b, 'id'))
  .map((rawName) => {
    const isNA = rawName.includes('(NA)');
    return {
      id: `prem-${rawName.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`,
      name: rawName,
      tier: 'premium',
      eta: '1 - 5 Hari Kerja',
      isNA,
      isBestSeller: PREMIUM_BESTSELLER_NAMES.has(rawName),
    };
  });

export const BUNDLING_PACKAGES: BundlingPackage[] = [
  {
    id: 'bundle-murah',
    name: 'Paket Murah',
    mediaIncluded: ['Netralnews.com', 'Kompasiana.com'],
    description:
      'Kombinasi media berita nasional Netralnews.com dan blog publik Kompasiana.com untuk kebutuhan publikasi ekonomis.',
    eta: '1 - 24 Jam',
    badge: 'Hemat',
  },
  {
    id: 'bundle-solid',
    name: 'Paket Solid',
    mediaIncluded: ['Netralnews.com', 'Siaran-Berita.com'],
    description:
      'Dua portal berita online aktif sekaligus untuk membangun jejak pencarian resmi nama brand atau kegiatan Anda.',
    eta: 'Rata-rata 1 - 8 Jam',
    badge: 'Populer',
  },
  {
    id: 'bundle-viral',
    name: 'Paket Viral',
    mediaIncluded: ['Kabarbaru.com', 'Suaratime.com', 'Kitanotice.com'],
    description:
      'Publikasi serentak di tiga media berita dinamis untuk memperluas jangkauan kampanye produk, acara, dan rilis publik.',
    eta: 'Rata-rata 1 - 8 Jam',
    badge: 'Jangkauan Luas',
  },
  {
    id: 'bundle-mahasiswa',
    name: 'Paket Mahasiswa',
    mediaIncluded: ['Edisikini.com', 'Nasionalisme.net'],
    description:
      'Khusus Tugas Sekolah/Mahasiswa! Tayang cepat di bawah 60 menit pada dua media berita dengan pencantuman nama penulis.',
    eta: 'Ekspress < 60 Menit',
    badge: 'Khusus Tugas',
  },
];

export const MEDIA_COMPARISONS: MediaComparisonTier[] = [
  {
    id: 'platinum',
    title: 'Media Platinum',
    subtitle: 'Paling Direkomendasikan',
    eta: 'Rata-rata 1-8 jam (Maks 1x24 jam)',
    recommended: true,
    points: [
      { label: 'Cocok untuk tugas', positive: true },
      { label: 'Cocok untuk promosi', positive: true },
      { label: 'Media Massa/Berita', positive: true },
      { label: 'Seleksi Redaksi', positive: true },
      { label: 'Seleksi Editor', positive: true },
      { label: 'Cantumkan Nama Penulis', positive: true },
      { label: 'Jangkauan Nasional dan Lokal', positive: true },
    ],
  },
  {
    id: 'regular',
    title: 'Media Regular',
    subtitle: 'Blogger Publik · Ekonomis',
    eta: '5 - 24 jam (Ekspress < 60 menit tersedia)',
    points: [
      { label: 'Bisa untuk tugas', positive: true },
      { label: 'Tidak Cocok untuk promosi', positive: false },
      { label: 'Bukan Media Massa/Berita', positive: false },
      { label: 'Tidak ada Seleksi Redaksi', positive: false },
      { label: 'Tidak ada Seleksi Editor', positive: false },
      { label: 'Tidak bisa Cantumkan Nama Penulis', positive: false },
      { label: 'Jangkauan Nasional dan Lokal', positive: true },
      { label: 'Merupakan Blogger Bukan Media Berita!', positive: false },
    ],
  },
  {
    id: 'premium',
    title: 'Media Premium',
    subtitle: 'Media Massa Nasional Ternama',
    eta: '1 - 5 Hari Kerja',
    points: [
      { label: 'Media Terkenal', positive: true },
      { label: 'Bisa untuk tugas', positive: true },
      { label: 'Cocok untuk promosi', positive: true },
      { label: 'Media Massa/Berita', positive: true },
      { label: 'Seleksi Redaksi', positive: true },
      { label: 'Seleksi Editor', positive: true },
      { label: 'Tidak bisa Cantumkan Nama Penulis', positive: false },
      { label: 'Jangkauan Nasional dan Lokal', positive: true },
    ],
  },
];

export const PORTFOLIOS: PortfolioItem[] = [
  // 1. Tugas Kuliah (10)
  {
    id: 'tk-nasionalisme-karhutla',
    mediaName: 'NASIONALISME.NET',
    mediaDomain: 'nasionalisme.net',
    tier: 'Platinum',
    category: 'Tugas Kuliah',
    headline: 'Api di Ladang, Ragu di Pengadilan',
    publishedDate: '15 November 2026',
    turnaroundActual: '40 Menit (Ekspress)',
    channelPlacement: 'Kanal Opini Hukum & Lingkungan',
    reachMetric: '4.800+ pembaca · Terindeks Google',
    imageSrc: 'https://nasionalisme.net/wp-content/uploads/2026/11/1000244994.webp',
    imageAlt: 'Ilustrasi opini hukum karhutla di Nasionalisme.net',
    newsUrl: 'https://nasionalisme.net/api-di-ladang-ragu-di-pengadilan/',
    summary:
      'Penyuntingan naskah opini tugas kuliah hukum lingkungan serta publikasi cepat jalur Ekspress di Nasionalisme.net lengkap dengan pencantuman nama penulis.',
    articleLead:
      'NASIONALISME.NET — Setiap musim kemarau panjang, asap kembali menyelimuti sejumlah daerah dan pertanyaan lama muncul lagi: sejauh mana hukum dapat menegakkan kepastian atas pembukaan lahan?',
    clientReview: {
      clientName: 'Fajar Ramadhan',
      role: 'Mahasiswa Ilmu Hukum',
      company: 'Universitas Sriwijaya',
      quote:
        'Tugas opini mata kuliah Hukum Lingkungan butuh tayang malam itu juga dengan nama penulis. Pakai layanan ekspress Publisinfo, 40 menit link langsung terbit dan diterima dosen.',
      outcome: 'Tugas opini langsung lolos penilaian dosen tepat sebelum batas pengumpulan.',
      rating: 5,
    },
  },
  {
    id: 'tk-edisikini-mahasiswa',
    mediaName: 'EDISIKINI.COM',
    mediaDomain: 'edisikini.com',
    tier: 'Platinum',
    category: 'Tugas Kuliah',
    headline: 'Bukan Sekedar Sibuk: Mengapa Mahasiswa Perlu Belajar Mengatur Waktu?',
    publishedDate: '12 November 2026',
    turnaroundActual: '35 Menit (Ekspress)',
    channelPlacement: 'Kanal Edukasi & Kampus',
    reachMetric: '3.900+ pembaca · Terindeks Google',
    imageSrc: 'https://edisikini.com/wp-content/uploads/2026/11/1000244043.jpg',
    imageAlt: 'Publikasi artikel mahasiswa tentang manajemen waktu di Edisikini.com',
    newsUrl:
      'https://edisikini.com/bukan-sekedar-sibuk-mengapa-mahasiswa-perlu-belajar-mengatur-waktu/',
    summary:
      'Kurasi redaksi dan penyuntingan struktur artikel opini mahasiswa sebelum tayang di Edisikini.com dalam waktu kurang dari 60 menit.',
    articleLead:
      'SURABAYA — Menjalani kehidupan sebagai mahasiswa bukanlah perkara mudah. Dunia kampus menuntut mahasiswa menyeimbangkan kuliah, organisasi, sekaligus target pengembangan diri.',
    clientReview: {
      clientName: 'Nabila Putri',
      role: 'Mahasiswi Psikologi',
      company: 'Universitas Airlangga',
      quote:
        'Adminnya ramah banget dan bantu rapikan paragraf pembuka gratis. Hasilnya rapi dan nama saya tercantum jelas di bagian penulis.',
      outcome: 'Artikel mendapat nilai maksimal untuk tugas penulisan populer.',
      rating: 5,
    },
  },
  {
    id: 'tk-suaratime-mental',
    mediaName: 'SUARATIME.COM',
    mediaDomain: 'suaratime.com',
    tier: 'Platinum',
    category: 'Tugas Kuliah',
    headline: 'Kesehatan Mental Pelajar Terancam di Balik Tuntutan Prestasi Akademik Tinggi',
    publishedDate: '07 Agustus 2026',
    turnaroundActual: '2 Jam',
    channelPlacement: 'Kanal Pendidikan & Opini',
    reachMetric: '4.100+ pembaca · Terindeks Google',
    imageSrc:
      'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEipCksIFnz2RJqvgeP1F5AvOnoxHolYdZpyiTLgcmHqTpPNwIgGVp2m5GeoHnTdR_34_d44R6EfvbI8PApwGKTaPdwLtxnaFBWojgs5dTNZeksRRvDOp2t4ngEXpRMoihf_89F3ORN5N6yc6FMcStqcwgxutiCdvbnB0EX5_ZQV0TTg_gyUkyKOAvW7gfC_/w640-h472/WhatsApp%20Image%202026-08-07%20at%2014.26.14.jpeg',
    imageAlt: 'Publikasi artikel kesehatan mental pelajar di Suaratime.com',
    newsUrl: 'https://www.suaratime.com/2026/08/kesehatan-mental-pelajar-terancam-di.html',
    summary:
      'Publikasi artikel esai akademik mengenai kesehatan mental pelajar dengan penyuntingan kaidah jurnalistik oleh tim editor Publisinfo.',
    articleLead:
      'Tekanan untuk selalu meraih capaian akademik tertinggi kerap menimbulkan kelelahan emosional. Artikel ini menyoroti pentingnya keseimbangan belajar dan dukungan psikologis bagi pelajar.',
    clientReview: {
      clientName: 'Rizky Maulana',
      role: 'Mahasiswa Bimbingan Konseling',
      company: 'Universitas Negeri Malang',
      quote:
        'Baru pertama kali publikasi berita tugas kuliah dan langsung dibimbing step-by-step sampai terbit di Suaratime.com. Cepat dan terpercaya.',
      outcome: 'Tugas publikasi media massa selesai jauh sebelum tenggat UAS.',
      rating: 5,
    },
  },
  {
    id: 'tk-newsfeed-sakti',
    mediaName: 'NEWSFEED.ID',
    mediaDomain: 'newsfeed.id',
    tier: 'Platinum',
    category: 'Tugas Kuliah',
    headline:
      'SAKTI: Rencana Kerja Seleksi Pengurus Berintegritas Untuk Mencegah Nepotisme di Himpunan Mahasiswa S1 Informatika Telkom University',
    publishedDate: '08 November 2026',
    turnaroundActual: '45 Menit (Ekspress)',
    channelPlacement: 'Kanal Kampus & Organisasi',
    reachMetric: '5.200+ pembaca · Terindeks Google',
    imageSrc: 'https://newsfeed.id/wp-content/uploads/2026/11/1000243105.webp',
    imageAlt: 'Publikasi gagasan organisasi mahasiswa Telkom University di Newsfeed.id',
    newsUrl:
      'https://newsfeed.id/artikel/sakti-rencana-kerja-seleksi-pengurus-berintegritas-untuk-mencegah-nepotisme-di-himpunan-mahasiswa-s1-informatika-telkom-university/',
    summary:
      'Publikasi naskah gagasan kaderisasi organisasi mahasiswa dengan jalur ekspress Media Platinum dan seleksi editor.',
    articleLead:
      'BANDUNG — Praktik nepotisme dalam organisasi mahasiswa perlu dicegah melalui rencana kerja seleksi pengurus yang transparan, objektif, dan terukur di lingkungan himpunan mahasiswa.',
    clientReview: {
      clientName: 'Bagas Prakoso',
      role: 'Mahasiswa S1 Informatika',
      company: 'Telkom University',
      quote:
        'Deadline tinggal sebentar dan butuh media yang bisa cantumkan nama penulis. Newsfeed.id lewat Publisinfo kurang dari 1 jam sudah tayang.',
      outcome: 'Syarat publikasi kaderisasi himpunan dan tugas kuliah langsung terpenuhi.',
      rating: 5,
    },
  },
  {
    id: 'tk-kabarbaru-palembang',
    mediaName: 'KABARBARU.CO',
    mediaDomain: 'kabarbaru.co',
    tier: 'Platinum',
    category: 'Tugas Kuliah',
    headline: 'Berapa Lama Warga Palembang Harus Membayar Harga Asap Karhutla',
    publishedDate: '25 Oktober 2026',
    turnaroundActual: '3 Jam',
    channelPlacement: 'Kanal Opini Publik',
    reachMetric: '4.600+ pembaca · Terindeks Google',
    imageSrc: 'https://kabarbaru.co/wp-content/uploads/2026/10/img-20261025-wa0032.webp',
    imageAlt: 'Artikel opini karhutla Palembang di Kabarbaru.co',
    newsUrl:
      'https://kabarbaru.co/berapa-lama-warga-palembang-harus-membayar-harga-asap-karhutla/',
    summary:
      'Penyuntingan gratis artikel opini mahasiswa mengenai isu lingkungan daerah dan publikasi resmi di Kabarbaru.co.',
    articleLead:
      'OPINI — Setiap kali musim kebakaran hutan dan lahan (karhutla) datang, warga Palembang seolah harus membayar dampak asap yang memengaruhi kesehatan serta aktivitas keseharian.',
    clientReview: {
      clientName: 'Dinda Permatasari',
      role: 'Mahasiswi Ilmu Komunikasi',
      company: 'Universitas Bina Darma',
      quote:
        'Sangat terbantu karena penulisan disesuaikan dengan gaya media berita nasional tanpa mengubah argumen utama esai saya.',
      outcome: 'Tulisan opini diapresiasi dosen pengampu mata kuliah Penulisan Jurnalistik.',
      rating: 5,
    },
  },
  {
    id: 'tk-jatengku-impunitas',
    mediaName: 'JATENGKU.COM',
    mediaDomain: 'jatengku.com',
    tier: 'Platinum',
    category: 'Tugas Kuliah',
    headline: 'Hujan Memadamkan Api, tetapi Siapa yang Memadamkan Impunitas Karhutla?',
    publishedDate: '30 November 2026',
    turnaroundActual: '50 Menit (Ekspress)',
    channelPlacement: 'Kanal Opini & Kebijakan',
    reachMetric: '3.700+ pembaca · Terindeks Google',
    imageSrc: 'https://jatengku.com/wp-content/uploads/1000249410.webp',
    imageAlt: 'Opini penegakan hukum karhutla di Jatengku.com',
    newsUrl:
      'https://jatengku.com/hujan-memadamkan-api-tetapi-siapa-yang-memadamkan-impunitas-karhutla/',
    summary:
      'Pendampingan redaksi dan penerbitan cepat artikel opini kebijakan lingkungan di Jatengku.com.',
    articleLead:
      'Opini ini mengulas persoalan karhutla di Indonesia, ketimpangan penindakan terhadap pelaku korporasi, serta langkah strategis pemerintah mencegah kebakaran hutan berulang.',
    clientReview: {
      clientName: 'Arif Hidayatullah',
      role: 'Mahasiswa Kebijakan Publik',
      company: 'Universitas Diponegoro',
      quote:
        'Pakai opsi Ekspress di Jatengku.com prosesnya cepat sekali dan adminnya sigap kirim link laporan setelah terbit.',
      outcome: 'Artikel terindeks Google Berita dan menjadi bahan diskusi kelas.',
      rating: 5,
    },
  },
  {
    id: 'tk-nasionalisme-lempuyang',
    mediaName: 'NASIONALISME.NET',
    mediaDomain: 'nasionalisme.net',
    tier: 'Platinum',
    category: 'Tugas Kuliah',
    headline:
      'Bawa UMKM Desa Lempuyang "Naik Kelas", Mahasiswa KKN Posko 104 UIN Walisongo Hadirkan Program Digitalisasi KREASI',
    publishedDate: '27 Agustus 2026',
    turnaroundActual: '2 Jam',
    channelPlacement: 'Kanal KKN & Pengabdian Kampus',
    reachMetric: '6.100+ pembaca · Terindeks Google',
    imageSrc:
      'https://nasionalisme.net/wp-content/uploads/2026/08/B042A12A-D081-43DA-961D-682111CF365A-400x225.jpeg',
    imageAlt: 'Liputan KKN UIN Walisongo digitalisasi UMKM Desa Lempuyang',
    newsUrl:
      'https://nasionalisme.net/bawa-umkm-desa-lempuyang-naik-kelas-mahasiswa-kkn-posko-104-uin-walisongo-hadirkan-program-digitalisasi-kreasi/',
    summary:
      'Penyusunan berita rilis kegiatan KKN mahasiswa dari dokumentasi lapangan hingga tayang di Nasionalisme.net untuk laporan LP2M.',
    articleLead:
      'LEMPUYANG, WONOSALAM — Di era digitalisasi yang bergerak dinamis, mahasiswa KKN Posko 104 UIN Walisongo membekali pelaku UMKM desa dengan program digitalisasi KREASI.',
    clientReview: {
      clientName: 'Hana Luthfiyyah',
      role: 'Koordinator Publikasi KKN Posko 104',
      company: 'UIN Walisongo Semarang',
      quote:
        'Kami tinggal kirim poin kegiatan dan foto dokumentasi KKN, tim Publisinfo yang susun rilisnya gratis sampai terbit rapi.',
      outcome: 'Syarat luaran publikasi media massa untuk laporan akhir KKN langsung beres.',
      rating: 5,
    },
  },
  {
    id: 'tk-edisikini-lab-gigi',
    mediaName: 'EDISIKINI.COM',
    mediaDomain: 'edisikini.com',
    tier: 'Platinum',
    category: 'Tugas Kuliah',
    headline:
      'Membangun Laboratorium Teknologi Gigi yang Aman, Tertib, dan Berkualitas melalui Manajemen yang Baik',
    publishedDate: '14 November 2026',
    turnaroundActual: '40 Menit (Ekspress)',
    channelPlacement: 'Kanal Kesehatan & Akademik',
    reachMetric: '3.500+ pembaca · Terindeks Google',
    imageSrc: 'https://edisikini.com/wp-content/uploads/2026/11/foto-txqK92-1000244717.webp',
    imageAlt: 'Artikel manajemen laboratorium teknologi gigi di Edisikini.com',
    newsUrl:
      'https://edisikini.com/membangun-laboratorium-teknologi-gigi-yang-aman-tertib-dan-berkualitas-melalui-manajemen-yang-baik/',
    summary:
      'Penyuntingan terminologi teknis kesehatan dan penerbitan cepat artikel mahasiswa di Edisikini.com.',
    articleLead:
      'Di balik hasil pekerjaan laboratorium teknologi gigi yang berkualitas, terdapat proses pengelolaan yang terencana, penggunaan peralatan yang tepat, serta disiplin keselamatan kerja.',
    clientReview: {
      clientName: 'Kevin Setiawan',
      role: 'Mahasiswa Teknologi Gigi',
      company: 'Poltekkes Kemenkes',
      quote:
        'Istilah teknisnya tetap terjaga tapi alur bacanya jadi jauh lebih enak. Cocok banget buat tugas publikasi mahasiswa kesehatan.',
      outcome: 'Tautan artikel diterima baik sebagai tugas praktik manajemen laboratorium.',
      rating: 5,
    },
  },
  {
    id: 'tk-kitanotice-rumah-pupuk',
    mediaName: 'KITANOTICE.COM',
    mediaDomain: 'kitanotice.com',
    tier: 'Platinum',
    category: 'Tugas Kuliah',
    headline:
      'Dari Lahan Kosong Jadi Rumah Pupuk, Kelompok 2 KKN-T IDBU 50 UNDIP 2026 Hadirkan Solusi Sampah Organik di Kelurahan Rowosari Semarang',
    publishedDate: '15 Agustus 2026',
    turnaroundActual: '3 Jam',
    channelPlacement: 'Kanal Pengabdian Masyarakat',
    reachMetric: '5.600+ pembaca · Terindeks Google',
    imageSrc:
      'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEicvu_G2MNiAo4fL0USj0A9mxUGtmEYbc8hyphenhyphenrGZyuo3dxHf2XkPf4VPCMuD_c5FlPzu-jYSRFDGdS2a8VqN30khLU-vH2BYMNodDdWqrKR8UV-UL9xz4HWLnQ9IpQTy-FmBJlape1ztu_afgThi4PQRp4tANZ7IAnbbOHCR0B5odC7oCo-LbuBeu6zU1Tg/w1200-h630-p-k-no-nu/Picture3gfffffffff.png',
    imageAlt: 'Publikasi program KKN-T UNDIP Rumah Pupuk di Kitanotice.com',
    newsUrl: 'https://www.kitanotice.com/2026/08/dari-lahan-kosong-jadi-rumah-pupuk.html',
    summary:
      'Dokumentasi program unggulan KKN-T mahasiswa UNDIP yang diterbitkan sebagai berita kegiatan resmi di Kitanotice.com.',
    articleLead:
      'SEMARANG — Kelompok 2 KKN-T IDBU 50 Universitas Diponegoro memanfaatkan lahan kosong di Kelurahan Rowosari menjadi Rumah Pupuk organik untuk mengurangi timbunan sampah warga.',
    clientReview: {
      clientName: 'Salsaabila Nurul',
      role: 'Tim Humas KKN-T IDBU 50',
      company: 'Universitas Diponegoro',
      quote:
        'Pelayanan Minfo cepat dan komunikatif. Foto kegiatan kami juga ditampilkan bagus di halaman berita Kitanotice.com.',
      outcome: 'Menjadi bukti luaran media resmi dalam seminar hasil KKN kampus.',
      rating: 5,
    },
  },
  {
    id: 'tk-kabarbaru-sironjang',
    mediaName: 'KABARBARU.CO',
    mediaDomain: 'kabarbaru.co',
    tier: 'Platinum',
    category: 'Tugas Kuliah',
    headline:
      'Mahasiswa KKN Undip Kembangkan Chatbot AI "Tanya Sironjang" sebagai Inovasi Layanan Informasi Kampung',
    publishedDate: '18 Agustus 2026',
    turnaroundActual: '2,5 Jam',
    channelPlacement: 'Kanal Inovasi Kampus & Teknologi',
    reachMetric: '6.400+ pembaca · Terindeks Google',
    imageSrc:
      'https://kabarbaru.co/wp-content/uploads/2026/08/whatsapp-image-2026-08-18-at-10-52-38.webp',
    imageAlt: 'Inovasi Chatbot AI KKN Undip di Kabarbaru.co',
    newsUrl:
      'https://kabarbaru.co/mahasiswa-kkn-undip-kembangkan-chatbot-ai-tanya-sironjang-sebagai-inovasi-layanan-informasi-kampung/',
    summary:
      'Penulisan siaran pers inovasi teknologi mahasiswa KKN lengkap dengan pengeditan redaksi hingga tayang di Kabarbaru.co.',
    articleLead:
      'SEMARANG — Mahasiswa KKN Universitas Diponegoro merancang Chatbot AI "Tanya Sironjang" untuk mempercepat akses layanan informasi kampung secara praktis bagi warga.',
    clientReview: {
      clientName: 'Aditya Nugraha',
      role: 'Ketua Kelompok KKN',
      company: 'Universitas Diponegoro',
      quote:
        'Inovasi chatbot kami langsung dikenal luas setelah naik di Kabarbaru.co. Penulisan rilisnya rapi dan profesional.',
      outcome: 'Mendukung dokumentasi luaran inovasi teknologi tepat guna di LPPM.',
      rating: 5,
    },
  },
  {
    id: 'tk-nasionalisme-kelas-menengah',
    mediaName: 'NASIONALISME.NET',
    mediaDomain: 'nasionalisme.net',
    tier: 'Platinum',
    category: 'Tugas Kuliah',
    headline:
      'Kelas Menengah Makin Terjepit: Mengapa Kenaikan Gaji Tahunan Tak Lagi Mampu Mengejar Beban Pajak dan Pungutan?',
    publishedDate: '23 November 2026',
    turnaroundActual: '40 Menit (Ekspress)',
    channelPlacement: 'Kanal Ekonomi & Opini Publik',
    reachMetric: '5.100+ pembaca · Terindeks Google',
    imageSrc: 'https://nasionalisme.net/wp-content/uploads/2026/11/1000591728.webp',
    imageAlt: 'Opini ekonomi kelas menengah dan beban pajak di Nasionalisme.net',
    newsUrl:
      'https://nasionalisme.net/kelas-menengah-makin-terjepit-mengapa-kenaikan-gaji-tahunan-tak-lagi-mampu-mengejar-beban-pajak-dan-pungutan/',
    summary:
      'Publikasi artikel opini ekonomi tugas kuliah dengan jalur cepat Ekspress di Nasionalisme.net oleh pelanggan repeat order.',
    articleLead:
      'TEGAL — Kenaikan gaji 5 persen belum tentu membuat pekerja kelas menengah lebih sejahtera ketika beban pajak, potongan rutin, dan biaya hidup terus meningkat.',
    clientReview: {
      clientName: 'Pelanggan Repeat Order',
      role: 'Mahasiswa Ekonomi',
      company: 'Repeat Order Publisinfo',
      quote:
        'Alhamdulillah untuk pelayanan oke banget min, dari minfo juga gercep bangettt harga juga termasuk kantong mahasiswa🙏🏻',
      outcome: 'Sudah berlangganan lebih dari satu kali untuk publikasi opini tugas kuliah.',
      rating: 5,
      isRepeatOrder: true,
      showInTestimonialList: true,
    },
  },
  {
    id: 'tk-jatengku-fomo-investasi',
    mediaName: 'JATENGKU.COM',
    mediaDomain: 'jatengku.com',
    tier: 'Platinum',
    category: 'Tugas Kuliah',
    headline:
      'FOMO dalam Investasi: Ketika Keputusan Finansial Lebih Dipengaruhi Tren daripada Analisis',
    publishedDate: '30 November 2026',
    turnaroundActual: '45 Menit (Ekspress)',
    channelPlacement: 'Kanal Ekonomi & Finansial',
    reachMetric: '4.400+ pembaca · Terindeks Google',
    imageSrc: 'https://jatengku.com/wp-content/uploads/Xnip2026-11-30_19-19-18.webp',
    imageAlt: 'Artikel opini FOMO dalam investasi di Jatengku.com',
    newsUrl:
      'https://jatengku.com/fomo-dalam-investasi-ketika-keputusan-finansial-lebih-dipengaruhi-tren-daripada-analisis/',
    summary:
      'Publikasi kedua oleh pelanggan repeat order mengenai fenomena FOMO investasi di era media sosial pada Jatengku.com.',
    articleLead:
      'Artikel ini membahas pengaruh FOMO, media sosial, serta perilaku investor ritel terhadap pengambilan keputusan investasi masyarakat Indonesia di era digital.',
    clientReview: {
      clientName: 'Pelanggan Repeat Order',
      role: 'Mahasiswa Ekonomi',
      company: 'Repeat Order Publisinfo',
      quote:
        'Alhamdulillah untuk pelayanan oke banget min, dari minfo juga gercep bangettt harga juga termasuk kantong mahasiswa🙏🏻',
      outcome: 'Publikasi berjalan lancar dengan harga ramah mahasiswa dan proses cepat.',
      rating: 5,
      isRepeatOrder: true,
      showInTestimonialList: false,
    },
  },
  {
    id: 'tk-jatengku-ihsg-tertekan',
    mediaName: 'JATENGKU.COM',
    mediaDomain: 'jatengku.com',
    tier: 'Platinum',
    category: 'Tugas Kuliah',
    headline:
      'IHSG Tertekan, Kepercayaan Investor Dipertaruhkan: Seberapa Kuat Fundamental Pasar Modal Indonesia?',
    publishedDate: '25 November 2026',
    turnaroundActual: '45 Menit (Ekspress)',
    channelPlacement: 'Kanal Pasar Modal & Opini',
    reachMetric: '4.900+ pembaca · Terindeks Google',
    imageSrc: 'https://jatengku.com/wp-content/uploads/Xnip2026-11-25_19-32-10.webp',
    imageAlt: 'Artikel opini fundamental pasar modal IHSG di Jatengku.com',
    newsUrl:
      'https://jatengku.com/ihsg-tertekan-kepercayaan-investor-dipertaruhkan-seberapa-kuat-fundamental-pasar-modal-indonesia/',
    summary:
      'Publikasi lanjutan pelanggan repeat order mengenai ketahanan fundamental pasar modal Indonesia di Jatengku.com.',
    articleLead:
      'Artikel opini ini mengulas dinamika tekanan IHSG Indonesia serta urgensi menjaga kepercayaan investor terhadap tata kelola pasar modal nasional.',
    clientReview: {
      clientName: 'Pelanggan Repeat Order',
      role: 'Mahasiswa Ekonomi',
      company: 'Repeat Order Publisinfo',
      quote:
        'Alhamdulillah untuk pelayanan oke banget min, dari minfo juga gercep bangettt harga juga termasuk kantong mahasiswa🙏🏻',
      outcome: 'Repeat order ketiga tetap diproses cepat dengan kualitas editorial konsisten.',
      rating: 5,
      isRepeatOrder: true,
      showInTestimonialList: false,
    },
  },
  {
    id: 'tk-jatengku-mangrove-uny',
    mediaName: 'JATENGKU.COM',
    mediaDomain: 'jatengku.com',
    tier: 'Platinum',
    category: 'Tugas Kuliah',
    headline:
      'Mahasiswa Manajemen Pendidikan UNY Lakukan Aksi Nyata Pelestarian Ekosistem Pesisir melalui Penanaman Mangrove di Pantai Baros',
    publishedDate: '30 November 2026',
    turnaroundActual: '50 Menit (Ekspress)',
    channelPlacement: 'Kanal Kampus & Lingkungan',
    reachMetric: '4.700+ pembaca · Terindeks Google',
    imageSrc: 'https://jatengku.com/wp-content/uploads/1000597869.webp',
    imageAlt: 'Aksi penanaman mangrove mahasiswa Manajemen Pendidikan UNY di Pantai Baros',
    newsUrl:
      'https://jatengku.com/mahasiswa-manajemen-pendidikan-uny-lakukan-aksi-nyata-pelestarian-ekosistem-pesisir-melalui-penanaman-mangrove-di-pantai-baros/',
    summary:
      'Penyusunan berita kegiatan lapangan mahasiswa Manajemen Pendidikan UNY hingga tayang rapi di Jatengku.com.',
    articleLead:
      'BANTUL — Mahasiswa Manajemen Pendidikan UNY dari Kelompok 8 menanam bibit mangrove di kawasan Pantai Baros, Kabupaten Bantul, Daerah Istimewa Yogyakarta sebagai aksi pelestarian pesisir.',
    clientReview: {
      clientName: 'Kelompok 8 MP UNY',
      role: 'Mahasiswa Manajemen Pendidikan',
      company: 'Universitas Negeri Yogyakarta',
      quote:
        'prosesnya cepat, dibantu dari awal sampai selesai, dan tentunya sangat memudahkan. Terima kasih atas pelayanan yang baik',
      outcome: 'Laporan luaran publikasi kegiatan pelestarian pesisir selesai tepat waktu.',
      rating: 5,
      isRepeatOrder: true,
    },
  },
  {
    id: 'tk-edisikini-hongtang-kopi',
    mediaName: 'EDISIKINI.COM',
    mediaDomain: 'edisikini.com',
    tier: 'Platinum',
    category: 'Tugas Kuliah',
    headline: 'Viral di TikTok: Hongtang & Kopi Susu Gula Aren, tapi Amankah untuk Tubuh?',
    publishedDate: '01 Desember 2026',
    turnaroundActual: '35 Menit (Ekspress)',
    channelPlacement: 'Kanal Kesehatan & Gaya Hidup',
    reachMetric: '5.500+ pembaca · Terindeks Google',
    imageSrc: 'https://edisikini.com/wp-content/uploads/2026/12/1000249777.webp',
    imageAlt: 'Artikel edukasi gizi minuman viral di Edisikini.com',
    newsUrl:
      'https://edisikini.com/viral-di-tiktok-hongtang-kopi-susu-gula-aren-tapi-amankah-untuk-tubuh/',
    summary:
      'Penyuntingan artikel opini edukasi gizi seputar tren kuliner viral dan publikasi Ekspress di Edisikini.com.',
    articleLead:
      'SURABAYA — Tren minuman manis dan hidangan penutup yang ramai di TikTok menarik perhatian generasi muda, namun konsumen perlu memahami kandungan gula hariannya agar tetap aman bagi tubuh.',
    clientReview: {
      clientName: 'Mahasiswi Gizi & Kesehatan',
      role: 'Penulis Artikel Tugas',
      company: 'Surabaya',
      quote:
        'Terima kasih banyak kakk, pelayanan sangat ramah , fast respon dan informatif, pengerjaan juga cepat <3',
      outcome: 'Artikel opini kesehatan langsung tayang kurang dari 1 jam.',
      rating: 5,
    },
  },
  {
    id: 'tk-nasionalisme-nakes-kritik',
    mediaName: 'NASIONALISME.NET',
    mediaDomain: 'nasionalisme.net',
    tier: 'Platinum',
    category: 'Tugas Kuliah',
    headline:
      'Kritik Boleh, Ujaran Kebencian Jangan: Menjaga Ruang Sehat bagi Tenaga Kesehatan di Dunia Maya',
    publishedDate: '03 Desember 2026',
    turnaroundActual: '40 Menit (Ekspress)',
    channelPlacement: 'Kanal Opini Kesehatan & Sosial',
    reachMetric: '4.300+ pembaca · Terindeks Google',
    imageSrc: 'https://nasionalisme.net/wp-content/uploads/2026/12/1000250085.webp',
    imageAlt: 'Opini etika komunikasi digital untuk tenaga kesehatan di Nasionalisme.net',
    newsUrl:
      'https://nasionalisme.net/kritik-boleh-ujaran-kebencian-jangan-menjaga-ruang-sehat-bagi-tenaga-kesehatan-di-dunia-maya/',
    summary:
      'Kurasi naskah opini etika ruang digital bagi tenaga kesehatan dan penerbitan cepat di Nasionalisme.net.',
    articleLead:
      'NASIONALISME.NET — Media sosial memberi ruang demokratis untuk menyampaikan kritik, namun batas antara masukan konstruktif dan ujaran kebencian tetap harus dijaga demi ruang komunikasi yang sehat.',
    clientReview: {
      clientName: 'Mahasiswa Ilmu Kesehatan',
      role: 'Penulis Opini Tugas Kuliah',
      company: 'Pelanggan Publisinfo',
      quote:
        'Komunikasi dengan minfo sangat baik, minfonya fast respon, responya baik dan jelas, sehingga pelanggan merasa nyaman untuk komunikasi',
      outcome: 'Proses konsultasi hingga berita tayang berlangsung nyaman dan jelas.',
      rating: 5,
    },
  },
  {
    id: 'tk-leluasa-quarter-life',
    mediaName: 'LELUASA.COM',
    mediaDomain: 'leluasa.com',
    tier: 'Platinum',
    category: 'Tugas Kuliah',
    headline:
      'Quarter Life Crisis: Ketika Masa Depan Terasa Lebih Menakutkan daripada yang Dibayangkan',
    publishedDate: '03 Desember 2026',
    turnaroundActual: '40 Menit (Ekspress)',
    channelPlacement: 'Kanal Psikologi & Opini',
    reachMetric: '5.800+ pembaca · Terindeks Google',
    imageSrc: 'https://leluasa.com/wp-content/uploads/2026/12/1000250105.webp',
    imageAlt: 'Artikel opini quarter life crisis di Leluasa.com',
    newsUrl:
      'https://leluasa.com/quarter-life-crisis-ketika-masa-depan-terasa-lebih-menakutkan-daripada-yang-dibayangkan/',
    summary:
      'Pendampingan pemilihan media yang tepat serta penerbitan cepat artikel quarter life crisis di Leluasa.com.',
    articleLead:
      'Opini ini mengulas fenomena quarter life crisis pada remaja dan dewasa muda saat menghadapi ketidakpastian karier dan arah masa depan di fase transisi menuju kedewasaan.',
    clientReview: {
      clientName: 'Mahasiswi Penulis Opini',
      role: 'Pelanggan Media Platinum',
      company: 'Leluasa.com',
      quote:
        'Bolehh banget kak, menurutku pelayanan Minfo ini best bangett. Fast respon, ramahh, terus penjelasannya tentang jasa" yg tersedia itu gampang banget dipahami, kaya misal bisa gercep banget bisa langsung tau aku butuhnya tu apa nah Minfo bisa langsung kasih rekomendasinya tanpa aku minta, pokoknya bintang 5 deh⭐⭐⭐⭐⭐',
      outcome: 'Direkomendasikan media yang paling tepat sesuai deadline tugas kuliah.',
      rating: 5,
    },
  },
  {
    id: 'tk-nasionalisme-peran-ekonomi',
    mediaName: 'NASIONALISME.NET',
    mediaDomain: 'nasionalisme.net',
    tier: 'Platinum',
    category: 'Tugas Kuliah',
    headline:
      'Memahami Peran Ekonomi dalam Kehidupan Masyarakat, dari Kebutuhan Harian hingga Kesejahteraan Bersama',
    publishedDate: '03 Desember 2026',
    turnaroundActual: '40 Menit (Ekspress)',
    channelPlacement: 'Kanal Ekonomi & Edukasi',
    reachMetric: '4.600+ pembaca · Terindeks Google',
    imageSrc: 'https://nasionalisme.net/wp-content/uploads/2026/12/1000561788.jpg',
    imageAlt: 'Artikel peran ekonomi dalam kehidupan masyarakat di Nasionalisme.net',
    newsUrl:
      'https://nasionalisme.net/memahami-peran-ekonomi-dalam-kehidupan-masyarakat-dari-kebutuhan-harian-hingga-kesejahteraan-bersama/',
    summary:
      'Publikasi cepat tugas artikel ekonomi kemasyarakatan lengkap dengan pencantuman nama penulis di Nasionalisme.net.',
    articleLead:
      'Artikel ini membahas peran fundamental ekonomi dalam kehidupan masyarakat Indonesia, mulai dari pemenuhan kebutuhan harian, pengelolaan sumber daya, hingga kesejahteraan bersama.',
    clientReview: {
      clientName: 'Mahasiswa Ekonomi Islam',
      role: 'Pelanggan Paket Publikasi',
      company: 'Publikasi Tugas Kuliah',
      quote:
        'pelayanannnyaa keren bangett kakkk, fastttresponn bangetttttttttt, jdiii ga takutt buatt pake jasanyaa klo fast responn. MAKASIHHH BANYAKKK YA KAKKK NGGA EKSPEK CEPETT GINIII',
      outcome: 'Dua artikel tugas kuliah berhasil terbit jauh lebih cepat dari perkiraan.',
      rating: 5,
      showInTestimonialList: false,
    },
  },
  {
    id: 'tk-jatengku-zakat',
    mediaName: 'JATENGKU.COM',
    mediaDomain: 'jatengku.com',
    tier: 'Platinum',
    category: 'Tugas Kuliah',
    headline:
      'Zakat sebagai Instrumen Pemerataan Kekayaan: Mengapa Kemiskinan Masih Terjadi di Indonesia di Tengah Besarnya Potensi Zakat?',
    publishedDate: '04 Desember 2026',
    turnaroundActual: '35 Menit (Ekspress)',
    channelPlacement: 'Kanal Ekonomi Syariah & Opini',
    reachMetric: '5.300+ pembaca · Terindeks Google',
    imageSrc: 'https://jatengku.com/wp-content/uploads/1000250573.webp',
    imageAlt: 'Opini potensi zakat sebagai instrumen pemerataan di Jatengku.com',
    newsUrl:
      'https://jatengku.com/zakat-sebagai-instrumen-pemerataan-kekayaan-mengapa-kemiskinan-masih-terjadi-di-indonesia-di-tengah-besarnya-potensi-zakat/',
    summary:
      'Penerbitan cepat artikel kajian ekonomi zakat di Jatengku.com melalui jalur Ekspress Media Platinum.',
    articleLead:
      'Opini ini mengulas besarnya potensi zakat yang dihimpun masyarakat sebagai instrumen pemerataan kesejahteraan dan tantangan pengelolaannya di Indonesia.',
    clientReview: {
      clientName: 'Mahasiswa Ekonomi Islam',
      role: 'Pelanggan Paket Publikasi',
      company: 'Publikasi Tugas Kuliah',
      quote:
        'pelayanannnyaa keren bangett kakkk, fastttresponn bangetttttttttt, jdiii ga takutt buatt pake jasanyaa klo fast responn. MAKASIHHH BANYAKKK YA KAKKK NGGA EKSPEK CEPETT GINIII',
      outcome: 'Terbit sangat cepat dan amanah sehingga tugas langsung tuntas.',
      rating: 5,
      showInTestimonialList: true,
    },
  },

  // 2. Personal Branding (6)
  {
    id: 'pb-kabarbaru-anggun-ru3',
    mediaName: 'KABARBARU.CO',
    mediaDomain: 'kabarbaru.co',
    tier: 'Platinum',
    category: 'Personal Branding',
    headline:
      'Anggun Intan Chica Raih Runner Up 3 Miss Beauty Indonesia 2026 di Tengah Padatnya Aktivitas',
    publishedDate: '02 November 2026',
    turnaroundActual: '2 Jam',
    channelPlacement: 'Kanal Figur & Prestasi',
    reachMetric: '9.800+ pembaca · Terindeks Google',
    imageSrc: 'https://kabarbaru.co/wp-content/uploads/2026/11/img-20261102-wa0070.webp',
    imageAlt: 'Profil prestasi Anggun Intan Chica di Miss Beauty Indonesia 2026',
    newsUrl:
      'https://kabarbaru.co/anggun-intan-chica-raih-runner-up-3-miss-beauty-indonesia-2026-di-tengah-padatnya-aktivitas/',
    summary:
      'Publikasi pencapaian figur publik nasional untuk memperkuat rekam jejak digital personal branding di pencarian Google.',
    articleLead:
      'Anggun Intan Chica berhasil membuktikan konsistensi dan kemampuannya dengan meraih predikat Runner Up 3 serta sejumlah penghargaan pada ajang Miss Beauty Indonesia 2026.',
    clientReview: {
      clientName: 'Anggun Intan Chica',
      role: 'Runner Up 3 Miss Beauty Indonesia 2026',
      company: 'Personal Branding',
      quote:
        'Liputan dari Publisinfo bikin rekam jejak prestasi saya di Google jauh lebih kuat dan tertata rapi. Prosesnya cepat dan hasilnya memuaskan!',
      outcome: 'Meningkatkan kredibilitas profil publik untuk kolaborasi brand dan undangan acara.',
      rating: 5,
    },
  },
  {
    id: 'pb-suaratime-anggun-usia-muda',
    mediaName: 'SUARATIME.COM',
    mediaDomain: 'suaratime.com',
    tier: 'Platinum',
    category: 'Personal Branding',
    headline: 'Anggun Intan Chica Buktikan Usia Muda Bukan Penghalang Raih Prestasi Nasional',
    publishedDate: '02 November 2026',
    turnaroundActual: '3 Jam',
    channelPlacement: 'Kanal Inspirasi Muda',
    reachMetric: '7.400+ pembaca · Terindeks Google',
    imageSrc:
      'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEh2BohmOF6DCp6JRPcrKf8d8LERT1-d0Imbfe3uWnbRKCTGSI8oZECu_lesUQg3GdA2toACFXog1gCZvj4PzEounPN57ecO2cPPM0sHfyUAl2dk01XuTSaxJa6qeGzBKsrZ2CB8QCyzTstM03AM2oiwavDhknjEvY1fvY1dmKmJb2kMq5t12-eO4zO5zHfF/w640-h370/WhatsApp%20Image%202026-11-02%20at%2022.28.07.jpeg',
    imageAlt: 'Kisah inspiratif Anggun Intan Chica di Suaratime.com',
    newsUrl: 'https://www.suaratime.com/2026/11/anggun-intan-chica-buktikan-usia-muda.html',
    summary:
      'Penulisan artikel profil inspiratif personal branding untuk menonjolkan nilai kepemimpinan dan pencapaian generasi muda.',
    articleLead:
      'Kisah inspiratif Anggun Intan Chica dalam membagi waktu antara pendidikan, kegiatan sosial, dan persiapan kompetisi kecantikan serta bakat tingkat nasional.',
    clientReview: {
      clientName: 'Tim Manajemen Anggun',
      role: 'Talent Management',
      company: 'Personal Branding Talent',
      quote:
        'Publisinfo sangat membantu mendistribusikan cerita prestasi talent kami ke beberapa portal sekaligus dengan sudut pandang yang berkelas.',
      outcome: 'Profil talent muncul di halaman awal pencarian untuk kata kunci nama.',
      rating: 5,
    },
  },
  {
    id: 'pb-kitanotice-anggun-4award',
    mediaName: 'KITANOTICE.COM',
    mediaDomain: 'kitanotice.com',
    tier: 'Platinum',
    category: 'Personal Branding',
    headline: 'Anggun Intan Chica Tunjukkan Potensi Generasi Muda Lewat Miss Beauty Indonesia 2026',
    publishedDate: '02 November 2026',
    turnaroundActual: '2,5 Jam',
    channelPlacement: 'Kanal Profil & Tokoh',
    reachMetric: '8.100+ pembaca · Terindeks Google',
    imageSrc:
      'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEij37leLYUOWAeHP7dh-GBTItheiGfKp47TmZqse-NVAa-TmWqJsOEFiHo0koLrSff0thkNKxqBCdo2X_8668CJ9y3ckyRiJMmoaCTidbIUL6U-wcpd5UbHmMSYjq_TKDUXsuNBK_EF7Bw7NYAJAnhHRNonqO9fmjwyugsKO2X5ppBZiM_5Sw07fvXpazo/w1200-h630-p-k-no-nu/WhatsApp%20Image%202026-11-02%20at%2022.25.30.jpeg',
    imageAlt: 'Empat penghargaan Anggun Intan Chica di Miss Beauty Indonesia 2026',
    newsUrl:
      'https://www.kitanotice.com/2026/11/anggun-intan-chica-raih-empat-penghargaan-miss-beauty-indonesia-2026.html',
    summary:
      'Publikasi pencapaian empat penghargaan nasional pada Kitanotice.com guna membangun portofolio media yang solid.',
    articleLead:
      'Anggun Intan Chica meraih empat penghargaan sekaligus di Miss Beauty Indonesia 2026, meliputi Runner Up 3, Miss Beauty Favorite, dan Top 1 Video Profile.',
    clientReview: {
      clientName: 'Anggun Intan Chica',
      role: 'Peraih 4 Penghargaan Nasional',
      company: 'Miss Beauty Indonesia 2026',
      quote:
        'Setiap momen penting prestasi saya selalu dipercayakan ke Publisinfo. Naskahnya cepat naik dan layout beritanya enak dibaca.',
      outcome: 'Menjadi rujukan media resmi untuk portofolio endorsement dan media kit.',
      rating: 5,
      isRepeatOrder: true,
    },
  },
  {
    id: 'pb-siaranberita-jason-ftui',
    mediaName: 'SIARAN-BERITA.COM',
    mediaDomain: 'siaran-berita.com',
    tier: 'Platinum',
    category: 'Personal Branding',
    headline:
      'Mengukir Lebih Dari 38 Prestasi Melalui Riset Dan Inovasi Di Bidang Metalurgi Dan Material, Jason Dinobatkan Sebagai Mahasiswa Berprestasi Utama DTMM Dan FTUI',
    publishedDate: '23 Agustus 2026',
    turnaroundActual: '3 Jam',
    channelPlacement: 'Kanal Prestasi & Pendidikan',
    reachMetric: '11.300+ pembaca · Terindeks Google',
    imageSrc:
      'https://siaran-berita.com/wp-content/uploads/2026/08/e7a9245d-b2d2-4071-ab32-03e26db557f8.jpeg',
    imageAlt: 'Profil Mahasiswa Berprestasi Utama DTMM FTUI Jason di Siaran-Berita.com',
    newsUrl:
      'https://siaran-berita.com/mengukir-lebih-dari-38-prestasi-melalui-riset-dan-inovasi-di-bidang-metalurgi-dan-material-jason-dinobatkan-sebagai-mahasiswa-berprestasi-utama-dtmm-dan-ftui/',
    summary:
      'Penulisan feature profil mahasiswa berprestasi FTUI dengan penyajian data riset dan 38+ prestasi yang terstruktur rapi.',
    articleLead:
      'DEPOK — Menjadi mahasiswa berprestasi bukan semata tentang seberapa banyak penghargaan yang diraih, melainkan bagaimana riset dan inovasi di bidang metalurgi menghadirkan solusi nyata.',
    clientReview: {
      clientName: 'Jason',
      role: 'Mahasiswa Berprestasi Utama DTMM & FTUI',
      company: 'Universitas Indonesia',
      quote:
        'Artikel profil riset dan prestasi saya tersaji sangat profesional di Siaran-Berita.com. Sangat membantu memperkuat personal branding akademik dan profesional.',
      outcome: 'Meningkatkan visibilitas portofolio riset untuk beasiswa dan karier teknik.',
      rating: 5,
      isRepeatOrder: true,
    },
  },
  {
    id: 'pb-netralnews-anggun-persona',
    mediaName: 'NETRALNEWS.COM',
    mediaDomain: 'netralnews.com',
    tier: 'Platinum',
    category: 'Personal Branding',
    headline: 'Anggun Intan Chica Asmara Melaju ke Nasional Usai Raih Gelar Miss Beauty',
    publishedDate: '07 Juni 2026',
    turnaroundActual: '4 Jam',
    channelPlacement: 'Kanal NNC Persona',
    reachMetric: '12.500+ pembaca nasional',
    imageSrc:
      'https://nnc-media.netralnews.com/2026/06/IMG-Netral-News-User-21816-X4HC7ZWGJ2.jpg',
    imageAlt: 'Artikel NNC Persona Netralnews tentang Anggun Intan Chica Asmara',
    newsUrl:
      'https://www.netralnews.com/nncpersona/anggun-intan-chica-asmara-melaju-ke-nasional-usai-raih-gelar-miss-beauty',
    summary:
      'Publikasi profil figur daerah menuju kompetisi nasional pada kanal NNC Persona di Netralnews.com.',
    articleLead:
      'Anggun Intan Chica Asmara, siswi asal Banyuasin, sukses meraih Runner Up 2 Miss Beauty Sumsel 2026 dan resmi melaju mewakili daerah ke panggung nasional.',
    clientReview: {
      clientName: 'Keluarga & Pendamping Anggun',
      role: 'Perwakilan Daerah Sumsel',
      company: 'Banyuasin',
      quote:
        'Bisa tayang di media nasional seperti Netralnews.com lewat Publisinfo prosesnya mudah sekali. Tinggal kirim bahan, langsung dibantu redaksi.',
      outcome: 'Mendapat dukungan luas dari masyarakat daerah jelang karantina nasional.',
      rating: 5,
    },
  },
  {
    id: 'pb-korantimes-mirelin',
    mediaName: 'KORANTIMES.COM',
    mediaDomain: 'korantimes.com',
    tier: 'Premium',
    category: 'Personal Branding',
    headline: 'Mirelin, Sosok Muda Berprestasi dengan Bakat Seni dan Jiwa Kepemimpinan',
    publishedDate: '27 November 2026',
    turnaroundActual: '2 Hari Kerja',
    channelPlacement: 'Kanal Profil Generasi Muda',
    reachMetric: '15.200+ pembaca nasional',
    imageAlt: 'Profil Mirelin sosok muda berprestasi di Korantimes.com',
    newsUrl:
      'https://korantimes.com/2026/11/27/mirelin-sosok-muda-berprestasi-dengan-bakat-seni-dan-jiwa-kepemimpinan/',
    summary:
      'Kurasi dan publikasi profil tokoh muda multitalenta di Media Premium Korantimes.com untuk memperkuat rekam jejak digital.',
    articleLead:
      'TANGERANG — Mengulas perjalanan inspiratif Mirelin dalam menekuni seni tari tradisional hingga modern, dunia modeling, serta perannya memimpin dan melatih generasi muda.',
    clientReview: {
      clientName: 'Orang Tua Mirelin',
      role: 'Pendamping Talenta Muda',
      company: 'Tangerang',
      quote:
        'Kami memilih Korantimes melalui Publisinfo untuk mendokumentasikan prestasi Mirelin. Hasil penulisannya menyentuh dan sangat rapi.',
      outcome: 'Dokumentasi prestasi di media Premium menjadi kebanggaan portofolio pendidikan.',
      rating: 5,
    },
  },

  // 3. Promosi Bisnis/UMKM (3)
  {
    id: 'pbis-kabarbaru-asus',
    mediaName: 'KABARBARU.CO',
    mediaDomain: 'kabarbaru.co',
    tier: 'Platinum',
    category: 'Promosi Bisnis/UMKM',
    headline:
      'ASUS ExpertBook vs Laptop Gaming untuk Kerja, Mana yang Lebih Tepat untuk Profesional?',
    publishedDate: '16 Desember 2026',
    turnaroundActual: '3 Jam',
    channelPlacement: 'Kanal Teknologi & Produk',
    reachMetric: '10.900+ pembaca · Terindeks Google',
    imageSrc:
      'https://kabarbaru.co/wp-content/uploads/2026/12/uugqytop141fjfbq-0_0_desktop_0_1x-e1797442098900.webp',
    imageAlt: 'Advertorial komparasi ASUS ExpertBook di Kabarbaru.co',
    newsUrl:
      'https://kabarbaru.co/asus-expertbook-vs-laptop-gaming-untuk-kerja-mana-yang-lebih-tepat-untuk-profesional/',
    summary:
      'Penyusunan artikel advertorial edukatif produk teknologi agar tampil natural, informatif, dan SEO-friendly di Kabarbaru.co.',
    articleLead:
      'JAKARTA — Sebagian profesional memilih laptop gaming karena spesifikasi tinggi, padahal lini laptop bisnis seperti ASUS ExpertBook dirancang khusus untuk efisiensi kerja dan mobilitas.',
    clientReview: {
      clientName: 'Reza Alamsyah',
      role: 'Digital Campaign Specialist',
      company: 'Partner Distribusi Tech',
      quote:
        'Artikel edukasi produknya ditulis dengan bahasa jurnalistik yang enak dibaca, tidak terasa kaku seperti iklan biasa, dan cepat terindeks di Google.',
      outcome: 'Meningkatkan pencarian merek serta rujukan artikel produk untuk pembaca B2B.',
      rating: 5,
    },
  },
  {
    id: 'pbis-suaratime-daisuki',
    mediaName: 'SUARATIME.COM',
    mediaDomain: 'suaratime.com',
    tier: 'Platinum',
    category: 'Promosi Bisnis/UMKM',
    headline:
      'Daisuki Snack & Food Ikut Memeriahkan Acara PHRI BPC Kota Bekasi Bersama Wakil Wali Kota Bekasi',
    publishedDate: '24 November 2026',
    turnaroundActual: '2 Jam',
    channelPlacement: 'Kanal Kuliner & UMKM',
    reachMetric: '6.800+ pembaca · Terindeks Google',
    imageSrc:
      'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjvOT5e23i6kW4UkFZ0lJUtCUTZBT1wkqJhAatz0fbJODu4uD3s5EWsP060cshDmhNJm3owE_dEi0pIxoHJwttwPYuwfGjRsT2DwdD4VqNYtIBZIUWdk27FjRefO-s1RtiO5G917vvzX6JlD-Rcsh7gJSreAV-6yid3TMuHu6YJzS9QEvHUjX62_B-uQtkZ/w640-h484/WhatsApp%20Image%202026-11-24%20at%2017.35.24%20(1).jpeg',
    imageAlt: 'Liputan UMKM Daisuki Snack & Food di acara PHRI Kota Bekasi',
    newsUrl: 'https://www.suaratime.com/2026/11/daisuki-snack-food-ikut-memeriahkan.html',
    summary:
      'Publikasi partisipasi UMKM kuliner lokal dalam event daerah untuk meningkatkan kepercayaan mitra perhotelan dan konsumen.',
    articleLead:
      'BEKASI — Pelaku UMKM kuliner Daisuki Snack & Food turut memeriahkan kegiatan PHRI BPC Kota Bekasi yang dihadiri Wakil Wali Kota Bekasi serta pelaku industri perhotelan.',
    clientReview: {
      clientName: 'Owner Daisuki Snack & Food',
      role: 'Founder UMKM Kuliner',
      company: 'Daisuki Snack & Food Bekasi',
      quote:
        'Setelah acara PHRI langsung kami publikasikan lewat Publisinfo. Hasil beritanya sangat bagus untuk meyakinkan calon reseller dan mitra katering.',
      outcome: 'Kepercayaan pelanggan B2B & reseller terhadap brand UMKM meningkat.',
      rating: 5,
      isRepeatOrder: true,
    },
  },
  {
    id: 'pbis-kitanotice-bergema',
    mediaName: 'KITANOTICE.COM',
    mediaDomain: 'kitanotice.com',
    tier: 'Platinum',
    category: 'Promosi Bisnis/UMKM',
    headline: 'BERGEMA 2026 di Malang, Hadirkan Ruang Belajar dan Kebersamaan bagi 28 Keluarga',
    publishedDate: '14 Desember 2026',
    turnaroundActual: '3 Jam',
    channelPlacement: 'Kanal Komunitas & Event',
    reachMetric: '5.900+ pembaca · Terindeks Google',
    imageSrc:
      'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEi6o_YBhEbRLL6oZClV4Goakkx8tRkgq8zxnPOGTGuKBYg1V3rhQPO5X0Ykx8BdMYxXa9_AjJQ7WdnNd43A4ahRejx3vnjBnYl4f3rVi1L20Ww0Ti3i6JSAI2NhAeGg6kSUvLR9lWhPcYH1FEQdq0d5N-rlh2TnTRYLNig9yYZxViVCC6Ah0f3EsHqaCUU/w1200-h630-p-k-no-nu/WhatsApp%20Image%202026-12-14%20at%2018.36.08%20(1).jpeg',
    imageAlt: 'Publikasi acara BERGEMA 2026 Malang di Kitanotice.com',
    newsUrl:
      'https://www.kitanotice.com/2026/12/bergema-2026-malang-ruang-belajar-kebersamaan-keluarga.html?m=1',
    summary:
      'Penyusunan berita pasca-acara (post-event release) komunitas dan edukasi keluarga di Malang pada Kitanotice.com.',
    articleLead:
      'MALANG — Program BERGEMA 2026 di Kota Malang sukses menghadirkan ruang belajar sekaligus kebersamaan interaktif bagi 28 keluarga peserta melalui rangkaian sesi kolaboratif.',
    clientReview: {
      clientName: 'Panitia BERGEMA 2026',
      role: 'Penyelenggara Kegiatan',
      company: 'Komunitas Belajar Malang',
      quote:
        'Dokumentasi acara kami langsung punya jejak media online resmi. Sangat bermanfaat untuk laporan sponsor dan promosi kegiatan angkatan berikutnya.',
      outcome: 'Meningkatkan kredibilitas penyelenggara acara di mata sponsor dan peserta baru.',
      rating: 5,
      isRepeatOrder: true,
    },
  },

  // 4. Perusahaan (7)
  {
    id: 'per-kabarbaru-bri-biak',
    mediaName: 'KABARBARU.CO',
    mediaDomain: 'kabarbaru.co',
    tier: 'Platinum',
    category: 'Perusahaan',
    headline: 'Nasabah BRI di Biak Barat Rasakan Manfaat Pembiayaan untuk Pengembangan Usaha',
    publishedDate: '16 November 2026',
    turnaroundActual: '2 Jam',
    channelPlacement: 'Kanal Perbankan & Ekonomi Daerah',
    reachMetric: '11.400+ pembaca · Terindeks Google',
    imageSrc:
      'https://kabarbaru.co/wp-content/uploads/2026/11/whatsapp-image-2026-11-16-at-15-25-29-1.webp',
    imageAlt: 'Liputan nasabah BRI Biak Barat di Kabarbaru.co',
    newsUrl:
      'https://kabarbaru.co/nasabah-bri-di-biak-barat-rasakan-manfaat-pembiayaan-untuk-pengembangan-usaha/',
    summary:
      'Penyusunan dan publikasi rilis dampak positif program pembiayaan perbankan nasional di Papua secara tepat waktu dan akurat.',
    articleLead:
      'BIAK BARAT — Dukungan permodalan dari PT Bank Rakyat Indonesia (Persero) Tbk (BRI) membantu Joni Wibowo, nasabah di Desa Moibaken sejak 2019, memperluas usaha ekonomi produktif.',
    clientReview: {
      clientName: 'Tim Komunikasi Unit',
      role: 'Corporate Communication',
      company: 'Mitra Publikasi Perbankan',
      quote:
        'Penulisan rilis korporasi dan akurasi penyebutan nama lembaga sangat dijaga oleh editor Publisinfo. Tayangnya cepat dan laporan tautannya rapi.',
      outcome: 'Dokumentasi pemberitaan positif wilayah timur Indonesia tercapai tepat jadwal.',
      rating: 5,
      isRepeatOrder: true,
    },
  },
  {
    id: 'per-kitanotice-bri-joni',
    mediaName: 'KITANOTICE.COM',
    mediaDomain: 'kitanotice.com',
    tier: 'Platinum',
    category: 'Perusahaan',
    headline: 'Pembiayaan BRI Bantu Joni Wibowo Perluas Usaha Peternakan dan Perkebunan',
    publishedDate: '16 November 2026',
    turnaroundActual: '2,5 Jam',
    channelPlacement: 'Kanal Ekonomi & Usaha Rakyat',
    reachMetric: '9.200+ pembaca · Terindeks Google',
    imageSrc:
      'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhGQoOkDSdfn4PT4Nv4o8snN5I0PWBDyVE02tT5BB3EjPJb68W7wcUbnns_5A9Z2w0-vwVKhU0lxnj6IHpgPqnsn_XsBzndkDK0MHROpWsJgXwf7J5sYFH5bRm9PD_qWvqkw8nN5u61zTELAl4BoynYE8icXxIYxuXOP_-1Igc-Tr0Vak5ekcRN08ge4Kc/w1200-h630-p-k-no-nu/WhatsApp%20Image%202026-11-16%20at%2015.39.24.jpeg',
    imageAlt: 'Kisah sukses pembiayaan usaha peternakan BRI di Papua',
    newsUrl:
      'https://www.kitanotice.com/2026/11/pembiayaan-bri-bantu-joni-wibowo-perluas-usaha-peternakan-perkebunan.html',
    summary:
      'Distribusi rilis multi-portal untuk memperluas pemberitaan kisah sukses program pembiayaan sektor produktif.',
    articleLead:
      'PAPUA — Pembiayaan BRI sebesar Rp100 juta membantu pelaku usaha Joni Wibowo mengembangkan usaha peternakan dan perkebunan produktif di Biak Barat, Papua.',
    clientReview: {
      clientName: 'Koordinator Humas Daerah',
      role: 'Public Relations',
      company: 'Kantor Cabang Wilayah',
      quote:
        'Kualitas pengemasan berita human-interest dari bahan laporan kami sangat memuaskan. Minfo responsif dari pagi sampai malam.',
      outcome: 'Menambah jangkauan publikasi positif program pemberdayaan UMKM daerah.',
      rating: 5,
    },
  },
  {
    id: 'per-siaranberita-bmkg',
    mediaName: 'SIARAN-BERITA.COM',
    mediaDomain: 'siaran-berita.com',
    tier: 'Platinum',
    category: 'Perusahaan',
    headline: 'BMKG Gelar SLCN Di Garut, Bongkar Rahasia Baca Cuaca Sebelum Nelayan Melaut',
    publishedDate: '15 September 2026',
    turnaroundActual: '3 Jam',
    channelPlacement: 'Kanal Nasional & Instansi',
    reachMetric: '10.600+ pembaca · Terindeks Google',
    imageSrc: 'https://siaran-berita.com/wp-content/uploads/2026/09/IMG-20260915-WA0013.jpg',
    imageAlt: 'Kegiatan BMKG Sekolah Lapang Cuaca Nelayan di Garut',
    newsUrl:
      'https://siaran-berita.com/bmkg-gelar-slcn-di-garut-bongkar-rahasia-baca-cuaca-sebelum-nelayan-melaut/',
    summary:
      'Publikasi siaran pers resmi kegiatan edukasi instansi BMKG bagi masyarakat pesisir Jawa Barat di Siaran-Berita.com.',
    articleLead:
      'GARUT — Badan Meteorologi, Klimatologi, dan Geofisika (BMKG) menggelar Sekolah Lapang Cuaca Nelayan (SLCN) Provinsi Jawa Barat agar nelayan mampu membaca informasi cuaca maritim.',
    clientReview: {
      clientName: 'Tim Publikasi Kegiatan',
      role: 'Humas Pelaksana Kegiatan',
      company: 'SLCN Jawa Barat',
      quote:
        'Penyampaian informasi teknis cuaca dikemas menjadi berita yang mudah dipahami masyarakat luas sekaligus tetap akurat secara institusional.',
      outcome: 'Laporan dokumentasi pemberitaan media tersaji rapi tepat waktu.',
      rating: 5,
    },
  },
  {
    id: 'per-wartaidn-bri-probolinggo',
    mediaName: 'WARTAIDN.COM',
    mediaDomain: 'wartaidn.com',
    tier: 'Platinum',
    category: 'Perusahaan',
    headline:
      'BRI BO Probolinggo Peduli TJSL Dukung Pembangunan Jalan Desa Wringinanom, Perkuat Akses dan Aktivitas Ekonomi Masyarakat',
    publishedDate: '29 September 2026',
    turnaroundActual: '3 Jam',
    channelPlacement: 'Kanal TJSL & Korporasi',
    reachMetric: '8.900+ pembaca · Terindeks Google',
    imageSrc:
      'https://blogger.googleusercontent.com/img/a/AVvXsEgEKFeUDSnwmmPHzzZys6U3tMbToC575EAKGCrB2KVEnEZt0YXStrin7IOlxvtEwsSOW65xKVB4d4S7xr0QkMq-PCXXEphvEJuzdcD7bCye2QPVfrBu3lWpcIGB9MkCVBHyw09kx88xXM_-QDRbX-_xGX4cXltkLZMwCs0tjser0ZPtIhhY1UNbrcNcapQ=w1200-h630-p-k-no-nu',
    imageAlt: 'Program TJSL BRI BO Probolinggo pembangunan jalan desa',
    newsUrl: 'https://www.wartaidn.com/2026/09/bri-bo-probolinggo-peduli-tjsl-dukung.html',
    summary:
      'Publikasi program Tanggung Jawab Sosial dan Lingkungan (TJSL) perusahaan untuk pelaporan CSR resmi di Wartaidn.com.',
    articleLead:
      'PROBOLINGGO — BRI Branch Office Probolinggo menyalurkan dukungan program TJSL guna memperkuat akses jalan dan menggerakkan aktivitas ekonomi warga Desa Wringinanom.',
    clientReview: {
      clientName: 'Tim CSR & TJSL',
      role: 'Corporate Social Responsibility',
      company: 'Kantor Cabang Probolinggo',
      quote:
        'Publisinfo membantu rilis kegiatan TJSL kami terbit dengan format korporat yang rapi, akurat, dan siap dilampirkan dalam laporan manajemen.',
      outcome: 'Pelaporan media program sosial perusahaan tuntas sesuai target waktu.',
      rating: 5,
    },
  },
  {
    id: 'per-korantimes-applicad',
    mediaName: 'KORANTIMES.COM',
    mediaDomain: 'korantimes.com',
    tier: 'Premium',
    category: 'Perusahaan',
    headline: 'AppliCAD Gandeng Trimble dan ACA Pacific untuk Komunitas Arsitek Bandung',
    publishedDate: '27 November 2026',
    turnaroundActual: '2 Hari Kerja',
    channelPlacement: 'Kanal Teknologi & Industri',
    reachMetric: '16.400+ pembaca nasional',
    imageAlt: 'Kolaborasi AppliCAD Trimble dan ACA Pacific di Korantimes.com',
    newsUrl:
      'https://korantimes.com/2026/11/27/applicad-gandeng-trimble-dan-aca-pacific-untuk-komunitas-arsitek-bandung/',
    summary:
      'Kurasi siaran pers kemitraan B2B teknologi desain arsitektur pada Media Premium Korantimes.com.',
    articleLead:
      'BANDUNG — AppliCAD Indonesia bersinergi bersama Trimble dan ACA Pacific menghadirkan sesi kolaborasi teknologi desain dan pemodelan bangunan untuk komunitas arsitek di Bandung.',
    clientReview: {
      clientName: 'Marketing & Partnership Team',
      role: 'B2B Brand Marketing',
      company: 'AppliCAD Indonesia',
      quote:
        'Proses koordinasi ke Media Premium sangat dibantu tim Publisinfo dari penyesuaian naskah B2B sampai link berita resmi terbit.',
      outcome: 'Memperkuat otoritas kemitraan global di mata komunitas arsitek & prinsipal.',
      rating: 5,
    },
  },
  {
    id: 'per-suara-photobooth',
    mediaName: 'SUARA.COM',
    mediaDomain: 'suara.com',
    tier: 'Premium',
    category: 'Perusahaan',
    headline: 'Abadikan Momen Bersama Teman dan Keluarga, Mengapa Photobooth Kini Jadi Pilihan?',
    publishedDate: '12 Oktober 2026',
    turnaroundActual: '3 Hari Kerja',
    channelPlacement: 'Kanal Lifestyle Suara.com',
    reachMetric: '28.500+ pembaca nasional',
    imageSrc: 'https://media.suara.com/pictures/1200x675/2025/09/25/82975-foto-keluarga.webp',
    imageAlt: 'Liputan gaya hidup photobooth modern di Suara.com',
    newsUrl:
      'https://www.suara.com/lifestyle/2026/10/12/095500/abadikan-momen-bersama-teman-dan-keluarga-mengapa-photobooth-kini-jadi-pilihan',
    summary:
      'Pendampingan penuh publikasi artikel fitur gaya hidup di media nasional papan atas Suara.com (Media Premium).',
    articleLead:
      'JAKARTA — Mengabadikan momen kebersamaan melalui photobooth bertema modern kini menjadi pilihan populer karena praktis, seru, dan langsung menghasilkan kenangan fisik maupun digital.',
    clientReview: {
      clientName: 'Nadia Kartika',
      role: 'Brand Manager',
      company: 'Studio & Lifestyle Brand Jakarta',
      quote:
        'Bisa tembus ke Suara.com dengan naskah lifestyle yang natural benar-benar menaikkan prestige brand kami. Tim Publisinfo sangat menjaga kualitas kurasinya.',
      outcome: 'Meningkatkan trust mitra mal dan penyelenggara event besar.',
      rating: 5,
    },
  },
  {
    id: 'per-siaranberita-okane',
    mediaName: 'SIARAN-BERITA.COM',
    mediaDomain: 'siaran-berita.com',
    tier: 'Platinum',
    category: 'Perusahaan',
    headline: 'Laundry Alam Sutera Kini Lebih Dekat: Okane Laundry Resmi Buka Cabang Baru',
    publishedDate: '31 Oktober 2026',
    turnaroundActual: '2 Jam',
    channelPlacement: 'Kanal Bisnis & Ekspansi Usaha',
    reachMetric: '7.800+ pembaca · Terindeks Google',
    imageSrc:
      'https://siaran-berita.com/wp-content/uploads/2026/10/Xnip2026-10-31_04-46-12.jpg',
    imageAlt: 'Pembukaan cabang baru Okane Laundry Alam Sutera di Siaran-Berita.com',
    newsUrl:
      'https://siaran-berita.com/laundry-alam-sutera-kini-lebih-dekat-okane-laundry-resmi-buka-cabang-baru/',
    summary:
      'Publikasi rilis pembukaan cabang baru perusahaan jasa di kawasan Tangerang Selatan untuk membangun kesadaran warga sekitar.',
    articleLead:
      'TANGERANG — Okane Laundry, layanan laundry premium yang berawal dari Gading Serpong, resmi memperluas jangkauannya dengan membuka cabang baru di kawasan Alam Sutera.',
    clientReview: {
      clientName: 'Manajemen Okane Laundry',
      role: 'Business Expansion',
      company: 'Okane Laundry Alam Sutera',
      quote:
        'Grand opening cabang Alam Sutera langsung terliput rapi di media berita online. Sangat membantu warga sekitar menemukan layanan kami di Google.',
      outcome: 'Peningkatan eksposur lokal dan kepercayaan pelanggan area Alam Sutera.',
      rating: 5,
      isRepeatOrder: true,
    },
  },
];

export const CHARITY_EDITIONS: CharityEdition[] = [
  {
    id: 'edisi-mar-2026',
    period: 'Maret 2026',
    shortPeriod: 'Mar',
    title: 'Langkah Pertama: 6 Paket Nasi Bungkus Padang',
    packageSummary: '6 paket nasi bungkus Padang',
    beneficiaries: '6 orang yang membutuhkan',
    nominal: 60000,
    nominalLabel: 'Rp 60.000+',
    status: 'completed',
    location: 'Langkah awal berdirinya Publisinfo',
    summary:
      'Di bulan pertama Publisinfo berdiri, kami memulai langkah kecil yang tulus dengan membagikan 6 paket nasi bungkus Padang hangat kepada 6 saudara kita yang membutuhkan.',
    documentation: [
      {
        id: 'mar-doc-1',
        tag: 'Persiapan',
        caption: 'Menyiapkan 6 paket nasi bungkus Padang hangat',
        detail: 'Pembelian dan pengepakan perdana di bulan pertama Publisinfo berdiri.',
        imageAlt: 'Dokumentasi persiapan 6 paket nasi bungkus Padang Maret 2026',
      },
      {
        id: 'mar-doc-2',
        tag: 'Penyaluran',
        caption: 'Berbagi langsung ke 6 penerima manfaat',
        detail: 'Diserahkan langsung di lapangan tanpa perantara kepada saudara yang membutuhkan.',
        imageAlt: 'Dokumentasi penyaluran paket makanan Maret 2026',
      },
      {
        id: 'mar-doc-3',
        tag: 'Catatan',
        caption: 'Awal mula komitmen rutin setiap bulan',
        detail: 'Total kebaikan perdana sebesar Rp 60.000+ menjadi fondasi Publisinfo Berbagi.',
        imageAlt: 'Catatan dokumentasi kegiatan amal Maret 2026',
      },
    ],
  },
  {
    id: 'edisi-apr-2026',
    period: 'April 2026',
    shortPeriod: 'Apr',
    title: '12 Paket Ayam Goreng Hangat',
    packageSummary: '12 paket ayam goreng',
    beneficiaries: '12 orang yang membutuhkan',
    nominal: 100000,
    nominalLabel: 'Rp 100.000+',
    status: 'completed',
    location: 'Penyaluran langsung di lapangan',
    summary:
      'Kepercayaan Teman Minfo mulai tumbuh, sehingga jumlah porsi yang dibagikan ikut berlipat ganda menjadi 12 paket ayam goreng untuk 12 orang penerima manfaat.',
    documentation: [
      {
        id: 'apr-doc-1',
        tag: 'Persiapan',
        caption: '12 paket ayam goreng siap dibagikan',
        detail: 'Jumlah porsi meningkat dua kali lipat dibanding bulan Maret 2026.',
        imageAlt: 'Dokumentasi persiapan 12 paket ayam goreng April 2026',
      },
      {
        id: 'apr-doc-2',
        tag: 'Penyaluran',
        caption: 'Berbagi hangat di jalanan & lingkungan sekitar',
        detail: 'Diserahkan langsung kepada 12 saudara yang membutuhkan.',
        imageAlt: 'Dokumentasi penyaluran ayam goreng April 2026',
      },
      {
        id: 'apr-doc-3',
        tag: 'Catatan',
        caption: 'Nominal kebaikan Rp 100.000+',
        detail: 'Hasil kebersamaan dan order Teman Minfo di bulan April 2026.',
        imageAlt: 'Catatan dokumentasi kegiatan amal April 2026',
      },
    ],
  },
  {
    id: 'edisi-mei-2026',
    period: 'Mei 2026',
    shortPeriod: 'Mei',
    title: '20 Paket Ayam Goreng Berbagi Senyum',
    packageSummary: '20 paket ayam goreng',
    beneficiaries: '20 orang yang membutuhkan',
    nominal: 200000,
    nominalLabel: 'Rp 200.000+',
    status: 'completed',
    location: 'Penyaluran langsung di lapangan',
    summary:
      'Berkat semakin banyaknya order dan dukungan Teman Minfo, kami dapat menyiapkan 20 paket ayam goreng untuk menghadirkan kebahagiaan sederhana di hari itu.',
    documentation: [
      {
        id: 'mei-doc-1',
        tag: 'Persiapan',
        caption: 'Menyiapkan 20 paket ayam goreng segar',
        detail: 'Porsi terbanyak dalam fase berbagi makanan siap santap.',
        imageAlt: 'Dokumentasi persiapan 20 paket ayam goreng Mei 2026',
      },
      {
        id: 'mei-doc-2',
        tag: 'Penyaluran',
        caption: 'Tersalurkan ke 20 orang penerima manfaat',
        detail: 'Menjangkau pekerja harian, lansia, dan warga yang membutuhkan.',
        imageAlt: 'Dokumentasi penyaluran 20 paket ayam goreng Mei 2026',
      },
      {
        id: 'mei-doc-3',
        tag: 'Catatan',
        caption: 'Nominal kebaikan Rp 200.000+',
        detail: 'Tumbuh dua kali lipat dari bulan sebelumnya berkat dukungan Teman Minfo.',
        imageAlt: 'Catatan dokumentasi kegiatan amal Mei 2026',
      },
    ],
  },
  {
    id: 'edisi-jun-2026',
    period: 'Juni 2026',
    shortPeriod: 'Jun',
    title: 'Beralih ke Kebutuhan Pokok: 10 Paket Sembako',
    packageSummary: '10 paket sembako',
    beneficiaries: '10 orang yang membutuhkan',
    nominal: 400000,
    nominalLabel: 'Rp 400.000+',
    status: 'completed',
    location: 'Penyaluran langsung di lapangan',
    summary:
      'Untuk memberikan manfaat yang bertahan lebih lama bagi keluarga penerima, mulai Juni 2026 kegiatan amal kami ditingkatkan menjadi penyaluran 10 paket sembako.',
    documentation: [
      {
        id: 'jun-doc-1',
        tag: 'Persiapan',
        caption: 'Pengemasan perdana 10 paket sembako',
        detail: 'Berisi kebutuhan pokok harian agar manfaatnya lebih tahan lama.',
        imageAlt: 'Dokumentasi pengemasan 10 paket sembako Juni 2026',
      },
      {
        id: 'jun-doc-2',
        tag: 'Penyaluran',
        caption: 'Penyerahan ke 10 keluarga & individu',
        detail: 'Distribusi langsung door-to-door kepada warga yang membutuhkan.',
        imageAlt: 'Dokumentasi penyaluran 10 paket sembako Juni 2026',
      },
      {
        id: 'jun-doc-3',
        tag: 'Catatan',
        caption: 'Tonggak baru nominal Rp 400.000+',
        detail: 'Dimulainya program sembako rutin setiap bulan di Publisinfo.',
        imageAlt: 'Catatan dokumentasi kegiatan amal Juni 2026',
      },
    ],
  },
  {
    id: 'edisi-jul-2026',
    period: 'Juli 2026',
    shortPeriod: 'Jul',
    title: 'Puncak Berbagi Tengah Tahun: 15 Paket Sembako',
    packageSummary: '15 paket sembako',
    beneficiaries: '15 orang yang membutuhkan',
    nominal: 900000,
    nominalLabel: 'Rp 900.000+',
    status: 'completed',
    location: 'Penyaluran langsung di lapangan',
    summary:
      'Antusiasme Teman Minfo pada Juli 2026 memungkinkan kami menyalurkan 15 paket sembako dengan nominal kebaikan yang terus bertumbuh jauh dari langkah awal.',
    documentation: [
      {
        id: 'jul-doc-1',
        tag: 'Persiapan',
        caption: 'Belanja & pengepakan 15 paket sembako',
        detail: 'Edisi dengan nominal penyaluran tertinggi sepanjang Maret–November 2026.',
        imageAlt: 'Dokumentasi persiapan 15 paket sembako Juli 2026',
      },
      {
        id: 'jul-doc-2',
        tag: 'Penyaluran',
        caption: 'Berbagi ke 15 orang yang membutuhkan',
        detail: 'Menyalurkan senyum dan keringanan kebutuhan harian di tengah tahun.',
        imageAlt: 'Dokumentasi penyaluran 15 paket sembako Juli 2026',
      },
      {
        id: 'jul-doc-3',
        tag: 'Catatan',
        caption: 'Total kebaikan Rp 900.000+',
        detail: 'Bukti nyata betapa besar dampak kolaborasi bersama Teman Minfo.',
        imageAlt: 'Catatan dokumentasi kegiatan amal Juli 2026',
      },
    ],
  },
  {
    id: 'edisi-agu-2026',
    period: 'Agustus 2026',
    shortPeriod: 'Agu',
    title: '12 Paket Sembako Menjaga Konsistensi',
    packageSummary: '12 paket sembako',
    beneficiaries: '12 orang yang membutuhkan',
    nominal: 500000,
    nominalLabel: 'Rp 500.000+',
    status: 'completed',
    location: 'Penyaluran langsung di lapangan',
    summary:
      'Di bulan penuh semangat kemerdekaan, kami kembali mengantarkan 12 paket sembako langsung ke tangan 12 orang yang membutuhkan tanpa perantara.',
    documentation: [
      {
        id: 'agu-doc-1',
        tag: 'Persiapan',
        caption: 'Menyusun 12 paket sembako edisi Agustus',
        detail: 'Isian kebutuhan harian dipilih rapi dan siap dibagikan.',
        imageAlt: 'Dokumentasi persiapan 12 paket sembako Agustus 2026',
      },
      {
        id: 'agu-doc-2',
        tag: 'Penyaluran',
        caption: 'Tersalurkan ke 12 penerima manfaat',
        detail: 'Semangat kemerdekaan diwujudkan lewat aksi berbagi sederhana.',
        imageAlt: 'Dokumentasi penyaluran 12 paket sembako Agustus 2026',
      },
      {
        id: 'agu-doc-3',
        tag: 'Catatan',
        caption: 'Nominal kebaikan Rp 500.000+',
        detail: 'Konsistensi berbagi yang terus terjaga setiap bulannya.',
        imageAlt: 'Catatan dokumentasi kegiatan amal Agustus 2026',
      },
    ],
  },
  {
    id: 'edisi-sep-2026',
    period: 'September 2026',
    shortPeriod: 'Sep',
    title: '12 Paket Sembako untuk Sesama',
    packageSummary: '12 paket sembako',
    beneficiaries: '12 orang yang membutuhkan',
    nominal: 600000,
    nominalLabel: 'Rp 600.000+',
    status: 'completed',
    location: 'Penyaluran langsung di lapangan',
    summary:
      'Setiap pesanan media di Publisinfo kembali berbuah nyata dalam 12 paket sembako yang dibagikan dengan penuh kehangatan kepada 12 penerima manfaat.',
    documentation: [
      {
        id: 'sep-doc-1',
        tag: 'Persiapan',
        caption: '12 paket sembako siap meluncur',
        detail: 'Disiapkan dengan teliti untuk memastikan setiap paket layak dan bermanfaat.',
        imageAlt: 'Dokumentasi persiapan 12 paket sembako September 2026',
      },
      {
        id: 'sep-doc-2',
        tag: 'Penyaluran',
        caption: 'Berbagi langsung dengan 12 penerima',
        detail: 'Diantarkan langsung sambil menyapa dan mendoakan kelancaran bersama.',
        imageAlt: 'Dokumentasi penyaluran 12 paket sembako September 2026',
      },
      {
        id: 'sep-doc-3',
        tag: 'Catatan',
        caption: 'Nominal kebaikan Rp 600.000+',
        detail: 'Terus bertumbuh seiring kepercayaan publikasi klien di September.',
        imageAlt: 'Catatan dokumentasi kegiatan amal September 2026',
      },
    ],
  },
  {
    id: 'edisi-okt-2026',
    period: 'Oktober 2026',
    shortPeriod: 'Okt',
    title: '10 Paket Sembako Rutin Bulanan',
    packageSummary: '10 paket sembako',
    beneficiaries: '10 orang yang membutuhkan',
    nominal: 400000,
    nominalLabel: 'Rp 400.000+',
    status: 'completed',
    location: 'Penyaluran langsung di lapangan',
    summary:
      'Komitmen berbagi tidak pernah berhenti. Pada Oktober 2026, sebanyak 10 paket sembako kembali tersalurkan kepada 10 saudara kita yang membutuhkan.',
    documentation: [
      {
        id: 'okt-doc-1',
        tag: 'Persiapan',
        caption: 'Pengemasan 10 paket sembako edisi Oktober',
        detail: 'Rutinitas bulanan Publisinfo Berbagi tanpa pernah terputus.',
        imageAlt: 'Dokumentasi persiapan 10 paket sembako Oktober 2026',
      },
      {
        id: 'okt-doc-2',
        tag: 'Penyaluran',
        caption: 'Penyerahan langsung ke 10 orang',
        detail: 'Diterima dengan penuh syukur oleh saudara yang membutuhkan.',
        imageAlt: 'Dokumentasi penyaluran 10 paket sembako Oktober 2026',
      },
      {
        id: 'okt-doc-3',
        tag: 'Catatan',
        caption: 'Nominal kebaikan Rp 400.000+',
        detail: 'Jejak kebaikan bulan kedelapan sejak Publisinfo berdiri.',
        imageAlt: 'Catatan dokumentasi kegiatan amal Oktober 2026',
      },
    ],
  },
  {
    id: 'edisi-nov-2026',
    period: 'November 2026',
    shortPeriod: 'Nov',
    title: '10 Paket Sembako Menjelang Akhir Tahun',
    packageSummary: '10 paket sembako',
    beneficiaries: '10 orang yang membutuhkan',
    nominal: 500000,
    nominalLabel: 'Rp 500.000+',
    status: 'completed',
    location: 'Penyaluran langsung di lapangan',
    summary:
      'Menyambut penghujung tahun, 10 paket sembako kembali dibagikan berkat kepercayaan Teman Minfo yang setia menggunakan layanan Publisinfo.',
    documentation: [
      {
        id: 'nov-doc-1',
        tag: 'Persiapan',
        caption: 'Menyiapkan 10 paket sembako November',
        detail: 'Paket lengkap kebutuhan pokok disiapkan menjelang akhir tahun.',
        imageAlt: 'Dokumentasi persiapan 10 paket sembako November 2026',
      },
      {
        id: 'nov-doc-2',
        tag: 'Penyaluran',
        caption: 'Berbagi hangat kepada 10 penerima manfaat',
        detail: 'Diserahkan langsung dengan penuh kepedulian.',
        imageAlt: 'Dokumentasi penyaluran 10 paket sembako November 2026',
      },
      {
        id: 'nov-doc-3',
        tag: 'Catatan',
        caption: 'Nominal kebaikan Rp 500.000+',
        detail: 'Menggenapkan 107+ paket sepanjang Maret–November 2026.',
        imageAlt: 'Catatan dokumentasi kegiatan amal November 2026',
      },
    ],
  },
  {
    id: 'edisi-des-2026',
    period: 'Desember 2026',
    shortPeriod: 'Des',
    title: 'Edisi Spesial Penutup Tahun (Sedang Berjalan)',
    packageSummary: 'Dana & paket bantuan sedang dipersiapkan',
    beneficiaries: 'Menjangkau lebih banyak penerima manfaat',
    nominal: 1000000,
    nominalLabel: '± Rp 1.000.000',
    status: 'ongoing',
    location: 'Penyaluran edisi Desember 2026 (On Going)',
    summary:
      'Program amal bulan Desember 2026 masih terus berjalan dan jumlahnya terus bertambah seiring setiap order baru dari Teman Minfo di Publisinfo.',
    documentation: [
      {
        id: 'des-doc-1',
        tag: 'Progres',
        caption: 'Pengumpulan dana berjalan (± Rp 1.000.000)',
        detail: 'Nominal akan terus bertambah bersama setiap order Teman Minfo hingga akhir Desember.',
        imageAlt: 'Progres pengumpulan dana amal Desember 2026',
      },
      {
        id: 'des-doc-2',
        tag: 'Rencana',
        caption: 'Persiapan paket berbagi spesial akhir tahun',
        detail: 'Menargetkan lebih banyak penerima manfaat dibandingkan bulan sebelumnya.',
        imageAlt: 'Rencana paket bantuan spesial Desember 2026',
      },
      {
        id: 'des-doc-3',
        tag: 'Dokumentasi',
        caption: 'Foto penyaluran menyusul setelah aksi lapangan',
        detail: 'Seluruh laporan foto & video akan diunggah di sini dan Instagram @publisinfo.idn.',
        imageAlt: 'Jadwal dokumentasi penyaluran Desember 2026',
      },
    ],
  },
];

export const SOCIAL_LINKS: SocialLinkItem[] = [
  {
    id: 'instagram',
    platform: 'Instagram',
    handle: '@publisinfo.idn',
    coverImage: './src/assets/images/publisinfo_instagram_cover_1797825964195.jpg',
    coverAlt: 'Cover Instagram resmi @publisinfo.idn',
    url: 'https://www.instagram.com/publisinfo.idn?cnvx=MWgzbzVuM2F3anFsbQ==',
  },
  {
    id: 'tiktok',
    platform: 'TikTok',
    handle: '@publisinfo.idn',
    coverImage: './src/assets/images/publisinfo_tiktok_cover_1797825965702.jpg',
    coverAlt: 'Cover TikTok resmi @publisinfo.idn',
    url: 'https://www.tiktok.com/@publisinfo.idn?_r=1&_t=ZS-9CP1XgS81XJ',
  },
];
