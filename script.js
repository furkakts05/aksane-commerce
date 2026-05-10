/* ═══════════════════════════════════════
   AKSAN YAPI MARKET - SCRIPT.JS
═══════════════════════════════════════ */

/* ── DATA & CATEGORIES ── */
const catalog = [
  { name:"Profesyonel Pense", img:"https://www.eryildiz.net/idea/gh/69/myassets/products/336/wonder-pense-200-8-mm-eryildiz-hirdavat.jpg?revision=1697143329", s:["Krom Vanadyum","İzoleli Sap"], cat:"el-aletleri" },
  { name:"Duyarlı Sensör", img:"https://www.marketdijital.com/shop/gr/72/myassets/products/463/adsiz-tasarim-2025-10-08t122502-720.png?revision=1759915743", s:["Hareket Duyarlı","LED Gösterge"], cat:"guvenlik" },
  { name:"Lazer Metre", img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT5rok4vqfkR1-5CC9yR9WqM-BBDf_sppdbXg&s", s:["50m Menzil","Hassas Lazer"], cat:"el-aletleri" },
  { name:"Çekiç", img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTE281uPQPsyhunVz-c1adAIyf2we191KV8IlxbiFHQkQZfzhTumQx1r64&s", s:["Çelik Gövde","Kaymaz Tutuş"], cat:"el-aletleri" },
  { name:"Ampul", img:"https://www.ampulsepeti.com/idea/fc/59/myassets/products/116/1.png?revision=1743851850", s:["Enerji Tasarruflu","Geniş Açı"], cat:"elektrik" },
  { name:"Tornavida Seti", img:"https://www.hirdavatalalim.com.tr/idea/jx/10/myassets/products/771/izeltas-4775008107.jpg?revision=1768464665", s:["Mıknatıslı Uç","Dayanıklı Set"], cat:"el-aletleri" },
  { name:"Yıldız Tornavida", img:"https://ideacdn.net/idea/gl/54/myassets/products/855/4120180360-1-kopyasi.png?revision=1697143329", s:["S2 Çelik","PH2 Ölçü"], cat:"el-aletleri" },
  { name:"Avize", img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQCYhZ8DPwlLYdJ7vcx2aCSk-jtP2WSRD1dZg&s", s:["Kristal Detay","Modern Stil"], cat:"elektrik" },
  { name:"Şarjlı Masa Lambası", img:"https://www.perpaelektrik.com/idea/fl/09/myassets/products/547/sarjli-modern-masa-lambasi-agena-premium.jpg?revision=1743432833", s:["Dokunmatik Kontrol","USB Şarj"], cat:"elektrik" },
  { name:"Duvar Saati", img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRnR1Y1nmcprXhOiZuZEERwT28lg8OLZr58Ew&s", s:["Sessiz Mekanizma","40cm"], cat:"mobilya" },
  { name:"Dijital Saat", img:"https://www.ledfon.com/idea/dt/29/myassets/products/524/32x64cm-dijital-led-saat_min.jpg?revision=1770914776", s:["LED Panel","Isı Göstergesi"], cat:"elektrik" },
  { name:"RGB Neon Şerit Işık", img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRDcq3Uw5sKuQGhVMLTUrMkpXRvyxP4gRyYAQ&s", s:["Bluetooth Kontrol","5 Metre"], cat:"elektrik" },
  { name:"Süs Havuzu Lambası", img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRgG2GEJHTjF--fMgjpcn_hkob3sAgGA4Qd3w&s", s:["IP68 Su Geçirmez","RGB"], cat:"bahce" },
  { name:"Kahverengi Duvar Saati", img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTDvGVHWtg3pTmG_s36t3X41EOL0DUnEvcEOw&s", s:["Ahşap Tasarım","Dekoratif"], cat:"mobilya" },
  { name:"4 Basamaklı Metal Merdiven", img:"https://www.endustrimalzemesi.com/idea/mf/83/myassets/products/974/ilgazmetal.jpg?revision=1718185128", s:["Metal Gövde","Geniş Basamak"], cat:"el-aletleri" },
  { name:"Çift Çıkışlı Merdiven", img:"https://www.endustrimalzemesi.com/idea/mf/83/myassets/products/680/aluminyum-merdiven-cift-cikisli-3-basamak-accm-01-2335.jpeg?revision=1702637428", s:["Çift Yönlü","Katlanabilir"], cat:"el-aletleri" },
  { name:"Bahçe Masa Takımı", img:"https://www.sandalie.com/idea/dm/23/myassets/products/175/rtre.jpg?revision=1772540821", s:["Suya Dayanıklı","6 Kişilik"], cat:"bahce" },
  { name:"4 Kişilik Bahçe Masa Takımı", img:"https://www.sandalie.com/idea/dm/23/myassets/products/177/garden-masa-takimi-kahve.jpg?revision=1746536255", s:["Kompakt Tasarım","Hafif"], cat:"bahce" },
  { name:"Rimini Salıncak", img:"https://www.bahcce.com/cdn/shop/files/Untitled-1_c63d5f3e-ae17-4c0d-89a3-69854fbe6380_1024x1024.jpg?v=1687002533", s:["3 Kişilik","Güneşlikli"], cat:"bahce" },
  { name:"Damla Salıncak", img:"https://www.fehmioglumobilya.com/idea/jp/67/myassets/products/456/damla-salincak.jpg?revision=1773226356", s:["Tek Kişilik","Rattan"], cat:"bahce" },
  { name:"Ayarlanabilir Şezlong", img:"https://www.tmall.com.tr/idea/ip/12/myassets/products/704/t-concept-mare-kollu-fileli-ayarlanabilir-plastik-sezlong-siyah-antrasit-185-cm-13663.jpeg?revision=1697143329", s:["Güneşe Dayanıklı","Hafif"], cat:"bahce" },
  { name:"Trager Kamp Sandalyesi", img:"https://www.ensarshop.com/idea/kc/70/myassets/products/881/freecamp-trager-katlanir-sandalye-kamp-sandalyeleri-freecamp-7028053-23-b-1.jpg?revision=1724915198", s:["Bardaklıklı","Dayanıklı"], cat:"kamp" },
  { name:"Rox Kamp Sandalyesi", img:"https://www.onlinehirdavatci.com/idea/fb/28/myassets/products/603/kampsandalyesi2.jpg?revision=1757152140", s:["Ergonomik","Kolay Kurulum"], cat:"kamp" },
  { name:"Nord Çadır 3 Kişilik", img:"https://www.orcamp.com.tr/idea/he/90/myassets/products/425/7-min.jpg?revision=1768632705", s:["Su Geçirmez","Havalandırmalı"], cat:"kamp" },
  { name:"Kıyı Olta Takımı", img:"https://contents.mediadecathlon.com/p2649692/k$eb587616a2598d55ba6b9c739d4aa551/sq/8577299.jpg?format=auto&f=800x0", s:["Full Set","Taşıma Çantalı"], cat:"kamp" },
  { name:"Bahçe Armatürü Solar", img:"https://www.volttrend.com/idea/mi/01/myassets/products/325/7315.png?revision=1773404024", s:["Güneş Enerjili","Sensörlü"], cat:"bahce" },
  { name:"Bahçe Süsü Cüce", img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQa41iC5xYT0BblixReGt611DBn7i9h9heA3A&s", s:["Polyester","Hava Şartlarına Dayanıklı"], cat:"bahce" },
  { name:"3 Fonksiyonlu El Feneri", img:"https://www.buyukalpler.com.tr/idea/il/23/myassets/products/900/yucel-yls-200-5w-beyazisik-el-feneri-buyukalpler-2.jpeg?revision=1775725953", s:["Yüksek Lümen","Zoom"], cat:"kamp" },
  { name:"Solar Şarjlı El Feneri", img:"https://www.antenci.net/shop/gr/65/myassets/products/731/powerdex-pd-7575-cift-isikli-solar-sarjli-el-feneri-ve-kamp-lambasi.jpg?revision=1723791140", s:["Çift Işıklı","USB Çıkış"], cat:"kamp" },
  { name:"Örgülü Hortum 20m", img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTliGV4SjgT6tVRW6-UWnSM3hlA0M2RWa9otA&s", s:["Kırılmaz Yapı","20 Metre"], cat:"bahce" },
  { name:"Dış Mekan LED Tabela", img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRz6ZILmWgi8qnnHv-gtAYMVja-6QhudebkLQ&s", s:["Mobil Kontrol","Yüksek Parlaklık"], cat:"elektrik" },
  { name:"Odka Kütük Sehpa", img:"https://www.odkadekor.com.tr/idea/jr/24/myassets/products/761/zigonsehpa7.jpg?revision=1759729468", s:["Doğal Ahşap","3'lü Set"], cat:"mobilya" },
  { name:"Emma Zigon Sehpa", img:"https://www.minarmobilya.com/idea/dq/03/myassets/products/768/emma-zigonlu-orta-sehpa-antrasit-4.jpg?revision=1764579638", s:["Metal Ayak","Modern"], cat:"mobilya" },
  { name:"Cross Koltuk Takımı", img:"https://www.modalife.com/shop/bo/48/myassets/products/519/cross-koltuk-takimi-4.jpg?revision=1776773946", s:["Yıkanabilir Kumaş","Geniş Oturum"], cat:"mobilya" },
  { name:"LED Işıklı Buzlu Vantilatör", img:"https://www.buythetech.com/idea/eh/75/myassets/products/294/ekran-resmi-2026-02-21-15-51-55.png?revision=1771678381", s:["Soğuk Buhar","LED Aydınlatma"], cat:"elektrik" },
  { name:"Cata Ayaklı Vantilatör", img:"https://www.buyukalpler.com.tr/idea/il/23/myassets/products/394/ct-3023.jpg?revision=1769686790", s:["Sanayi Tipi","3 Hız Kademesi"], cat:"elektrik" },
  { name:"2'li Metal Mumluk", img:"https://www.arzzhome.com/idea/lq/64/myassets/products/560/photo-2025-11-27-14-45-28.jpg?revision=1765105242", s:["Gümüş Kaplama","Şık Tasarım"], cat:"mobilya" },
  { name:"Ahşap Mumluk Seti", img:"https://www.ananasdc.com/idea/ov/50/myassets/products/257/sofra-mumluk-1_min.webp?revision=1775719128", s:["El Yapımı","Rustik"], cat:"mobilya" },
  { name:"Sunlight Kare Spot", img:"https://www.buyukalpler.com.tr/idea/il/23/myassets/products/616/sun5-5w-kare-3.jpg?revision=1772089252", s:["Gömme Spot","Çift Renk"], cat:"elektrik" },
  { name:"Akıllı Hareket Sensörlü Spot", img:"https://www.toptansaburada.com/idea/hk/76/myassets/products/246/spotciftrenk.png?revision=1703939275", s:["Şarjlı","Kablosuz"], cat:"guvenlik" },
  { name:"Handy Mate Askılık", img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQneuu2QCFnrWdsGAtbpdNHI8SburIzYp5aBg&s", s:["185cm Boy","Ahşap"], cat:"mobilya" },
  { name:"Gest Metal Askılık", img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ0CrYyTwlygIVGblOrHavTGB3r_DCGxpTLHQ&s", s:["Minimalist","Endüstriyel"], cat:"mobilya" },
  { name:"Defne 4 Kapıklı Dolap", img:"https://www.ipekmobilya.com.tr/idea/lt/02/myassets/products/016/ipek-mobilya-defne-dolap-5-min_min.jpg?revision=1738312218", s:["160cm Genişlik","Aynalı Kapak"], cat:"mobilya" },
  { name:"Pure Çekmeceli Konsol", img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQRRCr8OJxaM8J6FKpP6WeUDzpPh2NkGm8Mew&s", s:["MDF Lam","Geniş Depolama"], cat:"mobilya" },
  { name:"Rokoko Ayna Siyah", img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS0LtWHH_ahiXoe1Fb7tuUObEEo3PuAQQa9iQ&s", s:["Poliüretan Çerçeve","Klasik Stil"], cat:"mobilya" },
  { name:"Eskitme Boy Aynası", img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQjuE_pfhofgPBliD6updQnDsxVKOiDM2Df7w&s", s:["Ahşap Çerçeve","Eskitme"], cat:"mobilya" },
  { name:"Valore Yatak Odası Takımı", img:"https://sizindukkan.com/cdn/shop/files/6_d69c9ad6-bbc0-4264-8c4b-c456218bcedb.jpg?v=1743678595&width=1000", s:["Modern Tasarım","Full Set"], cat:"mobilya" },
  { name:"Ponte Yatak Odası Takımı", img:"https://www.kargilimobilya.com.tr/shop/al/13/myassets/products/444/yatak-odasi-takimi-630901.jpg?revision=1776687765", s:["Başlıklı","LED Detaylı"], cat:"mobilya" },
  { name:"TENTE / ÇADIR 40mm", img:"https://www.khakioutdoor.com/idea/ge/26/myassets/products/217/img-20230618-201317-414.jpg?revision=1755244078", s:["40mm İskelet","Haki Renk"], cat:"kamp" },
  { name:"NURGAZ Campout Family", img:"https://www.ensarshop.com/idea/kc/70/myassets/products/713/campout-family-cadir-6fcc0a.png?revision=1701668050", s:["Büyük Aile Tipi","Konforlu"], cat:"kamp" },
  { name:"Kamp Uyku Tulumu", img:"https://contents.mediadecathlon.com/p2606496/k$d092801c620e71ac8863422fa5c2aa3a/sq/kamp-uyku-tulumu-haki-0-c-konfor-arpenaz.jpg?format=auto&f=800x0", s:["0 Derece","Kolay Taşıma"], cat:"kamp" },
  { name:"Su Geçirmez Tulum", img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRfnyUN2a4C_T4wbazV8RpwiwSwRqCSwzfC1A&s", s:["PVC Kaplama","Termal"], cat:"kamp" },
  { name:"Kamp Botu", img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSNUZm7viO_DCoaohjd8y4o1Ic7M8nerXrLLg&s", s:["Hakiki Deri","Vibram Taban"], cat:"kamp" },
  { name:"Kamuflaj Yağmurluk", img:"https://www.yabanavmalzemeleri.com/idea/by/11/myassets/products/906/yagmurluk.jpeg?revision=1701599518", s:["Alt-Üst Takım","Rüzgar Geçirmez"], cat:"kamp" },
  { name:"Şişme Yatak FLENDALEN", img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSn0GKQDKwgkRHx1vMnmqyfEB-sWmBgheS_9A&s", s:["Kadife Yüzey","Dahili Pompa"], cat:"kamp" },
  { name:"Şişme Havuz Bestway", img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQs2ATCnao0H-w-83e5VRC8xoWFuhg8Kcz80Q&s", s:["3 Kişilik","Ultra King"], cat:"bahce" },
  { name:"Bej Seramik Vazo", img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSfG6eyzYQxwyZ9YHcQGOYwRF_bvk2caFTLdw&s", s:["Rustik Çömlek","El Yapımı"], cat:"mobilya" },
  { name:"3'lü İnce Ağızlı Vazo Seti", img:"https://www.odkadekor.com.tr/idea/jr/24/myassets/products/095/incevazoekru_min.jpg?revision=1730905395", s:["Modern Ekru","Seramik"], cat:"mobilya" },
  { name:"Niğde El Dokuma Halı", img:"https://www.halicizade.com/cdn/shop/files/ElDokumaAnadoluDesenliKirmiziNigdeArisamaHali_7.jpg?v=1707297250&width=2048", s:["40 Yaş","Kök Boya"], cat:"halı" },
  { name:"Yeni Nesil Halı RL01", img:"https://carpetdehali.com/cdn/shop/products/BCF7647E-BCE8-4917-B40D-DA87F4559E30.jpg?v=1735320629", s:["Robot Süpürge Uygun","Leke Tutmaz"], cat:"halı" },
  { name:"LUTIAN Çim Biçme Makinesi", img:"https://iis-akakce.akamaized.net/p.z?%2F%2Fwww%2Ehirdavatan%2Ecom%2Fshop%2Fbz%2F06%2Fmyassets%2Fproducts%2F774%2Fekran%2Dgoruntusu%2D2026%2D02%2D19%2D152838%2Epng%3Frevision%3D1771504235", s:["Benzinli","Geniş Kesim"], cat:"bahce" }
];

const allProducts = catalog.map((b, i) => ({
  id: i + 1,
  name: `${b.name} AKS-${i + 101}`,
  price: Math.floor(Math.random() * 2800) + 150,
  oldPrice: null,
  img: b.img,
  specs: b.s,
  cat: b.cat,
  rating: 0,
  comments: [],
  isNew: i % 7 === 0,
  badge: i % 11 === 0 ? 'FIRSAT' : (i % 7 === 0 ? 'YENİ' : null)
}));

allProducts.forEach((p, i) => {
  if (i % 5 === 0) p.oldPrice = Math.floor(p.price * 1.25);
});

/* ── STATE ── */
let cart = [];
let favorites = [];
let currentPage = 1;
let activeProductId = null;
let selectedRating = 0;
let filterCat = 'all';
let filterSearch = '';
let filterMinRating = 0;
let filterMaxPrice = 99999;
let filterMinPrice = 0;
let sortMode = 'default';
let viewMode = 'grid';
let currentUser = null;
let appliedCoupon = null;

const COUPONS = {
  'AKSAN10':   { discount: 10,  type: 'percent', label: '%10 İndirim' },
  'YENI50':    { discount: 50,  type: 'fixed',   label: '50 TL İndirim' },
  'HOSGELDIN': { discount: 15,  type: 'percent', label: '%15 İndirim' },
  'AKSAN5':    { discount: 5,   type: 'percent', label: '%5 İndirim' },
  'AKSAN20':   { discount: 20,  type: 'percent', label: '%20 İndirim' },
  'HEDIYE500': { discount: 500, type: 'fixed',   label: '500 TL Hediye' }
};

/* ═══════════════════════════════════════
   SECTION NAVIGATION
═══════════════════════════════════════ */
function showSection(id) {
  ['home','about','help','favorites','cart'].forEach(s => {
    const el = document.getElementById('section-' + s);
    if (el) el.classList.add('d-none');
    const nb = document.getElementById('nb-' + s);
    if (nb) nb.classList.remove('nav-active');
  });
  const show = document.getElementById('section-' + id);
  if (show) show.classList.remove('d-none');
  const nb = document.getElementById('nb-' + id);
  if (nb) nb.classList.add('nav-active');
  if (id === 'favorites') renderFavorites();
  if (id === 'cart') renderCart();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

/* ═══════════════════════════════════════
   FILTERING & SORTING
═══════════════════════════════════════ */
function setCategory(cat) {
  filterCat = cat;
  document.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
  if (event && event.currentTarget) event.currentTarget.classList.add('active');
  currentPage = 1;
  applyFilters();
}

function handleSearch() {
  filterSearch = document.getElementById('search-input').value.toLowerCase();
  currentPage = 1;
  applyFilters();
}

function applyFilters() {
  filterMinPrice = parseInt(document.getElementById('price-min-in').value) || 0;
  filterMaxPrice = parseInt(document.getElementById('price-max-in').value) || 99999;
  const sliderVal = parseInt(document.getElementById('price-max').value);
  if (sliderVal < filterMaxPrice) {
    filterMaxPrice = sliderVal;
    document.getElementById('price-max-in').value = sliderVal;
  }
  sortMode = document.getElementById('sort-select').value;
  currentPage = 1;
  renderProducts();
}

function toggleRatingFilter(val) {
  const el = document.getElementById('rf-' + val);
  el.classList.toggle('checked');
  filterMinRating = el.classList.contains('checked') ? val : 0;
  applyFilters();
}

function resetFilters() {
  filterCat = 'all';
  filterSearch = '';
  filterMinRating = 0;
  filterMaxPrice = 99999;
  filterMinPrice = 0;
  sortMode = 'default';
  document.getElementById('search-input').value = '';
  document.getElementById('price-min-in').value = 0;
  document.getElementById('price-max-in').value = 3000;
  document.getElementById('price-max').value = 3000;
  document.getElementById('sort-select').value = 'default';
  document.querySelectorAll('.filter-item').forEach(f => f.classList.remove('checked'));
  document.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
  document.querySelector('.cat-btn').classList.add('active');
  currentPage = 1;
  renderProducts();
}

function getFilteredProducts() {
  let ps = allProducts.filter(p => {
    if (filterCat !== 'all' && p.cat !== filterCat) return false;
    if (filterSearch && !p.name.toLowerCase().includes(filterSearch)) return false;
    if (p.price < filterMinPrice || p.price > filterMaxPrice) return false;
    if (filterMinRating > 0 && p.rating < filterMinRating) return false;
    return true;
  });
  if (sortMode === 'price-asc') ps.sort((a, b) => a.price - b.price);
  else if (sortMode === 'price-desc') ps.sort((a, b) => b.price - a.price);
  else if (sortMode === 'rating') ps.sort((a, b) => b.rating - a.rating);
  else if (sortMode === 'reviews') ps.sort((a, b) => b.comments.length - a.comments.length);
  else if (sortMode === 'name') ps.sort((a, b) => a.name.localeCompare(b.name, 'tr'));
  return ps;
}

function setView(v) {
  viewMode = v;
  document.getElementById('vb-grid').classList.toggle('active', v === 'grid');
  document.getElementById('vb-list').classList.toggle('active', v === 'list');
  renderProducts();
}

/* ═══════════════════════════════════════
   RENDER PRODUCTS
═══════════════════════════════════════ */
function renderProducts() {
  const filtered = getFilteredProducts();
  const total = filtered.length;
  document.getElementById('result-count').textContent = total;
  const perPage = 16;
  const totalPages = Math.ceil(total / perPage);
  if (currentPage > totalPages) currentPage = 1;
  const page = filtered.slice((currentPage - 1) * perPage, currentPage * perPage);
  const grid = document.getElementById('product-grid');
  grid.className = 'product-grid' + (viewMode === 'list' ? ' list-view' : '');
  grid.innerHTML = page.map(p => productCard(p)).join('');
  renderPagination(totalPages);
}

function productCard(p) {
  const isFav = favorites.some(f => f.id === p.id);
  const starHtml = [1, 2, 3, 4, 5].map(i =>
    `<i class="fas fa-star${i <= Math.round(p.rating) ? ' lit' : ''}"></i>`
  ).join('');
  const badge = p.badge ? `<div class="card-badge">${p.badge}</div>` : '';
  const oldP = p.oldPrice ? `<span class="card-old-price">${p.oldPrice.toLocaleString('tr-TR')} TL</span>` : '';
  return `
  <div class="product-card">
    ${badge}
    <div class="card-img" onclick="openDetail(${p.id})">
      <img src="${p.img}" alt="${p.name}" loading="lazy">
      <div class="card-overlay"></div>
    </div>
    <div class="card-fav ${isFav ? 'active' : ''}" onclick="toggleFav(${p.id})"><i class="fas fa-heart"></i></div>
    <div class="card-body-inner" onclick="openDetail(${p.id})">
      <div class="card-name">${p.name}</div>
      <div class="card-rating"><div class="stars">${starHtml}</div><span class="rating-count">(${p.comments.length})</span></div>
      <div class="card-price-wrap">${oldP}<span class="card-price">${p.price.toLocaleString('tr-TR')} TL</span></div>
    </div>
    <div class="card-footer-row">
      <button class="btn-add" onclick="addToCart(${p.id})"><i class="fas fa-shopping-bag"></i>Sepete Ekle</button>
      <button class="btn-detail" onclick="openDetail(${p.id})" title="İncele"><i class="fas fa-eye"></i></button>
    </div>
  </div>`;
}

function renderPagination(total) {
  let html = '';
  if (total <= 1) { document.getElementById('pagination').innerHTML = ''; return; }
  if (currentPage > 1) html += `<button class="page-btn" onclick="changePage(${currentPage - 1})"><i class="fas fa-chevron-left"></i></button>`;
  for (let i = 1; i <= total; i++) {
    if (i === 1 || i === total || Math.abs(i - currentPage) <= 1) {
      html += `<button class="page-btn ${i === currentPage ? 'active' : ''}" onclick="changePage(${i})">${i}</button>`;
    } else if (Math.abs(i - currentPage) === 2) {
      html += `<button class="page-btn" style="pointer-events:none">…</button>`;
    }
  }
  if (currentPage < total) html += `<button class="page-btn" onclick="changePage(${currentPage + 1})"><i class="fas fa-chevron-right"></i></button>`;
  document.getElementById('pagination').innerHTML = html;
}

function changePage(p) {
  currentPage = p;
  renderProducts();
  document.getElementById('shop-anchor').scrollIntoView({ behavior: 'smooth' });
}

/* ═══════════════════════════════════════
   PRODUCT DETAIL MODAL
═══════════════════════════════════════ */
function openDetail(id) {
  const p = allProducts.find(x => x.id === id);
  activeProductId = id;
  document.getElementById('d-title').textContent = p.name;
  document.getElementById('d-img').src = p.img;
  document.getElementById('d-price').textContent = p.price.toLocaleString('tr-TR') + ' TL';
  document.getElementById('d-specs').innerHTML = p.specs.map(s => `<li>${s}</li>`).join('');
  const isFav = favorites.some(f => f.id === id);
  const fb = document.getElementById('d-fav-btn');
  fb.style.color = isFav ? '#EF4444' : 'var(--text-muted)';
  fb.style.borderColor = isFav ? '#EF4444' : 'var(--border-light)';
  selectedRating = 0;
  updateStarPick(0);
  document.getElementById('review-textarea').value = '';
  renderDetailComments(p);
  document.getElementById('detail-modal').classList.add('show');
  document.body.style.overflow = 'hidden';
}

function closeDetail() {
  document.getElementById('detail-modal').classList.remove('show');
  document.body.style.overflow = '';
}

function updateStarPick(val) {
  document.querySelectorAll('.star-pick i').forEach(s =>
    s.classList.toggle('active', s.dataset.val <= val)
  );
}

function saveReview() {
  const txt = document.getElementById('review-textarea').value.trim();
  if (!selectedRating || !txt) { showToast('Lütfen puan ve yorum giriniz.', 'warning'); return; }
  const p = allProducts.find(x => x.id === activeProductId);
  p.comments.push({ r: parseInt(selectedRating), t: txt });
  p.rating = p.comments.reduce((a, b) => a + b.r, 0) / p.comments.length;
  renderDetailComments(p);
  renderProducts();
  selectedRating = 0;
  updateStarPick(0);
  document.getElementById('review-textarea').value = '';
  showToast('Yorumunuz yayınlandı!', 'success');
}

function renderDetailComments(p) {
  document.getElementById('d-comments').innerHTML = p.comments.length
    ? p.comments.map(c =>
      `<div class="comment-item"><div class="comment-stars">${'★'.repeat(c.r)}${'☆'.repeat(5 - c.r)}</div><div class="comment-text">${c.t}</div></div>`
    ).join('')
    : '<p style="color:var(--text-dim);font-size:0.85rem">Henüz yorum yapılmadı. İlk yorum yapan siz olun!</p>';
}

/* ═══════════════════════════════════════
   CART - Enhanced with Quantity
═══════════════════════════════════════ */
function addToCart(id) {
  const existing = cart.find(x => x.id === id);
  if (existing) {
    existing.qty++;
  } else {
    const p = allProducts.find(x => x.id === id);
    cart.push({ ...p, qty: 1, cartId: Date.now() + Math.random() });
  }
  updateCartBadge();
  const p = allProducts.find(x => x.id === id);
  showToast(`${p.name.substring(0, 30)}... sepete eklendi`, 'success');
}

function updateCartBadge() {
  const count = cart.reduce((sum, item) => sum + item.qty, 0);
  const badge = document.getElementById('cart-count');
  badge.textContent = count;
  badge.style.display = count > 0 ? 'flex' : 'none';
  if (currentUser) document.getElementById('user-cart-count').textContent = count + ' ürün';
}

function changeQty(cartId, delta) {
  const item = cart.find(x => x.cartId === cartId);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    cart = cart.filter(x => x.cartId !== cartId);
  }
  updateCartBadge();
  renderCart();
}

function removeFromCart(cartId) {
  cart = cart.filter(x => x.cartId !== cartId);
  updateCartBadge();
  renderCart();
}

function getCartTotal() {
  let subtotal = cart.reduce((sum, p) => sum + p.price * p.qty, 0);
  let discount = 0;
  if (appliedCoupon) {
    const c = COUPONS[appliedCoupon];
    if (c.type === 'percent') discount = Math.floor(subtotal * c.discount / 100);
    else discount = c.discount;
  }
  const shipping = subtotal >= 500 ? 0 : 29.90;
  return { subtotal, discount, shipping, total: subtotal - discount + shipping };
}

function renderCart() {
  const list = document.getElementById('cart-items-list');
  const empty = document.getElementById('cart-empty-msg');
  const totals = getCartTotal();

  if (!cart.length) {
    list.innerHTML = '';
    empty.classList.remove('d-none');
    document.getElementById('cart-subtotal').textContent = '0 TL';
    document.getElementById('cart-total').textContent = '0 TL';
    document.getElementById('cart-shipping').textContent = 'Ücretsiz';
    const discRow = document.getElementById('cart-discount-row');
    if (discRow) discRow.style.display = 'none';
    return;
  }
  empty.classList.add('d-none');
  list.innerHTML = cart.map(p => `
    <div class="cart-item">
      <div class="cart-item-img"><img src="${p.img}" alt="${p.name}"></div>
      <div style="flex:1">
        <div class="cart-item-name">${p.name}</div>
        <div class="cart-item-price">${(p.price * p.qty).toLocaleString('tr-TR')} TL</div>
        <div class="qty-controls">
          <button class="qty-btn" onclick="changeQty(${p.cartId}, -1)"><i class="fas fa-minus"></i></button>
          <div class="qty-display">${p.qty}</div>
          <button class="qty-btn" onclick="changeQty(${p.cartId}, 1)"><i class="fas fa-plus"></i></button>
        </div>
      </div>
      <button class="cart-item-del" onclick="removeFromCart(${p.cartId})"><i class="fas fa-trash-alt"></i></button>
    </div>`).join('');

  document.getElementById('cart-subtotal').textContent = totals.subtotal.toLocaleString('tr-TR') + ' TL';
  document.getElementById('cart-shipping').textContent = totals.shipping === 0 ? 'Ücretsiz' : totals.shipping.toLocaleString('tr-TR') + ' TL';
  document.getElementById('cart-shipping').style.color = totals.shipping === 0 ? 'var(--success)' : 'var(--text)';

  const discRow = document.getElementById('cart-discount-row');
  if (discRow) {
    if (appliedCoupon) {
      discRow.style.display = 'flex';
      document.getElementById('cart-discount').textContent = '-' + totals.discount.toLocaleString('tr-TR') + ' TL';
    } else {
      discRow.style.display = 'none';
    }
  }
  document.getElementById('cart-total').textContent = totals.total.toLocaleString('tr-TR') + ' TL';
}

/* ── Coupon ── */
function applyCoupon() {
  const input = document.getElementById('coupon-input');
  const msg = document.getElementById('coupon-msg');
  const code = input.value.trim().toUpperCase();

  if (!code) { msg.textContent = ''; return; }

  if (COUPONS[code]) {
    appliedCoupon = code;
    msg.className = 'coupon-msg success';
    msg.textContent = `${COUPONS[code].label} uygulandı!`;
    showToast(`Kupon uygulandı: ${COUPONS[code].label}`, 'success');
  } else {
    appliedCoupon = null;
    msg.className = 'coupon-msg error';
    msg.textContent = 'Geçersiz kupon kodu.';
  }
  renderCart();
}

/* ── Payment ── */
function goToPayment() {
  if (!cart.length) { showToast('Sepetiniz boş!', 'warning'); return; }
  document.getElementById('cart-main').classList.add('d-none');
  document.getElementById('payment-main').classList.remove('d-none');
  renderPaymentSummary();
}

function backToCart() {
  document.getElementById('payment-main').classList.add('d-none');
  document.getElementById('cart-main').classList.remove('d-none');
}

function renderPaymentSummary() {
  const totals = getCartTotal();
  const itemsHtml = cart.map(p =>
    `<div style="display:flex;justify-content:space-between;font-size:0.8rem;color:var(--text-muted);margin-bottom:6px">
      <span style="max-width:180px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${p.name} x${p.qty}</span>
      <span style="color:var(--text);font-weight:600">${(p.price * p.qty).toLocaleString('tr-TR')} TL</span>
    </div>`
  ).join('');
  document.getElementById('payment-summary-items').innerHTML = itemsHtml;
  document.getElementById('pay-subtotal').textContent = totals.subtotal.toLocaleString('tr-TR') + ' TL';
  document.getElementById('pay-total').textContent = totals.total.toLocaleString('tr-TR') + ' TL';
  renderInstallments(totals.total);
}

function renderInstallments(total) {
  const banks = [
    { n: "İş Bankası", l: "https://play-lh.googleusercontent.com/4zw8UsOJ9IaHeuT7tt8yOuJVuvLjSutZTTHb_1NHDYJWoNgfRR0ihqcwJ1x-oO7pX4c" },
    { n: "Ziraat Bankası", l: "https://play-lh.googleusercontent.com/QRbkNGplqMxUfx3Ay5XanDIKq-DBsaak-bBdbdmk9eG8foBR2R946XjF14u4RIyj_A" },
    { n: "Akbank", l: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQTRQoGY_4l_B1iZAwuBg2Ke45QxbPI7y7J-Q&s" },
    { n: "DenizBank", l: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcROFwvsmQv590LQwHZgaQtYrwhux3Z7krY_CQ&s" },
    { n: "Garanti BBVA", l: "https://avatars.mds.yandex.net/i?id=3c6b9c1900f471eff385e59d2a08cdf9163ef9ba-5346809-images-thumbs&n=13" },
    { n: "Kuveyt Türk", l: "https://play-lh.googleusercontent.com/dW7xbP2dGB5vPtTCo9susiTykGWYznwzxAYI8k141lmZgJ6qPsARYs9FA3UOOU0mOd8" }
  ];
  document.getElementById('installment-rows').innerHTML = banks.map(b => `
    <tr>
      <td><img src="${b.l}" class="bank-logo-sm" onerror="this.style.display='none'"> ${b.n}</td>
      <td>${total.toLocaleString('tr-TR')} TL</td>
      <td>${Math.ceil(total / 3).toLocaleString('tr-TR')} TL × 3</td>
      <td>${Math.ceil(total / 6).toLocaleString('tr-TR')} TL × 6</td>
    </tr>`).join('');
}

function setPayMethod(m) {
  ['card', 'cash', 'transfer'].forEach(x => {
    document.getElementById('pm-' + x).classList.toggle('active', x === m);
    const f = document.getElementById(x + '-form');
    if (f) f.style.display = x === m ? 'block' : 'none';
  });
}

function completeOrder() {
  cart = [];
  appliedCoupon = null;
  updateCartBadge();
  document.getElementById('payment-main').classList.add('d-none');
  document.getElementById('cart-main').classList.remove('d-none');
  renderCart();
  showSection('home');
  showToast('Siparişiniz başarıyla alındı! Teşekkürler.', 'success');
}

/* ═══════════════════════════════════════
   FAVORITES
═══════════════════════════════════════ */
function toggleFav(id) {
  const idx = favorites.findIndex(f => f.id === id);
  if (idx > -1) {
    favorites.splice(idx, 1);
    showToast('Favorilerden kaldırıldı', 'warning');
  } else {
    favorites.push(allProducts.find(x => x.id === id));
    showToast('Favorilere eklendi!', 'success');
  }
  const badge = document.getElementById('fav-count');
  badge.textContent = favorites.length;
  badge.style.display = favorites.length > 0 ? 'flex' : 'none';
  if (currentUser) document.getElementById('user-fav-count').textContent = favorites.length + ' ürün';
  renderProducts();
  if (activeProductId === id) {
    const isFav = favorites.some(f => f.id === id);
    const fb = document.getElementById('d-fav-btn');
    if (fb) {
      fb.style.color = isFav ? '#EF4444' : 'var(--text-muted)';
      fb.style.borderColor = isFav ? '#EF4444' : 'var(--border-light)';
    }
  }
}

function renderFavorites() {
  const grid = document.getElementById('fav-grid');
  const empty = document.getElementById('fav-empty');
  if (!favorites.length) {
    grid.innerHTML = '';
    empty.classList.remove('d-none');
    return;
  }
  empty.classList.add('d-none');
  grid.innerHTML = favorites.map(p => productCard(p)).join('');
}

/* ═══════════════════════════════════════
   AUTH
═══════════════════════════════════════ */
function openAuthModal() {
  document.getElementById('auth-modal').classList.add('show');
  document.body.style.overflow = 'hidden';
  if (currentUser) {
    document.getElementById('auth-logged-out').style.display = 'none';
    document.getElementById('auth-logged-in').style.display = 'block';
    document.getElementById('user-fav-count').textContent = favorites.length + ' ürün';
    document.getElementById('user-cart-count').textContent = cart.reduce((s, i) => s + i.qty, 0) + ' ürün';
  } else {
    document.getElementById('auth-logged-out').style.display = 'block';
    document.getElementById('auth-logged-in').style.display = 'none';
  }
}

function closeAuth() {
  document.getElementById('auth-modal').classList.remove('show');
  document.body.style.overflow = '';
}

function switchAuthTab(tab) {
  document.getElementById('tab-login').classList.toggle('active', tab === 'login');
  document.getElementById('tab-register').classList.toggle('active', tab === 'register');
  document.getElementById('form-login').classList.toggle('active', tab === 'login');
  document.getElementById('form-register').classList.toggle('active', tab === 'register');
}

function doLogin() {
  const email = document.getElementById('login-email').value.trim();
  const pass = document.getElementById('login-pass').value;
  if (!email || !pass) { showToast('E-posta ve şifre giriniz.', 'warning'); return; }
  const name = email.split('@')[0];
  currentUser = { name: name.charAt(0).toUpperCase() + name.slice(1), email };
  onLogin();
}

function doRegister() {
  const name = document.getElementById('reg-name').value.trim();
  const surname = document.getElementById('reg-surname').value.trim();
  const email = document.getElementById('reg-email').value.trim();
  const pass = document.getElementById('reg-pass').value;
  const pass2 = document.getElementById('reg-pass2').value;
  if (!name || !email || !pass) { showToast('Tüm alanları doldurunuz.', 'warning'); return; }
  if (pass !== pass2) { showToast('Şifreler eşleşmiyor.', 'warning'); return; }
  currentUser = { name: name + ' ' + surname, email };
  onLogin();
}

function onLogin() {
  document.getElementById('user-fullname').textContent = currentUser.name;
  document.getElementById('user-email-display').textContent = currentUser.email;
  document.getElementById('user-avatar-circle').textContent = currentUser.name.charAt(0).toUpperCase();
  document.getElementById('user-label').textContent = currentUser.name.split(' ')[0];
  document.getElementById('auth-logged-out').style.display = 'none';
  document.getElementById('auth-logged-in').style.display = 'block';
  document.getElementById('user-fav-count').textContent = favorites.length + ' ürün';
  document.getElementById('user-cart-count').textContent = cart.reduce((s, i) => s + i.qty, 0) + ' ürün';
  showToast(`Hoş geldiniz, ${currentUser.name}!`, 'success');
}

function doLogout() {
  currentUser = null;
  document.getElementById('user-label').textContent = 'Giriş Yap';
  document.getElementById('auth-logged-out').style.display = 'block';
  document.getElementById('auth-logged-in').style.display = 'none';
  showToast('Çıkış yapıldı.', 'warning');
}

/* ═══════════════════════════════════════
   FAQ
═══════════════════════════════════════ */
const faqs = [
  { q: "Kargo ne zaman gelir?", a: "Siparişleriniz onaylandıktan sonra 24 saat içinde kargoya verilir. İstanbul içi 1-2, diğer iller için 2-4 iş günü içinde teslimat sağlanır." },
  { q: "İade için ne yapmam gerekiyor?", a: "Ürünü aldığınız tarihten itibaren 14 gün içinde müşteri hizmetlerimizi arayarak veya web sitemiz üzerinden iade talebinde bulunabilirsiniz. Ürün hasar görmemişse koşulsuz iade garantimiz mevcuttur." },
  { q: "Taksit seçenekleri nelerdir?", a: "Anlaşmalı bankalarımızda 3 ve 6 taksit imkânı sunuyoruz. İş Bankası, Ziraat, Akbank, Garanti BBVA, DenizBank ve Kuveyt Türk kartlarıyla taksitli alışveriş yapabilirsiniz." },
  { q: "Kapıda ödeme var mı?", a: "Evet, kapıda nakit veya POS cihazı ile ödeme seçeneğimiz mevcuttur. Kapıda ödemede ek bir ücret alınmamaktadır." },
  { q: "Ürünler garanti kapsamında mı?", a: "Tüm ürünlerimiz üretici garantisi kapsamındadır. Garanti süreleri ürün bazında değişmekle birlikte genellikle 2 yıldır." },
  { q: "Kurumsal alım yapabilir miyim?", a: "Evet, kurumsal müşterilerimize özel fiyat ve ödeme koşulları sunuyoruz. Kurumsal satış ekibimizle iletişime geçmek için 0850 123 45 67'yi arayabilirsiniz." }
];

function renderFAQ() {
  document.getElementById('faq-list').innerHTML = faqs.map((f, i) => `
    <div class="faq-item" id="faq-${i}">
      <div class="faq-q" onclick="toggleFaq(${i})">${f.q}<i class="fas fa-chevron-down"></i></div>
      <div class="faq-a">${f.a}</div>
    </div>`).join('');
}

function toggleFaq(i) {
  document.querySelectorAll('.faq-item').forEach((el, j) => { if (j !== i) el.classList.remove('open'); });
  document.getElementById('faq-' + i).classList.toggle('open');
}

/* ═══════════════════════════════════════
   SIDEBAR CATEGORIES
═══════════════════════════════════════ */
function renderSidebarCats() {
  const cats = [
    { id: 'el-aletleri', label: 'El Aletleri' },
    { id: 'elektrik', label: 'Elektrik & Aydınlatma' },
    { id: 'bahce', label: 'Bahçe & Dış Mekan' },
    { id: 'kamp', label: 'Kamp & Outdoor' },
    { id: 'mobilya', label: 'Mobilya & Dekor' },
    { id: 'guvenlik', label: 'Güvenlik & Sensör' },
    { id: 'halı', label: 'Halı & Tekstil' }
  ];
  document.getElementById('sidebar-cats').innerHTML = cats.map(c => {
    const count = allProducts.filter(p => p.cat === c.id).length;
    return `<div class="filter-item" onclick="setCategory('${c.id}');document.querySelectorAll('.cat-btn').forEach(b=>b.classList.remove('active'))">
      <div class="filter-check"><i class="fas fa-check"></i></div>
      <span class="filter-label">${c.label}</span>
      <span class="filter-count">${count}</span>
    </div>`;
  }).join('');
}

/* ═══════════════════════════════════════
   COUNTDOWN TIMER
═══════════════════════════════════════ */
function startCountdown() {
  const endDate = new Date();
  endDate.setDate(endDate.getDate() + 3);
  endDate.setHours(23, 59, 59, 0);

  function update() {
    const now = new Date();
    const diff = endDate - now;
    if (diff <= 0) return;

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const mins = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const secs = Math.floor((diff % (1000 * 60)) / 1000);

    const el = (id, val) => {
      const e = document.getElementById(id);
      if (e) e.textContent = String(val).padStart(2, '0');
    };
    el('cd-days', days);
    el('cd-hours', hours);
    el('cd-mins', mins);
    el('cd-secs', secs);
  }

  update();
  setInterval(update, 1000);
}

/* ═══════════════════════════════════════
   NEWSLETTER
═══════════════════════════════════════ */
function subscribeNewsletter() {
  const input = document.getElementById('newsletter-email');
  const email = input.value.trim();
  if (!email || !email.includes('@')) {
    showToast('Geçerli bir e-posta giriniz.', 'warning');
    return;
  }
  input.value = '';
  showToast('Bültene başarıyla abone oldunuz!', 'success');
}

/* ═══════════════════════════════════════
   BACK TO TOP
═══════════════════════════════════════ */
function initBackToTop() {
  const btn = document.getElementById('back-to-top');
  if (!btn) return;
  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 400);
  });
  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* ═══════════════════════════════════════
   SCROLL ANIMATIONS
═══════════════════════════════════════ */
function initScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.animate-on-scroll').forEach(el => observer.observe(el));
}

/* ═══════════════════════════════════════
   ABOUT PAGE - Animated Counters
═══════════════════════════════════════ */
function animateCounters() {
  const counters = document.querySelectorAll('.about-stat-num[data-target]');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !entry.target.dataset.animated) {
        entry.target.dataset.animated = 'true';
        const target = entry.target.dataset.target;
        const suffix = entry.target.dataset.suffix || '';
        const numericTarget = parseInt(target);
        const duration = 2000;
        const start = Date.now();

        function tick() {
          const elapsed = Date.now() - start;
          const progress = Math.min(elapsed / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          const current = Math.floor(eased * numericTarget);
          entry.target.textContent = current.toLocaleString('tr-TR') + suffix;
          if (progress < 1) requestAnimationFrame(tick);
        }
        tick();
      }
    });
  }, { threshold: 0.3 });

  counters.forEach(c => observer.observe(c));
}

/* ═══════════════════════════════════════
   THEME TOGGLE (Gece / Gündüz)
═══════════════════════════════════════ */
function toggleTheme() {
  const html    = document.documentElement;
  const current = html.getAttribute('data-theme') || 'dark';
  const next    = current === 'dark' ? 'light' : 'dark';

  /* Geçiş animasyonu için kısa süre transitioning sınıfı ekle */
  document.body.classList.add('theme-transitioning');
  setTimeout(() => document.body.classList.remove('theme-transitioning'), 400);

  html.setAttribute('data-theme', next);
  localStorage.setItem('aksan-theme', next);
  applyThemeUI(next);
}

function applyThemeUI(theme) {
  const icon  = document.getElementById('theme-icon');
  const label = document.getElementById('theme-label');
  if (!icon || !label) return;
  if (theme === 'light') {
    icon.className  = 'fas fa-sun';
    label.textContent = 'Gündüz';
    icon.style.color  = '#F59E0B';
  } else {
    icon.className  = 'fas fa-moon';
    label.textContent = 'Gece';
    icon.style.color  = '#A5B4FC';
  }
}

function initTheme() {
  const saved = localStorage.getItem('aksan-theme') || 'dark';
  document.documentElement.setAttribute('data-theme', saved);
  applyThemeUI(saved);
}

/* ═══════════════════════════════════════
   SPINNING WHEEL
═══════════════════════════════════════ */
const WHEEL_SEGMENTS = [
  { label: '%10 İndirim',  sub: 'AKSAN10',   code: 'AKSAN10',   color: '#CC1F2C', weight: 4 },
  { label: 'Üzgünüz 😢',  sub: 'Tekrar Dene', code: null,       color: '#182038', weight: 5 },
  { label: '50 TL İndirim',sub: 'YENI50',    code: 'YENI50',    color: '#1A2B5F', weight: 4 },
  { label: '%5 İndirim',   sub: 'AKSAN5',    code: 'AKSAN5',    color: '#A8182A', weight: 4 },
  { label: '500 TL Hediye',sub: 'HEDIYE500', code: 'HEDIYE500', color: '#E5253A', weight: 1 },
  { label: 'Boş 🙈',       sub: 'Tekrar Dene', code: null,       color: '#182038', weight: 5 },
  { label: '%15 İndirim',  sub: 'HOSGELDIN', code: 'HOSGELDIN', color: '#243580', weight: 3 },
  { label: '%20 İndirim',  sub: 'AKSAN20',   code: 'AKSAN20',   color: '#8B1020', weight: 2 }
];

let wheelTotalRotation = 0;
let wheelSpinning = false;

function openWheelModal() {
  document.getElementById('wheel-modal').classList.add('show');
  document.body.style.overflow = 'hidden';
  drawWheel();
}

function closeWheelModal() {
  document.getElementById('wheel-modal').classList.remove('show');
  document.body.style.overflow = '';
}

function drawWheel() {
  const canvas = document.getElementById('wheel-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const n = WHEEL_SEGMENTS.length;
  const segRad = (2 * Math.PI) / n;
  const cx = canvas.width / 2;
  const cy = canvas.height / 2;
  const r = Math.min(cx, cy) - 8;

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  /* outer glow ring */
  const grd = ctx.createRadialGradient(cx, cy, r - 4, cx, cy, r + 8);
  grd.addColorStop(0, 'rgba(204,31,44,0.45)');
  grd.addColorStop(1, 'transparent');
  ctx.beginPath(); ctx.arc(cx, cy, r + 4, 0, 2 * Math.PI);
  ctx.fillStyle = grd; ctx.fill();

  for (let i = 0; i < n; i++) {
    const startAngle = -Math.PI / 2 + i * segRad;
    const endAngle   = startAngle + segRad;
    const midAngle   = (startAngle + endAngle) / 2;
    const seg        = WHEEL_SEGMENTS[i];

    /* segment fill */
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, r, startAngle, endAngle);
    ctx.closePath();
    ctx.fillStyle = seg.color;
    ctx.fill();

    /* border */
    ctx.strokeStyle = 'rgba(255,255,255,0.12)';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    /* text */
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(midAngle);
    ctx.textAlign = 'right';

    ctx.font = 'bold 12px "Syne", sans-serif';
    ctx.fillStyle = '#FFFFFF';
    ctx.shadowColor = 'rgba(0,0,0,0.6)';
    ctx.shadowBlur = 3;
    ctx.fillText(seg.label, r - 12, -5);

    ctx.font = '10px "DM Sans", sans-serif';
    ctx.fillStyle = 'rgba(255,255,255,0.65)';
    ctx.shadowBlur = 0;
    ctx.fillText(seg.sub, r - 12, 9);
    ctx.restore();
  }

  /* inner decorative circles */
  [r * 0.18, r * 0.12].forEach((radius, idx) => {
    ctx.beginPath();
    ctx.arc(cx, cy, radius, 0, 2 * Math.PI);
    ctx.fillStyle = idx === 0 ? '#0C1020' : '#CC1F2C';
    ctx.fill();
  });

  ctx.font = 'bold 11px "Syne", sans-serif';
  ctx.fillStyle = '#fff';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('★', cx, cy);
}

function wheelWeightedRandom() {
  const total = WHEEL_SEGMENTS.reduce((s, x) => s + x.weight, 0);
  let rand = Math.random() * total;
  for (let i = 0; i < WHEEL_SEGMENTS.length; i++) {
    rand -= WHEEL_SEGMENTS[i].weight;
    if (rand <= 0) return i;
  }
  return WHEEL_SEGMENTS.length - 1;
}

function spinWheel() {
  if (wheelSpinning) return;
  wheelSpinning = true;

  const n        = WHEEL_SEGMENTS.length;
  const segAngle = 360 / n;
  const winner   = wheelWeightedRandom();

  /* degrees from top (clockwise) to the winner's centre */
  const winnerCentre = winner * segAngle + segAngle / 2;

  /* final normalized rotation = 360 - winnerCentre  (brings winner to pointer) */
  const finalMod = (360 - winnerCentre % 360 + 360) % 360;
  const curMod   = wheelTotalRotation % 360;
  let   extra    = (finalMod - curMod + 360) % 360;
  if (extra < 1) extra += 360;

  const fullSpins = 5 + Math.floor(Math.random() * 4);
  wheelTotalRotation += fullSpins * 360 + extra;

  const canvas   = document.getElementById('wheel-canvas');
  const duration = 3.5 + Math.random() * 1.5;

  canvas.style.transition = `transform ${duration}s cubic-bezier(0.23, 1, 0.32, 1)`;
  canvas.style.transform  = `rotate(${wheelTotalRotation}deg)`;

  const spinBtn = document.getElementById('wheel-spin-btn');
  spinBtn.disabled   = true;
  spinBtn.innerHTML  = '<i class="fas fa-spinner fa-spin me-2"></i>Çevriliyor...';
  document.getElementById('wheel-result').style.display = 'none';

  setTimeout(() => {
    wheelSpinning = false;
    spinBtn.disabled  = false;
    spinBtn.innerHTML = '<i class="fas fa-redo me-2"></i>Tekrar Çevir';
    showWheelResult(WHEEL_SEGMENTS[winner]);
  }, (duration + 0.4) * 1000);
}

function showWheelResult(seg) {
  const div = document.getElementById('wheel-result');
  if (!seg.code) {
    div.innerHTML = `
      <div class="wheel-result-box no-win">
        <div class="wheel-result-emoji">😢</div>
        <div class="wheel-result-title">Bu sefer olmadı!</div>
        <p class="wheel-result-text">Şansını tekrar dene, bir sonraki çevirimde kazanabilirsin!</p>
      </div>`;
  } else {
    div.innerHTML = `
      <div class="wheel-result-box win">
        <div class="wheel-result-emoji">🎉</div>
        <div class="wheel-result-title">Tebrikler! <span style="color:var(--orange)">${seg.label}</span> kazandın!</div>
        <div class="wheel-result-code-wrap">
          <div class="wheel-result-code">${seg.code}</div>
          <button class="wheel-copy-btn" id="wheel-copy-btn" onclick="copyWheelCode('${seg.code}')">
            <i class="fas fa-copy me-1"></i>Kopyala
          </button>
        </div>
        <p class="wheel-result-text">Kodu kopyala → Sepet sayfasındaki <strong style="color:var(--text)">"Kupon Kodu"</strong> alanına yapıştır!</p>
      </div>`;
  }
  div.style.display = 'block';
}

function copyWheelCode(code) {
  const doCopy = () => {
    showToast(`${code} kodu kopyalandı! Sepette kullanabilirsin. 🎉`, 'success');
    const btn = document.getElementById('wheel-copy-btn');
    if (btn) {
      btn.innerHTML = '<i class="fas fa-check me-1"></i>Kopyalandı!';
      btn.style.background = 'var(--success)';
    }
  };
  if (navigator.clipboard) {
    navigator.clipboard.writeText(code).then(doCopy).catch(() => fallbackCopy(code, doCopy));
  } else {
    fallbackCopy(code, doCopy);
  }
}

function fallbackCopy(code, cb) {
  const el = document.createElement('textarea');
  el.value = code; el.style.position = 'fixed'; el.style.opacity = '0';
  document.body.appendChild(el); el.focus(); el.select();
  try { document.execCommand('copy'); cb(); } catch(e) {}
  document.body.removeChild(el);
}

/* ═══════════════════════════════════════
   TOAST
═══════════════════════════════════════ */
function showToast(msg, type = 'success') {
  const icon = type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle';
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `<i class="fas ${icon}"></i><span>${msg}</span>`;
  document.getElementById('toast-container').appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(20px)';
    toast.style.transition = '0.3s';
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

/* ═══════════════════════════════════════
   INIT
═══════════════════════════════════════ */
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  renderProducts();
  renderFAQ();
  renderSidebarCats();
  startCountdown();
  initBackToTop();
  initScrollAnimations();
  animateCounters();
  drawWheel();

  document.querySelectorAll('.star-pick i').forEach(s => {
    s.addEventListener('click', function () {
      selectedRating = this.dataset.val;
      updateStarPick(selectedRating);
    });
  });
});
