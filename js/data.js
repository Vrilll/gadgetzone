
const products = [
  {
    id: 1,
    name: "NeoPhone X1 Pro",
    category: "smartphones",
    price: 12999000,
    originalPrice: 14999000,
    rating: 4.8,
    reviews: 234,
    image: "https://picsum.photos/seed/neoPhone1/400/400",
    images: [
      "https://picsum.photos/seed/neoPhone1/600/600",
      "https://picsum.photos/seed/neoPhone1b/600/600",
      "https://picsum.photos/seed/neoPhone1c/600/600"
    ],
    description: "Smartphone flagship dengan kamera 200MP, prosesor generasi ke-8, dan layar AMOLED 6.7 inci refresh rate 120Hz. Dirancang untuk pengalaman mobile terbaik dari hiburan hingga produktivitas.",
    specs: {
      "Layar": '6.7" AMOLED 120Hz',
      "Prosesor": "Snapdragon 8 Gen 3",
      "RAM": "12GB",
      "Penyimpanan": "256GB",
      "Kamera Utama": "200MP + 50MP Ultra Wide + 12MP Telephoto",
      "Baterai": "5000mAh, 120W Fast Charging",
      "Sistem Operasi": "Android 14",
      "Berat": "189g"
    },
    stock: 15,
    badge: "Best Seller"
  },
  {
    id: 2,
    name: "Galaxy Edge S24",
    category: "smartphones",
    price: 11499000,
    originalPrice: null,
    rating: 4.6,
    reviews: 187,
    image: "https://picsum.photos/seed/galaxyEdge/400/400",
    images: [
      "https://picsum.photos/seed/galaxyEdge/600/600",
      "https://picsum.photos/seed/galaxyEdge2/600/600",
      "https://picsum.photos/seed/galaxyEdge3/600/600"
    ],
    description: "Smartphone premium dengan desain edge-to-edge, layar Dynamic AMOLED 2X, dan fitur AI terintegrasi untuk produktivitas maksimal sepanjang hari.",
    specs: {
      "Layar": '6.5" Dynamic AMOLED 2X 120Hz',
      "Prosesor": "Exynos 2400",
      "RAM": "8GB",
      "Penyimpanan": "256GB",
      "Kamera Utama": "108MP + 12MP Ultra Wide + 10MP Telephoto 3x",
      "Baterai": "4700mAh, 45W Fast Charging",
      "Sistem Operasi": "Android 14",
      "Berat": "167g"
    },
    stock: 23,
    badge: "New"
  },
  {
    id: 3,
    name: "ZenFone Ultra 11",
    category: "smartphones",
    price: 8999000,
    originalPrice: 9999000,
    rating: 4.5,
    reviews: 156,
    image: "https://picsum.photos/seed/zenfone11/400/400",
    images: [
      "https://picsum.photos/seed/zenfone11/600/600",
      "https://picsum.photos/seed/zenfone11b/600/600",
      "https://picsum.photos/seed/zenfone11c/600/600"
    ],
    description: "Smartphone compact bertenaga dengan performa gaming tinggi, kamera stabilisasi gimbal, dan desain ergonomis nyaman digenggam satu tangan.",
    specs: {
      "Layar": '5.9" AMOLED 120Hz',
      "Prosesor": "Snapdragon 8 Gen 2",
      "RAM": "8GB",
      "Penyimpanan": "128GB",
      "Kamera Utama": "50MP Gimbal Stabilization + 13MP Ultra Wide",
      "Baterai": "4300mAh, 67W Fast Charging",
      "Sistem Operasi": "Android 14",
      "Berat": "156g"
    },
    stock: 31,
    badge: null
  },
  {
    id: 4,
    name: "ProBook Titanium 15",
    category: "laptops",
    price: 18999000,
    originalPrice: 21999000,
    rating: 4.9,
    reviews: 89,
    image: "https://picsum.photos/seed/probook15/400/400",
    images: [
      "https://picsum.photos/seed/probook15/600/600",
      "https://picsum.photos/seed/probook15b/600/600",
      "https://picsum.photos/seed/probook15c/600/600"
    ],
    description: "Laptop premium dengan bodi titanium ultra-ringan, layar OLED 3K, dan performa tinggi untuk profesional kreatif dan developer yang menuntut yang terbaik.",
    specs: {
      "Layar": '15.6" OLED 3K 90Hz',
      "Prosesor": "Intel Core i9-14900H",
      "RAM": "32GB LPDDR5X",
      "Penyimpanan": "1TB NVMe SSD",
      "GPU": "NVIDIA RTX 4070 8GB",
      "Baterai": "80Wh, 100W USB-C Charging",
      "Sistem Operasi": "Windows 11 Pro",
      "Berat": "1.49kg"
    },
    stock: 8,
    badge: "Premium"
  },
  {
    id: 5,
    name: "AirBook Slim 14",
    category: "laptops",
    price: 12499000,
    originalPrice: null,
    rating: 4.7,
    reviews: 201,
    image: "https://picsum.photos/seed/airbook14/400/400",
    images: [
      "https://picsum.photos/seed/airbook14/600/600",
      "https://picsum.photos/seed/airbook14b/600/600",
      "https://picsum.photos/seed/airbook14c/600/600"
    ],
    description: "Laptop ultra-tipis dengan performa seimbang, layar IPS 2K tajam, dan daya tahan baterai hingga 14 jam untuk mobilitas tanpa batas.",
    specs: {
      "Layar": '14" IPS 2K 60Hz',
      "Prosesor": "AMD Ryzen 7 7840U",
      "RAM": "16GB LPDDR5",
      "Penyimpanan": "512GB NVMe SSD",
      "GPU": "AMD Radeon 780M Integrated",
      "Baterai": "65Wh, hingga 14 jam",
      "Sistem Operasi": "Windows 11 Home",
      "Berat": "1.24kg"
    },
    stock: 19,
    badge: "Popular"
  },
  {
    id: 6,
    name: "GameForce Titan 17",
    category: "laptops",
    price: 25999000,
    originalPrice: 28999000,
    rating: 4.8,
    reviews: 67,
    image: "https://picsum.photos/seed/gametitan17/400/400",
    images: [
      "https://picsum.photos/seed/gametitan17/600/600",
      "https://picsum.photos/seed/gametitan17b/600/600",
      "https://picsum.photos/seed/gametitan17c/600/600"
    ],
    description: "Laptop gaming terkuat dengan layar 17 inci 240Hz, GPU RTX 4090, dan sistem pendingin canggih untuk gaming marathon tanpa kompromi.",
    specs: {
      "Layar": '17.3" IPS 2K 240Hz',
      "Prosesor": "Intel Core i9-14900HX",
      "RAM": "64GB DDR5",
      "Penyimpanan": "2TB NVMe SSD",
      "GPU": "NVIDIA RTX 4090 16GB",
      "Baterai": "90Wh, 330W Power Adapter",
      "Sistem Operasi": "Windows 11 Home",
      "Berat": "2.8kg"
    },
    stock: 5,
    badge: "Gaming"
  },
  {
    id: 7,
    name: "SoundWave Pro ANC",
    category: "audio",
    price: 3499000,
    originalPrice: 3999000,
    rating: 4.7,
    reviews: 445,
    image: "https://picsum.photos/seed/soundwave/400/400",
    images: [
      "https://picsum.photos/seed/soundwave/600/600",
      "https://picsum.photos/seed/soundwave2/600/600",
      "https://picsum.photos/seed/soundwave3/600/600"
    ],
    description: "Headphone over-ear premium dengan Active Noise Cancellation adaptif, driver 40mm berlapis titanium, dan baterai tahan 40 jam pemakaian nyaman.",
    specs: {
      "Tipe": "Over-ear Closed Back",
      "Driver": "40mm Titanium-coated",
      "ANC": "Adaptive Active Noise Cancellation",
      "Bluetooth": "5.3, LDAC, aptX Adaptive",
      "Baterai": "40 jam (ANC on), 60 jam (ANC off)",
      "Charging": "USB-C, 10 menit = 5 jam",
      "Berat": "254g",
      "Fitur": "Multipoint, Spatial Audio, Wear Detection"
    },
    stock: 42,
    badge: "Best Seller"
  },
  {
    id: 8,
    name: "BassPod Mini 3",
    category: "audio",
    price: 1299000,
    originalPrice: 1499000,
    rating: 4.4,
    reviews: 312,
    image: "https://picsum.photos/seed/basspod/400/400",
    images: [
      "https://picsum.photos/seed/basspod/600/600",
      "https://picsum.photos/seed/basspod2/600/600",
      "https://picsum.photos/seed/basspod3/600/600"
    ],
    description: "Speaker Bluetooth portable dengan bass powerful, desain compact waterproof IPX7, dan fitur stereo pairing untuk pengalaman musik immersive di mana saja.",
    specs: {
      "Tipe": "Portable Bluetooth Speaker",
      "Driver": "2x 45mm Full Range + Passive Radiator",
      "Bluetooth": "5.3",
      "Baterai": "18 jam",
      "Charging": "USB-C",
      "Waterproof": "IPX7",
      "Berat": "540g",
      "Fitur": "Stereo Pairing, App Control, EQ Custom"
    },
    stock: 58,
    badge: null
  },
  {
    id: 9,
    name: "ChronoWatch Ultra 2",
    category: "wearables",
    price: 5499000,
    originalPrice: 5999000,
    rating: 4.6,
    reviews: 178,
    image: "https://picsum.photos/seed/chronowatch/400/400",
    images: [
      "https://picsum.photos/seed/chronowatch/600/600",
      "https://picsum.photos/seed/chronowatch2/600/600",
      "https://picsum.photos/seed/chronowatch3/600/600"
    ],
    description: "Smartwatch premium dengan layar AMOLED ultra-terang, GPS dual-frequency, monitoring kesehatan komprehensif, dan daya tahan baterai hingga 14 hari.",
    specs: {
      "Layar": '1.47" AMOLED 480x480, 2000 nits',
      "Prosesor": "Snapdragon W5+ Gen 1",
      "Penyimpanan": "32GB",
      "GPS": "Dual-frequency L1+L5",
      "Baterai": "14 hari pemakaian normal",
      "Ketahanan": "5ATM + IP68, MIL-STD-810H",
      "Sensor": "SpO2, ECG, Suhu, Barometer, Kompas",
      "Berat": "52g (tanpa tali)"
    },
    stock: 27,
    badge: "New"
  },
  {
    id: 10,
    name: "FitBand Pulse 5",
    category: "wearables",
    price: 899000,
    originalPrice: null,
    rating: 4.3,
    reviews: 567,
    image: "https://picsum.photos/seed/fitband5/400/400",
    images: [
      "https://picsum.photos/seed/fitband5/600/600",
      "https://picsum.photos/seed/fitband5b/600/600",
      "https://picsum.photos/seed/fitband5c/600/600"
    ],
    description: "Fitness band terjangkau dengan layar AMOLED, monitoring 24/7 detak jantung dan SpO2, 120+ mode olahraga, dan baterai tahan 21 hari.",
    specs: {
      "Layar": '1.62" AMOLED 490x192',
      "Baterai": "21 hari",
      "Sensor": "HR 24/7, SpO2, Akselerometer 6-axis",
      "Mode Olahraga": "120+",
      "Waterproof": "5ATM",
      "Konektivitas": "Bluetooth 5.2",
      "Berat": "26g",
      "Fitur": "Sleep Tracking, Stress Monitor, Women's Health"
    },
    stock: 75,
    badge: "Value"
  },
  {
    id: 11,
    name: "Vortex Controller Pro",
    category: "gaming",
    price: 1299000,
    originalPrice: 1499000,
    rating: 4.8,
    reviews: 389,
    image: "https://picsum.photos/seed/vortexctrl/400/400",
    images: [
      "https://picsum.photos/seed/vortexctrl/600/600",
      "https://picsum.photos/seed/vortexctrl2/600/600",
      "https://picsum.photos/seed/vortexctrl3/600/600"
    ],
    description: "Controller gaming premium dengan hall effect sticks anti-drift, trigger locks, 4 profil tombol yang bisa diprogram, dan kompatibel multi-platform.",
    specs: {
      "Konektivitas": "USB-C, Bluetooth 5.0, 2.4GHz Dongle",
      "Sticks": "Hall Effect, anti-drift",
      "Trigger": "Analog dengan Lock Switch",
      "Tombol": "Mechanical Switches, 20 juta klik",
      "Profil": "4 profil yang bisa diprogram",
      "Baterai": "30 jam, USB-C charging",
      "Kompatibilitas": "PC, Nintendo Switch, Android, iOS",
      "Berat": "245g"
    },
    stock: 34,
    badge: "Popular"
  },
  {
    id: 12,
    name: "NexusGear Keyboard 75",
    category: "gaming",
    price: 1899000,
    originalPrice: null,
    rating: 4.7,
    reviews: 156,
    image: "https://picsum.photos/seed/nexuskb75/400/400",
    images: [
      "https://picsum.photos/seed/nexuskb75/600/600",
      "https://picsum.photos/seed/nexuskb75b/600/600",
      "https://picsum.photos/seed/nexuskb75c/600/600"
    ],
    description: "Mechanical keyboard 75% dengan switch gasket mount, hot-swappable, knob volume, RGB per-key, dan desain premium aluminium CNC yang memukau.",
    specs: {
      "Layout": "75% (84 tombol)",
      "Switch": "Gasket Mount, Hot-swappable 3/5 pin",
      "Keycaps": "Double-shot PBT",
      "Backlight": "RGB Per-key, South-facing LED",
      "Konektivitas": "USB-C Wired, Bluetooth 5.0, 2.4GHz",
      "Baterai": "4000mAh, hingga 200 jam (tanpa RGB)",
      "Material": "Aluminium CNC Case",
      "Fitur": "Volume Knob, Layer Makro, On-board Memory"
    },
    stock: 21,
    badge: null
  }
];

// Helper: format harga ke Rupiah
function formatPrice(price) {
  return 'Rp ' + price.toLocaleString('id-ID');
}

// Helper: render bintang rating
function renderStars(rating) {
  let html = '';
  for (let i = 1; i <= 5; i++) {
    if (i <= Math.floor(rating)) {
      html += '<i class="fas fa-star"></i>';
    } else if (i - rating < 1) {
      html += '<i class="fas fa-star-half-alt"></i>';
    } else {
      html += '<i class="far fa-star"></i>';
    }
  }
  return html;
}

// Helper: hitung diskon persen
function getDiscount(original, current) {
  if (!original || original <= current) return 0;
  return Math.round(((original - current) / original) * 100);
}