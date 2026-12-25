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
    name: "Bawang Putih Kupas",f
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

// =========================================
// ALGYO_ZA - FORM PEMESANAN
// Menggunakan data produk dari katalog utama
// =========================================

const selectedOrderProducts = new Map();

function renderOrderProducts(keyword = "") {
  const container = document.getElementById("order-product-list");
  if (!container) return;

  container.replaceChildren();

  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(keyword.toLowerCase()) ||
    product.categoryLabel.toLowerCase().includes(keyword.toLowerCase())
  );

  filteredProducts.forEach((product, index) => {
    const selected = selectedOrderProducts.has(product.name);

    const label = document.createElement("label");
    label.className = `order-product-option${selected ? " is-selected" : ""}`;

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = selected;
    checkbox.setAttribute("aria-label", `Pilih ${product.name}`);

    const img = document.createElement("img");
    img.src = product.image;
    img.alt = product.name;
    img.loading = "lazy";

    const info = document.createElement("span");
    info.className = "order-product-info";

    const name = document.createElement("strong");
    name.textContent = product.name;

    const category = document.createElement("small");
    category.textContent = product.categoryLabel;

    info.append(name, category);
    label.append(img, info, checkbox);

    checkbox.addEventListener("change", () => {
      if (checkbox.checked) {
        selectedOrderProducts.set(product.name, {
          product,
          quantity: "1",
          unit: "Kg"
        });
      } else {
        selectedOrderProducts.delete(product.name);
      }

      renderOrderProducts(
        document.getElementById("order-product-search")?.value || ""
      );
      renderOrderSummary();
    });

    container.appendChild(label);
  });

  const count = document.getElementById("selected-count");
  if (count) count.textContent = selectedOrderProducts.size;
  const pickerCount = document.getElementById("order-picker-count");
if (pickerCount) {
  pickerCount.textContent = `${selectedOrderProducts.size} dipilih`;
}
}

function renderOrderSummary() {
  const summary = document.getElementById("order-summary");
  const list = document.getElementById("order-summary-list");
  const empty = document.getElementById("order-empty");
  const total = document.getElementById("order-total-count");

  if (!summary || !list || !empty || !total) return;

  list.replaceChildren();

  const entries = [...selectedOrderProducts.entries()];

  summary.style.display = entries.length ? "block" : "none";
  empty.style.display = entries.length ? "none" : "block";
  total.textContent = `${entries.length} produk`;

  entries.forEach(([name, item]) => {
    const row = document.createElement("div");
    row.className = "order-summary-row";

    const productName = document.createElement("strong");
    productName.textContent = name;

    const quantity = document.createElement("input");
    quantity.type = "number";
    quantity.min = "0.01";
    quantity.step = "any";
    quantity.value = item.quantity;
    quantity.setAttribute("aria-label", `Kuantitas ${name}`);

    quantity.addEventListener("input", () => {
      item.quantity = quantity.value;
    });

    const unit = document.createElement("select");
    unit.setAttribute("aria-label", `Satuan ${name}`);

    ["Kg", "Gram", "Ikat", "Pcs", "Pack"].forEach(unitName => {
      const option = document.createElement("option");
      option.value = unitName;
      option.textContent = unitName;
      unit.appendChild(option);
    });

    unit.value = item.unit;

    unit.addEventListener("change", () => {
      item.unit = unit.value;
    });

    row.append(productName, quantity, unit);
    list.appendChild(row);
  });
}


function setupOrderForm() {
  const search = document.getElementById("order-product-search");
  const submit = document.getElementById("submit-order");

  const toggle = document.getElementById("order-picker-toggle");
  const panel = document.getElementById("order-picker-panel");
  const done = document.getElementById("order-picker-done");

  if (!search || !submit) return;

  // Buka dan tutup daftar produk
  if (toggle && panel) {
    toggle.addEventListener("click", () => {
      const isOpen = !panel.hidden;

      panel.hidden = isOpen;
      toggle.setAttribute("aria-expanded", String(!isOpen));
      toggle.classList.toggle("is-open", !isOpen);

      if (!isOpen) {
        search.focus();
      }
    });
  }

  // Tombol selesai menutup daftar produk
  if (done && panel && toggle) {
    done.addEventListener("click", () => {
      panel.hidden = true;
      toggle.setAttribute("aria-expanded", "false");
      toggle.classList.remove("is-open");
    });
  }

  // Tutup dropdown jika klik di luar area pemilih
  document.addEventListener("click", (event) => {
    const picker = document.querySelector(".order-picker");

    if (picker && !picker.contains(event.target) && panel && toggle) {
      panel.hidden = true;
      toggle.setAttribute("aria-expanded", "false");
      toggle.classList.remove("is-open");
    }
  });

  renderOrderProducts();
  renderOrderSummary();

  search.addEventListener("input", () => {
    renderOrderProducts(search.value.trim());
  });

  // BAGIAN KODE SUBMIT LAMA TETAP DIPERTAHANKAN
  // Jangan hapus kode submit WhatsApp yang sudah ada.


  renderOrderProducts();
  renderOrderSummary();

  search.addEventListener("input", () => {
    renderOrderProducts(search.value.trim());
  });

  submit.addEventListener("click", () => {
    if (!selectedOrderProducts.size) {
      alert("Silakan pilih minimal satu produk terlebih dahulu.");
      return;
    }

    const entries = [...selectedOrderProducts.entries()];

    for (const [name, item] of entries) {
      const quantity = Number(item.quantity);

      if (!Number.isFinite(quantity) || quantity <= 0) {
        alert(`Masukkan kuantitas yang valid untuk ${name}.`);
        return;
      }
    }

    const orderType = document.querySelector(
      'input[name="order-type"]:checked'
    )?.value;

    const isPriceInquiry = orderType === "price";

    let message = isPriceInquiry
      ? "Halo ALGYO_ZA, saya ingin menanyakan harga produk berdasarkan kuantitas berikut:\n\n"
      : "Halo ALGYO_ZA, saya ingin mengajukan order produk berikut:\n\n";

    entries.forEach(([name, item], index) => {
      message += `${index + 1}. ${name} - ${item.quantity} ${item.unit}\n`;
    });

    message += isPriceInquiry
      ? "\nMohon informasi harga dan ketersediaan produknya. Terima kasih."
      : "\nMohon konfirmasi ketersediaan produk dan proses pemesanannya. Terima kasih.";

    if (WHATSAPP_NUMBER.includes("X")) {
      alert("Nomor WhatsApp bisnis belum diatur di script.js.");
      return;
    }

    window.open(whatsappUrl(message), "_blank", "noopener");
  });
}


document.addEventListener("DOMContentLoaded", () => {
  renderMarquee("marquee-one");
  renderMarquee("marquee-two", true);
  setupCatalogFilters();
  setupWhatsAppLinks();
  setupMobileMenu();
  setupOrderForm();

  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
});
