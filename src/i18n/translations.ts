export type Locale = 'id' | 'en';

export interface FeatureItem {
  id: string;
  index: string;
  title: string;
  description: string;
}

export interface ScreenCard {
  id: string;
  index: string;
  category: string;
  tone: 'home' | 'player' | 'channel';
  titleLead: string;
  titleAccent: string;
  description: string;
  src: string;
  alt: string;
  tags: string[];
  platformTags: string[];
  actionLabel: string;
}

export interface ModuleTile {
  id: string;
  label: string;
  href: string;
  color: string;
  fg: string;
}

export interface InstallStep {
  step: string;
  title: string;
  detail: string;
}

export interface FaqItem {
  index: string;
  question: string;
  answer: string;
}

export interface CopyBundle {
  localeLabel: string;
  otherLocaleLabel: string;
  otherLocaleHref: string;
  meta: {
    homeTitle: string;
    homeDescription: string;
    changelogTitle: string;
    changelogDescription: string;
  };
  nav: {
    skipToContent: string;
    home: string;
    overview: string;
    screens: string;
    principles: string;
    install: string;
    changelog: string;
    faq: string;
    downloadCta: string;
    themeLight: string;
    themeDark: string;
    menuButton: string;
    closeMenu: string;
  };
  sectionsIndex: {
    hero: string;
    overview: string;
    screens: string;
    principles: string;
    install: string;
    faq: string;
    start: string;
  };
  hero: {
    headline: string;
    subtitle: string;
    downloadCta: string;
    secondaryCta: string;
    platformLine: string;
    allReleasesLink: string;
    verifyPrompt: string;
    verifyLink: string;
    hudVerified: string;
    hudPlatforms: string;
    hudFree: string;
    pauseMotion: string;
    playMotion: string;
    statusLoading: string;
    statusSynced: string;
    statusFallback: string;
  };
  overview: {
    index: string;
    eyebrow: string;
    eyebrowRight: string;
    headingLine1: string;
    headingLine2Prefix: string;
    headingLine2Accent: string;
    body: string;
    downloadCta: string;
    changelogCta: string;
    recommendedLabel: string;
    recommendedBody: string;
    learnMore: string;
    shareLabel: string;
    copyLink: string;
    copiedLink: string;
    copySha: string;
    copiedSha: string;
    qrHeading: string;
    qrHint: string;
    modules: ModuleTile[];
  };
  screens: {
    index: string;
    eyebrow: string;
    eyebrowRight: string;
    items: ScreenCard[];
    lightboxClose: string;
    lightboxPrev: string;
    lightboxNext: string;
    latestStripLabel: string;
    viewAllChangelog: string;
    downloadBuild: string;
  };
  principles: {
    index: string;
    eyebrow: string;
    eyebrowRight: string;
    headingPrefix: string;
    headingAccent: string;
    headingSuffix: string;
    subheading: string;
    items: FeatureItem[];
  };
  install: {
    index: string;
    eyebrow: string;
    eyebrowRight: string;
    bandEyebrow: string;
    headingPrefix: string;
    headingItalic: string;
    subheading: string;
    downloadCta: string;
    copyShaCta: string;
    copiedShaCta: string;
    steps: InstallStep[];
    verifyTitle: string;
    verifyHint: string;
    shaLabel: string;
    shaUnavailable: string;
    windowsCmdLabel: string;
    linuxCmdLabel: string;
    qrTitle: string;
    qrCaption: string;
  };
  faq: {
    index: string;
    eyebrow: string;
    eyebrowRight: string;
    headingPrefix: string;
    headingAccent: string;
    subheading: string;
    items: FaqItem[];
  };
  finalCta: {
    eyebrow: string;
    headingPrefix: string;
    headingAccent: string;
    body: string;
    downloadCta: string;
    changelogCta: string;
  };
  changelogPage: {
    index: string;
    eyebrow: string;
    eyebrowRight: string;
    headingPrefix: string;
    headingAccent: string;
    subheading: string;
    backHome: string;
    downloadApk: string;
    latestBadge: string;
    emptyState: string;
  };
  notFound: {
    code: string;
    eyebrow: string;
    title: string;
    description: string;
    backHome: string;
    downloadLatest: string;
  };
  footer: {
    summary: string;
    emailOrHandle: string;
    colApp: string;
    colReleases: string;
    colContact: string;
    verifySha: string;
    disclaimer: string;
    copyrightRight: string;
  };
}

export const translations: Record<Locale, CopyBundle> = {
  id: {
    localeLabel: 'ID',
    otherLocaleLabel: 'EN',
    otherLocaleHref: '/en/',
    meta: {
      homeTitle: 'ITube | Pemutar YouTube Bebas Iklan untuk Android & TV',
      homeDescription:
        'Unduh APK resmi ITube untuk Android 8.0+ dan Android TV tanpa iklan, dilengkapi pemutaran latar belakang, PiP, SponsorBlock, dan update otomatis di aplikasi.',
      changelogTitle: 'Catatan Rilis ITube | Riwayat Versi Resmi',
      changelogDescription:
        'Seluruh riwayat pembaruan ITube APK dari rilis awal hingga versi terbaru lengkap dengan tautan unduhan langsung dan checksum SHA-256.',
    },
    nav: {
      skipToContent: 'Lewati ke konten utama',
      home: 'Beranda',
      overview: 'Ringkasan',
      screens: 'Tampilan',
      principles: 'Prinsip',
      install: 'Cara Pasang',
      changelog: 'Changelog',
      faq: 'FAQ',
      downloadCta: 'Unduh APK',
      themeLight: 'Ganti ke tema terang',
      themeDark: 'Ganti ke tema gelap',
      menuButton: 'Menu',
      closeMenu: 'Tutup',
    },
    sectionsIndex: {
      hero: 'ITUBE',
      overview: 'RINGKASAN',
      screens: 'TAMPILAN',
      principles: 'PRINSIP',
      install: 'CARA PASANG',
      faq: 'FAQ',
      start: 'UNDUH',
    },
    hero: {
      headline: 'Pemutar YouTube bebas iklan.',
      subtitle:
        'ITube adalah aplikasi pemutar YouTube untuk Android dan Android TV, gratis dipakai. Nonton lebih fokus dengan kontrol penuh tanpa iklan dan langganan.',
      downloadCta: 'Download ITube APK',
      secondaryCta: 'Lihat Tampilan Asli',
      platformLine: 'UNTUK ANDROID 8.0+ · ARM64 & ARMEABI-V7A',
      allReleasesLink: 'Semua versi & catatan rilis (SHA-256)',
      verifyPrompt: 'Ingin cek keaslian file APK?',
      verifyLink: 'Lihat panduan pasang & SHA-256',
      hudVerified: 'APK Resmi Terverifikasi SHA-256',
      hudPlatforms: 'Android · Android TV',
      hudFree: 'Gratis Tanpa Langganan',
      pauseMotion: 'Jeda orbit',
      playMotion: 'Putar orbit',
      statusLoading: 'Memeriksa rilis terbaru...',
      statusSynced: 'Rilis terbaru siap diunduh',
      statusFallback: 'Tautan unduhan resmi siap digunakan',
    },
    overview: {
      index: '01',
      eyebrow: 'ITube untuk Android',
      eyebrowRight: 'Satu APK · Bebas Iklan · Android 8.0+',
      headingLine1: 'Satu APK.',
      headingLine2Prefix: 'Tanpa',
      headingLine2Accent: 'iklan',
      body: 'Pemutaran bersih tanpa iklan praputar, SponsorBlock otomatis, audio latar belakang saat layar mati, Picture-in-Picture, pencarian channel khusus, dan pembaruan otomatis langsung di aplikasi. Berjalan ringan di ponsel maupun Android TV.',
      downloadCta: 'Download ITube APK',
      changelogCta: 'Catatan Rilis',
      recommendedLabel: 'Update Otomatis:',
      recommendedBody:
        'Pasang ITube sekali saja. Saat versi baru tersedia, notifikasi pembaruan muncul langsung di dalam aplikasi.',
      learnMore: 'Lihat riwayat rilis',
      shareLabel: 'Bagikan',
      copyLink: 'Salin link',
      copiedLink: 'Tersalin',
      copySha: 'Salin SHA-256',
      copiedSha: 'SHA tersalin',
      qrHeading: 'Pindai dari HP Android',
      qrHint: 'Arahkan kamera HP untuk langsung mengunduh ITube.apk versi terbaru.',
      modules: [
        { id: 'adfree', label: 'Bebas Iklan', href: '#principles', color: '#c40812', fg: '#ffffff' },
        { id: 'sponsor', label: 'SponsorBlock', href: '#principles', color: '#2f7bf5', fg: '#000000' },
        { id: 'pip', label: 'Audio & PiP', href: '#screens', color: '#8b5cf6', fg: '#000000' },
        { id: 'channels', label: 'Cari Channel', href: '#screens', color: '#14a9c4', fg: '#000000' },
        { id: 'ota', label: 'Auto OTA', href: '#install', color: '#1f9d55', fg: '#000000' },
        { id: 'tv', label: 'Android TV', href: '#principles', color: '#f26b1d', fg: '#000000' },
      ],
    },
    screens: {
      index: '02',
      eyebrow: 'Tampilan Asli',
      eyebrowRight: 'Tangkapan layar langsung dari aplikasi ITube',
      lightboxClose: 'Tutup pratinjau',
      lightboxPrev: 'Layar sebelumnya',
      lightboxNext: 'Layar berikutnya',
      latestStripLabel: 'Rilis Terbaru',
      viewAllChangelog: 'Semua Riwayat Versi',
      downloadBuild: 'Unduh APK',
      items: [
        {
          id: 'home',
          index: '01',
          category: 'BERANDA & FEED',
          tone: 'home',
          titleLead: 'ITube',
          titleAccent: 'Home',
          description:
            'Antarmuka gelap Material 3 dengan filter kategori cepat, sorotan video utama, dan daftar Top 10 tanpa banner iklan.',
          src: '/screenshots/screen-home.png',
          alt: 'Tangkapan layar beranda aplikasi ITube menampilkan kategori Tech, kartu video pilihan HowToMen, dan daftar Top 10 Picks Today',
          tags: ['MATERIAL 3', 'BEBAS IKLAN'],
          platformTags: ['HP ANDROID', 'TABLET', 'ANDROID TV'],
          actionLabel: 'Buka Layar Penuh',
        },
        {
          id: 'player',
          index: '02',
          category: 'PEMUTAR MEDIA3',
          tone: 'player',
          titleLead: 'Media3',
          titleAccent: 'Player',
          description:
            'Pemutar responsif lengkap dengan segmen SponsorBlock, tombol unduh, jumlah dislike, Loop, Sleep Timer, dan komentar.',
          src: '/screenshots/screen-player.png',
          alt: 'Tangkapan layar pemutar video ITube menampilkan pemutaran video, tombol Pause dan Download, info channel, Loop, Sleep Timer, dan komentar',
          tags: ['SPONSORBLOCK', 'PIP & AUDIO'],
          platformTags: ['ANDROID 8.0+', 'LIVE CONTROLS'],
          actionLabel: 'Buka Layar Penuh',
        },
        {
          id: 'channel',
          index: '03',
          category: 'PENCARIAN CHANNEL',
          tone: 'channel',
          titleLead: 'Channel',
          titleAccent: 'Search',
          description:
            'Filter khusus Channels menampilkan @handle dan jumlah subscriber secara presisi untuk menemukan channel lama Anda.',
          src: '/screenshots/screen-channel.png',
          alt: 'Tangkapan layar pencarian ITube dengan filter Channels aktif menampilkan daftar channel Android Developers beserta @handle dan jumlah subscriber',
          tags: ['FILTER CHANNEL', '@HANDLE'],
          platformTags: ['LANGGANAN', 'ANONIM / LOGIN'],
          actionLabel: 'Buka Layar Penuh',
        },
      ],
    },
    principles: {
      index: '03',
      eyebrow: 'Prinsip',
      eyebrowRight: 'Fondasi teknis di balik setiap rilis',
      headingPrefix: 'Dibangun tanpa',
      headingAccent: 'kompromi',
      headingSuffix: '.',
      subheading:
        'Setiap rilis ITube mengutamakan kecepatan pemutaran, keamanan file yang bisa dicek, dan kendali penuh bagi pengguna.',
      items: [
        {
          id: 'verified',
          index: '01',
          title: 'APK resmi & terverifikasi',
          description:
            'Setiap rilis ITube.apk disertai checksum SHA-256 resmi agar Anda bisa memastikan keaslian berkas sebelum dipasang.',
        },
        {
          id: 'adfree',
          index: '02',
          title: 'Bebas iklan & SponsorBlock',
          description:
            'Tonton video bersih tanpa iklan praputar maupun sela video, ditambah lompatan otomatis segmen sponsor dan intro.',
        },
        {
          id: 'background',
          index: '03',
          title: 'Latar belakang & PiP',
          description:
            'Tetap putar audio saat layar terkunci, buka jendela Picture-in-Picture, dan kontrol lewat notifikasi Android 16+.',
        },
        {
          id: 'channels',
          index: '04',
          title: 'Channel & langganan rapi',
          description:
            'Cari channel lewat tab Channels dan @handle, atau akses seluruh langganan akun Google Anda kapan saja.',
        },
        {
          id: 'ota',
          index: '05',
          title: 'Pembaruan otomatis di aplikasi',
          description:
            'ITube memeriksa rilis terbaru secara otomatis saat dibuka dan menampilkan catatan perubahan untuk update satu ketukan.',
        },
        {
          id: 'multidevice',
          index: '06',
          title: 'HP & Android TV dalam 1 APK',
          description:
            'Satu berkas APK menangani layar sentuh ponsel, tablet, remote D-pad Android TV, serta tautan youtube.com dan youtu.be.',
        },
      ],
    },
    install: {
      index: '04',
      eyebrow: 'Cara Pasang',
      eyebrowRight: 'Instalasi langsung & verifikasi SHA-256',
      bandEyebrow: 'UNDUHAN RESMI LANGSUNG',
      headingPrefix: 'Pasang di Android',
      headingItalic: 'dalam hitungan detik',
      subheading:
        'ITube didistribusikan mandiri sebagai file APK resmi. Android hanya meminta izin pasang satu kali pada browser Anda.',
      downloadCta: 'Download ITube APK',
      copyShaCta: 'Salin Checksum SHA-256',
      copiedShaCta: 'SHA-256 Tersalin',
      steps: [
        {
          step: '01',
          title: 'Unduh ITube.apk',
          detail:
            'Ketuk tombol Download ITube APK atau pindai QR Code dari ponsel Android Anda. Ukuran berkas sekitar 18 MB.',
        },
        {
          step: '02',
          title: 'Izinkan Pemasangan Browser',
          detail:
            'Buka file ITube.apk yang selesai diunduh. Jika Android meminta izin, pilih Setelan lalu aktifkan "Izinkan dari sumber ini".',
        },
        {
          step: '03',
          title: 'Jalankan & Terima Update OTA',
          detail:
            'Buka ITube dari layar utama. Pembaruan versi berikutnya akan otomatis muncul di dalam aplikasi tanpa kembali ke browser.',
        },
      ],
      verifyTitle: 'Verifikasi Integritas APK (Opsional)',
      verifyHint:
        'Cocokkan hash SHA-256 file ITube.apk di perangkat Anda dengan checksum build resmi berikut sebelum memasang:',
      shaLabel: 'SHA-256 Resmi',
      shaUnavailable: 'Checksum tidak tersedia saat ini',
      windowsCmdLabel: 'PowerShell (Windows)',
      linuxCmdLabel: 'Terminal (Linux / macOS)',
      qrTitle: 'Pindai QR untuk Unduh di HP',
      qrCaption: 'Tautan unduhan langsung ITube.apk terbaru',
    },
    faq: {
      index: '05',
      eyebrow: 'Pertanyaan Umum',
      eyebrowRight: 'Keamanan, akun, dan kompatibilitas',
      headingPrefix: 'Hal yang sering',
      headingAccent: 'ditanyakan',
      subheading:
        'Jawaban lugas seputar keaslian file APK, privasi akun, dan perangkat Android yang didukung.',
      items: [
        {
          index: '01',
          question: 'Apakah file ITube.apk aman dan tidak dimodifikasi pihak ketiga?',
          answer:
            'Ya. Semua tombol unduhan di situs ini mengarah langsung ke paket rilis resmi ITube. Anda dapat mencocokkan nilai SHA-256 pada bagian verifikasi sebelum memasangnya di perangkat.',
        },
        {
          index: '02',
          question: 'Mengapa ITube tidak tersedia di Google Play Store?',
          answer:
            'Pemutar YouTube pihak ketiga dengan pemblokiran iklan dan pemutaran latar belakang tidak diizinkan oleh kebijakan Google Play Store. Distribusi langsung melalui situs ini memungkinkan pembaruan cepat tanpa hambatan toko aplikasi.',
        },
        {
          index: '03',
          question: 'Apakah wajib login akun Google untuk memakai ITube?',
          answer:
            'Tidak wajib. Anda dapat mencari dan memutar video secara anonim tanpa akun. Login hanya bersifat opsional bila Anda ingin memuat feed dan daftar channel langganan akun Anda.',
        },
        {
          index: '04',
          question: 'Perangkat Android apa saja yang didukung?',
          answer:
            'Android 8.0 (Oreo / API 26) ke atas dengan arsitektur arm64-v8a atau armeabi-v7a, mencakup ponsel, tablet, serta Android TV dan Google TV.',
        },
        {
          index: '05',
          question: 'Bagaimana cara memperbarui ITube jika ada versi baru?',
          answer:
            'ITube memiliki pembaruan otomatis (OTA) bawaan. Saat rilis baru tersedia, aplikasi akan menampilkan dialog pembaruan ketika dibuka sehingga Anda dapat memperbarui dalam satu ketukan.',
        },
      ],
    },
    finalCta: {
      eyebrow: 'GRATIS · ANDROID & ANDROID TV',
      headingPrefix: 'Tonton tanpa',
      headingAccent: 'iklan',
      body: 'Unduh ITube.apk versi terbaru sekarang dan nikmati pemutaran bersih di ponsel maupun Android TV Anda.',
      downloadCta: 'Download ITube APK',
      changelogCta: 'Lihat Catatan Rilis',
    },
    changelogPage: {
      index: '01',
      eyebrow: 'Catatan Rilis',
      eyebrowRight: 'Arsip versi resmi ITube APK',
      headingPrefix: 'Riwayat versi',
      headingAccent: 'ITube',
      subheading:
        'Setiap pembaruan dilengkapi catatan fitur, perbaikan bug, ukuran file, checksum SHA-256, dan tautan unduhan ITube.apk.',
      backHome: 'Kembali ke Beranda',
      downloadApk: 'Unduh ITube.apk',
      latestBadge: 'Terbaru',
      emptyState: 'Belum ada rilis yang tersedia saat ini.',
    },
    notFound: {
      code: '404',
      eyebrow: 'HALAMAN TIDAK DITEMUKAN',
      title: 'Tautan tidak tersedia.',
      description:
        'Alamat yang Anda tuju mungkin sudah berubah. Anda tetap bisa kembali ke beranda atau mengunduh ITube APK versi terbaru di bawah ini.',
      backHome: 'Kembali ke Beranda',
      downloadLatest: 'Download ITube APK',
    },
    footer: {
      summary:
        'Pemutar YouTube bebas iklan untuk Android 8.0+ dan Android TV dengan pemutaran latar belakang, PiP, dan SponsorBlock.',
      emailOrHandle: 'Developer · @ilhammsptra_',
      colApp: 'ITube',
      colReleases: 'Unduhan',
      colContact: 'Kontak',
      verifySha: 'Verifikasi SHA-256',
      disclaimer:
        'ITube adalah proyek independen dan tidak berafiliasi dengan Google LLC maupun YouTube.',
      copyrightRight: 'Gratis untuk Android & Android TV',
    },
  },
  en: {
    localeLabel: 'EN',
    otherLocaleLabel: 'ID',
    otherLocaleHref: '/',
    meta: {
      homeTitle: 'ITube | Ad-Free YouTube Player for Android & TV',
      homeDescription:
        'Download the official ITube APK for Android 8.0+ and Android TV with ad-free playback, background audio, PiP, SponsorBlock, and in-app OTA updates.',
      changelogTitle: 'ITube Changelog | Official Release Archive',
      changelogDescription:
        'Browse full ITube APK release history from initial build to the latest version with direct APK downloads and SHA-256 verification checksums.',
    },
    nav: {
      skipToContent: 'Skip to main content',
      home: 'Home',
      overview: 'Overview',
      screens: 'Screens',
      principles: 'Principles',
      install: 'Install',
      changelog: 'Changelog',
      faq: 'FAQ',
      downloadCta: 'Download APK',
      themeLight: 'Switch to light theme',
      themeDark: 'Switch to dark theme',
      menuButton: 'Menu',
      closeMenu: 'Close',
    },
    sectionsIndex: {
      hero: 'ITUBE',
      overview: 'OVERVIEW',
      screens: 'SCREENS',
      principles: 'PRINCIPLES',
      install: 'INSTALL',
      faq: 'FAQ',
      start: 'DOWNLOAD',
    },
    hero: {
      headline: 'Ad-free YouTube for Android.',
      subtitle:
        'ITube is a free YouTube player for Android phones and Android TV. Built for uninterrupted watching with full control and no subscriptions.',
      downloadCta: 'Download ITube APK',
      secondaryCta: 'Explore Real Screens',
      platformLine: 'FOR ANDROID 8.0+ · ARM64 & ARMEABI-V7A',
      allReleasesLink: 'All releases & release notes (SHA-256)',
      verifyPrompt: 'Want to verify APK integrity?',
      verifyLink: 'See install guide & SHA-256',
      hudVerified: 'Official SHA-256 Verified APK',
      hudPlatforms: 'Android · Android TV',
      hudFree: 'Free · No Subscription',
      pauseMotion: 'Pause orbit',
      playMotion: 'Play orbit',
      statusLoading: 'Checking latest release...',
      statusSynced: 'Latest release ready to download',
      statusFallback: 'Official direct download link ready',
    },
    overview: {
      index: '01',
      eyebrow: 'ITube for Android',
      eyebrowRight: 'One APK · Ad-Free · Android 8.0+',
      headingLine1: 'One APK.',
      headingLine2Prefix: 'Zero',
      headingLine2Accent: 'ads',
      body: 'Clean playback without pre-roll ads, automatic SponsorBlock skipping, screen-off background audio, Picture-in-Picture, dedicated channel search, and built-in app updates. Built for Android phones and TV.',
      downloadCta: 'Download ITube APK',
      changelogCta: 'Release Notes',
      recommendedLabel: 'Auto Updates:',
      recommendedBody:
        'Install ITube once. Whenever a new build arrives, an update prompt appears inside the app for one-tap upgrading.',
      learnMore: 'View changelog',
      shareLabel: 'Share',
      copyLink: 'Copy link',
      copiedLink: 'Copied',
      copySha: 'Copy SHA-256',
      copiedSha: 'SHA copied',
      qrHeading: 'Scan on Your Android Phone',
      qrHint: 'Point your phone camera here to download the latest ITube.apk directly.',
      modules: [
        { id: 'adfree', label: 'Ad-Free', href: '#principles', color: '#c40812', fg: '#ffffff' },
        { id: 'sponsor', label: 'SponsorBlock', href: '#principles', color: '#2f7bf5', fg: '#000000' },
        { id: 'pip', label: 'Audio & PiP', href: '#screens', color: '#8b5cf6', fg: '#000000' },
        { id: 'channels', label: 'Channels', href: '#screens', color: '#14a9c4', fg: '#000000' },
        { id: 'ota', label: 'Auto OTA', href: '#install', color: '#1f9d55', fg: '#000000' },
        { id: 'tv', label: 'Android TV', href: '#principles', color: '#f26b1d', fg: '#000000' },
      ],
    },
    screens: {
      index: '02',
      eyebrow: 'Real Screens',
      eyebrowRight: 'Direct captures taken from the running ITube app',
      lightboxClose: 'Close preview',
      lightboxPrev: 'Previous screen',
      lightboxNext: 'Next screen',
      latestStripLabel: 'Latest Releases',
      viewAllChangelog: 'Full Changelog',
      downloadBuild: 'Download APK',
      items: [
        {
          id: 'home',
          index: '01',
          category: 'HOME FEED',
          tone: 'home',
          titleLead: 'ITube',
          titleAccent: 'Home',
          description:
            'Dark Material 3 feed with quick category pills, featured video card, and Top 10 Picks with zero ad banners.',
          src: '/screenshots/screen-home.png',
          alt: 'Real ITube Android Home screenshot showing Tech category chips, featured video card by HowToMen, and Top 10 Picks Today',
          tags: ['MATERIAL 3', 'AD-FREE'],
          platformTags: ['ANDROID PHONE', 'TABLET', 'ANDROID TV'],
          actionLabel: 'View Full Screen',
        },
        {
          id: 'player',
          index: '02',
          category: 'MEDIA3 PLAYER',
          tone: 'player',
          titleLead: 'Media3',
          titleAccent: 'Player',
          description:
            'Responsive playback screen with SponsorBlock timeline markers, direct download, dislikes, Loop, Sleep Timer, and comments.',
          src: '/screenshots/screen-player.png',
          alt: 'Real ITube video player screenshot showing active playback, Pause and Download actions, channel info, Loop, Sleep Timer, and comments',
          tags: ['SPONSORBLOCK', 'PIP & AUDIO'],
          platformTags: ['ANDROID 8.0+', 'LIVE CONTROLS'],
          actionLabel: 'View Full Screen',
        },
        {
          id: 'channel',
          index: '03',
          category: 'CHANNEL SEARCH',
          tone: 'channel',
          titleLead: 'Channel',
          titleAccent: 'Search',
          description:
            'Dedicated Channels filter surfaces exact @handles and subscriber counts so older subscriptions are easy to locate.',
          src: '/screenshots/screen-channel.png',
          alt: 'Real ITube Search screenshot with Channels filter active listing Android Developers channels with @handles and subscriber counts',
          tags: ['CHANNEL FILTER', '@HANDLE'],
          platformTags: ['SUBSCRIPTIONS', 'ANON / SIGN-IN'],
          actionLabel: 'View Full Screen',
        },
      ],
    },
    principles: {
      index: '03',
      eyebrow: 'Principles',
      eyebrowRight: 'Shared by every ITube release',
      headingPrefix: 'Built the',
      headingAccent: 'clean',
      headingSuffix: ' way.',
      subheading:
        'Every ITube release prioritizes fast native playback, verifiable APK integrity, and complete control on your device.',
      items: [
        {
          id: 'verified',
          index: '01',
          title: 'Verified official APK',
          description:
            'Every ITube.apk release includes an official SHA-256 digest so you can confirm file authenticity before installing.',
        },
        {
          id: 'adfree',
          index: '02',
          title: 'Ad-free & SponsorBlock',
          description:
            'Watch without pre-roll or mid-roll ads, plus automatic skipping for sponsored segments, intros, and outros.',
        },
        {
          id: 'background',
          index: '03',
          title: 'Background audio & PiP',
          description:
            'Keep audio playing with the screen off, float video in Picture-in-Picture, and use Android 16+ Live Controls.',
        },
        {
          id: 'channels',
          index: '04',
          title: 'Channel filter & subscriptions',
          description:
            'Find creators by @handle in the Channels tab or search your full subscribed channel list anytime.',
        },
        {
          id: 'ota',
          index: '05',
          title: 'In-app OTA updates',
          description:
            'ITube checks for new releases automatically on launch and presents release notes for one-tap updating.',
        },
        {
          id: 'multidevice',
          index: '06',
          title: 'Phone & Android TV in 1 APK',
          description:
            'One binary supports phone touchscreens, tablets, Android TV D-pad remotes, and youtube.com / youtu.be links.',
        },
      ],
    },
    install: {
      index: '04',
      eyebrow: 'Install & Verify',
      eyebrowRight: 'Direct sideload & SHA-256 verification',
      bandEyebrow: 'DIRECT OFFICIAL DOWNLOAD',
      headingPrefix: 'Install on Android',
      headingItalic: 'in under a minute',
      subheading:
        'Because ITube ships independently as a direct APK package, Android requests install permission once for your browser.',
      downloadCta: 'Download ITube APK',
      copyShaCta: 'Copy SHA-256 Checksum',
      copiedShaCta: 'SHA-256 Copied',
      steps: [
        {
          step: '01',
          title: 'Download ITube.apk',
          detail:
            'Tap Download ITube APK or scan the QR code from your Android phone. Ensure roughly 18 MB of free storage.',
        },
        {
          step: '02',
          title: 'Allow Browser Install',
          detail:
            'Open the downloaded ITube.apk file. When Android prompts for permission, open Settings and enable "Allow from this source".',
        },
        {
          step: '03',
          title: 'Launch & Receive OTA Updates',
          detail:
            'Open ITube from your launcher. Future versions notify you automatically inside the app for one-tap updates.',
        },
      ],
      verifyTitle: 'Optional SHA-256 Verification',
      verifyHint:
        'Verify that your downloaded ITube.apk matches the official build checksum byte-for-byte before installing:',
      shaLabel: 'Official SHA-256',
      shaUnavailable: 'Checksum currently unavailable',
      windowsCmdLabel: 'PowerShell (Windows)',
      linuxCmdLabel: 'Terminal (Linux / macOS)',
      qrTitle: 'Scan QR on Your Phone',
      qrCaption: 'Direct link to the latest ITube.apk',
    },
    faq: {
      index: '05',
      eyebrow: 'FAQ',
      eyebrowRight: 'Security, accounts, and compatibility',
      headingPrefix: 'Common',
      headingAccent: 'questions',
      subheading:
        'Direct answers regarding APK authenticity, account privacy, and supported Android devices.',
      items: [
        {
          index: '01',
          question: 'Is ITube.apk safe and authentic?',
          answer:
            'Yes. Every download button points directly to the official ITube release package. You can compare the SHA-256 digest shown above against your downloaded file before installing.',
        },
        {
          index: '02',
          question: 'Why is ITube not on Google Play Store?',
          answer:
            'Third-party YouTube clients with ad blocking and background audio are not allowed under Google Play Store rules. Direct distribution on this site allows fast updates without store limits.',
        },
        {
          index: '03',
          question: 'Do I have to sign in with a Google account?',
          answer:
            'No. You can search and watch anonymously without an account. Signing in is optional if you want to sync your personal feed and subscribed channels.',
        },
        {
          index: '04',
          question: 'Which Android devices are supported?',
          answer:
            'Android 8.0 (Oreo / API 26) or newer on arm64-v8a or armeabi-v7a devices, including phones, tablets, Android TV, and Google TV.',
        },
        {
          index: '05',
          question: 'How do updates work after installation?',
          answer:
            'ITube includes a built-in OTA updater that checks for new builds automatically on launch and lets you download and install updates directly inside the app.',
        },
      ],
    },
    finalCta: {
      eyebrow: 'FREE · ANDROID & ANDROID TV',
      headingPrefix: 'Watch without',
      headingAccent: 'ads',
      body: 'Download the latest ITube.apk build now and enjoy clean playback on your Android phone or TV.',
      downloadCta: 'Download ITube APK',
      changelogCta: 'View Release Notes',
    },
    changelogPage: {
      index: '01',
      eyebrow: 'Changelog',
      eyebrowRight: 'Official ITube APK version archive',
      headingPrefix: 'ITube release',
      headingAccent: 'history',
      subheading:
        'Every published build ships with feature notes, fixes, APK size, SHA-256 digest, and direct download links.',
      backHome: 'Back to Home',
      downloadApk: 'Download ITube.apk',
      latestBadge: 'Latest',
      emptyState: 'No releases available right now.',
    },
    notFound: {
      code: '404',
      eyebrow: 'PAGE NOT FOUND',
      title: 'This route does not exist.',
      description:
        'The link you opened may have moved. You can head back home or download the latest ITube APK below.',
      backHome: 'Back to Home',
      downloadLatest: 'Download ITube APK',
    },
    footer: {
      summary:
        'Ad-free YouTube player for Android 8.0+ and Android TV with background audio, PiP, and SponsorBlock.',
      emailOrHandle: 'Developer · @ilhammsptra_',
      colApp: 'ITube',
      colReleases: 'Downloads',
      colContact: 'Contact',
      verifySha: 'Verify SHA-256',
      disclaimer:
        'ITube is an independent project and is not affiliated with Google LLC or YouTube.',
      copyrightRight: 'Free for Android & Android TV',
    },
  },
};
