// ALGYO_ZA — data produk dan interaksi katalog
// Ganti nomor di bawah dengan nomor WhatsApp bisnis ALGYO_ZA.
// Format: kode negara + nomor, tanpa tanda +, spasi, atau angka 0 di depan.
const WHATSAPP_NUMBER = "628XXXXXXXXXX";

const products = [
  {
    name: "Bawang Merah Kupas",
    category: "siap-olah",
    categoryLabel: "Bumbu siap olah",
    image: "https://images.unsplash.com/photo-1508747703725-719777637510?auto=format&fit=crop&w=700&q=82"
  },
  {
    name: "Bawang Putih Kupas",
    category: "siap-olah",
    categoryLabel: "Bumbu siap olah",
    image: "https://images.unsplash.com/photo-1540148426945-6cf22a6b2383?auto=format&fit=crop&w=700&q=82"
  },
  {
    name: "Bawang Merah Iris",
    category: "siap-olah",
    categoryLabel: "Bumbu siap olah",
    image: "https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&w=700&q=82"
  },
  {
    name: "Bawang Putih Iris",
    category: "siap-olah",
    categoryLabel: "Bumbu siap olah",
    image: "https://images.unsplash.com/photo-1587049352851-8d4e89133924?auto=format&fit=crop&w=700&q=82"
  },
  {
    name: "Brokoli",
    category: "sayuran",
    categoryLabel: "Sayuran",
    image: "https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?auto=format&fit=crop&w=700&q=82"
  },
  {
    name: "Wortel",
    category: "sayuran",
    categoryLabel: "Sayuran",
    image: "https://images.unsplash.com/photo-1445282768818-728615cc910a?auto=format&fit=crop&w=700&q=82"
  },
  {
    name: "Tomat",
    category: "sayuran",
    categoryLabel: "Sayuran",
    image: "https://images.unsplash.com/photo-1546094096-0df4bcaaa337?auto=format&fit=crop&w=700&q=82"
  },
  {
    name: "Selada",
    category: "sayuran",
    categoryLabel: "Sayuran",
    image: "https://images.unsplash.com/photo-1622206151226-18ca2c9ab4a1?auto=format&fit=crop&w=700&q=82"
  },
  {
    name: "Timun",
    category: "sayuran",
    categoryLabel: "Sayuran",
    image: "https://images.unsplash.com/photo-1604977042946-1eecc30f269e?auto=format&fit=crop&w=700&q=82"
  },
  {
    name: "Paprika",
    category: "sayuran",
    categoryLabel: "Sayuran",
    image: "https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?auto=format&fit=crop&w=700&q=82"
  },
  {
    name: "Jahe",
    category: "bumbu",
    categoryLabel: "Bumbu dapur",
    image: "https://images.unsplash.com/photo-1615485500704-8e990f9900f3?auto=format&fit=crop&w=700&q=82"
  },
  {
    name: "Daun Bawang",
    category: "bumbu",
    categoryLabel: "Bumbu dapur",
    image: "https://images.unsplash.com/photo-1597362925123-77861d3fbac7?auto=format&fit=crop&w=700&q=82"
  }
];

function productCard(product, compact = false) {
  const card = document.createElement("article");
  card.className = compact ? "product-card" : "grid-product";
  card.innerHTML = compact
    ? `<img src="${product.image}" alt="${product.name}" loading="lazy"><h3>${product.name}</h3><p>${product.categoryLabel}</p>`
    : `<img src="${product.image}" alt="${product.name}" loading="lazy"><div class="grid-product-info"><small>${product.categoryLabel}</small><h3>${product.name}</h3><a class="product-inquiry" href="#">Tanyakan produk ↗</a></div>`;

  const inquiryLink = card.querySelector(".product-inquiry");
  if (inquiryLink) {
    inquiryLink.href = whatsappUrl(`Halo ALGYO_ZA, saya ingin bertanya tentang ${product.name}. Mohon informasi ketersediaan dan penawarannya.`);
    inquiryLink.target = "_blank";
    inquiryLink.rel = "noopener";
  }
  return card;
}

function renderMarquee(trackId, reverse = false) {
  const track = document.getElementById(trackId);
  if (!track) return;
  const featured = products.slice(0, 10);
  const sequence = reverse ? [...featured].reverse() : featured;
  // Duplikasi diperlukan agar animasi marquee berulang tanpa jeda.
  [...sequence, ...sequence].forEach(product => track.appendChild(productCard(product, true)));
}

function renderProductGrid(list) {
  const grid = document.getElementById("product-grid");
  if (!grid) return;
  grid.replaceChildren();
  if (!list.length) {
    grid.innerHTML = '<div class="empty-state">Produk tidak ditemukan. Coba kata kunci atau kategori lain.</div>';
    return;
  }
  list.forEach(product => grid.appendChild(productCard(product)));
}

function whatsappUrl(message = "Halo ALGYO_ZA, saya ingin bertanya tentang produk dan penawaran harga.") {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

function setupWhatsAppLinks() {
  document.querySelectorAll(".whatsapp-link").forEach(link => {
    link.href = whatsappUrl();
    link.addEventListener("click", event => {
      if (WHATSAPP_NUMBER.includes("X")) {
        event.preventDefault();
        alert("Nomor WhatsApp belum diatur. Silakan ganti WHATSAPP_NUMBER di file js/script.js dengan nomor bisnis ALGYO_ZA.");
      }
    });
  });
}

function setupCatalogFilters() {
  let activeCategory = "all";
  const search = document.getElementById("product-search");
  const filterButtons = document.querySelectorAll(".filter-button");

  function update() {
    const term = (search?.value || "").trim().toLowerCase();
    const filtered = products.filter(product => {
      const categoryMatch = activeCategory === "all" || product.category === activeCategory;
      const textMatch = `${product.name} ${product.categoryLabel}`.toLowerCase().includes(term);
      return categoryMatch && textMatch;
    });
    renderProductGrid(filtered);
  }

  search?.addEventListener("input", update);
  filterButtons.forEach(button => {
    button.addEventListener("click", () => {
      activeCategory = button.dataset.category;
      filterButtons.forEach(item => item.classList.toggle("is-active", item === button));
      update();
    });
  });
  update();
}

function setupMobileMenu() {
  const toggle = document.getElementById("menu-toggle");
  const nav = document.getElementById("main-nav");
  if (!toggle || !nav) return;

  toggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });

  nav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      nav.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  renderMarquee("marquee-one");
  renderMarquee("marquee-two", true);
  setupCatalogFilters();
  setupWhatsAppLinks();
  setupMobileMenu();

  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
});
