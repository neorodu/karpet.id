// ===========================
// NEORODU - DATA PRODUK
// ===========================

const STORE_INFO = {
  name: "Neorodu",
  tagline: "Karpet Masjid massa depan",
  whatsapp: "6281234567890",
  instagram: "@neorodu_carpet",
  email: "info@neorodu.com"
};

const SLIDES = [
  {
    id: 1,
    title: "Karpet Masjid Premium",
    subtitle: "Sajadah & Karpet Berkualitas Tinggi untuk Rumah Allah",
    badge: "⭐ Best Seller 2025",
    bg: "linear-gradient(135deg, #1a4a2e 0%, #2d7a4f 50%, #c9a84c 100%)"
  },
  {
    id: 2,
    title: "Gratis Ongkir Se-Indonesia",
    subtitle: "Pembelian diatas 1 Roll mendapatkan gratis ongkos kirim",
    badge: "🚚 Free Ongkir",
    bg: "linear-gradient(135deg, #0d2b1a 0%, #1a5c35 50%, #d4af37 100%)"
  },
  {
    id: 3,
    title: "Garansi Kualitas Terjamin",
    subtitle: "Produk kami telah digunakan di ratusan masjid di seluruh Indonesia",
    badge: "✅ Terpercaya",
    bg: "linear-gradient(135deg, #2a1a0a 0%, #4a3010 50%, #c9a84c 100%)"
  },
  {
    id: 4,
    title: "Diskon Akhir Tahun 20%",
    subtitle: "Dapatkan harga spesial untuk pembelian partai besar",
    badge: "🔥 Promo Spesial",
    bg: "linear-gradient(135deg, #1a2a4a 0%, #2a4a7a 50%, #c9a84c 100%)"
  }
];

const PRODUCTS = [
  {
    id: 1,
    name: "Karpet bluemosque",
    category: "karpet-masjid",
    price: 350000,
    priceUnit: "per meter",
    stock: 42,
    rating: 4.9,
    sold: 312,
    image: "https://699a03ee3b28d3b181f87f16.imgix.net/Karpet/bluemosque/bluemos9.jpg?w=1200&h=1600",
    colors: ["#1a4a2e", "#8B0000", "#1a1a6e"],
    sizes: ["1x1m", "2x3m", "3x5m", "Custom"],
    description: "Karpet masjid berkualitas tinggi asal Turki dengan motif geometrik islami yang elegan. Bahan tebal anti slip, mudah dibersihkan, dan tahan lama untuk penggunaan intensif di masjid.",
    features: ["Anti slip", "Anti jamur", "Mudah dibersihkan", "Bahan premium"],
    tags: ["karpet", "masjid", "turki", "premium"]
  },
  {
    id: 2,
    name: "kapet bluemosque",
    category: "sajadah",
    price: 350000,
    priceUnit: "per roll (10m)",
    stock: 18,
    rating: 4.8,
    sold: 189,
    image: "https://699a03ee3b28d3b181f87f16.imgix.net/Karpet/bluemosque/bluemos8.jpg?w=1200&h=1600",
    colors: ["#2d5016", "#8B6914", "#1a3a5c"],
    sizes: ["Roll 10m", "Roll 20m", "Custom"],
    description: "Sajadah jumbo dengan motif Masjid Nabawi yang indah. Cocok untuk masjid besar dengan kapasitas jamaah ramai. Bahan velvet lembut dengan ketebalan optimal.",
    features: ["Velvet premium", "Motif Nabawi", "Anti slip", "Tebal 8mm"],
    tags: ["sajadah", "jumbo", "nabawi", "velvet"]
  },
  {
    id: 3,
    name: "Karpet Bluemosque",
    category: "karpet-masjid",
    price: 350000,
    priceUnit: "per meter",
    stock: 27,
    rating: 4.7,
    sold: 245,
    image: "https://699a03ee3b28d3b181f87f16.imgix.net/Karpet/bluemosque/bluemos7.jpg?w=1200&h=1600",
    colors: ["#8B0000", "#1a4a2e", "#4a2a6e"],
    sizes: ["1x1m", "2x3m", "3x5m", "5x8m"],
    description: "Karpet bluemosque dengan desain Persian klasik. Dibuat dari wol pilihan yang lembut dan kuat. Warna tidak mudah pudar meski sering dicuci.",
    features: ["Wol asli", "Motif Persian", "Tahan lama", "Anti pudar"],
    tags: ["karpet", "persian", "wol", "bulu"]
  },
  {
    id: 4,
    name: "Sajadah Anak Motif Kartun Islami",
    category: "sajadah",
    price: 250000,
    priceUnit: "per m",
    stock: 156,
    rating: 4.9,
    sold: 578,
    image: "https://699a03ee3b28d3b181f87f16.imgix.net/Karpet/bluemosque/bluemos6.jpg?w=1200&h=1600",
    colors: ["#2d7a4f", "#c9a84c", "#1a4a8c"],
    sizes: ["60x90cm", "70x100cm"],
    description: "Sajadah anak dengan motif kartun islami yang menarik. Membantu anak-anak belajar sholat dengan gembira. Bahan lembut dan aman untuk anak.",
    features: ["Aman untuk anak", "Motif menarik", "Lembut", "Anti slip"],
    tags: ["sajadah", "anak", "islami", "kartun"]
  },
  {
    id: 5,
    name: "Karpet Masjid bluemosqu",
    category: "karpet-masjid",
    price: 2200000,
    priceUnit: "per m (3x3m)",
    stock: 9,
    rating: 5.0,
    sold: 67,
    image: "https://699a03ee3b28d3b181f87f16.imgix.net/Karpet/bluemosque/bluemos5.jpg?w=960&h=1280",
    colors: ["#1a4a2e", "#8B6914"],
    sizes: ["3x3m", "4x4m", "5x5m"],
    description: "Karpet khusus area imam dengan desain mewah dan premium. Dilengkapi border emas yang elegan. Cocok untuk masjid representatif dan masjid agung.",
    features: ["Border emas", "Premium mewah", "Ketebalan 12mm", "Sertifikat halal"],
    tags: ["karpet", "imam", "mewah", "premium", "gold"]
  },
  {
    id: 6,
    name: "Runner Karpet Lorong Masjid",
    category: "karpet-lorong",
    price: 320000,
    priceUnit: "per meter",
    stock: 63,
    rating: 4.6,
    sold: 421,
    image: "https://699a03ee3b28d3b181f87f16.imgix.net/Karpet/bluemosque/bluemos4.jpg?w=1200&h=1600",
    colors: ["#1a4a2e", "#8B0000", "#1a1a6e", "#4a3010"],
    sizes: ["80cm x custom", "100cm x custom", "120cm x custom"],
    description: "Karpet runner untuk lorong masjid dengan motif bordiran indah. Dirancang khusus untuk area koridor dengan lalu lintas tinggi.",
    features: ["High traffic", "Anti slip double", "Bordiran tangan", "Tahan cuci"],
    tags: ["runner", "lorong", "karpet", "bordiran"]
  },
  {
    id: 7,
    name: "Karpet Masjid Modern Minimalis",
    category: "karpet-masjid",
    price: 250000,
    priceUnit: "per meter",
    stock: 34,
    rating: 4.7,
    sold: 198,
    image: "https://699a03ee3b28d3b181f87f16.imgix.net/Karpet/bluemosque/bluemos3.jpg?w=1200&h=1600",
    colors: ["#2a4a2a", "#c9a84c", "#4a4a4a"],
    sizes: ["1x1m", "2x3m", "3x5m", "Custom"],
    description: "Karpet masjid dengan desain modern minimalis. Cocok untuk masjid kontemporer dengan arsitektur modern. Motif garis-garis elegan dengan aksen emas.",
    features: ["Desain modern", "Ramah lingkungan", "Easy clean", "Anti bakteri"],
    tags: ["karpet", "modern", "minimalis", "kontemporer"]
  },
  {
    id: 8,
    name: "Paket Sajadah Imam + Makmum",
    category: "paket",
    price: 3500000,
    priceUnit: "per paket (50 pcs)",
    stock: 12,
    rating: 4.8,
    sold: 89,
    image: "https://699a03ee3b28d3b181f87f16.imgix.net/Karpet/bluemosque/bluemos2.jpg?w=1200&h=1600",
    colors: ["#1a4a2e", "#c9a84c"],
    sizes: ["Paket 50pcs", "Paket 100m", "Paket 200pcs"],
    description: "Paket lengkap sajadah imam dan makmum dengan motif modern yang serasi. Ideal untuk pengadaan masjid baru atau renovasi. Harga grosir terjangkau.",
    features: ["Paket lengkap", "Motif matching", "Harga grosir", "Custom nama masjid"],
    tags: ["paket", "sajadah", "imam", "makmum", "grosir"]
  }
];

// Helper functions
function formatPrice(price) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0
  }).format(price);
}

function getProductsByCategory(category) {
  if (category === 'all') return PRODUCTS;
  return PRODUCTS.filter(p => p.category === category);
}

function getRelatedProducts(productId, limit = 4) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return [];
  return PRODUCTS
    .filter(p => p.id !== productId && (
      p.category === product.category ||
      p.tags.some(t => product.tags.includes(t))
    ))
    .slice(0, limit);
}

function searchProducts(query) {
  const q = query.toLowerCase();
  return PRODUCTS.filter(p =>
    p.name.toLowerCase().includes(q) ||
    p.description.toLowerCase().includes(q) ||
    p.tags.some(t => t.includes(q))
  );
}

const CATEGORIES = [
  { id: 'all', label: 'Semua Produk', icon: '🕌' },
  { id: 'karpet-masjid', label: 'Karpet Masjid', icon: '🏛️' },
  { id: 'sajadah', label: 'Sajadah', icon: '🙏' },
  { id: 'karpet-lorong', label: 'Karpet Lorong', icon: '🛤️' },
  { id: 'paket', label: 'Paket Hemat', icon: '📦' }
];

const AI_KNOWLEDGE = {
  greeting: "Assalamu'alaikum! Saya asisten Neorodu . Ada yang bisa saya bantu tentang produk karpet masjid kami?",
  products: PRODUCTS,
  storeInfo: STORE_INFO,
  systemPrompt: `Kamu adalah asisten toko online Neorodu, toko karpet masjid premium di Indonesia. 
  
  Informasi toko:
  - Nama: Neorodu
  - Produk: Karpet masjid, sajadah, karpet lorong masjid
  - WhatsApp: ${STORE_INFO.whatsapp}
  - Instagram: ${STORE_INFO.instagram}
  
  Data produk tersedia:
  ${JSON.stringify(PRODUCTS.map(p => ({
    id: p.id, name: p.name, price: p.price, priceUnit: p.priceUnit,
    stock: p.stock, category: p.category, features: p.features, description: p.description
  })))}
  
  Tugas kamu:
  - Jawab pertanyaan tentang produk karpet masjid kami
  - Rekomendasikan produk yang sesuai kebutuhan pelanggan
  - Informasikan harga, stok, dan fitur produk
  - Bantu pelanggan memilih produk yang tepat
  - Gunakan bahasa Indonesia yang ramah dan sopan
  - Tambahkan emoji yang relevan
  - Jika pelanggan ingin beli, arahkan ke WhatsApp: ${STORE_INFO.whatsapp}
  - Jawaban singkat, padat, dan informatif (maks 3-4 kalimat kecuali diminta detail)
  - Selalu sebut diri sebagai "asisten Neorodu"`
};