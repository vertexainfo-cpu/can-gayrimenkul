const listings = [
  {
    id:'CAN-101', title:'Altınordu’da prestijli 4+1 aile rezidansı', price:12450000, formattedPrice:'12.450.000 TL', type:'satilik', typeLabel:'Satılık', category:'daire', categoryLabel:'Daire', region:'altinordu', regionLabel:'Altınordu', tag:'Prestijli Konut', rooms:'4+1', sqm:'210 m²', floor:'11. Kat', location:'Altınordu / Ordu', stage:'Merkez Portföyü',
    description:'Şehir merkezine yakın, geniş aile yaşamını destekleyen, modern cephe ve sosyal alan dengesi yüksek premium yaşam dairesi.',
    images:[
      'https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&w=1400',
      'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=1400',
      'https://images.pexels.com/photos/271743/pexels-photo-271743.jpeg?auto=compress&cs=tinysrgb&w=1400',
      'https://images.pexels.com/photos/1457842/pexels-photo-1457842.jpeg?auto=compress&cs=tinysrgb&w=1400'
    ],
    highlights:['Sosyal alan','Kapalı otopark','Geniş salon','Şehir manzarası']
  },
  {
    id:'CAN-102', title:'Perşembe’de deniz manzaralı villa', price:23600000, formattedPrice:'23.600.000 TL', type:'satilik', typeLabel:'Satılık', category:'villa', categoryLabel:'Villa', region:'persembe', regionLabel:'Perşembe', tag:'Kıyı Yaşamı', rooms:'5+1', sqm:'345 m²', floor:'Müstakil', location:'Perşembe / Ordu', stage:'Premium Kıyı Portföyü',
    description:'Deniz manzarası, özel bahçe ve yüksek mahremiyet isteyen alıcı profiline hitap eden üst segment villa.',
    images:[
      'https://images.pexels.com/photos/7031406/pexels-photo-7031406.jpeg?auto=compress&cs=tinysrgb&w=1400',
      'https://images.pexels.com/photos/6585758/pexels-photo-6585758.jpeg?auto=compress&cs=tinysrgb&w=1400',
      'https://images.pexels.com/photos/8134828/pexels-photo-8134828.jpeg?auto=compress&cs=tinysrgb&w=1400',
      'https://images.pexels.com/photos/7031408/pexels-photo-7031408.jpeg?auto=compress&cs=tinysrgb&w=1400'
    ],
    highlights:['Deniz manzarası','Bahçe','Özel yaşam alanı','Yüksek segment']
  },
  {
    id:'CAN-103', title:'Gülyalı’da yatırım odaklı 2+1 daire', price:5340000, formattedPrice:'5.340.000 TL', type:'satilik', typeLabel:'Satılık', category:'daire', categoryLabel:'Daire', region:'gulyali', regionLabel:'Gülyalı', tag:'Yatırım', rooms:'2+1', sqm:'110 m²', floor:'5. Kat', location:'Gülyalı / Ordu', stage:'Yatırım Portföyü',
    description:'Bölgenin gelişen potansiyelinden faydalanmak isteyen yatırımcılar için dengeli fiyatlı seçili portföy.',
    images:[
      'https://images.pexels.com/photos/1454806/pexels-photo-1454806.jpeg?auto=compress&cs=tinysrgb&w=1400',
      'https://images.pexels.com/photos/1669799/pexels-photo-1669799.jpeg?auto=compress&cs=tinysrgb&w=1400',
      'https://images.pexels.com/photos/271624/pexels-photo-271624.jpeg?auto=compress&cs=tinysrgb&w=1400',
      'https://images.pexels.com/photos/276724/pexels-photo-276724.jpeg?auto=compress&cs=tinysrgb&w=1400'
    ],
    highlights:['Yüksek talep','Yeni yerleşim','Kira potansiyeli','Ulaşılabilir fiyat']
  },
  {
    id:'CAN-104', title:'Ulubey’de manzaralı arsa fırsatı', price:3980000, formattedPrice:'3.980.000 TL', type:'satilik', typeLabel:'Satılık', category:'arsa', categoryLabel:'Arsa', region:'ulubey', regionLabel:'Ulubey', tag:'Arsa', rooms:'-', sqm:'1.240 m²', floor:'-', location:'Ulubey / Ordu', stage:'Arsa Portföyü',
    description:'Yatırım, ikinci yaşam veya proje geliştirme potansiyeli taşıyan manzaralı arsa alternatifi.',
    images:[
      'https://images.pexels.com/photos/417173/pexels-photo-417173.jpeg?auto=compress&cs=tinysrgb&w=1400',
      'https://images.pexels.com/photos/248771/pexels-photo-248771.jpeg?auto=compress&cs=tinysrgb&w=1400',
      'https://images.pexels.com/photos/259588/pexels-photo-259588.jpeg?auto=compress&cs=tinysrgb&w=1400',
      'https://images.pexels.com/photos/280222/pexels-photo-280222.jpeg?auto=compress&cs=tinysrgb&w=1400'
    ],
    highlights:['Gelişim potansiyeli','Manzara','Yatırım amaçlı','Esnek kullanım']
  },
  {
    id:'CAN-105', title:'Keşap’ta kiralık ticari mağaza', price:72000, formattedPrice:'72.000 TL', type:'kiralik', typeLabel:'Kiralık', category:'ticari', categoryLabel:'Ticari', region:'kesap', regionLabel:'Keşap', tag:'Ticari', rooms:'Açık Plan', sqm:'185 m²', floor:'Cadde Katı', location:'Keşap / Giresun', stage:'Ticari Portföy',
    description:'Cadde üstü konumu ve görünürlüğüyle kurumsal marka veya mağaza kullanımı için güçlü kiralık ticari alan.',
    images:[
      'https://images.pexels.com/photos/264507/pexels-photo-264507.jpeg?auto=compress&cs=tinysrgb&w=1400',
      'https://images.pexels.com/photos/325229/pexels-photo-325229.jpeg?auto=compress&cs=tinysrgb&w=1400',
      'https://images.pexels.com/photos/260931/pexels-photo-260931.jpeg?auto=compress&cs=tinysrgb&w=1400',
      'https://images.pexels.com/photos/416405/pexels-photo-416405.jpeg?auto=compress&cs=tinysrgb&w=1400'
    ],
    highlights:['Cadde cephesi','Kurumsal kullanım','Yüksek görünürlük','Ticari yoğunluk']
  },
  {
    id:'CAN-106', title:'Altınordu’da yeni nesil 3+1 proje dairesi', price:9650000, formattedPrice:'9.650.000 TL', type:'satilik', typeLabel:'Satılık', category:'daire', categoryLabel:'Daire', region:'altinordu', regionLabel:'Altınordu', tag:'Proje Dairesi', rooms:'3+1', sqm:'158 m²', floor:'8. Kat', location:'Altınordu / Ordu', stage:'Yeni Proje',
    description:'Yüksek inşaat standardı, açık plan yaşam alanı ve güçlü mimari diliyle proje içi dikkat çeken daire.',
    images:[
      'https://images.pexels.com/photos/323705/pexels-photo-323705.jpeg?auto=compress&cs=tinysrgb&w=1400',
      'https://images.pexels.com/photos/7031590/pexels-photo-7031590.jpeg?auto=compress&cs=tinysrgb&w=1400',
      'https://images.pexels.com/photos/7578918/pexels-photo-7578918.jpeg?auto=compress&cs=tinysrgb&w=1400',
      'https://images.pexels.com/photos/7031594/pexels-photo-7031594.jpeg?auto=compress&cs=tinysrgb&w=1400'
    ],
    highlights:['Yeni proje','Modern mimari','Açık plan düzen','Aile yaşamı']
  }
];

const projects = [
  {id:'P1', status:'devam', statusLabel:'Devam Eden', title:'Can Marina Yaşam Evleri', location:'Perşembe / Ordu', units:'84 bağımsız bölüm', date:'2027', image:'https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&w=1400', text:'Deniz hattına yakın, seçkin yaşam alanlarını bir araya getiren modern konut projesi.'},
  {id:'P2', status:'devam', statusLabel:'Devam Eden', title:'Altınordu Prestij Kule', location:'Altınordu / Ordu', units:'126 bağımsız bölüm', date:'2026', image:'https://images.pexels.com/photos/106399/pexels-photo-106399.jpeg?auto=compress&cs=tinysrgb&w=1400', text:'Şehir merkezinde konut ve ticari üniteleri bir araya getiren üst segment proje.'},
  {id:'P3', status:'tamam', statusLabel:'Tamamlanan', title:'Gülyalı Panorama Konutları', location:'Gülyalı / Ordu', units:'64 bağımsız bölüm', date:'Teslim Edildi', image:'https://images.pexels.com/photos/323705/pexels-photo-323705.jpeg?auto=compress&cs=tinysrgb&w=1400', text:'Sahile yakın konumuyla yaşam ve yatırım dengesini kuran tamamlanmış proje.'},
  {id:'P4', status:'tamam', statusLabel:'Tamamlanan', title:'Keşap Cadde Ticaret Merkezi', location:'Keşap / Giresun', units:'32 ticari birim', date:'Teslim Edildi', image:'https://images.pexels.com/photos/325229/pexels-photo-325229.jpeg?auto=compress&cs=tinysrgb&w=1400', text:'Ticari hareketliliği destekleyen kurumsal vitrin odaklı proje.'},
  {id:'P5', status:'devam', statusLabel:'Devam Eden', title:'Ulubey Vadi Evleri', location:'Ulubey / Ordu', units:'48 bağımsız bölüm', date:'2027', image:'https://images.pexels.com/photos/259588/pexels-photo-259588.jpeg?auto=compress&cs=tinysrgb&w=1400', text:'Doğa ile iç içe sakin yaşam beklentisine hitap eden butik proje.'},
  {id:'P6', status:'tamam', statusLabel:'Tamamlanan', title:'Ordu Sahil Rezidans', location:'Altınordu / Ordu', units:'92 bağımsız bölüm', date:'Teslim Edildi', image:'https://images.pexels.com/photos/1643383/pexels-photo-1643383.jpeg?auto=compress&cs=tinysrgb&w=1400', text:'Merkez lokasyonda yüksek yaşam standardı sağlayan güçlü konut yatırımı.'}
];

const teamMembers = [
  {name:'Hatice T.', role:'Ofis Sahibi (Broker)', phone:'0 (532) 715 17 52', portfolio:'35 ilan', focus:'Konut · Yatırım · Proje', image:'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=1200', note:'Can Gayrimenkul’ün premium danışmanlık, portföy yönetimi ve stratejik satış süreçlerini yönlendiren ana isim.'},
  {name:'Mert K.', role:'Gayrimenkul Danışmanı', phone:'0 (542) 608 42 91', portfolio:'14 ilan', focus:'Konut Satış Yönetimi', image:'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=1200', note:'Konut tarafında hızlı dönüş ve doğru müşteri eşleştirmesi odaklı saha yönetimi sağlar.'},
  {name:'Elif S.', role:'Gayrimenkul Danışmanı', phone:'0 (553) 276 14 08', portfolio:'11 ilan', focus:'Yatırım Danışmanlığı', image:'https://images.pexels.com/photos/733872/pexels-photo-733872.jpeg?auto=compress&cs=tinysrgb&w=1200', note:'Yatırım niyetli alıcılar için bölgesel potansiyeli ve değer artışını net biçimde sunar.'},
  {name:'Burak A.', role:'Proje Satış Danışmanı', phone:'0 (536) 612 93 44', portfolio:'8 ilan', focus:'Proje Pazarlama', image:'https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=1200', note:'Yeni projelerin satış ofisi deneyimini dijital vitrine taşıyan proje odaklı danışmanlık sunar.'},
  {name:'Zeynep D.', role:'Gayrimenkul Danışmanı', phone:'0 (505) 444 29 71', portfolio:'7 ilan', focus:'Kiralama Çözümleri', image:'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=1200', note:'Kiralama süreçlerinde düzenli sunum ve hızlı geri dönüş hedefiyle çalışır.'},
  {name:'Onur C.', role:'Arsa & Ticari Portföy Uzmanı', phone:'0 (532) 109 82 60', portfolio:'6 ilan', focus:'Arsa · Ticari', image:'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=1200', note:'Arsa ve ticari mülk alanında ihtiyaç odaklı, kurumsal sunum mantığıyla portföy geliştirir.'}
];

const regions = {
  altinordu:{label:'ALTINORDU',title:'Şehir yaşamı ve yüksek talep dengesini buluşturan dinamik pazar.',text:'Konut ve yatırım portföylerinin birlikte aktığı, hızlı dönüş potansiyeli yüksek merkez bölge.',image:'https://images.pexels.com/photos/323705/pexels-photo-323705.jpeg?auto=compress&cs=tinysrgb&w=1400',tags:['Merkez yaşam','Yüksek talep','Aile konutları','Rezidans']},
  persembe:{label:'PERŞEMBE',title:'Kıyı hattında prestijli yaşam ve ikinci yaşam taleplerinin kesiştiği bölge.',text:'Deniz manzaralı yaşam, villa yatırımı ve sakin ama nitelikli yaşam beklentisine hitap eder.',image:'https://images.pexels.com/photos/258154/pexels-photo-258154.jpeg?auto=compress&cs=tinysrgb&w=1400',tags:['Deniz hattı','Villa','Üst segment','Butik yaşam']},
  gulyali:{label:'GÜLYALI',title:'Gelişen yaşam alanları ile yatırımcıların dikkatini çeken hareketli alan.',text:'Daha erişilebilir fiyat dengesi ve gelecek potansiyeli ile güçlü yatırım odaklı yapı.',image:'https://images.pexels.com/photos/7578918/pexels-photo-7578918.jpeg?auto=compress&cs=tinysrgb&w=1400',tags:['Yatırım','Gelişen bölge','2+1 portföy','Ulaşım avantajı']},
  ulubey:{label:'ULUBEY',title:'Doğa ve manzara ile birleşen, esnek kullanım olanağı sunan arsa pazarı.',text:'İkinci yaşam, arsa yatırımı ve butik proje geliştirme talepleri için öne çıkan bölge.',image:'https://images.pexels.com/photos/417173/pexels-photo-417173.jpeg?auto=compress&cs=tinysrgb&w=1400',tags:['Arsa','Manzara','Doğa','Uzun vadeli yatırım']},
  kesap:{label:'KEŞAP',title:'Ticari görünürlük ve yerel hareketin birleştiği güçlü cadde aksı.',text:'Mağaza, ofis ve ticari alan arayan kullanıcılar için net fırsatlar sunan bölgesel merkez.',image:'https://images.pexels.com/photos/264507/pexels-photo-264507.jpeg?auto=compress&cs=tinysrgb&w=1400',tags:['Ticari','Cadde mağazası','Kurumsal kullanım','Görünürlük']}
};

const state = {
  favorites: new Set(JSON.parse(localStorage.getItem('can-favorites') || '[]')),
  detailId: null,
  detailImageIndex: 0,
  step: 1,
  projectFilter: 'all'
};

const listingGrid = document.getElementById('listingGrid');
const modalListingGrid = document.getElementById('modalListingGrid');
const resultCount = document.getElementById('resultCount');
const listingDetail = document.getElementById('listingDetail');
const teamGrid = document.getElementById('teamGrid');
const projectsGrid = document.getElementById('projectsGrid');

function saveFavorites(){ localStorage.setItem('can-favorites', JSON.stringify([...state.favorites])); }

function formatCard(item){
  const active = state.favorites.has(item.id) ? 'active' : '';
  return `
  <article class="listing-card reveal visible">
    <div class="card-gallery">
      <img class="main-image" src="${item.images[0]}" alt="${item.title}" />
      <div class="card-badges">
        <span class="badge">${item.typeLabel}</span>
        <button type="button" class="fav-btn ${active}" data-favorite="${item.id}" aria-label="Favori">♥</button>
      </div>
      <div class="thumb-row">${item.images.slice(0,3).map(img => `<img src="${img}" alt="${item.title}" />`).join('')}</div>
    </div>
    <div class="card-body">
      <div class="card-head">
        <div>
          <h3>${item.title}</h3>
          <div class="card-sub">${item.location} · ${item.stage}</div>
        </div>
        <div class="card-price">${item.formattedPrice}</div>
      </div>
      <div class="card-meta">
        <article><small>Kategori</small><strong>${item.categoryLabel}</strong></article>
        <article><small>Alan</small><strong>${item.sqm}</strong></article>
        <article><small>Plan</small><strong>${item.rooms}</strong></article>
      </div>
      <div class="card-tags"><span>${item.tag}</span><span>${item.regionLabel}</span></div>
      <div class="card-actions">
        <button type="button" class="soft-btn" data-detail="${item.id}">Detay</button>
        <button type="button" class="solid-btn" data-open="valuation">Talep Bırak</button>
      </div>
    </div>
  </article>`;
}

function renderListings(data){ listingGrid.innerHTML = data.map(formatCard).join(''); }
function renderModalListings(data){
  resultCount.textContent = `${data.length} sonuç`;
  modalListingGrid.innerHTML = data.length ? data.map(formatCard).join('') : `<div class="listing-card" style="grid-column:1/-1;padding:24px"><h3>Sonuç bulunamadı</h3><p class="detail-description">Filtreleri değiştirerek yeniden deneyebilirsiniz.</p></div>`;
}

function applyFilters(filters={}){
  return listings.filter(item => {
    if(filters.type && filters.type !== 'all' && item.type !== filters.type) return false;
    if(filters.category && filters.category !== 'all' && item.category !== filters.category) return false;
    if(filters.region && filters.region !== 'all' && item.region !== filters.region) return false;
    if(filters.price && Number(filters.price) < item.price) return false;
    return true;
  });
}

function renderProjects(){
  const filtered = state.projectFilter === 'all' ? projects : projects.filter(item => item.status === state.projectFilter);
  projectsGrid.innerHTML = filtered.map(item => `
    <article class="project-card reveal visible">
      <img src="${item.image}" alt="${item.title}" />
      <div class="project-body">
        <div class="project-top"><span class="project-status ${item.status}">${item.statusLabel}</span><span>${item.location}</span></div>
        <h3>${item.title}</h3>
        <p>${item.text}</p>
        <div class="project-meta">
          <article><small>Bağımsız Bölüm</small><strong>${item.units}</strong></article>
          <article><small>Durum</small><strong>${item.date}</strong></article>
        </div>
      </div>
    </article>
  `).join('');
}

function renderTeam(){
  teamGrid.innerHTML = teamMembers.map(item => `
    <article class="team-card reveal visible">
      <div class="team-photo"><img src="${item.image}" alt="${item.name}" /></div>
      <div class="team-body">
        <small>${item.role}</small>
        <h3>${item.name}</h3>
        <p>${item.note}</p>
        <div class="team-meta">
          <article><span>Telefon</span><strong>${item.phone}</strong></article>
          <article><span>Portföy</span><strong>${item.portfolio}</strong></article>
          <article><span>Uzmanlık</span><strong>${item.focus}</strong></article>
          <article><span>Şirket</span><strong>Can Gayrimenkul</strong></article>
        </div>
        <div class="team-actions">
          <a class="soft-btn" href="#iletisim">Mesaj Gönder</a>
          <button type="button" class="solid-btn" data-open="valuation">Talep Al</button>
        </div>
      </div>
    </article>
  `).join('');
}

function showDetail(id, imageIndex = 0){
  const item = listings.find(x => x.id === id);
  if(!item) return;
  state.detailId = id;
  state.detailImageIndex = imageIndex;
  const current = item.images[imageIndex] || item.images[0];
  const active = state.favorites.has(item.id) ? 'active' : '';
  listingDetail.innerHTML = `
    <article class="detail-layout">
      <div class="detail-gallery">
        <img class="detail-main-image" src="${current}" alt="${item.title}" />
        <div class="detail-thumbs">
          ${item.images.map((img, index) => `<button type="button" class="${index===imageIndex ? 'active' : ''}" data-detail-thumb="${id}" data-image-index="${index}"><img src="${img}" alt="${item.title} ${index+1}" /></button>`).join('')}
        </div>
      </div>
      <div class="detail-side">
        <div>
          <span class="badge">${item.typeLabel}</span>
          <h2>${item.title}</h2>
          <div class="detail-price">${item.formattedPrice}</div>
          <div class="detail-sub">${item.location} · ${item.stage}</div>
        </div>
        <div class="detail-meta">
          <article><span>İlan No</span><strong>${item.id}</strong></article>
          <article><span>Kategori</span><strong>${item.categoryLabel}</strong></article>
          <article><span>Brüt Alan</span><strong>${item.sqm}</strong></article>
          <article><span>Plan / Kat</span><strong>${item.rooms} · ${item.floor}</strong></article>
        </div>
        <p class="detail-description">${item.description}</p>
        <div class="detail-highlights">
          ${item.highlights.map(text => `<article><span>Öne Çıkan</span><strong>${text}</strong></article>`).join('')}
          <article><span>Bölge</span><strong>${item.regionLabel}</strong></article>
          <article><span>Portföy Tipi</span><strong>${item.tag}</strong></article>
        </div>
        <div class="detail-actions">
          <button type="button" class="soft-btn ${active}" data-favorite="${item.id}">Favoriye Ekle</button>
          <button type="button" class="solid-btn" data-open="valuation">Talep Oluştur</button>
        </div>
      </div>
    </article>`;
  openModal('listingModal');
}

function openModal(id){
  const modal = document.getElementById(id);
  if(!modal) return;
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}
function closeModals(){
  document.querySelectorAll('.modal.open').forEach(modal => {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
  });
  document.body.style.overflow = '';
}

const heroSlides = [...document.querySelectorAll('.hero-slide')];
const heroDots = document.getElementById('heroDots');
let activeHero = 0;
let heroTimer;

function goHero(index, manual=false){
  activeHero = (index + heroSlides.length) % heroSlides.length;
  heroSlides.forEach((slide, i) => slide.classList.toggle('active', i === activeHero));
  [...heroDots.children].forEach((dot, i) => dot.classList.toggle('active', i === activeHero));
  if(manual){ clearInterval(heroTimer); heroTimer = setInterval(() => goHero(activeHero + 1), 5200); }
}

function setupHero(){
  heroSlides.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.type = 'button';
    if(i === 0) dot.classList.add('active');
    dot.addEventListener('click', () => goHero(i, true));
    heroDots.appendChild(dot);
  });
  document.getElementById('heroPrev').addEventListener('click', () => goHero(activeHero - 1, true));
  document.getElementById('heroNext').addEventListener('click', () => goHero(activeHero + 1, true));
  heroTimer = setInterval(() => goHero(activeHero + 1), 5200);
}

function animateCounters(){
  const counters = document.querySelectorAll('[data-count]');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if(!entry.isIntersecting) return;
      const el = entry.target;
      const target = Number(el.dataset.count || 0);
      let current = 0;
      const step = Math.max(1, Math.ceil(target / 30));
      const timer = setInterval(() => {
        current += step;
        if(current >= target){ current = target; clearInterval(timer); }
        el.textContent = current;
      }, 35);
      observer.unobserve(el);
    });
  }, {threshold:.45});
  counters.forEach(counter => observer.observe(counter));
}

function setupRegions(){
  function renderRegion(key){
    const region = regions[key];
    if(!region) return;
    document.getElementById('regionImage').src = region.image;
    document.getElementById('regionLabel').textContent = region.label;
    document.getElementById('regionTitle').textContent = region.title;
    document.getElementById('regionText').textContent = region.text;
    document.getElementById('regionTags').innerHTML = region.tags.map(tag => `<span>${tag}</span>`).join('');
    document.querySelectorAll('.region-tab').forEach(btn => btn.classList.toggle('active', btn.dataset.region === key));
  }
  document.querySelectorAll('.region-tab').forEach(btn => btn.addEventListener('click', () => renderRegion(btn.dataset.region)));
  renderRegion('altinordu');
}

function setupProjectTabs(){
  document.querySelectorAll('.project-tab').forEach(btn => btn.addEventListener('click', () => {
    state.projectFilter = btn.dataset.projectFilter;
    document.querySelectorAll('.project-tab').forEach(node => node.classList.toggle('active', node === btn));
    renderProjects();
  }));
}

function setupFilters(){
  const getFilters = () => ({
    type: document.getElementById('filterType').value,
    category: document.getElementById('filterCategory').value,
    region: document.getElementById('filterRegion').value,
    price: document.getElementById('filterPrice').value,
  });

  ['filterType','filterCategory','filterRegion','filterPrice'].forEach(id => {
    document.getElementById(id).addEventListener('change', () => renderModalListings(applyFilters(getFilters())));
  });

  document.getElementById('clearFilters').addEventListener('click', () => {
    document.getElementById('filterType').value = 'all';
    document.getElementById('filterCategory').value = 'all';
    document.getElementById('filterRegion').value = 'all';
    document.getElementById('filterPrice').value = '999999999';
    renderModalListings(listings);
  });

  document.getElementById('quickSearchBtn').addEventListener('click', () => {
    const filters = {
      type: document.getElementById('quickType').value,
      category: document.getElementById('quickCategory').value,
      region: document.getElementById('quickRegion').value,
      price: '999999999',
    };
    document.getElementById('filterType').value = filters.type;
    document.getElementById('filterCategory').value = filters.category;
    document.getElementById('filterRegion').value = filters.region;
    document.getElementById('filterPrice').value = filters.price;
    renderModalListings(applyFilters(filters));
    openModal('searchModal');
  });
}

function setupForms(){
  document.getElementById('contactForm').addEventListener('submit', event => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget).entries());
    const message = `Merhaba Can Gayrimenkul,%0A%0AAd Soyad: ${data.name}%0ATelefon: ${data.phone}%0AKonu: ${data.topic}%0A%0ABenimle iletişime geçebilir misiniz?`;
    window.open(`https://wa.me/?text=${message}`, '_blank');
  });

  const form = document.getElementById('valuationForm');
  const steps = [...form.querySelectorAll('.form-step')];
  const dots = [...document.querySelectorAll('.step-dots span')];
  const setStep = num => {
    state.step = num;
    steps.forEach((el, i) => el.classList.toggle('active', i === num - 1));
    dots.forEach((dot, i) => dot.classList.toggle('active', i <= num - 1));
  };

  form.querySelectorAll('.next-step').forEach(btn => btn.addEventListener('click', () => {
    const current = steps[state.step - 1];
    const required = [...current.querySelectorAll('[required]')];
    if(!required.every(field => field.reportValidity())) return;
    setStep(Math.min(3, state.step + 1));
  }));

  form.querySelectorAll('.prev-step').forEach(btn => btn.addEventListener('click', () => setStep(Math.max(1, state.step - 1))));

  form.addEventListener('submit', event => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(form).entries());
    const message = [
      'Merhaba Can Gayrimenkul,',
      '',
      'Ücretsiz ön değerleme talebi bırakmak istiyorum.',
      `Gayrimenkul Tipi: ${data.property}`,
      `İşlem Türü: ${data.goal}`,
      `Bölge: ${data.district}`,
      `Brüt m²: ${data.sqm}`,
      `Oda Sayısı: ${data.rooms}`,
      `Beklenen Fiyat: ${data.expectation || '-'}`,
      `Ad Soyad: ${data.name}`,
      `Telefon: ${data.phone}`,
      `Not: ${data.note || '-'}`
    ].join('\n');
    window.open(`https://wa.me/?text=${encodeURIComponent(message)}`, '_blank');
    form.reset();
    setStep(1);
    closeModals();
  });
}

function setupMenu(){
  const menuBtn = document.getElementById('menuBtn');
  const mobileMenu = document.getElementById('mobileMenu');
  menuBtn.addEventListener('click', () => {
    const open = mobileMenu.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', String(open));
    mobileMenu.setAttribute('aria-hidden', String(!open));
  });
  mobileMenu.querySelectorAll('a,button').forEach(node => node.addEventListener('click', () => {
    mobileMenu.classList.remove('open');
    menuBtn.setAttribute('aria-expanded', 'false');
    mobileMenu.setAttribute('aria-hidden', 'true');
  }));
}

function setupReveal(){
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if(entry.isIntersecting) entry.target.classList.add('visible');
    });
  }, {threshold:.16});
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

function setupProgress(){
  const bar = document.getElementById('pageProgress');
  const onScroll = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = max > 0 ? (window.scrollY / max) * 100 : 0;
    bar.style.width = `${ratio}%`;
  };
  onScroll();
  document.addEventListener('scroll', onScroll, {passive:true});
}

function refreshAllListings(){
  renderListings(listings);
  renderModalListings(applyFilters({
    type: document.getElementById('filterType')?.value || 'all',
    category: document.getElementById('filterCategory')?.value || 'all',
    region: document.getElementById('filterRegion')?.value || 'all',
    price: document.getElementById('filterPrice')?.value || '999999999',
  }));
  if(document.getElementById('listingModal').classList.contains('open') && state.detailId){
    showDetail(state.detailId, state.detailImageIndex);
  }
}

function attachEvents(){
  document.addEventListener('click', event => {
    const target = event.target.closest('[data-open],[data-close],[data-detail],[data-favorite],[data-detail-thumb]');
    if(!target) return;

    if(target.dataset.open){
      if(target.dataset.open === 'search'){
        renderModalListings(listings);
        openModal('searchModal');
      }
      if(target.dataset.open === 'valuation') openModal('valuationModal');
    }

    if(target.dataset.close !== undefined) closeModals();
    if(target.dataset.detail) showDetail(target.dataset.detail);

    if(target.dataset.favorite){
      const id = target.dataset.favorite;
      if(state.favorites.has(id)) state.favorites.delete(id); else state.favorites.add(id);
      saveFavorites();
      refreshAllListings();
    }

    if(target.dataset.detailThumb) showDetail(target.dataset.detailThumb, Number(target.dataset.imageIndex || 0));
  });

  document.querySelectorAll('.modal-backdrop').forEach(node => node.addEventListener('click', closeModals));
  document.addEventListener('keydown', event => { if(event.key === 'Escape') closeModals(); });
}

renderListings(listings);
renderModalListings(listings);
renderProjects();
renderTeam();
setupHero();
setupRegions();
setupProjectTabs();
setupFilters();
setupForms();
setupMenu();
setupReveal();
setupProgress();
animateCounters();
attachEvents();
