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
    github: string;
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
    hudGithub: string;
    hudPlatforms: string;
    hudLicense: string;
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
    githubCta: string;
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
    githubCta: string;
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
    githubRelease: string;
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
    colCommunity: string;
    sourceCode: string;
    reportIssue: string;
    license: string;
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
      homeTitle: 'ITube | Pemutar YouTube Sumber Terbuka Bebas Iklan untuk Android',
      homeDescription:
        'Unduh APK resmi ITube langsung dari GitHub Releases. Pemutar YouTube sumber terbuka untuk Android 8.0+ dan Android TV tanpa iklan, dengan pemutaran latar belakang, PiP, SponsorBlock, dan update otomatis.',
      changelogTitle: 'Catatan Rilis ITube | Arsip Versi Resmi',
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
      github: 'GitHub',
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
        'ITube adalah aplikasi sumber terbuka untuk Android dan Android TV, gratis dipakai. Nonton lebih fokus dengan kontrol penuh tanpa iklan dan langganan.',
      downloadCta: 'Download ITube APK',
      secondaryCta: 'Lihat Tampilan Asli',
      platformLine: 'UNTUK ANDROID 8.0+ · ARM64 & ARMEABI-V7A',
      allReleasesLink: 'Semua versi & catatan rilis (SHA-256)',
      verifyPrompt: 'Ingin cek keaslian file APK?',
      verifyLink: 'Lihat panduan pasang & SHA-256',
      hudGithub: 'Sumber terbuka di GitHub',
      hudPlatforms: 'Android · Android TV',
      hudLicense: 'Gratis · Lisensi GPL-3.0',
      pauseMotion: 'Jeda orbit',
      playMotion: 'Putar orbit',
      statusLoading: 'Memeriksa rilis terbaru di GitHub...',
      statusSynced: 'Tersinkron dengan GitHub Releases',
      statusFallback: 'Menggunakan tautan rilis resmi GitHub',
    },
    overview: {
      index: '01',
      eyebrow: 'ITube untuk Android',
      eyebrowRight: 'Satu APK · Sumber terbuka · GPL-3.0',
      headingLine1: 'Satu APK.',
      headingLine2Prefix: 'Tanpa',
      headingLine2Accent: 'iklan',
      body: 'Pemutaran bersih tanpa iklan praputar, SponsorBlock otomatis, audio latar belakang saat layar mati, Picture-in-Picture, pencarian channel khusus, dan pembaruan otomatis langsung dari GitHub Releases. Berjalan ringan di ponsel maupun Android TV.',
      downloadCta: 'Download ITube APK',
      githubCta: 'Lihat di GitHub',
      changelogCta: 'Catatan Rilis',
      recommendedLabel: 'Update Otomatis:',
      recommendedBody:
        'Pasang ITube sekali saja. Saat versi baru rilis di GitHub, notifikasi pembaruan muncul langsung di dalam aplikasi.',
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
      latestStripLabel: 'Rilis GitHub Terbaru',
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
        'Setiap rilis ITube mengutamakan kecepatan pemutaran, transparansi kode sumber, dan kendali penuh bagi pengguna.',
      items: [
        {
          id: 'opensource',
          index: '01',
          title: 'Sumber terbuka (GPL-3.0)',
          description:
            'Seluruh kode sumber dan rilis APK dipublikasikan terbuka di GitHub beserta hash SHA-256 yang dapat diverifikasi.',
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
            'ITube memeriksa rilis terbaru di GitHub saat dibuka dan menampilkan catatan perubahan untuk update satu ketukan.',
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
      bandEyebrow: 'LANGSUNG DARI GITHUB RELEASES',
      headingPrefix: 'Pasang di Android',
      headingItalic: 'dalam hitungan detik',
      subheading:
        'ITube didistribusikan mandiri sebagai APK sumber terbuka. Android hanya meminta izin pasang satu kali pada browser Anda.',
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
        'Cocokkan hash SHA-256 file ITube.apk di perangkat Anda dengan build resmi GitHub berikut sebelum memasang:',
      shaLabel: 'SHA-256 Resmi',
      shaUnavailable: 'Lihat hash pada halaman rilis GitHub',
      windowsCmdLabel: 'PowerShell (Windows)',
      linuxCmdLabel: 'Terminal (Linux / macOS)',
      qrTitle: 'Pindai QR untuk Unduh di HP',
      qrCaption: 'Tautan langsung releases/latest/download/ITube.apk',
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
            'Ya. Semua tautan unduhan di situs ini mengarah langsung ke GitHub Releases resmi milik ilhamsptr1/ITube. Anda dapat mencocokkan nilai SHA-256 pada bagian verifikasi sebelum memasangnya.',
        },
        {
          index: '02',
          question: 'Mengapa ITube tidak tersedia di Google Play Store?',
          answer:
            'Pemutar YouTube pihak ketiga dengan pemblokiran iklan dan pemutaran latar belakang tidak diizinkan oleh kebijakan Google Play Store. Distribusi lewat GitHub Releases memungkinkan rilis langsung tanpa hambatan toko aplikasi.',
        },
        {
          index: '03',
          question: 'Apakah wajib login akun Google untuk memakai ITube?',
          answer:
            'Tidak wajib. Anda dapat mencari dan memutar video secara anonim lewat NewPipeExtractor. Login hanya bersifat opsional bila Anda ingin memuat feed dan daftar channel langganan akun Anda.',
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
            'ITube memiliki pembaruan otomatis (OTA) bawaan. Saat rilis baru tersedia di GitHub Releases, aplikasi akan menampilkan dialog pembaruan ketika dibuka.',
        },
      ],
    },
    finalCta: {
      eyebrow: 'SUMBER TERBUKA · GRATIS · GPL-3.0',
      headingPrefix: 'Tonton tanpa',
      headingAccent: 'iklan',
      body: 'Rilis resmi, catatan perubahan, dan kode sumber ITube selalu tersedia terbuka di GitHub ilhamsptr1/ITube.',
      downloadCta: 'Download ITube APK',
      githubCta: 'Buka GitHub',
    },
    changelogPage: {
      index: '01',
      eyebrow: 'Catatan Rilis',
      eyebrowRight: 'Arsip versi resmi GitHub Releases',
      headingPrefix: 'Riwayat versi',
      headingAccent: 'ITube',
      subheading:
        'Setiap pembaruan dipublikasikan terbuka bersama catatan fitur, perbaikan bug, ukuran file, dan tautan unduhan ITube.apk.',
      backHome: 'Kembali ke Beranda',
      downloadApk: 'Unduh ITube.apk',
      githubRelease: 'Halaman GitHub',
      latestBadge: 'Terbaru',
      emptyState: 'Belum ada rilis yang tersedia. Periksa halaman GitHub Releases secara langsung.',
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
        'Pemutar YouTube sumber terbuka bebas iklan untuk Android 8.0+ dan Android TV. Dibangun di atas NewPipeExtractor, Media3, dan SponsorBlock.',
      emailOrHandle: '@ilhammsptra_ · ilhamsptr1/ITube',
      colApp: 'ITube',
      colReleases: 'Rilis',
      colCommunity: 'Komunitas',
      sourceCode: 'Kode Sumber',
      reportIssue: 'Lapor Bug',
      license: 'Lisensi GPL-3.0',
      disclaimer:
        'ITube adalah proyek sumber terbuka independen dan tidak berafiliasi dengan Google LLC maupun YouTube.',
      copyrightRight: 'Gratis dan sumber terbuka',
    },
  },
  en: {
    localeLabel: 'EN',
    otherLocaleLabel: 'ID',
    otherLocaleHref: '/',
    meta: {
      homeTitle: 'ITube | Open-Source Ad-Free YouTube Player for Android',
      homeDescription:
        'Download the official ITube APK directly from GitHub Releases. Open-source YouTube player for Android 8.0+ and Android TV with ad-free playback, background audio, PiP, SponsorBlock, and in-app OTA updates.',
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
      github: 'GitHub',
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
        'ITube is an open-source player for Android phones and Android TV, free to use. Built for uninterrupted watching with full control and no subscriptions.',
      downloadCta: 'Download ITube APK',
      secondaryCta: 'Explore Real Screens',
      platformLine: 'FOR ANDROID 8.0+ · ARM64 & ARMEABI-V7A',
      allReleasesLink: 'All releases & release notes (SHA-256)',
      verifyPrompt: 'Want to verify APK integrity?',
      verifyLink: 'See install guide & SHA-256',
      hudGithub: 'Open source on GitHub',
      hudPlatforms: 'Android · Android TV',
      hudLicense: 'Free · GPL-3.0 License',
      pauseMotion: 'Pause orbit',
      playMotion: 'Play orbit',
      statusLoading: 'Checking latest GitHub release...',
      statusSynced: 'Synced with GitHub Releases',
      statusFallback: 'Using canonical GitHub release link',
    },
    overview: {
      index: '01',
      eyebrow: 'ITube for Android',
      eyebrowRight: 'One APK · Open source · GPL-3.0',
      headingLine1: 'One APK.',
      headingLine2Prefix: 'Zero',
      headingLine2Accent: 'ads',
      body: 'Clean playback without pre-roll ads, automatic SponsorBlock skipping, screen-off background audio, Picture-in-Picture, dedicated channel search, and built-in updates straight from GitHub Releases. Built for Android phones and TV.',
      downloadCta: 'Download ITube APK',
      githubCta: 'Browse on GitHub',
      changelogCta: 'Release Notes',
      recommendedLabel: 'Auto Updates:',
      recommendedBody:
        'Install ITube once. Whenever a new build ships on GitHub, an update prompt appears inside the app for one-tap upgrading.',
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
      latestStripLabel: 'Latest GitHub Releases',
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
        'Every ITube release prioritizes fast native playback, open source code, and complete control on your device.',
      items: [
        {
          id: 'opensource',
          index: '01',
          title: 'Open source (GPL-3.0)',
          description:
            'All source code and APK builds live openly on GitHub with verifiable SHA-256 digests on every release.',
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
            'ITube checks GitHub Releases automatically on launch and presents release notes for one-tap updating.',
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
      bandEyebrow: 'DIRECT FROM GITHUB RELEASES',
      headingPrefix: 'Install on Android',
      headingItalic: 'in under a minute',
      subheading:
        'Because ITube ships independently as an open-source APK, Android requests install permission once for your browser.',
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
        'Verify that your downloaded ITube.apk matches the official GitHub build byte-for-byte before installing:',
      shaLabel: 'Official SHA-256',
      shaUnavailable: 'View hash on GitHub Release page',
      windowsCmdLabel: 'PowerShell (Windows)',
      linuxCmdLabel: 'Terminal (Linux / macOS)',
      qrTitle: 'Scan QR on Your Phone',
      qrCaption: 'Direct link to releases/latest/download/ITube.apk',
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
            'Yes. Every download button points straight to official GitHub Releases under ilhamsptr1/ITube. You can match the SHA-256 digest shown above before installing.',
        },
        {
          index: '02',
          question: 'Why is ITube not on Google Play Store?',
          answer:
            'Third-party YouTube clients with ad blocking and background audio are not allowed under Google Play Store rules. Distributing via GitHub Releases allows direct updates without store limits.',
        },
        {
          index: '03',
          question: 'Do I have to sign in with a Google account?',
          answer:
            'No. You can search and watch anonymously via NewPipeExtractor. Signing in is optional if you want to sync your personal feed and subscribed channels.',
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
            'ITube includes a built-in OTA updater that checks GitHub Releases on launch and lets you download and install new releases inside the app.',
        },
      ],
    },
    finalCta: {
      eyebrow: 'OPEN SOURCE · FREE · GPL-3.0',
      headingPrefix: 'Watch without',
      headingAccent: 'ads',
      body: 'Official builds, release notes, and source code are always published openly on GitHub under ilhamsptr1/ITube.',
      downloadCta: 'Download ITube APK',
      githubCta: 'View on GitHub',
    },
    changelogPage: {
      index: '01',
      eyebrow: 'Changelog',
      eyebrowRight: 'Official GitHub Releases archive',
      headingPrefix: 'ITube release',
      headingAccent: 'history',
      subheading:
        'Every published build ships openly with feature notes, fixes, APK size, and direct download links.',
      backHome: 'Back to Home',
      downloadApk: 'Download ITube.apk',
      githubRelease: 'GitHub Release',
      latestBadge: 'Latest',
      emptyState: 'No releases found right now. Visit GitHub Releases directly.',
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
        'Open-source, ad-free YouTube player for Android 8.0+ and Android TV. Built with NewPipeExtractor, Media3, and SponsorBlock.',
      emailOrHandle: '@ilhammsptra_ · ilhamsptr1/ITube',
      colApp: 'ITube',
      colReleases: 'Releases',
      colCommunity: 'Community',
      sourceCode: 'Source Code',
      reportIssue: 'Report Issue',
      license: 'GPL-3.0 License',
      disclaimer:
        'ITube is an independent open-source project and is not affiliated with Google LLC or YouTube.',
      copyrightRight: 'Free and open source',
    },
  },
};
