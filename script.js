const slides = [
  {
    img: "asset/image/akun1.jpg",
    tag: "HOT STOCK • DIABLO IMMORTAL",
    title: "Akun Endgame Ready — Server SEA, EU, NA & SAM",
    sub: "Full akses ganti email • Transaksi aman bergaransi anti hack-back"
  },
  {
    img: "asset/image/akun2.jpg",
    tag: "BEST SELLER • GRAND SUMMONERS",
    title: "Akun Starter & Timbunan Crystal Siap Gacha",
    sub: "Unit meta / collab • Story fresh & transfer akun instan"
  },
  {
    img: "asset/image/akun3.jpg",
    tag: "READY STOCK • HONKAI STAR RAIL",
    title: "Char Limited Meta + Light Cone Signature",
    sub: "Server Asia • Serah terima sepaket email utama"
  }
];

let current = 0;
const dots = document.querySelectorAll(".dot");

function showSlide(index) {
  current = (index + slides.length) % slides.length;
  document.getElementById("slideImg").src = slides[current].img;
  document.getElementById("slideTag").textContent = slides[current].tag;
  document.getElementById("slideTitle").textContent = slides[current].title;
  document.getElementById("slideSub").textContent = slides[current].sub;
  dots.forEach((d, i) => d.classList.toggle("active", i === current));
}

document.getElementById("prevBtn").onclick = () => showSlide(current - 1);
document.getElementById("nextBtn").onclick = () => showSlide(current + 1);
dots.forEach(d => {
  d.onclick = () => showSlide(Number(d.dataset.idx));
});
setInterval(() => showSlide(current + 1), 5000);

const adminWA = "628563581933"; // Ganti nomor WA admin

const stockList = [
  {
    code: "DI-001",
    game: "diablo",
    gameName: "Diablo Immortal",
    img: "asset/image/akun1.jpg",
    title: "Akun Endgame — Server SEA, EU, NA & SAM",
    specs: ["Change Email", "Resonance Tinggi", "Riwayat Bersih"],
    price: "Rp 450.000",
    detail: "Akun Diablo Immortal siap raid & PvP. Server tersedia sesuai stok, login Battle.net full akses bisa ganti email utama."
  },
  {
    code: "GS-001",
    game: "gs",
    gameName: "Grand Summoners",
    img: "asset/image/akun2.jpg",
    title: "Akun Starter & Akun Bercrystal Melimpah",
    specs: ["Crystal Banyak", "Unit Meta / Collab", "Story Fresh"],
    price: "Rp 120.000",
    detail: "Akun Grand Summoners cocok buat gacha banner terbaru. Story masih banyak yang belum disentuh, transfer ID aman."
  },
  {
    code: "HSR-001",
    game: "hsr",
    gameName: "Honkai Star Rail",
    img: "asset/image/akun3.jpg",
    title: "Char Bagus + Light Cone Signature",
    specs: ["Server Asia", "Take Full Email", "Build Siap MoC"],
    price: "Rp 350.000",
    detail: "Akun Honkai Star Rail server Asia dengan karakter meta beserta LC Sign. Serah terima sepaket email utama."
  }
];

const stockGrid = document.getElementById("stockGrid");

function renderStock(filter = "all") {
  const items = filter === "all" ? stockList : stockList.filter(item => item.game === filter);
  stockGrid.innerHTML = items.map(item => {
    const msg = encodeURIComponent(`Halo SURZ STORE, saya minat akun ${item.gameName} (${item.code}) - ${item.price}`);
    return `
      <div class="stock-card">
        <div class="stock-img-wrap">
          <img src="${item.img}" alt="${item.gameName}">
          <span class="tag-game">${item.gameName}</span>
          <span class="tag-ready">READY</span>
        </div>
        <div class="stock-body">
          <div class="stock-id">#${item.code}</div>
          <h3 class="stock-title">${item.title}</h3>
          <div class="stock-specs">
            ${item.specs.map(s => `<span>${s}</span>`).join("")}
          </div>
          <div class="stock-bottom">
            <div class="stock-price">${item.price}</div>
            <div class="card-btns">
              <button type="button" class="btn-spek" onclick="showSpec('${item.code}')">Detail</button>
              <a href="https://wa.me/${adminWA}?text=${msg}" target="_blank" rel="noopener" class="btn-order">Beli</a>
            </div>
          </div>
        </div>
      </div>
    `;
  }).join("");
}

function applyFilter(key, shouldScroll = false) {
  document.querySelectorAll(".pill-btn").forEach(b => {
    b.classList.toggle("active", b.dataset.game === key);
  });
  renderStock(key);
  if (shouldScroll) {
    document.getElementById("katalog").scrollIntoView({ behavior: "smooth" });
  }
}

document.querySelectorAll(".pill-btn").forEach(btn => {
  btn.addEventListener("click", () => applyFilter(btn.dataset.game, false));
});

document.querySelectorAll(".game-box").forEach((box) => {
  box.addEventListener("click", (e) => {
    e.preventDefault();
    const key = box.dataset.game || "all";
    applyFilter(key, true);
  });
});

document.querySelectorAll("[data-nav-game]").forEach(link => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    applyFilter(link.dataset.navGame, true);
  });
});

const detailModal = document.getElementById("detailModal");
function showSpec(code) {
  const item = stockList.find(x => x.code === code);
  if (!item) return;
  const msg = encodeURIComponent(`Halo SURZ STORE, saya mau tanya detail akun ${item.gameName} (${item.code})`);
  document.getElementById("modalTitle").textContent = `#${item.code} — ${item.gameName}`;
  document.getElementById("modalDesc").textContent = item.detail;
  document.getElementById("modalWa").href = `https://wa.me/${adminWA}?text=${msg}`;
  detailModal.classList.add("show");
}

document.getElementById("modalClose").onclick = () => detailModal.classList.remove("show");
detailModal.onclick = (e) => {
  if (e.target === detailModal) detailModal.classList.remove("show");
};

renderStock();