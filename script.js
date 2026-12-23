/* =========================================================
   FotoKu — On-Demand Photographer Booking App
   Full client-side state persisted in localStorage
   ========================================================= */

const STORAGE_KEY = "fotoku_state_v1";

const CATEGORIES = [
  { id: "all", label: "Semua", icon: "✨" },
  { id: "Wedding", label: "Wedding", icon: "💍" },
  { id: "Portrait", label: "Portrait", icon: "📸" },
  { id: "Wisuda", label: "Wisuda", icon: "🎓" },
  { id: "Produk", label: "Produk", icon: "🛍️" },
  { id: "Event", label: "Event", icon: "🎉" },
  { id: "Prewedding", label: "Prewedding", icon: "🌿" },
  { id: "Drone", label: "Drone", icon: "🚁" },
];

const ADDONS = [
  { id: "express", label: "Express Edit 24 Jam", price: 150000 },
  { id: "raw", label: "Semua File RAW Asli", price: 100000 },
  { id: "print", label: "Cetak Album 20 Halaman", price: 250000 },
  { id: "drone", label: "Bonus Footage Drone", price: 300000 },
];

const ORDER_STEPS = [
  "Mencari Konfirmasi",
  "Menuju Lokasi",
  "Sesi Pemotretan",
  "Proses Editing",
  "Selesai",
];

const RATING_LABELS = {
  1: "Sangat Kurang — maaf atas pengalamannya",
  2: "Kurang — masih perlu banyak perbaikan",
  3: "Cukup — sesuai ekspektasi standar",
  4: "Mantap! Sangat memuaskan",
  5: "Luar Biasa! Hasil foto juara 🌟",
};

const QUICK_REVIEW_TAGS = [
  "On Time",
  "Ramah & Seru",
  "Hasil Tajam",
  "Arahan Pose Bagus",
  "Edit Cepat",
  "Harga Worth It",
  "Kreatif",
];

const PROMO_CODES = {
  FOTOBARU: { type: "percent", value: 20, max: 200000, label: "Diskon 20% pengguna baru" },
  HEMAT25: { type: "flat", value: 25000, max: 25000, label: "Potongan langsung Rp25.000" },
};

const SEED_PHOTOGRAPHERS = [
  {
    id: "pg-1",
    name: "Raka Pratama",
    city: "Jakarta Selatan",
    distanceKm: 1.8,
    responseMin: 12,
    available: true,
    verified: true,
    completedSessions: 342,
    categories: ["Portrait", "Wisuda", "Prewedding"],
    gear: "Sony A7 IV • 35mm & 85mm f/1.4",
    bio: "Spesialis portrait natural & wisuda estetik dengan arahan pose santai sehingga cocok untuk yang jarang difoto.",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
    cover: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&w=600&q=80",
    ],
    packages: [
      { id: "express", name: "Express 1 Jam", desc: "20 foto edit HD • kirim 2 hari", price: 350000 },
      { id: "standard", name: "Standard 2 Jam", desc: "45 foto edit HD • 2 outfit", price: 620000 },
      { id: "fullday", name: "Full Session 5 Jam", desc: "100+ foto edit • free reel BTS", price: 1350000 },
    ],
    reviews: [
      { id: "r1", author: "Nadia Putri", rating: 5, date: "18 Des 2026", text: "Ramah banget dan arahan posenya bikin gak kaku! Hasil wisuda langsung jadi favorit keluarga.", tags: ["On Time", "Arahan Pose Bagus", "Hasil Tajam"] },
      { id: "r2", author: "Dimas Saputra", rating: 5, date: "10 Des 2026", text: "Tone warnanya bersih dan natural, pengiriman file juga lebih cepat dari jadwal.", tags: ["Edit Cepat", "Kreatif"] },
      { id: "r3", author: "Salsa Aulia", rating: 4, date: "2 Des 2026", text: "Sangat profesional dan sabar menghadapi cuaca gerimis. Recommended!", tags: ["Ramah & Seru"] },
    ],
  },
  {
    id: "pg-2",
    name: "Alya Kusuma",
    city: "Bandung",
    distanceKm: 2.4,
    responseMin: 15,
    available: true,
    verified: true,
    completedSessions: 278,
    categories: ["Wedding", "Prewedding", "Event"],
    gear: "Canon R5 • RF 28-70mm f/2",
    bio: "Mengabadikan cerita cinta & momen intim dengan gaya cinematic editorial yang hangat dan timeless.",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80",
    cover: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=900&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&w=600&q=80",
    ],
    packages: [
      { id: "express", name: "Intimate 2 Jam", desc: "40 foto edit • candid & portrait", price: 850000 },
      { id: "standard", name: "Akad / Prewed 4 Jam", desc: "90 foto edit • flashdisk kayu", price: 1650000 },
      { id: "fullday", name: "Full Wedding 8 Jam", desc: "250+ foto edit • 2 fotografer", price: 3400000 },
    ],
    reviews: [
      { id: "r4", author: "Fajar & Mega", rating: 5, date: "19 Des 2026", text: "Setiap momen akad terekam dengan rapi. Semua tamu bilang fotonya seperti majalah!", tags: ["Kreatif", "Hasil Tajam", "On Time"] },
      { id: "r5", author: "Rina Lestari", rating: 5, date: "5 Des 2026", text: "Sangat detail dan komunikatif dari awal konsultasi konsep.", tags: ["Ramah & Seru", "Harga Worth It"] },
    ],
  },
  {
    id: "pg-3",
    name: "Bagas Wijaya",
    city: "Jakarta Selatan",
    distanceKm: 3.1,
    responseMin: 18,
    available: true,
    verified: true,
    completedSessions: 415,
    categories: ["Produk", "Event", "Portrait"],
    gear: "Fujifilm GFX 50S II • Studio Lighting",
    bio: "Berpengalaman membantu 120+ brand UMKM & F&B meningkatkan penjualan lewat foto katalog tajam dan menggugah.",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80",
    cover: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80",
    ],
    packages: [
      { id: "express", name: "Katalog 10 Produk", desc: "20 foto edit bersih • background polos", price: 450000 },
      { id: "standard", name: "Lifestyle 20 Produk", desc: "50 foto styling & properti", price: 950000 },
      { id: "fullday", name: "Brand Campaign", desc: "Full day studio + art direction", price: 2100000 },
    ],
    reviews: [
      { id: "r6", author: "Kopi Senja ID", rating: 5, date: "17 Des 2026", text: "Foto menu baru kami langsung menaikkan orderan GoFood minggu pertama. Mantap!", tags: ["Hasil Tajam", "Harga Worth It", "Edit Cepat"] },
      { id: "r7", author: "Bima Hartono", rating: 4, date: "1 Des 2026", text: "Pencahayaannya rapi banget, hasil siap upload marketplace.", tags: ["On Time", "Kreatif"] },
    ],
  },
  {
    id: "pg-4",
    name: "Citra Maharani",
    city: "Yogyakarta",
    distanceKm: 1.2,
    responseMin: 10,
    available: true,
    verified: true,
    completedSessions: 196,
    categories: ["Wisuda", "Portrait", "Prewedding"],
    gear: "Sony A7C II • 50mm f/1.2 GM",
    bio: "Spesialis hunting foto estetik area Malioboro, UGM, & Prambanan dengan gaya pastel dan film look.",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80",
    cover: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=900&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=600&q=80",
    ],
    packages: [
      { id: "express", name: "Wisuda Solo 1 Jam", desc: "25 foto edit • area kampus", price: 275000 },
      { id: "standard", name: "Wisuda + Keluarga", desc: "55 foto edit • 2 jam fleksibel", price: 480000 },
      { id: "fullday", name: "Trip Jogja 5 Jam", desc: "120+ foto edit • 3 spot wisata", price: 1100000 },
    ],
    reviews: [
      { id: "r8", author: "Putri Ramadhani", rating: 5, date: "15 Des 2026", text: "Murah tapi kualitasnya nggak murahan! Seru banget diajak keliling kampus.", tags: ["Harga Worth It", "Ramah & Seru", "On Time"] },
      { id: "r9", author: "Kevin Nugraha", rating: 5, date: "8 Des 2026", text: "Rekomendasi spot fotonya cakep-cakep dan sepi.", tags: ["Kreatif", "Arahan Pose Bagus"] },
    ],
  },
  {
    id: "pg-5",
    name: "Dewa Mahendra",
    city: "Bali",
    distanceKm: 4.6,
    responseMin: 22,
    available: false,
    verified: true,
    completedSessions: 229,
    categories: ["Drone", "Prewedding", "Event"],
    gear: "DJI Mavic 3 Pro • Sony FX3",
    bio: "Fotografer aerial & travel di Bali untuk dokumentasi vila, pantai, sunset prewedding, dan event outdoor.",
    avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=200&q=80",
    cover: "https://images.unsplash.com/photo-1506929562872-bb421503ef21?auto=format&fit=crop&w=900&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1506929562872-bb421503ef21?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80",
    ],
    packages: [
      { id: "express", name: "Drone Quick 1 Jam", desc: "15 foto aerial + 2 klip 4K", price: 650000 },
      { id: "standard", name: "Sunset Session 3 Jam", desc: "50 foto aerial + ground portrait", price: 1450000 },
      { id: "fullday", name: "Villa & Resort Pack", desc: "Full day aerial + color grading", price: 2900000 },
    ],
    reviews: [
      { id: "r10", author: "Lia Tan", rating: 5, date: "14 Des 2026", text: "Shot drone di tebing Uluwatu bikin merinding bagusnya!", tags: ["Kreatif", "Hasil Tajam"] },
      { id: "r11", author: "Andi Wibowo", rating: 4, date: "4 Des 2026", text: "Agak ramai jadwalnya tapi hasil akhirnya sangat memuaskan.", tags: ["Hasil Tajam"] },
    ],
  },
  {
    id: "pg-6",
    name: "Hendra Gunawan",
    city: "Surabaya",
    distanceKm: 2.9,
    responseMin: 16,
    available: true,
    verified: true,
    completedSessions: 164,
    categories: ["Event", "Wedding", "Produk"],
    gear: "Nikon Z6 II • Dual Flash Setup",
    bio: "Dokumentasi seminar, konser, gathering kantor, hingga lamaran dengan respons cepat dan file rapi.",
    avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=200&q=80",
    cover: "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=900&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=600&q=80",
    ],
    packages: [
      { id: "express", name: "Event Ringkas 2 Jam", desc: "60 foto edit • highlight cepat", price: 550000 },
      { id: "standard", name: "Corporate 4 Jam", desc: "130 foto edit • galeri cloud", price: 1050000 },
      { id: "fullday", name: "Full Event 8 Jam", desc: "280+ foto • sama-day preview", price: 1950000 },
    ],
    reviews: [
      { id: "r12", author: "PT Maju Bersama", rating: 5, date: "16 Des 2026", text: "Datang lebih awal, sigap di panggung, preview 15 foto dikirim malam itu juga.", tags: ["On Time", "Edit Cepat", "Harga Worth It"] },
      { id: "r13", author: "Tika Wijaya", rating: 4, date: "29 Nov 2026", text: "Rapi dan terorganisir. Pasti booking lagi untuk event kantor berikutnya.", tags: ["On Time", "Ramah & Seru"] },
    ],
  },
];

/* ==================== STATE ==================== */
function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        photographers: parsed.photographers || SEED_PHOTOGRAPHERS,
        favorites: parsed.favorites || [],
        orders: parsed.orders || createDemoOrder(),
      };
    }
  } catch (e) {
    console.warn("Failed to parse saved state:", e);
  }
  return {
    photographers: SEED_PHOTOGRAPHERS,
    favorites: ["pg-1"],
    orders: createDemoOrder(),
  };
}

function createDemoOrder() {
  return [
    {
      id: "FK-202612-884",
      photographerId: "pg-4",
      packageId: "express",
      packageName: "Wisuda Solo 1 Jam",
      date: "2026-12-22",
      time: "09:00",
      address: "Balairung UGM, Yogyakarta",
      notes: "Bawa konsep natural pastel ya kak.",
      paymentMethod: "GoPay",
      addons: [],
      discount: 0,
      promoCode: "",
      total: 275000,
      statusStep: 4, // 4 = Selesai (siap diberi rating & review!)
      reviewed: false,
      review: null,
      createdAt: "22 Des 2026",
    },
  ];
}

const state = loadState();
let currentView = "home";
let selectedCategory = "all";
let selectedFilter = "all";
let selectedCity = "Semua Kota";
let selectedSort = "recommended";
let searchQuery = "";
let orderFilter = "active";

// Modal temporary states
let activeDetailPgId = null;
let selectedPackageId = null;
let activeBookingPgId = null;
let appliedPromo = null;
let activeReviewOrderId = null;
let reviewStars = 5;
let reviewTags = new Set(["Hasil Tajam", "On Time"]);
let reviewTip = 0;

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

/* ==================== HELPERS ==================== */
function rupiah(num) {
  return "Rp" + Number(num || 0).toLocaleString("id-ID");
}

function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function getAvgRating(pg) {
  if (!pg.reviews.length) return 0;
  const sum = pg.reviews.reduce((acc, r) => acc + r.rating, 0);
  return sum / pg.reviews.length;
}

function getStartingPrice(pg) {
  return Math.min(...pg.packages.map((p) => p.price));
}

function getPhotographer(id) {
  return state.photographers.find((p) => p.id === id);
}

function showToast(message) {
  const container = document.getElementById("toastContainer");
  const el = document.createElement("div");
  el.className = "toast";
  el.textContent = message;
  container.appendChild(el);
  setTimeout(() => el.remove(), 2900);
}

function updateBadges() {
  const pendingCount = state.orders.filter((o) => o.statusStep < 4 || !o.reviewed).length;
  const favCount = state.favorites.length;

  ["ordersBadge", "ordersBadgeMobile"].forEach((id) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.textContent = pendingCount;
    el.classList.toggle("hidden", pendingCount === 0);
  });

  const favBadge = document.getElementById("favBadge");
  if (favBadge) {
    favBadge.textContent = favCount;
    favBadge.classList.toggle("hidden", favCount === 0);
  }
}

/* ==================== RENDER: CATEGORIES ==================== */
function renderCategories() {
  const row = document.getElementById("categoryRow");
  row.innerHTML = CATEGORIES.map(
    (cat) => `
      <button class="cat-card ${selectedCategory === cat.id ? "active" : ""}" data-cat="${cat.id}" type="button" role="tab" aria-selected="${selectedCategory === cat.id}">
        <span class="cat-icon">${cat.icon}</span>
        <span class="cat-label">${cat.label}</span>
      </button>
    `
  ).join("");

  row.querySelectorAll(".cat-card").forEach((btn) => {
    btn.addEventListener("click", () => {
      selectedCategory = btn.dataset.cat;
      renderCategories();
      renderPhotographers();
    });
  });
}

/* ==================== RENDER: PHOTOGRAPHERS ==================== */
function getFilteredPhotographers(list) {
  let result = [...list];

  if (selectedCity !== "Semua Kota") {
    result = result.filter((pg) => pg.city === selectedCity);
  }

  if (selectedCategory !== "all") {
    result = result.filter((pg) => pg.categories.includes(selectedCategory));
  }

  if (selectedFilter === "available") {
    result = result.filter((pg) => pg.available);
  } else if (selectedFilter === "top-rated") {
    result = result.filter((pg) => getAvgRating(pg) >= 4.8);
  }

  if (searchQuery.trim()) {
    const q = searchQuery.trim().toLowerCase();
    result = result.filter(
      (pg) =>
        pg.name.toLowerCase().includes(q) ||
        pg.city.toLowerCase().includes(q) ||
        pg.bio.toLowerCase().includes(q) ||
        pg.categories.some((c) => c.toLowerCase().includes(q))
    );
  }

  switch (selectedSort) {
    case "rating":
      result.sort((a, b) => getAvgRating(b) - getAvgRating(a));
      break;
    case "distance":
      result.sort((a, b) => a.distanceKm - b.distanceKm);
      break;
    case "price-asc":
      result.sort((a, b) => getStartingPrice(a) - getStartingPrice(b));
      break;
    case "price-desc":
      result.sort((a, b) => getStartingPrice(b) - getStartingPrice(a));
      break;
    default:
      result.sort((a, b) => (b.available ? 1 : 0) - (a.available ? 1 : 0) || getAvgRating(b) - getAvgRating(a));
  }

  return result;
}

function photographerCardHTML(pg) {
  const avg = getAvgRating(pg).toFixed(1);
  const startPrice = getStartingPrice(pg);
  const isFav = state.favorites.includes(pg.id);

  return `
    <article class="card" data-pg-id="${pg.id}">
      <div class="card-cover">
        <img src="${pg.cover}" alt="Portofolio ${escapeHtml(pg.name)}" loading="lazy" />
        <span class="badge-status ${pg.available ? "" : "busy"}">
          <span class="dot"></span>
          ${pg.available ? "Tersedia Sekarang" : "Jadwal Penuh"}
        </span>
        <button class="fav-btn ${isFav ? "active" : ""}" data-fav-id="${pg.id}" type="button" aria-label="Simpan ke favorit">
          <svg class="icon-sm" viewBox="0 0 24 24" fill="${isFav ? "currentColor" : "none"}" stroke="currentColor" stroke-width="2">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
          </svg>
        </button>
        <span class="distance-pill">📍 ${pg.distanceKm.toFixed(1)} km • ~${pg.responseMin} mnt</span>
      </div>

      <div class="card-body">
        <div class="card-profile">
          <img class="avatar" src="${pg.avatar}" alt="${escapeHtml(pg.name)}" loading="lazy" />
          <div>
            <div class="card-name-row">
              <h3 class="card-name">${escapeHtml(pg.name)}</h3>
              ${pg.verified ? `<span class="verified-badge" title="Fotografer Terverifikasi">✔</span>` : ""}
            </div>
            <div class="card-city">${escapeHtml(pg.city)}</div>
          </div>
        </div>

        <div class="rating-strip">
          <span class="star-pill">★ ${avg}</span>
          <span class="rating-meta">(${pg.reviews.length} ulasan) • ${pg.completedSessions}+ sesi</span>
        </div>

        <div class="tag-list">
          ${pg.categories.map((c) => `<span class="tag">${escapeHtml(c)}</span>`).join("")}
        </div>

        <div class="card-footer">
          <div>
            <div class="price-label">Mulai dari</div>
            <div class="price-value">${rupiah(startPrice)} <small>/ sesi</small></div>
          </div>
          <button class="btn btn-primary btn-card" data-book-id="${pg.id}" type="button">Pesan</button>
        </div>
      </div>
    </article>
  `;
}

function bindCardEvents(container) {
  container.querySelectorAll(".card").forEach((card) => {
    card.addEventListener("click", (e) => {
      if (e.target.closest("[data-fav-id]") || e.target.closest("[data-book-id]")) return;
      openDetailModal(card.dataset.pgId);
    });
  });

  container.querySelectorAll("[data-fav-id]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      toggleFavorite(btn.dataset.favId);
    });
  });

  container.querySelectorAll("[data-book-id]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const pg = getPhotographer(btn.dataset.bookId);
      openBookingModal(pg.id, pg.packages[0].id);
    });
  });
}

function renderPhotographers() {
  const grid = document.getElementById("photographerGrid");
  const meta = document.getElementById("resultMeta");
  const items = getFilteredPhotographers(state.photographers);

  meta.textContent = `Menampilkan ${items.length} fotografer${selectedCity !== "Semua Kota" ? ` di ${selectedCity}` : ""}${selectedCategory !== "all" ? ` • Kategori ${selectedCategory}` : ""}`;

  if (!items.length) {
    grid.innerHTML = `
      <div class="empty-state">
        <div class="empty-emoji">🔍</div>
        <h3>Fotografer tidak ditemukan</h3>
        <p>Coba ubah filter kota, kategori, atau kata kunci pencarian kamu.</p>
        <button class="btn btn-primary" id="resetFilterBtn" type="button">Reset Filter</button>
      </div>
    `;
    document.getElementById("resetFilterBtn").addEventListener("click", () => {
      selectedCategory = "all";
      selectedFilter = "all";
      selectedCity = "Semua Kota";
      searchQuery = "";
      document.getElementById("searchInput").value = "";
      document.getElementById("locationSelect").value = "Semua Kota";
      document.querySelectorAll(".toolbar .chip").forEach((c) => c.classList.toggle("active", c.dataset.filter === "all"));
      renderCategories();
      renderPhotographers();
    });
    return;
  }

  grid.innerHTML = items.map(photographerCardHTML).join("");
  bindCardEvents(grid);
}

function renderFavorites() {
  const grid = document.getElementById("favoritesGrid");
  const favs = state.photographers.filter((p) => state.favorites.includes(p.id));

  if (!favs.length) {
    grid.innerHTML = `
      <div class="empty-state">
        <div class="empty-emoji">💚</div>
        <h3>Belum ada fotografer favorit</h3>
        <p>Tekan ikon hati pada kartu fotografer untuk menyimpannya di sini.</p>
        <button class="btn btn-primary" type="button" onclick="switchView('home')">Cari Fotografer</button>
      </div>
    `;
    return;
  }

  grid.innerHTML = favs.map(photographerCardHTML).join("");
  bindCardEvents(grid);
}

function toggleFavorite(pgId) {
  const idx = state.favorites.indexOf(pgId);
  const pg = getPhotographer(pgId);
  if (idx >= 0) {
    state.favorites.splice(idx, 1);
    showToast(`${pg.name} dihapus dari favorit`);
  } else {
    state.favorites.push(pgId);
    showToast(`${pg.name} disimpan ke favorit ❤️`);
  }
  saveState();
  updateBadges();
  renderPhotographers();
  renderFavorites();
}

/* ==================== RENDER: ORDERS ==================== */
function renderOrders() {
  const container = document.getElementById("ordersList");
  let list = [...state.orders].reverse();

  if (orderFilter === "active") {
    list = list.filter((o) => o.statusStep < 4);
  } else if (orderFilter === "completed") {
    list = list.filter((o) => o.statusStep === 4);
  }

  if (!list.length) {
    container.innerHTML = `
      <div class="empty-state">
        <div class="empty-emoji">📋</div>
        <h3>Belum ada pesanan ${orderFilter === "active" ? "berlangsung" : orderFilter === "completed" ? "selesai" : ""}</h3>
        <p>Pesan fotografer favoritmu sekarang dan pantau progresnya di sini.</p>
        <button class="btn btn-primary" type="button" onclick="switchView('home')">Booking Fotografer</button>
      </div>
    `;
    return;
  }

  container.innerHTML = list
    .map((order) => {
      const pg = getPhotographer(order.photographerId);
      const isDone = order.statusStep === 4;
      const stepsHtml = ORDER_STEPS.map((label, idx) => {
        let cls = "";
        if (idx < order.statusStep || isDone) cls = "done";
        else if (idx === order.statusStep) cls = "current";
        return `
          <div class="track-step ${cls}">
            <div class="track-dot">${idx < order.statusStep || isDone ? "✓" : idx + 1}</div>
            <div class="track-label">${label}</div>
          </div>
        `;
      }).join("");

      return `
        <article class="order-card">
          <div class="order-top">
            <div>
              <div class="order-id">${order.id} • Dipesan ${order.createdAt}</div>
              <div class="order-pg">
                <img class="avatar" src="${pg.avatar}" alt="${escapeHtml(pg.name)}" />
                <div>
                  <h3>${escapeHtml(pg.name)}</h3>
                  <p>${escapeHtml(order.packageName)} • ${escapeHtml(pg.city)}</p>
                </div>
              </div>
            </div>
            <span class="status-pill ${isDone ? "done" : ""}">${ORDER_STEPS[order.statusStep]}</span>
          </div>

          <div class="tracker">${stepsHtml}</div>

          <div class="order-meta">
            <div><span>Jadwal Sesi</span><strong>${escapeHtml(order.date)} • ${escapeHtml(order.time)}</strong></div>
            <div><span>Lokasi</span><strong>${escapeHtml(order.address)}</strong></div>
            <div><span>Pembayaran</span><strong>${escapeHtml(order.paymentMethod)}</strong></div>
            <div><span>Total Biaya</span><strong>${rupiah(order.total)}</strong></div>
          </div>

          <div class="order-actions">
            ${
              !isDone
                ? `
                  <span style="font-size:0.8rem;color:var(--text-muted)">💡 Mode simulasi: klik untuk memajukan status seperti pelacakan live.</span>
                  <button class="btn btn-primary" data-advance-order="${order.id}" type="button">
                    Simulasikan: ${ORDER_STEPS[order.statusStep + 1]} →
                  </button>
                `
                : !order.reviewed
                ? `
                  <span style="font-size:0.84rem;font-weight:600;color:var(--primary-dark)">✨ Sesi selesai! Yuk beri rating & ulasan untuk ${escapeHtml(pg.name)}.</span>
                  <button class="btn btn-primary" data-rate-order="${order.id}" type="button">★ Beri Rating & Ulasan</button>
                `
                : `
                  <div class="order-review-summary">
                    <strong>Ulasan kamu:</strong> ${"★".repeat(order.review.rating)}${"☆".repeat(5 - order.review.rating)}
                    — "${escapeHtml(order.review.text || "Pelayanan sangat memuaskan!")}"
                    ${order.review.tip ? ` • Tip: <strong>${rupiah(order.review.tip)}</strong>` : ""}
                  </div>
                `
            }
          </div>
        </article>
      `;
    })
    .join("");

  container.querySelectorAll("[data-advance-order]").forEach((btn) => {
    btn.addEventListener("click", () => advanceOrderStatus(btn.dataset.advanceOrder));
  });

  container.querySelectorAll("[data-rate-order]").forEach((btn) => {
    btn.addEventListener("click", () => openReviewModal(btn.dataset.rateOrder));
  });
}

function advanceOrderStatus(orderId) {
  const order = state.orders.find((o) => o.id === orderId);
  if (!order || order.statusStep >= 4) return;
  order.statusStep += 1;
  saveState();
  updateBadges();
  renderOrders();

  if (order.statusStep === 4) {
    showToast("Sesi pemotretan selesai! Silakan beri rating & ulasan 🌟");
    orderFilter = "completed";
    document.querySelectorAll(".orders-tabs .chip").forEach((c) => c.classList.toggle("active", c.dataset.orderFilter === "completed"));
    renderOrders();
    setTimeout(() => openReviewModal(order.id), 350);
  } else {
    showToast(`Status diperbarui: ${ORDER_STEPS[order.statusStep]}`);
  }
}

/* ==================== MODAL: DETAIL PHOTOGRAPHER ==================== */
function openDetailModal(pgId) {
  const pg = getPhotographer(pgId);
  if (!pg) return;
  activeDetailPgId = pgId;
  selectedPackageId = pg.packages[0].id;

  const avg = getAvgRating(pg).toFixed(1);
  const totalReviews = pg.reviews.length;

  const barsHtml = [5, 4, 3, 2, 1]
    .map((star) => {
      const count = pg.reviews.filter((r) => r.rating === star).length;
      const pct = totalReviews ? Math.round((count / totalReviews) * 100) : 0;
      return `
        <div class="bar-row">
          <span>${star}★</span>
          <div class="bar-track"><div class="bar-fill" style="width:${pct}%"></div></div>
          <span>${count}</span>
        </div>
      `;
    })
    .join("");

  const reviewsHtml = pg.reviews
    .map(
      (r) => `
      <div class="review-item">
        <div class="review-head">
          <span class="review-author">${escapeHtml(r.author)}</span>
          <span class="review-date">${escapeHtml(r.date)}</span>
        </div>
        <div class="review-stars">${"★".repeat(r.rating)}${"☆".repeat(5 - r.rating)}</div>
        <p class="review-text">${escapeHtml(r.text)}</p>
        ${r.tags && r.tags.length ? `<div class="review-tags">${r.tags.map((t) => `<span class="review-tag">${escapeHtml(t)}</span>`).join("")}</div>` : ""}
      </div>
    `
    )
    .join("");

  const body = document.getElementById("detailModalBody");
  body.innerHTML = `
    <div class="detail-hero">
      <img class="detail-gallery-main" src="${pg.gallery[0]}" alt="Portofolio utama ${escapeHtml(pg.name)}" />
      <div class="detail-gallery-side">
        <img src="${pg.gallery[1]}" alt="Portofolio 2 ${escapeHtml(pg.name)}" />
        <img src="${pg.gallery[2]}" alt="Portofolio 3 ${escapeHtml(pg.name)}" />
      </div>
    </div>

    <div class="detail-header">
      <div class="detail-person">
        <img class="avatar" src="${pg.avatar}" alt="${escapeHtml(pg.name)}" />
        <div>
          <h2 id="detailTitle">${escapeHtml(pg.name)} ${pg.verified ? `<span class="verified-badge">✔</span>` : ""}</h2>
          <div class="card-city">${escapeHtml(pg.city)} • 📍 ${pg.distanceKm.toFixed(1)} km • Respon ~${pg.responseMin} menit</div>
        </div>
      </div>
      <span class="badge-status ${pg.available ? "" : "busy"}" style="position:static">
        <span class="dot"></span>${pg.available ? "Tersedia Sekarang" : "Jadwal Penuh"}
      </span>
    </div>

    <p class="detail-bio">${escapeHtml(pg.bio)}</p>

    <div class="info-pills">
      <span class="info-pill">📷 ${escapeHtml(pg.gear)}</span>
      <span class="info-pill">✅ ${pg.completedSessions}+ sesi selesai</span>
      ${pg.categories.map((c) => `<span class="info-pill">${escapeHtml(c)}</span>`).join("")}
    </div>

    <div class="detail-section-title">Pilih Paket Foto</div>
    <div class="package-grid" id="detailPackageGrid">
      ${pg.packages
        .map(
          (pkg, idx) => `
          <button class="package-card ${idx === 0 ? "selected" : ""}" data-pkg-id="${pkg.id}" type="button">
            <span class="package-name">${escapeHtml(pkg.name)}</span>
            <span class="package-desc">${escapeHtml(pkg.desc)}</span>
            <span class="package-price">${rupiah(pkg.price)}</span>
          </button>
        `
        )
        .join("")}
    </div>

    <div class="detail-sticky-cta">
      <div>
        <div class="price-label">Paket terpilih</div>
        <div class="price-value" id="detailSelectedPrice">${rupiah(pg.packages[0].price)}</div>
      </div>
      <button class="btn btn-primary" id="detailBookBtn" type="button">Lanjut Booking →</button>
    </div>

    <div class="detail-section-title">Rating & Ulasan Pelanggan</div>
    <div class="rating-box">
      <div class="rating-big">
        <div class="rating-big-num">${avg}</div>
        <div class="rating-big-stars">★★★★★</div>
        <div class="rating-big-count">Dari ${totalReviews} ulasan asli</div>
      </div>
      <div class="rating-bars">${barsHtml}</div>
    </div>

    <div class="reviews-list">${reviewsHtml}</div>
  `;

  body.querySelectorAll(".package-card").forEach((card) => {
    card.addEventListener("click", () => {
      selectedPackageId = card.dataset.pkgId;
      body.querySelectorAll(".package-card").forEach((c) => c.classList.remove("selected"));
      card.classList.add("selected");
      const pkg = pg.packages.find((p) => p.id === selectedPackageId);
      document.getElementById("detailSelectedPrice").textContent = rupiah(pkg.price);
    });
  });

  document.getElementById("detailBookBtn").addEventListener("click", () => {
    closeModal("detailModal");
    openBookingModal(pg.id, selectedPackageId);
  });

  openModal("detailModal");
}

/* ==================== MODAL: BOOKING CHECKOUT ==================== */
function openBookingModal(pgId, pkgId) {
  const pg = getPhotographer(pgId);
  if (!pg) return;
  activeBookingPgId = pgId;
  appliedPromo = null;

  const tomorrow = new Date(Date.now() + 86400000).toISOString().split("T")[0];
  const pkgOptions = pg.packages
    .map((p) => `<option value="${p.id}" ${p.id === pkgId ? "selected" : ""}>${escapeHtml(p.name)} — ${rupiah(p.price)}</option>`)
    .join("");

  const body = document.getElementById("bookingModalBody");
  body.innerHTML = `
    <h2 class="form-title" id="bookingTitle">Booking Fotografer</h2>
    <p class="form-subtitle">Isi detail pemotretan kamu. Pembayaran & konfirmasi instan.</p>

    <div class="summary-strip">
      <img class="avatar" src="${pg.avatar}" alt="${escapeHtml(pg.name)}" />
      <div>
        <strong>${escapeHtml(pg.name)}</strong>
        <div class="card-city">★ ${getAvgRating(pg).toFixed(1)} • ${escapeHtml(pg.city)} • Respon ~${pg.responseMin} mnt</div>
      </div>
    </div>

    <form id="bookingForm">
      <div class="form-group">
        <label for="bkPackage">Paket Foto</label>
        <select class="form-control" id="bkPackage">${pkgOptions}</select>
      </div>

      <div class="form-row">
        <div class="form-group">
          <label for="bkDate">Tanggal Sesi</label>
          <input class="form-control" type="date" id="bkDate" value="${tomorrow}" required />
        </div>
        <div class="form-group">
          <label for="bkTime">Jam Mulai</label>
          <input class="form-control" type="time" id="bkTime" value="09:00" required />
        </div>
      </div>

      <div class="form-group">
        <label for="bkAddress">Lokasi Pemotretan</label>
        <input class="form-control" type="text" id="bkAddress" placeholder="Contoh: Taman Menteng, Jakarta Selatan" required />
      </div>

      <div class="form-group">
        <label for="bkNotes">Catatan Konsep (Opsional)</label>
        <textarea class="form-control" id="bkNotes" rows="2" placeholder="Contoh: Fokus foto candid, tone hangat, bawa 2 outfit..."></textarea>
      </div>

      <div class="form-group">
        <label>Layanan Tambahan (Add-on)</label>
        <div class="addon-list">
          ${ADDONS.map(
            (a) => `
            <label class="addon-item">
              <span class="addon-left">
                <input type="checkbox" class="bk-addon" value="${a.id}" />
                <span>${escapeHtml(a.label)}</span>
              </span>
              <strong>+${rupiah(a.price)}</strong>
            </label>
          `
          ).join("")}
        </div>
      </div>

      <div class="form-group">
        <label for="bkPromo">Kode Promo</label>
        <div class="promo-input-row">
          <input class="form-control" type="text" id="bkPromo" placeholder="Coba FOTOBARU atau HEMAT25" style="text-transform:uppercase" />
          <button class="btn btn-soft" type="button" id="applyPromoBtn">Pakai</button>
        </div>
        <div id="promoMsg" style="font-size:0.78rem;margin-top:5px;color:var(--primary-dark);font-weight:600"></div>
      </div>

      <div class="form-group">
        <label for="bkPayment">Metode Pembayaran</label>
        <select class="form-control" id="bkPayment">
          <option value="GoPay">GoPay / Saldo Dompet</option>
          <option value="QRIS">QRIS Instan</option>
          <option value="Transfer Bank">Transfer Bank (BCA / Mandiri)</option>
          <option value="Tunai di Lokasi">Tunai di Lokasi</option>
        </select>
      </div>

      <div class="price-breakdown" id="bkBreakdown"></div>

      <button class="btn btn-primary btn-block" type="submit">Konfirmasi & Pesan Sekarang</button>
    </form>
  `;

  const recalc = () => {
    const pkg = pg.packages.find((p) => p.id === document.getElementById("bkPackage").value);
    const addonTotal = [...body.querySelectorAll(".bk-addon:checked")].reduce((sum, el) => {
      const addon = ADDONS.find((a) => a.id === el.value);
      return sum + (addon ? addon.price : 0);
    }, 0);
    const subtotal = pkg.price + addonTotal;
    let discount = 0;
    if (appliedPromo) {
      const rule = PROMO_CODES[appliedPromo];
      discount = rule.type === "percent" ? Math.min(Math.round((subtotal * rule.value) / 100), rule.max) : rule.value;
    }
    const total = Math.max(0, subtotal - discount);

    document.getElementById("bkBreakdown").innerHTML = `
      <div class="breakdown-row"><span>${escapeHtml(pkg.name)}</span><span>${rupiah(pkg.price)}</span></div>
      ${addonTotal > 0 ? `<div class="breakdown-row"><span>Add-on tambahan</span><span>${rupiah(addonTotal)}</span></div>` : ""}
      ${discount > 0 ? `<div class="breakdown-row discount"><span>Promo (${appliedPromo})</span><span>-${rupiah(discount)}</span></div>` : ""}
      <div class="breakdown-row total"><span>Total Bayar</span><span>${rupiah(total)}</span></div>
    `;
    return { pkg, addonTotal, discount, total };
  };

  document.getElementById("bkPackage").addEventListener("change", recalc);
  body.querySelectorAll(".bk-addon").forEach((el) => el.addEventListener("change", recalc));

  document.getElementById("applyPromoBtn").addEventListener("click", () => {
    const code = document.getElementById("bkPromo").value.trim().toUpperCase();
    const msg = document.getElementById("promoMsg");
    if (PROMO_CODES[code]) {
      appliedPromo = code;
      msg.style.color = "var(--primary-dark)";
      msg.textContent = `✓ Promo berhasil dipakai: ${PROMO_CODES[code].label}`;
      showToast(`Promo ${code} diterapkan! 🎉`);
    } else {
      appliedPromo = null;
      msg.style.color = "var(--danger)";
      msg.textContent = "Kode promo tidak ditemukan. Coba FOTOBARU atau HEMAT25.";
    }
    recalc();
  });

  document.getElementById("bookingForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const { pkg, discount, total } = recalc();
    const addons = [...body.querySelectorAll(".bk-addon:checked")].map((el) => el.value);
    const orderId = "FK-202612-" + Math.floor(100 + Math.random() * 900);

    state.orders.push({
      id: orderId,
      photographerId: pg.id,
      packageId: pkg.id,
      packageName: pkg.name,
      date: document.getElementById("bkDate").value,
      time: document.getElementById("bkTime").value,
      address: document.getElementById("bkAddress").value.trim(),
      notes: document.getElementById("bkNotes").value.trim(),
      paymentMethod: document.getElementById("bkPayment").value,
      addons,
      discount,
      promoCode: appliedPromo || "",
      total,
      statusStep: 0,
      reviewed: false,
      review: null,
      createdAt: "Hari ini",
    });

    pg.completedSessions += 1;
    saveState();
    updateBadges();
    closeModal("bookingModal");
    showToast(`Pesanan ${orderId} berhasil dibuat! 🎉`);
    orderFilter = "active";
    document.querySelectorAll(".orders-tabs .chip").forEach((c) => c.classList.toggle("active", c.dataset.orderFilter === "active"));
    switchView("orders");
  });

  recalc();
  openModal("bookingModal");
}

/* ==================== MODAL: RATING & REVIEW (GOJEK STYLE) ==================== */
function openReviewModal(orderId) {
  const order = state.orders.find((o) => o.id === orderId);
  if (!order) return;
  const pg = getPhotographer(order.photographerId);

  activeReviewOrderId = orderId;
  reviewStars = 5;
  reviewTags = new Set(["Hasil Tajam", "On Time"]);
  reviewTip = 0;

  const body = document.getElementById("reviewModalBody");
  body.innerHTML = `
    <div class="review-center">
      <h2 class="form-title" id="reviewTitle">Gimana sesi foto kamu?</h2>
      <p class="form-subtitle">Beri rating untuk membantu pelanggan lain memilih fotografer terbaik.</p>
      <img class="avatar" src="${pg.avatar}" alt="${escapeHtml(pg.name)}" />
      <div style="font-weight:800;font-size:1.05rem">${escapeHtml(pg.name)}</div>
      <div class="card-city">${escapeHtml(order.packageName)} • ${order.id}</div>

      <div class="star-picker" id="starPicker">
        ${[1, 2, 3, 4, 5].map((s) => `<button class="star-btn ${s <= reviewStars ? "active" : ""}" data-star="${s}" type="button" aria-label="${s} bintang">★</button>`).join("")}
      </div>
      <div class="rating-sentiment" id="ratingSentiment">${RATING_LABELS[reviewStars]}</div>
    </div>

    <div class="form-group">
      <label style="text-align:center">Apa yang paling kamu suka?</label>
      <div class="tag-picker" id="reviewTagPicker">
        ${QUICK_REVIEW_TAGS.map(
          (tag) => `<button class="pick-chip ${reviewTags.has(tag) ? "active" : ""}" data-tag="${tag}" type="button">${tag}</button>`
        ).join("")}
      </div>
    </div>

    <div class="form-group">
      <label for="reviewText">Ceritakan pengalamanmu (opsional)</label>
      <textarea class="form-control" id="reviewText" rows="3" placeholder="Tulis ulasan jujurmu tentang hasil foto, keramahan, dan ketepatan waktu..."></textarea>
    </div>

    <div class="form-group">
      <label style="text-align:center">Kasih tip apresiasi untuk fotografer?</label>
      <div class="tip-picker" id="tipPicker">
        ${[0, 10000, 25000, 50000]
          .map(
            (amt) => `<button class="pick-chip ${amt === 0 ? "active" : ""}" data-tip="${amt}" type="button">${amt === 0 ? "Tidak dulu" : rupiah(amt)}</button>`
          )
          .join("")}
      </div>
    </div>

    <button class="btn btn-primary btn-block" id="submitReviewBtn" type="button">Kirim Rating & Ulasan</button>
  `;

  body.querySelectorAll(".star-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      reviewStars = Number(btn.dataset.star);
      body.querySelectorAll(".star-btn").forEach((b) => b.classList.toggle("active", Number(b.dataset.star) <= reviewStars));
      document.getElementById("ratingSentiment").textContent = RATING_LABELS[reviewStars];
    });
  });

  body.querySelectorAll("#reviewTagPicker .pick-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      const tag = chip.dataset.tag;
      if (reviewTags.has(tag)) reviewTags.delete(tag);
      else reviewTags.add(tag);
      chip.classList.toggle("active");
    });
  });

  body.querySelectorAll("#tipPicker .pick-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      reviewTip = Number(chip.dataset.tip);
      body.querySelectorAll("#tipPicker .pick-chip").forEach((c) => c.classList.remove("active"));
      chip.classList.add("active");
    });
  });

  document.getElementById("submitReviewBtn").addEventListener("click", () => {
    const text = document.getElementById("reviewText").value.trim() || "Pelayanan memuaskan dan hasil foto keren!";
    const tags = [...reviewTags];

    order.reviewed = true;
    order.review = { rating: reviewStars, text, tags, tip: reviewTip };

    // Update live photographer reviews
    pg.reviews.unshift({
      id: "rev-" + Date.now(),
      author: "Kamu (Pelanggan Terverifikasi)",
      rating: reviewStars,
      date: "Baru saja",
      text,
      tags,
    });

    saveState();
    updateBadges();
    closeModal("reviewModal");
    renderPhotographers();
    renderOrders();
    showToast(`Terima kasih! Ulasan kamu untuk ${pg.name} sudah terbit ⭐`);
  });

  openModal("reviewModal");
}

/* ==================== MODAL UTILS ==================== */
function openModal(id) {
  document.getElementById(id).classList.remove("hidden");
  document.body.style.overflow = "hidden";
}

function closeModal(id) {
  document.getElementById(id).classList.add("hidden");
  document.body.style.overflow = "";
}

/* ==================== NAVIGATION ==================== */
function switchView(viewName) {
  currentView = viewName;
  document.querySelectorAll(".view").forEach((v) => v.classList.toggle("active", v.id === `view-${viewName}`));
  document.querySelectorAll("[data-view]").forEach((btn) => btn.classList.toggle("active", btn.dataset.view === viewName));

  if (viewName === "orders") renderOrders();
  if (viewName === "favorites") renderFavorites();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

/* ==================== EVENT LISTENERS ==================== */
document.addEventListener("DOMContentLoaded", () => {
  // Nav switching
  document.querySelectorAll("[data-view]").forEach((btn) => {
    btn.addEventListener("click", () => switchView(btn.dataset.view));
  });

  document.getElementById("brandHomeBtn").addEventListener("click", () => switchView("home"));

  document.getElementById("heroExploreBtn").addEventListener("click", () => {
    document.getElementById("catalogAnchor").scrollIntoView({ behavior: "smooth" });
  });

  document.getElementById("copyPromoBtn").addEventListener("click", () => {
    if (navigator.clipboard) navigator.clipboard.writeText("FOTOBARU").catch(() => {});
    showToast("Kode promo FOTOBARU disalin! Gunakan saat booking.");
  });

  // Filters
  document.getElementById("locationSelect").addEventListener("change", (e) => {
    selectedCity = e.target.value;
    renderPhotographers();
  });

  document.getElementById("searchInput").addEventListener("input", (e) => {
    searchQuery = e.target.value;
    if (currentView !== "home") switchView("home");
    renderPhotographers();
  });

  document.getElementById("sortSelect").addEventListener("change", (e) => {
    selectedSort = e.target.value;
    renderPhotographers();
  });

  document.querySelectorAll(".toolbar .chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      selectedFilter = chip.dataset.filter;
      document.querySelectorAll(".toolbar .chip").forEach((c) => c.classList.remove("active"));
      chip.classList.add("active");
      renderPhotographers();
    });
  });

  document.querySelectorAll(".orders-tabs .chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      orderFilter = chip.dataset.orderFilter;
      document.querySelectorAll(".orders-tabs .chip").forEach((c) => c.classList.remove("active"));
      chip.classList.add("active");
      renderOrders();
    });
  });

  // Modal close handlers
  document.querySelectorAll("[data-close]").forEach((btn) => {
    btn.addEventListener("click", () => closeModal(btn.dataset.close));
  });

  document.querySelectorAll(".modal-backdrop").forEach((backdrop) => {
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) closeModal(backdrop.id);
    });
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      ["detailModal", "bookingModal", "reviewModal"].forEach((id) => {
        if (!document.getElementById(id).classList.contains("hidden")) closeModal(id);
      });
    }
  });

  // Initial render
  renderCategories();
  renderPhotographers();
  updateBadges();
});
