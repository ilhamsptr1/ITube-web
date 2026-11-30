export type Locale = 'id' | 'en';

export interface FeatureItem {
  id: string;
  tag: string;
  title: string;
  description: string;
}

export interface InstallStep {
  step: string;
  title: string;
  detail: string;
}

export interface FaqItem {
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
    features: string;
    install: string;
    changelog: string;
    faq: string;
    menuButton: string;
    closeMenu: string;
    github: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    subtitle: string;
    downloadCta: string;
    changelogCta: string;
    metaAndroid: string;
    metaAbi: string;
    metaLicense: string;
    versionPrefix: string;
    releasedLabel: string;
    sizeLabel: string;
    shaLabel: string;
    shaUnavailable: string;
    copySha: string;
    copiedSha: string;
    qrTitle: string;
    qrHint: string;
    qrCaption: string;
    liveSynced: string;
    snapshotMode: string;
    checkingUpdate: string;
    showcaseHeading: string;
    showcaseCaption: string;
    screens: {
      home: string;
      channel: string;
      player: string;
    };
  };
  latestNotes: {
    heading: string;
    subheading: string;
    viewAll: string;
    downloadVersion: string;
    viewOnGithub: string;
  };
  features: {
    eyebrow: string;
    heading: string;
    subheading: string;
    items: FeatureItem[];
  };
  install: {
    eyebrow: string;
    heading: string;
    subheading: string;
    steps: InstallStep[];
    verifyTitle: string;
    verifyHint: string;
    windowsCmdLabel: string;
    linuxCmdLabel: string;
  };
  faq: {
    eyebrow: string;
    heading: string;
    subheading: string;
    items: FaqItem[];
  };
  changelogPage: {
    eyebrow: string;
    heading: string;
    subheading: string;
    backHome: string;
    downloadApk: string;
    githubRelease: string;
    latestBadge: string;
  };
  notFound: {
    code: string;
    title: string;
    description: string;
    backHome: string;
    downloadLatest: string;
  };
  footer: {
    summary: string;
    builtWith: string;
    sourceCode: string;
    license: string;
    developer: string;
    disclaimer: string;
  };
}

export const translations: Record<Locale, CopyBundle> = {
  id: {
    localeLabel: 'ID',
    otherLocaleLabel: 'EN',
    otherLocaleHref: '/en/',
    meta: {
      homeTitle: 'ITube APK Official | Pemutar YouTube Bebas Iklan untuk Android & TV',
      homeDescription:
        'Unduh APK resmi ITube langsung dari GitHub Releases. Pemutar YouTube sumber terbuka untuk Android 8.0+ dan Android TV tanpa iklan, mendukung pemutaran latar belakang, PiP, SponsorBlock, dan update otomatis di aplikasi.',
      changelogTitle: 'Catatan Rilis ITube APK | Riwayat Versi Resmi',
      changelogDescription:
        'Lihat seluruh riwayat pembaruan ITube APK mulai dari rilis awal hingga versi terbaru lengkap dengan tautan unduhan dan checksum SHA-256.',
    },
    nav: {
      skipToContent: 'Lewati ke konten utama',
      features: 'Fitur',
      install: 'Cara Pasang',
      changelog: 'Changelog',
      faq: 'FAQ',
      menuButton: 'Menu',
      closeMenu: 'Tutup',
      github: 'GitHub',
    },
    hero: {
      eyebrow: 'Rilis Resmi Sumber Terbuka (GPL-3.0)',
      title: 'Tonton YouTube Tanpa Iklan di Android & Android TV.',
      subtitle:
        'ITube menghadirkan antarmuka gelap Material 3 Expressive yang cepat, pemutaran latar belakang, Picture-in-Picture, SponsorBlock, serta pembaruan langsung di dalam aplikasi dari GitHub Releases.',
      downloadCta: 'Download ITube APK',
      changelogCta: 'Lihat Catatan Rilis',
      metaAndroid: 'Android 8.0+',
      metaAbi: 'arm64-v8a & armeabi-v7a',
      metaLicense: 'Lisensi GPL-3.0',
      versionPrefix: 'Versi',
      releasedLabel: 'Dirilis',
      sizeLabel: 'Ukuran APK',
      shaLabel: 'Checksum SHA-256',
      shaUnavailable: 'Lihat hash pada halaman rilis GitHub',
      copySha: 'Salin',
      copiedSha: 'Tersalin',
      qrTitle: 'Pindai dari HP Anda',
      qrHint: 'Sedang membuka dari komputer? Arahkan kamera HP ke QR Code ini untuk langsung mengunduh ITube.apk.',
      qrCaption: 'Tautan langsung releases/latest/download/ITube.apk',
      liveSynced: 'Sinkron dengan GitHub Releases',
      snapshotMode: 'Menggunakan tautan rilis kanonis GitHub',
      checkingUpdate: 'Memeriksa rilis terbaru...',
      showcaseHeading: 'Tampilan Asli ITube di Android',
      showcaseCaption: 'Tangkapan layar langsung dari aplikasi ITube.',
      screens: {
        home: 'Beranda',
        channel: 'Channel & Cari',
        player: 'Pemutar',
      },
    },
    latestNotes: {
      heading: 'Pembaruan Terbaru',
      subheading: 'Setiap rilis ITube dipublikasikan beserta catatan perubahan dan berkas APK terverifikasi di GitHub.',
      viewAll: 'Semua Riwayat Versi',
      downloadVersion: 'Unduh versi ini',
      viewOnGithub: 'Halaman Rilis GitHub',
    },
    features: {
      eyebrow: 'Dirancang untuk Kenyamanan Menonton',
      heading: 'Fitur Lengkap Tanpa Kompromi',
      subheading:
        'Dibangun di atas NewPipeExtractor, AndroidX Media3, dan SponsorBlock dengan desain obsidian gelap.',
      items: [
        {
          id: 'adfree',
          tag: 'Bebas Gangguan',
          title: 'Tanpa Iklan & SponsorBlock',
          description:
            'Lewati iklan praputar maupun sela video secara otomatis serta aktifkan SponsorBlock untuk melewati segmen sponsor dan intro.',
        },
        {
          id: 'background',
          tag: 'Multitasking',
          title: 'Latar Belakang, PiP & Live Controls',
          description:
            'Tetap dengarkan audio saat layar mati, putar dalam jendela Picture-in-Picture, dan kontrol pemutaran lewat notifikasi Live Updates di Android 16+.',
        },
        {
          id: 'ota',
          tag: 'Selalu Mutakhir',
          title: 'In-App Auto Update',
          description:
            'Setelah memasang ITube pertama kali, aplikasi memeriksa rilis terbaru di GitHub dan menampilkan catatan pembaruan langsung saat dibuka.',
        },
        {
          id: 'channels',
          tag: 'Langganan Rapi',
          title: 'Cari Channel & Filter Langganan',
          description:
            'Temukan channel lama yang Anda ikuti lewat filter pencarian Channels khusus, @handle, atau daftar Semua Channel yang bisa dicari langsung.',
        },
        {
          id: 'links',
          tag: 'Integrasi Sistem',
          title: 'Tangani Tautan youtube.com & youtu.be',
          description:
            'Ketuk tautan video atau bagikan link dari aplikasi lain langsung ke ITube tanpa perlu menyalin URL berulang kali.',
        },
        {
          id: 'tv',
          tag: 'Layar Besar',
          title: 'Satu APK untuk HP & Android TV',
          description:
            'Mendukung navigasi layar sentuh di ponsel maupun kontrol remote D-pad pada Android TV dan Google TV dalam satu file APK yang sama.',
        },
      ],
    },
    install: {
      eyebrow: 'Panduan Pemasangan',
      heading: 'Pasang ITube dalam 3 Langkah',
      subheading:
        'Karena ITube didistribusikan mandiri sebagai APK sumber terbuka, Android hanya meminta izin pasang satu kali pada browser atau pengelola berkas Anda.',
      steps: [
        {
          step: '01',
          title: 'Unduh ITube.apk',
          detail:
            'Ketuk tombol Download ITube APK di atas atau pindai QR Code dari HP Android Anda. Pastikan ruang penyimpanan cukup untuk file sekitar 18 MB.',
        },
        {
          step: '02',
          title: 'Izinkan Pemasangan dari Browser',
          detail:
            'Buka file ITube.apk yang selesai diunduh. Jika Android menampilkan peringatan keamanan, pilih Setelan lalu aktifkan "Izinkan dari sumber ini".',
        },
        {
          step: '03',
          title: 'Jalankan & Terima Update Otomatis',
          detail:
            'Buka ITube dari laci aplikasi Anda. Pembaruan versi baru di masa depan dapat langsung dipasang dari dalam aplikasi tanpa kembali ke browser.',
        },
      ],
      verifyTitle: 'Verifikasi Integritas APK (Opsional)',
      verifyHint:
        'Anda dapat memastikan file ITube.apk yang terunduh identik byte-per-byte dengan hasil build resmi menggunakan checksum SHA-256 berikut:',
      windowsCmdLabel: 'PowerShell (Windows)',
      linuxCmdLabel: 'Terminal (Linux / macOS)',
    },
    faq: {
      eyebrow: 'Pertanyaan Umum',
      heading: 'Informasi Keamanan & Kompatibilitas',
      subheading: 'Jawaban langsung mengenai distribusi APK, privasi akun, dan perangkat yang didukung.',
      items: [
        {
          question: 'Apakah file ITube.apk aman dan bebas modifikasi?',
          answer:
            'Ya. Seluruh file ITube.apk diunduh langsung dari GitHub Releases resmi ilhamsptr1/ITube. Anda dapat mencocokkan nilai SHA-256 pada kartu unduhan di website ini sebelum memasangnya di perangkat.',
        },
        {
          question: 'Mengapa ITube tidak tersedia di Google Play Store?',
          answer:
            'Pemutar YouTube pihak ketiga dengan pemblokiran iklan dan pemutaran latar belakang tidak diizinkan oleh kebijakan Google Play Store. Distribusi langsung lewat GitHub Releases memungkinkan pembaruan cepat tanpa pembatasan toko aplikasi.',
        },
        {
          question: 'Apakah saya harus login akun Google untuk memakai ITube?',
          answer:
            'Tidak wajib. Anda bisa mencari dan memutar video secara anonim lewat NewPipeExtractor. Login akun bersifat opsional jika Anda ingin menyinkronkan feed serta daftar channel yang Anda subscribe.',
        },
        {
          question: 'Versi Android apa yang dibutuhkan?',
          answer:
            'ITube berjalan pada perangkat Android 8.0 (Oreo / API 26) ke atas dengan arsitektur arm64-v8a atau armeabi-v7a, termasuk HP, tablet, dan Android TV / Google TV.',
        },
        {
          question: 'Bagaimana cara mendapatkan pembaruan setelah terpasang?',
          answer:
            'ITube dilengkapi pembaruan otomatis (OTA) bawaan. Saat versi baru tersedia di GitHub Releases, popup pembaruan akan muncul saat aplikasi dibuka sehingga Anda dapat langsung mengunduh dan memasang pembaruan.',
        },
      ],
    },
    changelogPage: {
      eyebrow: 'Arsip Rilis Resmi',
      heading: 'Riwayat Perubahan ITube',
      subheading:
        'Setiap pembaruan dipublikasikan terbuka bersama catatan fitur, perbaikan bug, serta file ITube.apk untuk arsitektur arm64-v8a dan armeabi-v7a.',
      backHome: 'Kembali ke Beranda',
      downloadApk: 'Unduh ITube.apk',
      githubRelease: 'Lihat di GitHub',
      latestBadge: 'Terbaru',
    },
    notFound: {
      code: '404',
      title: 'Halaman Tidak Ditemukan',
      description: 'Tautan yang Anda buka mungkin sudah berpindah atau salah ketik. Anda tetap bisa mengunduh ITube APK versi terbaru di bawah ini.',
      backHome: 'Kembali ke Beranda',
      downloadLatest: 'Download ITube APK',
    },
    footer: {
      summary: 'Pemutar YouTube sumber terbuka bebas iklan untuk Android dan Android TV.',
      builtWith: 'Menggunakan NewPipeExtractor, AndroidX Media3, dan SponsorBlock.',
      sourceCode: 'Kode Sumber',
      license: 'Lisensi GPL-3.0',
      developer: 'Developer (@ilhammsptra_)',
      disclaimer:
        'ITube adalah proyek sumber terbuka independen dan tidak berafiliasi dengan Google LLC maupun YouTube.',
    },
  },
  en: {
    localeLabel: 'EN',
    otherLocaleLabel: 'ID',
    otherLocaleHref: '/',
    meta: {
      homeTitle: 'ITube APK Official | Ad-Free YouTube Player for Android & TV',
      homeDescription:
        'Download the official ITube APK directly from GitHub Releases. Open-source YouTube player for Android 8.0+ and Android TV featuring ad-free playback, background audio, PiP, SponsorBlock, and in-app OTA updates.',
      changelogTitle: 'ITube APK Changelog | Official Release History',
      changelogDescription:
        'Browse full ITube APK release notes from initial release to the latest version with direct APK downloads and SHA-256 verification hashes.',
    },
    nav: {
      skipToContent: 'Skip to main content',
      features: 'Features',
      install: 'Install Guide',
      changelog: 'Changelog',
      faq: 'FAQ',
      menuButton: 'Menu',
      closeMenu: 'Close',
      github: 'GitHub',
    },
    hero: {
      eyebrow: 'Official Open-Source Release (GPL-3.0)',
      title: 'Watch YouTube Ad-Free on Android & Android TV.',
      subtitle:
        'ITube combines a fast dark Material 3 Expressive interface with background playback, Picture-in-Picture, SponsorBlock, and built-in app updates directly from GitHub Releases.',
      downloadCta: 'Download ITube APK',
      changelogCta: 'View Release Notes',
      metaAndroid: 'Android 8.0+',
      metaAbi: 'arm64-v8a & armeabi-v7a',
      metaLicense: 'GPL-3.0 License',
      versionPrefix: 'Version',
      releasedLabel: 'Released',
      sizeLabel: 'APK Size',
      shaLabel: 'SHA-256 Checksum',
      shaUnavailable: 'View hash on GitHub Release page',
      copySha: 'Copy',
      copiedSha: 'Copied',
      qrTitle: 'Scan on Your Phone',
      qrHint: 'Browsing on desktop? Scan this QR code with your Android camera to download ITube.apk directly.',
      qrCaption: 'Direct link to releases/latest/download/ITube.apk',
      liveSynced: 'Synced with GitHub Releases',
      snapshotMode: 'Using canonical GitHub latest download link',
      checkingUpdate: 'Checking latest release...',
      showcaseHeading: 'Real ITube Screens on Android',
      showcaseCaption: 'Direct captures taken from the running ITube app.',
      screens: {
        home: 'Home',
        channel: 'Channels & Search',
        player: 'Player',
      },
    },
    latestNotes: {
      heading: 'Latest Release Notes',
      subheading: 'Every ITube build ships with detailed release notes and a verified APK on GitHub Releases.',
      viewAll: 'Full Changelog',
      downloadVersion: 'Download this build',
      viewOnGithub: 'GitHub Release Page',
    },
    features: {
      eyebrow: 'Built for Everyday Playback',
      heading: 'Focused Features Without Bloat',
      subheading:
        'Powered by NewPipeExtractor, AndroidX Media3, and SponsorBlock inside a crisp obsidian theme.',
      items: [
        {
          id: 'adfree',
          tag: 'Ad-Free Core',
          title: 'Zero Pre-Roll Ads & SponsorBlock',
          description:
            'Stream videos cleanly without pre-roll or mid-roll ads and skip sponsored segments, intros, and outros via SponsorBlock.',
        },
        {
          id: 'background',
          tag: 'Multitasking',
          title: 'Background Audio, PiP & Live Controls',
          description:
            'Keep listening with the screen off, watch in Picture-in-Picture mode, and control playback from Android 16+ Live Updates.',
        },
        {
          id: 'ota',
          tag: 'Auto Updated',
          title: 'In-App OTA Updater',
          description:
            'Once installed, ITube checks GitHub Releases automatically on launch and lets you update straight inside the app.',
        },
        {
          id: 'channels',
          tag: 'Fast Discovery',
          title: 'Dedicated Channel Filter & Picker',
          description:
            'Locate followed channels even without recent uploads through a searchable subscribed channels sheet and dedicated Channels filter.',
        },
        {
          id: 'links',
          tag: 'System Links',
          title: 'Handles youtube.com & youtu.be',
          description:
            'Open YouTube watch links or share URLs from browsers and chat apps straight into ITube.',
        },
        {
          id: 'tv',
          tag: 'Multi-Device',
          title: 'Single APK for Phones & Android TV',
          description:
            'Adapts directly to touchscreens, tablets, and D-pad remotes on Android TV and Google TV.',
        },
      ],
    },
    install: {
      eyebrow: 'Installation Guide',
      heading: 'Install ITube in 3 Steps',
      subheading:
        'Because ITube is distributed directly as an open-source APK, Android requests unknown-app permission once for your browser.',
      steps: [
        {
          step: '01',
          title: 'Download ITube.apk',
          detail:
            'Tap Download ITube APK above or scan the QR code from your Android device. Ensure around 18 MB of free storage.',
        },
        {
          step: '02',
          title: 'Allow Installation Prompt',
          detail:
            'Open the downloaded ITube.apk file. If Android prompts for permission, tap Settings and enable "Allow from this source".',
        },
        {
          step: '03',
          title: 'Launch & Receive In-App Updates',
          detail:
            'Open ITube from your launcher. Future versions notify you automatically inside the app with one-tap OTA updating.',
        },
      ],
      verifyTitle: 'Optional SHA-256 Verification',
      verifyHint:
        'Verify that your downloaded ITube.apk matches the official GitHub build byte-for-byte before installing:',
      windowsCmdLabel: 'PowerShell (Windows)',
      linuxCmdLabel: 'Terminal (Linux / macOS)',
    },
    faq: {
      eyebrow: 'Frequently Asked Questions',
      heading: 'Security & Compatibility',
      subheading: 'Direct answers about APK verification, privacy, and supported Android devices.',
      items: [
        {
          question: 'Is ITube.apk safe and authentic?',
          answer:
            'Yes. Download links point directly to official GitHub Releases under ilhamsptr1/ITube. You can compare the SHA-256 digest shown on this page against your downloaded file before installing.',
        },
        {
          question: 'Why is ITube not on the Google Play Store?',
          answer:
            'Third-party YouTube clients with ad removal and background playback are prohibited by Google Play Store policies. Direct GitHub distribution avoids store restrictions.',
        },
        {
          question: 'Do I need a Google account to use ITube?',
          answer:
            'No. You can search, browse, and stream anonymously through NewPipeExtractor. Signing in is completely optional if you want access to your subscribed channels and feed.',
        },
        {
          question: 'Which Android devices are supported?',
          answer:
            'Android 8.0 (Oreo / API 26) or higher on arm64-v8a or armeabi-v7a hardware, including phones, tablets, and Android TV / Google TV devices.',
        },
        {
          question: 'How do updates work after installation?',
          answer:
            'ITube includes a built-in OTA updater that checks GitHub Releases automatically when opened and installs updates directly inside the app.',
        },
      ],
    },
    changelogPage: {
      eyebrow: 'Official Release Archive',
      heading: 'ITube Release History',
      subheading:
        'Every published release includes transparent notes, bug fixes, and the signed ITube.apk artifact.',
      backHome: 'Back to Home',
      downloadApk: 'Download ITube.apk',
      githubRelease: 'Open on GitHub',
      latestBadge: 'Latest',
    },
    notFound: {
      code: '404',
      title: 'Page Not Found',
      description: 'The link you followed could not be found. You can head back home or grab the latest ITube APK below.',
      backHome: 'Back to Home',
      downloadLatest: 'Download ITube APK',
    },
    footer: {
      summary: 'Open-source, ad-free YouTube player for Android and Android TV.',
      builtWith: 'Powered by NewPipeExtractor, AndroidX Media3, and SponsorBlock.',
      sourceCode: 'Source Code',
      license: 'GPL-3.0 License',
      developer: 'Developer (@ilhammsptra_)',
      disclaimer:
        'ITube is an independent open-source project and is not affiliated with Google LLC or YouTube.',
    },
  },
};
