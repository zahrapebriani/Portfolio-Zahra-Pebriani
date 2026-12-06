'use strict';

/* ---------- 1. KONFIGURASI ---------- */
const PROFILE = {
  email: 'zahrapebriani06@gmail.com',
  instagram: 'zlouveraa',
  github: 'zahrapebriani',
  whatsapp: '62881024724716',   
};

const LABEL = { whatsapp: '+62 881-0247-24716' };  
const SOCIAL_URL = {
  whatsapp: (u) => `https://wa.me/${u}`,
  instagram: (u) => `https://instagram.com/${u}`,
  github: (u) => `https://github.com/${u}`,
  linkedin: (u) => `https://www.linkedin.com/in/${u}`
};

const SPOTIFY = { type: 'playlist', id: '6wW1Lw4FsQVob2BB2Mu9Km' };

/* ---------- 2. DATA PROYEK ---------- */
const PROJECTS = [
  {
    id: 'urbanfit-store',
    title: 'UrbanFit Store',
    category: ['web'],
    icon: 'bi-bag-fill',
    gradient: 'linear-gradient(135deg,#a65f40,#26231f)',
    image: 'img/urbanfit-store.jpg',
    summary: 'Website toko fashion kasual dan streetwear dengan simulasi checkout, dibuat dengan HTML, CSS, dan JavaScript.',
    detail: [
      'Menampilkan empat produk: Sneakers Casual, Graphic Baby Tee, Baggy Jeans, dan Graphic Zipper Jacket, lengkap dengan kategori, deskripsi, dan harga.',
      'Halaman terdiri dari header, navigasi (Beranda, Produk, Tentang, Kontak), grid produk, dan footer.',
      'Tombol Checkout membuka jendela pesanan: pengguna mengatur jumlah (1 sampai 99), total dihitung otomatis dengan format Rupiah, lalu menekan Konfirmasi Pesanan.',
      'Checkout bersifat simulasi, belum terhubung ke sistem pembayaran sungguhan.'
    ],
    tags: ['HTML', 'CSS', 'JavaScript'],
    link: 'https://zahrapebriani.github.io/toko-fashion-kasual/'
  },
  {
    id: 'uangku-pencatat-keuangan',
    title: 'UangKu: Pencatat Keuangan Mahasiswa',
    category: ['web'],
    icon: 'bi-wallet2',
    gradient: 'linear-gradient(135deg,#059669,#2563eb)',
    image: 'img/UangKu.jpg',
    summary: 'Aplikasi web untuk mencatat uang masuk dan uang keluar mahasiswa, lengkap dengan ringkasan saldo otomatis.',
    detail: [
      'Pengguna menambah transaksi dengan memilih jenis (Pemasukan atau Pengeluaran), tanggal, keterangan, kategori, dan nominal.',
      'Kategori tersedia: Uang Saku, Makan, Transport, Kuliah, Hiburan, Kebutuhan, dan Lainnya.',
      'Total pemasukan, total pengeluaran, dan sisa saldo dihitung otomatis dengan format Rupiah setiap ada perubahan.',
      'Ada validasi input: muncul pesan jika tanggal, keterangan, atau nominal kosong, atau nominal bukan angka lebih dari 0.',
      'Riwayat transaksi bisa dihapus satu per satu, dan data tersimpan di browser (localStorage) sehingga tidak hilang saat halaman ditutup.'
    ],
    tags: ['HTML', 'CSS', 'JavaScript', 'localStorage'],
    link: 'https://zahrapebriani.github.io/pencatatan-keuangan-mahasiswa/',
    linkLabel: 'Buka Website'
  },
  {
    id: 'pusat-informasi-pariwisata',
    title: 'Pusat Informasi Pariwisata Daerah',
    category: ['web'],
    icon: 'bi-geo-alt',
    gradient: 'linear-gradient(135deg,#0891b2,#16a34a)',
    image: 'img/pariwisata daerah.jpg',
    summary: 'Website multi-halaman sebagai pusat informasi wisata daerah, lengkap dengan jadwal, galeri, dan pendaftaran kunjungan.',
    detail: [
      'Website informasi resmi untuk memudahkan masyarakat dan wisatawan mengakses data pariwisata daerah: wisata alam, tur sejarah, dan wisata kuliner lokal.',
      'Terdiri dari lima halaman: Home, Profil pemandu wisata, Jadwal, Galeri, dan Pendaftaran.',
      'Pengunjung dapat melihat rekomendasi objek wisata dan merencanakan kunjungan dengan mudah lewat menu navigasi di bagian atas.',
      'Halaman Pendaftaran berisi formulir yang bisa diisi langsung dari tombol di halaman utama.'
    ],
    tags: ['HTML', 'CSS', 'JavaScript', 'Multi-page'],
    link: 'https://zahrapebriani.github.io/Pusat-Informasi-Pariwisata-Daerah/',
    linkLabel: 'Buka Website'
  },
  {
    id: 'champion-arena',
    title: 'Champion Arena: Booking Lapangan Futsal',
    category: ['mobile'],
    icon: 'bi-trophy-fill',
    gradient: 'linear-gradient(135deg,#16a34a,#2563eb)',
    image: 'img/champion-arena.jpg',
    summary: 'Aplikasi mobile untuk memesan lapangan futsal, lengkap dengan dokumentasi rekayasa perangkat lunak.',
    detail: [
      'Dibangun dengan Flutter dan Firebase Realtime Database.',
      'Foto profil pengguna diunggah ke Cloudinary, lalu URL-nya disimpan di database.',
      'Dirancang dengan tiga aktor: Pelanggan, Admin, dan Payment Gateway. Pembayaran online dan pembayaran langsung (tunai) dibuat sebagai dua alur terpisah.',
      'Didokumentasikan dengan metode Waterfall: use case, activity diagram, ERD, dan pengujian black box (18 skenario).'
    ],
    tags: ['Flutter', 'Firebase', 'Cloudinary', 'UML'],
    link: 'https://github.com/zahrapebriani/champion-arena/releases/download/v1.0/app-release.apk',
    linkLabel: 'Unduh APK'
  },
  {
    id: 'melted-co',
    title: 'Melted & Co.: Prototipe E-Commerce',
    category: ['desain', 'web'],
    icon: 'bi-cup-hot-fill',
    gradient: 'linear-gradient(135deg,#f59e0b,#ea580c)',
    image: 'img/melted-co.jpg',
    summary: 'Prototipe website e-commerce untuk kafe donat, matcha, dan cokelat di Bandung.',
    detail: [
      'Dirancang di Figma Make dengan tiga halaman: Beranda, Tentang Kami, dan Menu.',
      'Dilengkapi analisis tujuan website, target pengguna, dan penerapan prinsip web application design.'
    ],
    tags: ['Figma', 'UI/UX', 'E-Commerce'],
    link: 'https://www.figma.com/make/ODMpdWqlqv722Tb34KVhRV/Melted---Co.-E-Commerce-',
    linkLabel: 'Buka Prototipe'
  }
];


/* ---------- 3. UTILITAS ---------- */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const touch = window.matchMedia('(hover: none)').matches;
const mouse = { x: 0, y: 0, sx: 0, sy: 0 };
const FALLBACK = 'data:image/svg+xml;utf8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 500"><rect fill="#1a080c" width="400" height="500"/><circle cx="200" cy="190" r="70" fill="#5a1a26"/><rect x="90" y="300" width="220" height="200" rx="100" fill="#5a1a26"/></svg>');

/* ---------- 4. KONTAK, FOTO CADANGAN, SPOTIFY ---------- */
function applyContactLinks() {
  const href = {
    email: PROFILE.email && `mailto:${PROFILE.email}`,
    whatsapp: PROFILE.whatsapp && SOCIAL_URL.whatsapp(PROFILE.whatsapp),
    instagram: PROFILE.instagram && SOCIAL_URL.instagram(PROFILE.instagram),
    github: PROFILE.github && SOCIAL_URL.github(PROFILE.github),
    linkedin: PROFILE.linkedin && SOCIAL_URL.linkedin(PROFILE.linkedin)
  };
  $$('[data-contact]').forEach((el) => {
    const key = el.dataset.contact;
    if (href[key]) el.href = href[key]; else el.classList.add('hide');
    if (!href[key]) el.style.display = 'none';
  });
  $$('[data-contact-text]').forEach((el) => { el.textContent = LABEL[el.dataset.contactText] || PROFILE[el.dataset.contactText] || ''; });
}

function setupPhotos() {
  $$('img[data-fallback]').forEach((img) => {
    const fix = () => { img.src = FALLBACK; };
    img.addEventListener('error', fix, { once: true });
    if (img.complete && img.naturalWidth === 0) fix();
  });
}

function setupSpotify() {
  const frame = $('#spotifyFrame');
  if (!frame) return;
  const light = document.documentElement.dataset.theme === 'light';
  frame.src = `https://open.spotify.com/embed/${SPOTIFY.type}/${SPOTIFY.id}?utm_source=generator${light ? '' : '&theme=0'}`;
  $('#spotifyLink').href = `https://open.spotify.com/${SPOTIFY.type}/${SPOTIFY.id}`;
}

/* ---------- 5. TEMA TERANG / GELAP ---------- */
function setupTheme() {
  const root = document.documentElement, btn = $('#themeBtn');
  const paint = () => { btn.innerHTML = root.dataset.theme === 'light' ? '<i class="bi bi-moon-stars-fill"></i>' : '<i class="bi bi-sun-fill"></i>'; };
  paint();
  btn.addEventListener('click', () => {
    const t = root.dataset.theme === 'light' ? 'dark' : 'light';
    root.dataset.theme = t; root.dataset.bsTheme = t;
    try { localStorage.setItem('theme', t); } catch (e) { /* abaikan */ }
    paint(); setupSpotify();
  });
}

/* ---------- 6. NAVBAR ---------- */
function setupNavbar() {
  const menu = $('#navLinks'), burger = $('#burger'), toTop = $('#toTop');
  const links = $$('.nav-link', menu);
  const sections = links.map((l) => $(l.getAttribute('href')));

  function closeMenu() { menu.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); }
  burger.addEventListener('click', () => burger.setAttribute('aria-expanded', menu.classList.toggle('open')));

  function goTo(id) {
    const target = document.getElementById(id);
    if (!target) return;
    const top = id === 'home' ? 0 : target.getBoundingClientRect().top + window.scrollY - 89;
    window.scrollTo({ top: Math.max(top, 0), behavior: calm ? 'auto' : 'smooth' });
    setActive(id);
    if (history.replaceState) history.replaceState(null, '', '#' + id);
  }
  $$('a[href^="#"]').forEach((a) => {
    const id = a.getAttribute('href').slice(1);
    if (!id || !document.getElementById(id)) return;
    a.addEventListener('click', (e) => { e.preventDefault(); goTo(id); closeMenu(); });
  });

  function setActive(id) { links.forEach((l) => l.classList.toggle('active', l.getAttribute('href') === '#' + id)); }
  function update() {
    const h = document.documentElement, max = h.scrollHeight - h.clientHeight;
    $('#progress').style.transform = `scaleX(${max > 0 ? h.scrollTop / max : 0})`;
    toTop.classList.toggle('show', window.scrollY > 500);
    let current = 'home';
    sections.forEach((s) => { if (s && s.getBoundingClientRect().top <= 140) current = s.id; });
    setActive(current);
  }
  window.addEventListener('scroll', update, { passive: true });
  toTop.addEventListener('click', () => goTo('home'));
  update();
}

/* ---------- 7. LATAR 3D & 4D (canvas) + BINTANG JATUH ---------- */
function setupSpace() {
  const c = $('#bg3d');
  const ctx = c && c.getContext('2d');
  if (!ctx) { if (c) c.remove(); return; }
  const root = document.documentElement;

  const pal = { a: [255, 70, 90], b: [255, 140, 90], c: [255, 205, 210], light: false };
  const num3 = (v, d) => { const p = String(v).split(',').map(Number); return p.length === 3 && p.every(Number.isFinite) ? p : d; };
  const readPal = () => {
    const cs = getComputedStyle(root);
    pal.a = num3(cs.getPropertyValue('--s1-rgb'), pal.a);
    pal.b = num3(cs.getPropertyValue('--s2-rgb'), pal.b);
    pal.c = num3(cs.getPropertyValue('--s3-rgb'), pal.c);
    pal.light = root.dataset.theme === 'light';
    if (calm && W) render(6000);
  };
  const mix = (p, q, t) => `${Math.round(p[0] + (q[0] - p[0]) * t)},${Math.round(p[1] + (q[1] - p[1]) * t)},${Math.round(p[2] + (q[2] - p[2]) * t)}`;
  const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
  const mod = (a, n) => ((a % n) + n) % n;

  // ---- model wireframe bertema teknologi: robot, laptop, chip, ponsel, database, gear, kode </> ----
  const norm = (v) => { const m = Math.max(...v.map((p) => Math.hypot(...p))); return v.map((p) => p.map((x) => x / m)); };
  const Model = () => {
    const v = [], e = [];
    const add = (x, y, z) => v.push([x, y, z]) - 1;
    const line = (a, b) => e.push([a, b]);
    const poly = (ids, closed) => { for (let i = 0; i < ids.length - (closed ? 0 : 1); i++) line(ids[i], ids[(i + 1) % ids.length]); };
    // kotak berpusat di (x,y,z) berukuran w,h,d; tf (opsional) mengubah titik lokal, mis. untuk memiringkan layar
    const box = (x, y, z, w, h, d, tf) => {
      const ids = [];
      for (let i = 0; i < 8; i++) {
        let p = [(i & 1 ? .5 : -.5) * w, (i & 2 ? .5 : -.5) * h, (i & 4 ? .5 : -.5) * d];
        if (tf) p = tf(p);
        ids.push(add(p[0] + x, p[1] + y, p[2] + z));
      }
      for (let i = 0; i < 8; i++) for (let b = 1; b < 8; b <<= 1) if (!(i & b)) line(ids[i], ids[i | b]);
      return ids;
    };
    // bentuk datar (di bidang XY) yang diberi ketebalan z
    const slab = (pts, z, closed) => {
      const f = pts.map(([x, y]) => add(x, y, z)), k = pts.map(([x, y]) => add(x, y, -z));
      poly(f, closed); poly(k, closed); f.forEach((id, i) => line(id, k[i]));
    };
    return { v, e, add, line, poly, box, slab };
  };
  // pusatkan, balik sumbu y (model dibuat dengan y ke atas), skala ke jari-jari 1
  const finish = (m) => {
    const c = [0, 1, 2].map((k) => (Math.max(...m.v.map((p) => p[k])) + Math.min(...m.v.map((p) => p[k]))) / 2);
    return { dim: 3, v: norm(m.v.map((p) => [p[0] - c[0], -(p[1] - c[1]), p[2] - c[2]])), e: m.e };
  };

  const robot = () => {
    const m = Model();
    m.box(0, 1.15, 0, 1.5, 1.1, 1.2);                                   
    m.box(-.38, 1.2, .6, .3, .22, .02); m.box(.38, 1.2, .6, .3, .22, .02);  
    m.box(0, .85, .6, .6, .08, .02);                                    
    m.box(-.85, 1.15, 0, .2, .4, .3); m.box(.85, 1.15, 0, .2, .4, .3);  
    m.line(m.add(0, 1.7, 0), m.add(0, 2.1, 0)); m.box(0, 2.2, 0, .2, .2, .2);  
    m.box(0, .47, 0, .35, .3, .35);                                    
    m.box(0, -.2, 0, 1.3, 1.1, .8); m.box(0, -.2, .4, .5, .4, .02);   
    m.box(-.95, -.2, 0, .3, .9, .3); m.box(.95, -.2, 0, .3, .9, .3);    
    return finish(m);
  };
  const laptop = () => {
    const m = Model();
    m.box(0, 0, 0, 2.2, .08, 1.5); m.box(0, .05, .4, .7, .02, .35);    
    const lean = (dz) => (p) => { const y = p[1] + .7, s = Math.sin(.3), k = Math.cos(.3); return [p[0], y * k, p[2] - y * s + dz]; };
    m.box(0, .04, -.75, 2.2, 1.4, .06, lean(0));                        
    m.box(0, .04, -.75, 1.9, 1.1, .02, lean(.05));                     
  };
  const chip = () => {
    const m = Model();
    m.box(0, 0, 0, 1.6, .18, 1.6); m.box(0, .1, 0, .9, .02, .9);        
    for (let i = 0; i < 6; i++) {
      const t = -.75 + i * .3;
      m.line(m.add(t, 0, .8), m.add(t, 0, 1.15)); m.line(m.add(t, 0, -.8), m.add(t, 0, -1.15));
      m.line(m.add(.8, 0, t), m.add(1.15, 0, t)); m.line(m.add(-.8, 0, t), m.add(-1.15, 0, t));
    }
    return finish(m);
  };
  const phone = () => {
    const m = Model();
    m.box(0, 0, 0, .9, 1.8, .12); m.box(0, 0, .07, .75, 1.5, .02);     
    m.box(0, .78, .07, .2, .04, .02); m.box(0, -.7, .07, .3, .03, .02); 
    return finish(m);
  };
  const db = () => {
    const m = Model(), N = 12;
    for (let i = 0; i < 3; i++) {
      const y = i * .6, top = [], bot = [];
      for (let k = 0; k < N; k++) {
        const a = k / N * 6.2832, x = .9 * Math.cos(a), z = .9 * Math.sin(a);
        top.push(m.add(x, y + .25, z)); bot.push(m.add(x, y - .25, z));
      }
      m.poly(top, true); m.poly(bot, true);
      for (let k = 0; k < N; k += 3) m.line(top[k], bot[k]);
    }
    return finish(m);
  };
  const gear = () => {
    const m = Model(), T = 8, pts = [];
    for (let i = 0; i < T; i++) {
      const a = i * 6.2832 / T;
      [[.78, -.3], [1, -.16], [1, .16], [.78, .3]].forEach(([r, d]) => pts.push([r * Math.cos(a + d), r * Math.sin(a + d)]));
    }
    m.slab(pts, .15, true);
    m.slab(Array.from({ length: 8 }, (_, i) => [.35 * Math.cos(i * .7854), .35 * Math.sin(i * .7854)]), .15, true);  // lubang poros
    return finish(m);
  };
  const code = () => {                                                 
    const m = Model();
    m.slab([[-.7, .7], [-1.4, 0], [-.7, -.7]], .12, false);
    m.slab([[.25, .9], [-.25, -.9]], .12, false);
    m.slab([[.7, .7], [1.4, 0], [.7, -.7]], .12, false);
    return finish(m);
  };

  const G = { robot: robot(), laptop: laptop(), chip: chip(), phone: phone(), db: db(), gear: gear(), code: code() };
  
  const rp = (p, i, j, a) => { const s = Math.sin(a), k = Math.cos(a), x = p[i], y = p[j]; p[i] = x * k - y * s; p[j] = x * s + y * k; };

  const KEYS = ['robot', 'laptop', 'code', 'chip', 'phone', 'db', 'gear', 'robot', 'laptop', 'code', 'chip', 'gear'];
  let W = 0, H = 0, dpr = 1, objs = [], dust = [], raf = 0, run = true;

  function build() {
    const n = W < 700 ? 6 : W < 1100 ? 9 : 12, k = Math.min(1, .45 + W / 1400);
    objs = KEYS.slice(0, n).map((key, i) => {
      const g = G[key], d = .35 + Math.random() * .65;
      return {
        g, d, ci: i % 2, par: .04 + d * .3, ph: Math.random() * 6.28,
        S: 66 * (.6 + d * .9) * k * (.85 + Math.random() * .3),
        x: ((i + .5) / n + (Math.random() - .5) * .5 / n) * W, y: Math.random() * H,
        vx: (Math.random() - .5) * .014, vy: (Math.random() - .5) * .01,
        ang: Array.from({ length: 5 }, () => Math.random() * 6.28),
        spd: Array.from({ length: 5 }, () => (.2 + Math.random() * .6) * .001 * (Math.random() < .5 ? -1 : 1))
      };
    }).sort((p, q) => p.d - q.d);
    const m = clamp(Math.round(W * H / 14000), 40, 110);
    dust = Array.from({ length: m }, () => ({ x: Math.random() * W, y: Math.random() * H, z: .2 + Math.random() * .8, vx: (Math.random() - .5) * .01, vy: (Math.random() - .5) * .01, ph: Math.random() * 6.28, ci: Math.floor(Math.random() * 3) }));
  }
  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 1.5); W = innerWidth; H = innerHeight;
    c.width = W * dpr; c.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    build();
    if (calm) render(6000);
  }

  function seg(x1, y1, x2, y2, col, a, lw) {
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2);
    if (!pal.light) { ctx.strokeStyle = `rgba(${col},${(a * .2).toFixed(3)})`; ctx.lineWidth = lw * 4; ctx.stroke(); }   // cahaya lembut di tema gelap
    ctx.strokeStyle = `rgba(${col},${a.toFixed(3)})`; ctx.lineWidth = lw; ctx.stroke();
  }

  function drawObj(o, t, sy) {
    const pad = o.S * 2.4;
    const cx = mod(o.x + t * o.vx + Math.sin(t * .0004 + o.ph) * 24 + mouse.sx * (8 + o.d * 36), W + pad * 2) - pad;
    const cy = mod(o.y + t * o.vy - sy * o.par + Math.cos(t * .0003 + o.ph) * 18 + mouse.sy * (6 + o.d * 24), H + pad * 2) - pad;
    const a = o.ang.map((v, i) => v + t * o.spd[i]);
    const g = o.g, P = [];
    for (const v of g.v) {
      const p = v.slice();
      rp(p, 0, 2, a[0] * 1.6 + mouse.sx * .6);                                        // berputar pada sumbu tegak
      rp(p, 1, 2, .3 + Math.sin(a[1] * 2) * .15 + mouse.sy * .4 + sy * .0003);        // mengangguk pelan
      rp(p, 0, 1, Math.sin(a[2] * 2) * .1);                                           // goyang tipis
      const f = 1 / (1 + p[2] * .25);                                                 // perspektif
      P.push({ x: cx + p[0] * f * o.S, y: cy + p[1] * f * o.S, z: p[2] });
    }
    const A = (pal.light ? .55 : .62) * (.3 + .7 * o.d), lw = .7 + o.d * 1.1, base = o.ci ? pal.b : pal.a;
    for (const [i, j] of g.e) {
      const p = P[i], q = P[j], zm = (p.z + q.z) / 2;
      const df = clamp(.62 - zm * .3, .25, 1);
      seg(p.x, p.y, q.x, q.y, mix(base, pal.c, pal.light ? 0 : clamp((zm + 1) / 3, 0, 1) * .5), A * df, lw);
    }
    ctx.fillStyle = `rgba(${(pal.light ? pal.a : pal.c).join(',')},${(A * .9).toFixed(3)})`;
    for (const p of P) { ctx.beginPath(); ctx.arc(p.x, p.y, lw * 1.1, 0, 6.2832); ctx.fill(); }
  }

  function render(t) {
    const sy = window.scrollY;
    mouse.sx += (mouse.x - mouse.sx) * .05; mouse.sy += (mouse.y - mouse.sy) * .05;
    ctx.clearRect(0, 0, W, H);
    ctx.globalCompositeOperation = pal.light ? 'source-over' : 'lighter';
    ctx.lineCap = 'round';
    for (const p of dust) {   // debu 3D: ikut parallax scroll dan kursor
      const x = mod(p.x + t * p.vx + mouse.sx * (6 + p.z * 30), W + 20) - 10;
      const y = mod(p.y + t * p.vy - sy * (.05 + p.z * .3), H + 20) - 10;
      const tw = .55 + .45 * Math.sin(t * .002 + p.ph), col = p.ci === 0 ? pal.a : p.ci === 1 ? pal.b : (pal.light ? pal.a : pal.c);
      ctx.fillStyle = `rgba(${col.join(',')},${((.25 + .55 * p.z) * tw * (pal.light ? .8 : 1)).toFixed(3)})`;
      ctx.beginPath(); ctx.arc(x, y, .6 + p.z * 1.6, 0, 6.2832); ctx.fill();
    }
    for (const o of objs) drawObj(o, t, sy);
  }

  function frame(now) { render(now); raf = requestAnimationFrame(frame); }
  function start() { cancelAnimationFrame(raf); if (run && !calm) raf = requestAnimationFrame(frame); }

  readPal();
  new MutationObserver(readPal).observe(root, { attributes: true, attributeFilter: ['data-theme'] });
  resize(); addEventListener('resize', resize);
  document.addEventListener('visibilitychange', () => { run = !document.hidden; start(); });
  if (calm) render(6000); else start();

  if (calm) return;   
  (function shoot() {
    if (!document.hidden) {
      const s = document.createElement('div'); s.className = 'shooting-star';
      s.style.left = Math.random() * 70 + '%'; s.style.top = Math.random() * 45 + '%';
      document.body.appendChild(s); setTimeout(() => s.remove(), 1500);
    }
    setTimeout(shoot, 2500 + Math.random() * 4000);
  })();
}


/* ---------- 8. EFEK KURSOR & KARTU MIRING 3D ---------- */
function setupPointer() {
  addEventListener('pointermove', (e) => {
    mouse.x = (e.clientX / innerWidth) * 2 - 1; mouse.y = (e.clientY / innerHeight) * 2 - 1;
  }, { passive: true });
  if (touch || calm) return;

  const glow = $('#glow'); let gx = 0, gy = 0, tx = 0, ty = 0;
  addEventListener('pointermove', (e) => { tx = e.clientX; ty = e.clientY; glow.style.opacity = 1; }, { passive: true });
  (function loop() { gx += (tx - gx) * .14; gy += (ty - gy) * .14; glow.style.transform = `translate(${gx - 160}px,${gy - 160}px)`; requestAnimationFrame(loop); })();

  const lanyard = $('#lanyard');  
  addEventListener('pointermove', (e) => {
    lanyard.style.setProperty('--ry', (mouse.x * 14).toFixed(1) + 'deg');
    lanyard.style.setProperty('--rx', (-mouse.y * 10).toFixed(1) + 'deg');
    $('.hero-text').style.transform = `translate3d(${(-mouse.x * 10).toFixed(1)}px, ${(-mouse.y * 6).toFixed(1)}px, 0)`;   // teks hero bergeser tipis (parallax)
  }, { passive: true });

  let cur = null;  
  const reset = (el) => { if (el) { el.style.removeProperty('--rx'); el.style.removeProperty('--ry'); } };
  document.addEventListener('pointermove', (e) => {
    const el = e.target.closest('.tilt');
    if (cur && cur !== el) reset(cur);
    cur = el; if (!el) return;
    const b = el.getBoundingClientRect();
    el.style.setProperty('--ry', (((e.clientX - b.left) / b.width - .5) * 10).toFixed(2) + 'deg');
    el.style.setProperty('--rx', ((-((e.clientY - b.top) / b.height - .5)) * 10).toFixed(2) + 'deg');
    el.style.setProperty('--mx', (((e.clientX - b.left) / b.width) * 100).toFixed(0) + '%');
    el.style.setProperty('--my', (((e.clientY - b.top) / b.height) * 100).toFixed(0) + '%');
  }, { passive: true });
  document.documentElement.addEventListener('mouseleave', () => { reset(cur); cur = null; });
}

/* ---------- 8b. KURSOR KUSTOM ---------- */
function setupCursor() {
  if (touch) return;
  const dot = $('#cursor');
  document.documentElement.classList.add('has-cursor');

  addEventListener('pointermove', (e) => {
    dot.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
    dot.classList.add('show');
  }, { passive: true });
  document.documentElement.addEventListener('mouseleave', () => dot.classList.remove('show'));

  addEventListener('pointerdown', (e) => {
    dot.classList.add('down');
    const ripple = document.createElement('span');
    ripple.className = 'cursor-ripple';
    ripple.style.left = e.clientX + 'px';
    ripple.style.top = e.clientY + 'px';
    document.body.appendChild(ripple);
    setTimeout(() => ripple.remove(), 600);
  });
  addEventListener('pointerup', () => dot.classList.remove('down'));
}

/* ---------- 9. ANIMASI SAAT DI-SCROLL & ANGKA ---------- */
function animateCount(el, target) {
  const t0 = performance.now();
  (function tick(t) {
    const k = Math.min((t - t0) / 1200, 1);
    el.textContent = Math.round(target * (1 - Math.pow(1 - k, 3)));
    if (k < 1) requestAnimationFrame(tick);
  })(t0);
}
function setupScrollAnimations() {
  if (!('IntersectionObserver' in window)) { $$('.reveal').forEach((e) => e.classList.add('visible')); $$('.skill-item').forEach((e) => e.classList.add('in')); return; }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      const el = en.target;
      if (el.classList.contains('reveal')) el.classList.add('visible');
      if (el.classList.contains('skill-item')) el.classList.add('in');
      if (el.classList.contains('counter')) animateCount(el, Number(el.dataset.target));
      io.unobserve(el);
    });
  }, { threshold: .15 });
  $$('.reveal, .skill-item, .counter').forEach((el) => io.observe(el));
}

/* ---------- 11. PROYEK: RENDER, FILTER, MODAL ---------- */
function thumbContent(p) {
  return p.image ? `<img src="${p.image}" alt="Tampilan proyek ${p.title}" data-icon="${p.icon}" loading="lazy">` : `<i class="bi ${p.icon}"></i>`;
}
function thumbFallback(root) {
  $$('img[data-icon]', root).forEach((img) => img.addEventListener('error', () => {
    const i = document.createElement('i'); i.className = `bi ${img.dataset.icon}`; img.replaceWith(i);
  }, { once: true }));
}
function renderProjects() {
  const grid = $('#projectGrid');
  grid.innerHTML = PROJECTS.map((p) => `
    <article class="p-card tilt reveal" data-category="${p.category.join(' ')}">
      <div class="p-thumb" style="background:${p.gradient}">${thumbContent(p)}</div>
      <div class="p-body">
        <h3>${p.title}</h3>
        <p>${p.summary}</p>
        <div>${p.tags.map((t) => `<span class="tag">${t}</span>`).join('')}</div>
        <button type="button" class="btn-ghost sm" data-project="${p.id}">Details <i class="bi bi-arrow-right"></i></button>
      </div>
    </article>`).join('');
  thumbFallback(grid);
}
function setupProjectFilter() {
  const tabs = $$('.tab'), cards = $$('.p-card');
  tabs.forEach((tab) => tab.addEventListener('click', () => {
    tabs.forEach((t) => t.classList.toggle('active', t === tab));
    cards.forEach((c) => c.classList.toggle('hide', tab.dataset.filter !== 'all' && !c.dataset.category.split(' ').includes(tab.dataset.filter)));
  }));
}
function setupProjectModal() {
  if (!window.bootstrap) { console.warn('Bootstrap belum termuat, modal dinonaktifkan.'); return; }
  const modal = bootstrap.Modal.getOrCreateInstance($('#projectModal'));
  $('#projectGrid').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-project]'); if (!btn) return;
    const p = PROJECTS.find((x) => x.id === btn.dataset.project); if (!p) return;
    $('#projectModalTitle').textContent = p.title;
    $('#projectModalSummary').textContent = p.summary;
    $('#projectModalDetail').innerHTML = p.detail.map((d) => `<li>${d}</li>`).join('');
    $('#projectModalTags').innerHTML = p.tags.map((t) => `<span class="tag">${t}</span>`).join('');
    const th = $('#projectModalThumb'); th.style.background = p.gradient; th.innerHTML = thumbContent(p); thumbFallback(th);
    const link = $('#projectModalLink'); link.classList.toggle('d-none', !p.link);
    if (p.link) { link.href = p.link; link.innerHTML = `${p.linkLabel || 'Buka Proyek'} <i class="bi bi-box-arrow-up-right"></i>`; }
    modal.show();
  });
}

/* ---------- 12. KARTU ID (BALIK) ---------- */
function setupIdCard() {
  const card = $('#idCard');
  const flip = () => { card.classList.toggle('flipped'); card.setAttribute('aria-pressed', card.classList.contains('flipped')); };
  card.addEventListener('click', (e) => { if (!e.target.closest('a')) flip(); });
  card.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); flip(); } });
}

/* ---------- 13. FORM KONTAK ---------- */
function setupContactForm() {
  const form = $('#contactForm'), box = $('#formAlert');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!form.checkValidity()) { form.classList.add('was-validated'); return; }
    const name = $('#cName').value.trim(), email = $('#cEmail').value.trim(), subject = $('#cSubject').value.trim(), msg = $('#cMessage').value.trim();
    const body = `Nama: ${name}\nEmail: ${email}\n\n${msg}`;
    window.location.href = `mailto:${PROFILE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    box.textContent = `Terima kasih, ${name}! Aplikasi email kamu akan terbuka dengan pesan yang sudah terisi. Tekan kirim di sana untuk menyelesaikan.`;
    box.classList.remove('d-none'); form.reset(); form.classList.remove('was-validated');
  });
}

document.addEventListener('DOMContentLoaded', () => {
  $('#year').textContent = new Date().getFullYear();
  $('#statProjects').dataset.target = PROJECTS.length;
  $('#statSkills').dataset.target = $$('[data-skill]').length;
  
  const safe = (fn) => { try { fn(); } catch (err) { console.error('Gagal menjalankan', fn.name, err); } };
  [setupTheme, setupNavbar, applyContactLinks, setupPhotos, setupSpotify, renderProjects, setupProjectFilter, setupProjectModal,
   setupScrollAnimations, setupSpace, setupPointer, setupCursor, setupIdCard, setupContactForm].forEach(safe);
});