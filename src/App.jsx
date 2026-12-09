import { useEffect, useRef, useState } from 'react';
import {
  ChevronDown,
  Clock,
  Coffee,
  Flame,
  Instagram,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  Sparkles,
  Sprout,
  Star,
  Timer,
  X,
} from 'lucide-react';

const WHATSAPP_URL = 'https://wa.me/6280000000000';
const WHATSAPP_ORDER_URL =
  'https://wa.me/6280000000000?text=Halo%20Kala%20Coffee%2C%20saya%20ingin%20memesan%20kopi.';

const NAV_LINKS = [
  { id: 'beranda', label: 'Beranda' },
  { id: 'tentang', label: 'Tentang' },
  { id: 'menu', label: 'Menu' },
  { id: 'galeri', label: 'Galeri' },
  { id: 'testimoni', label: 'Testimoni' },
  { id: 'lokasi', label: 'Lokasi' },
];

const HERO_WORDS = [
  { text: 'Ngopi', delay: '0.06s' },
  { text: 'Pelan,', delay: '0.18s' },
  { text: 'Waktu', delay: '0.32s', lineBreak: true },
  { text: 'Berhenti.', delay: '0.46s', accent: true },
];

const MARQUEE_ITEMS = [
  'Single Origin',
  'Manual Brew',
  'Freshly Roasted',
  'Diseduh Pelan',
  'Biji Lokal Indonesia',
];

const VALUES = [
  {
    icon: Sprout,
    title: 'Biji Pilihan',
    description:
      'Dipetik dari petani lokal Gayo, Kintamani, dan Toraja dengan karakter rasa yang terjaga.',
  },
  {
    icon: Flame,
    title: 'Roast Sendiri',
    description:
      'Disangrai dalam batch kecil tiap minggu agar aroma dan kesegaran tiap biji selalu prima.',
  },
  {
    icon: Timer,
    title: 'Diseduh Pelan',
    description:
      'Manual brew dengan takaran dan suhu presisi — tanpa terburu-buru, demi rasa yang utuh.',
  },
];

const MENU_FILTERS = ['Semua', 'Panas', 'Dingin', 'Non-Kopi'];

const MENU_ITEMS = [
  {
    id: 'es-kopi-kala',
    name: 'Es Kopi Kala',
    description:
      'Racikan signature Kala dengan espresso house blend, gula aren murni, dan susu segar dingin.',
    price: 'Rp 22.000',
    tag: 'Best Seller',
    category: 'Dingin',
    image:
      'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?q=80&w=1200&auto=format&fit=crop',
    alt: 'Segelas Es Kopi Kala dingin dengan perpaduan susu dan gula aren',
  },
  {
    id: 'v60-gayo-wine',
    name: 'V60 Gayo Wine',
    description:
      'Single origin Aceh Gayo diseduh manual pour-over — aroma fruity yang bersih dengan sentuhan winey.',
    price: 'Rp 32.000',
    tag: 'Signature',
    category: 'Panas',
    image:
      'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=1200&auto=format&fit=crop',
    alt: 'Seduhan kopi manual brew V60 Gayo Wine hangat',
  },
  {
    id: 'butterscotch-latte',
    name: 'Butterscotch Latte',
    description:
      'Espresso lembut berpadu saus butterscotch buatan sendiri dan susu steamed yang halus.',
    price: 'Rp 28.000',
    tag: 'Signature',
    category: 'Panas',
    image:
      'https://images.unsplash.com/photo-1541167760496-1628856ab772?q=80&w=1200&auto=format&fit=crop',
    alt: 'Secangkir Butterscotch Latte panas dengan latte art lembut',
  },
  {
    id: 'es-kopi-susu-gula-aren',
    name: 'Es Kopi Susu Gula Aren',
    description:
      'Klasik, creamy, dan seimbang — teman pas untuk menemani obrolan sore atau kerja santai.',
    price: 'Rp 18.000',
    tag: 'Best Seller',
    category: 'Dingin',
    image:
      'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?q=80&w=1200&auto=format&fit=crop',
    alt: 'Es Kopi Susu Gula Aren klasik dalam gelas dingin',
  },
  {
    id: 'matcha-latte',
    name: 'Matcha Latte',
    description:
      'Bubuk matcha seremonial pilihan dikocok lembut bersama susu segar — earthy, manis tipis, menenangkan.',
    price: 'Rp 26.000',
    tag: 'Non-Kopi',
    category: 'Non-Kopi',
    image:
      'https://images.unsplash.com/photo-1515823064-d6e0c04616a7?q=80&w=1200&auto=format&fit=crop',
    alt: 'Matcha Latte hijau lembut dalam gelas',
  },
  {
    id: 'croissant-butter',
    name: 'Croissant Butter',
    description:
      'Berlapis renyah di luar, lembut dan buttery di dalam — dipanggang hangat tiap pagi sebelum kedai buka.',
    price: 'Rp 20.000',
    tag: 'Baru',
    category: 'Non-Kopi',
    image:
      'https://images.unsplash.com/photo-1555507036-ab1f4038808a?q=80&w=1200&auto=format&fit=crop',
    alt: 'Croissant Butter panggang keemasan yang renyah',
  },
];

const BREW_STEPS = [
  {
    number: '01',
    icon: Sprout,
    title: 'Pilih Biji',
    subtitle: 'Single origin pilihan minggu ini',
    description:
      'Kami memilih lot panen terbaik dari petani Nusantara — mulai dari Gayo, Kintamani, hingga Toraja — lalu mencicipinya bersama sebelum masuk ke bar.',
  },
  {
    number: '02',
    icon: Flame,
    title: 'Roast & Giling',
    subtitle: 'Fresh, digiling saat dipesan',
    description:
      'Biji disangrai ringan hingga sedang dalam jumlah terbatas tiap pekan, lalu digiling tepat sesaat sebelum diseduh agar minyak aromatiknya tidak menguap.',
  },
  {
    number: '03',
    icon: Coffee,
    title: 'Seduh Pelan',
    subtitle: 'V60 / espresso dengan takaran presisi',
    description:
      'Air bersuhu terjaga dituang perlahan mengikuti ritme ekstraksi. Tiga menit yang tenang menghasilkan cangkir kopi yang jujur dan bersih.',
  },
];

const GALLERY_ITEMS = [
  {
    image:
      'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?q=80&w=1200&auto=format&fit=crop',
    title: 'Sudut Kayu yang Tenang',
    caption: 'Interior hangat dengan pencahayaan lembut untuk melambat sejenak.',
  },
  {
    image:
      'https://images.unsplash.com/photo-1442512595331-e89e73853f31?q=80&w=1200&auto=format&fit=crop',
    title: 'Ritual di Meja Bar',
    caption: 'Barista menakar setiap gram kopi dengan penuh perhatian.',
  },
  {
    image:
      'https://images.unsplash.com/photo-1511920170033-f8396924c348?q=80&w=1200&auto=format&fit=crop',
    title: 'Tuangan Pagi',
    caption: 'Susu steamed bertekstur halus di atas espresso segar.',
  },
  {
    image:
      'https://images.unsplash.com/photo-1447933601403-0c6688de566e?q=80&w=1200&auto=format&fit=crop',
    title: 'Biji Sangrai Mingguan',
    caption: 'Arabika pilihan Nusantara yang disangrai dalam batch kecil.',
  },
  {
    image:
      'https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=1200&auto=format&fit=crop',
    title: 'Suasana Sore di Kala',
    caption: 'Ruang lega untuk membaca, menulis, atau mengobrol tanpa dikejar jam.',
  },
  {
    image:
      'https://images.unsplash.com/photo-1498804103079-a6351b050096?q=80&w=1200&auto=format&fit=crop',
    title: 'Teman Jeda Harian',
    caption: 'Aroma kopi baru seduh yang menyambut begitu pintu dibuka.',
  },
];

const TESTIMONIALS = [
  {
    name: 'Nadia Kusuma',
    role: 'Penulis Lepas',
    quote:
      'Setiap kali kepala terasa penuh, saya selalu kembali ke sudut dekat jendela di Kala. Es Kopi Kala-nya lembut, gula arennya tidak berlebihan, dan suasananya benar-benar bikin lupa waktu.',
    favorite: 'Es Kopi Kala',
  },
  {
    name: 'Raka Pratama',
    role: 'Arsitek',
    quote:
      'V60 Gayo Wine di sini salah satu yang paling rapi seduhannya. Baristanya sabar menjelaskan karakter biji tanpa terasa menggurui. Tempat yang nyaman untuk duduk pelan di akhir pekan.',
    favorite: 'V60 Gayo Wine',
  },
  {
    name: 'Dinda Maharani',
    role: 'Desainer Produk',
    quote:
      'Suka banget dengan ritme kedai ini — musiknya pelan, aromanya hangat, dan Croissant Butter yang keluar pagi hari cocok sekali dipasangkan dengan Es Kopi Kala.',
    favorite: 'Es Kopi Kala & Croissant',
  },
];

function Reveal({ children, className = '', delay = 0 }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
      className={`reveal ${visible ? 'is-visible' : ''} ${className}`}
    >
      {children}
    </div>
  );
}

function BrandMark({ compact = false }) {
  return (
    <span className="inline-flex items-center gap-3">
      <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#C08A3E]/55 bg-[#2B1B12] text-[#C08A3E] shadow-sm">
        <Clock className="h-[18px] w-[18px]" strokeWidth={1.9} />
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={`font-display font-semibold tracking-tight text-[#F7F0E6] ${
            compact ? 'text-lg' : 'text-xl'
          }`}
        >
          Kala Coffee
        </span>
        {!compact && (
          <span className="mt-1 text-[13px] font-semibold tracking-wide text-[#F7F0E6]">
            Specialty Coffee
          </span>
        )}
      </span>
    </span>
  );
}

function TikTokIcon({ className = 'h-4 w-4' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
    </svg>
  );
}

function DummyMapPanel() {
  return (
    <div className="relative overflow-hidden rounded-3xl border border-[#1E140F]/10 bg-[#E8DCC8] shadow-lg shadow-[#1E140F]/5">
      {/* Header strip inside the styled map panel */}
      <div className="flex items-center justify-between border-b border-[#1E140F]/10 bg-[#EFE4D2] px-5 py-3.5">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-[#C08A3E]" />
          <span className="text-sm font-semibold text-[#1E140F]">
            Peta Contoh
          </span>
        </div>
        <span className="rounded-full bg-[#1E140F]/8 px-3 py-1 text-xs font-medium text-[#5C473B]">
          Lokasi Fiktif
        </span>
      </div>

      {/* Illustrative coffee-house vector street map */}
      <div className="relative aspect-[4/3] w-full sm:aspect-[16/11] lg:aspect-[4/3]">
        <svg
          viewBox="0 0 600 450"
          className="h-full w-full"
          role="img"
          aria-label="Peta Contoh lokasi fiktif Kala Coffee di Jl. Contoh No. 00, Kota Fiktif"
        >
          <defs>
            <pattern
              id="mapGrid"
              width="40"
              height="40"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 40 0 L 0 0 0 40"
                fill="none"
                stroke="#1E140F"
                strokeOpacity="0.04"
                strokeWidth="1"
              />
            </pattern>
          </defs>

          {/* Warm parchment base */}
          <rect width="600" height="450" fill="#F2E7D5" />
          <rect width="600" height="450" fill="url(#mapGrid)" />

          {/* City blocks & warm green park shapes */}
          <rect x="42" y="36" width="136" height="96" rx="14" fill="#E6D8C2" />
          <rect x="206" y="34" width="166" height="82" rx="14" fill="#DDD0BA" />
          <rect x="404" y="42" width="152" height="106" rx="16" fill="#D5DEC8" opacity="0.72" />
          <rect x="44" y="164" width="128" height="122" rx="14" fill="#E6D8C2" />
          <rect x="412" y="182" width="144" height="104" rx="14" fill="#E6D8C2" />
          <rect x="52" y="318" width="152" height="96" rx="14" fill="#DDD0BA" />
          <rect x="234" y="324" width="148" height="90" rx="14" fill="#D5DEC8" opacity="0.6" />
          <rect x="412" y="316" width="144" height="98" rx="14" fill="#E6D8C2" />

          {/* Subtle river curve */}
          <path
            d="M -20 390 C 90 365, 130 430, 260 415 C 390 400, 470 345, 620 375"
            fill="none"
            stroke="#C9D5D3"
            strokeWidth="22"
            strokeLinecap="round"
            opacity="0.75"
          />

          {/* Secondary roads */}
          <path
            d="M 192 0 L 192 450 M 390 0 L 390 450 M 0 148 L 600 148 M 0 300 L 600 300"
            fill="none"
            stroke="#FBF6EE"
            strokeWidth="16"
          />
          <path
            d="M 192 0 L 192 450 M 390 0 L 390 450 M 0 148 L 600 148 M 0 300 L 600 300"
            fill="none"
            stroke="#D6C4AA"
            strokeWidth="1.2"
          />

          {/* Primary avenue: Jl. Contoh */}
          <path
            d="M -10 232 C 140 226, 260 228, 390 225 C 475 223, 540 210, 615 198"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="24"
            strokeLinecap="round"
          />
          <path
            d="M -10 232 C 140 226, 260 228, 390 225 C 475 223, 540 210, 615 198"
            fill="none"
            stroke="#C08A3E"
            strokeOpacity="0.45"
            strokeWidth="2"
            strokeDasharray="6 8"
          />

          {/* Street labels */}
          <text
            x="78"
            y="236"
            fill="#5C473B"
            fontSize="11"
            fontWeight="600"
            fontFamily="Manrope, sans-serif"
          >
            Jl. Contoh
          </text>
          <text
            x="434"
            y="99"
            fill="#4F5D46"
            fontSize="11"
            fontWeight="600"
            fontFamily="Manrope, sans-serif"
          >
            Taman Teduh
          </text>
          <text
            x="248"
            y="374"
            fill="#4F5D46"
            fontSize="10.5"
            fontWeight="600"
            fontFamily="Manrope, sans-serif"
          >
            Lapangan Senja
          </text>

          {/* Compass rose */}
          <g transform="translate(534, 62)">
            <circle cx="0" cy="0" r="20" fill="#F7F0E6" stroke="#1E140F" strokeOpacity="0.14" />
            <path d="M 0 -12 L 4 0 L 0 -3 L -4 0 Z" fill="#C08A3E" />
            <path d="M 0 12 L 4 0 L 0 3 L -4 0 Z" fill="#1E140F" opacity="0.35" />
            <text
              x="0"
              y="-14"
              textAnchor="middle"
              fill="#1E140F"
              fontSize="8"
              fontWeight="700"
              fontFamily="Manrope, sans-serif"
            >
              U
            </text>
          </g>

          {/* Kala Coffee pin pulse ring */}
          <circle cx="294" cy="218" r="36" fill="#C08A3E" opacity="0.14" />
          <circle cx="294" cy="218" r="20" fill="#C08A3E" opacity="0.22" />

          {/* Kala Coffee pin marker */}
          <g transform="translate(294, 218)">
            <path
              d="M 0 0 C -12 -14 -18 -24 -18 -34 A 18 18 0 1 1 18 -34 C 18 -24 12 -14 0 0 Z"
              fill="#1E140F"
              stroke="#F7F0E6"
              strokeWidth="2.5"
            />
            <circle cx="0" cy="-34" r="6.5" fill="#C08A3E" />
          </g>
        </svg>

        {/* Floating location badge */}
        <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#1E140F]/10 bg-[#1E140F]/92 px-4 py-3 text-[#F7F0E6] shadow-md backdrop-blur-sm sm:right-auto sm:max-w-xs">
          <div className="flex items-start gap-3">
            <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#C08A3E]/20 text-[#C08A3E]">
              <MapPin className="h-4 w-4" />
            </span>
            <div>
              <p className="font-display text-sm font-semibold text-[#F7F0E6]">
                Kala Coffee — Peta Contoh
              </p>
              <p className="text-xs text-[#D5C5B0]">
                Jl. Contoh No. 00, Kota Fiktif
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('beranda');
  const [activeFilter, setActiveFilter] = useState('Semua');

  // Track sticky navbar scroll state
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close mobile menu on Escape
  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileMenuOpen]);

  // Track active navigation section via IntersectionObserver
  useEffect(() => {
    const sections = NAV_LINKS.map((link) => document.getElementById(link.id)).filter(Boolean);
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntries = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visibleEntries.length > 0) {
          setActiveSection(visibleEntries[0].target.id);
        }
      },
      {
        rootMargin: '-28% 0px -52% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const filteredMenu =
    activeFilter === 'Semua'
      ? MENU_ITEMS
      : MENU_ITEMS.filter((item) => item.category === activeFilter);

  const getTagClasses = (tag) => {
    if (tag === 'Best Seller') {
      return 'bg-[#C08A3E] text-[#1E140F]';
    }
    if (tag === 'Signature') {
      return 'bg-[#1E140F] text-[#F7F0E6]';
    }
    if (tag === 'Baru') {
      return 'bg-[#2B1B12] text-[#E8DCC8]';
    }
    return 'bg-[#E8DCC8] text-[#1E140F]';
  };

  return (
    <div className="min-h-screen bg-[#F7F0E6] text-[#1E140F] overflow-x-clip">
      {/* Sticky Navbar */}
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled || mobileMenuOpen
            ? 'border-b border-[#F7F0E6]/10 bg-[#1E140F]/90 shadow-lg shadow-[#1E140F]/20 backdrop-blur-md'
            : 'bg-transparent'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
          <a
            href="#beranda"
            aria-label="Kala Coffee — kembali ke beranda"
            className="rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C08A3E]"
          >
            <BrandMark />
          </a>

          {/* Desktop Navigation */}
          <nav
            aria-label="Navigasi utama"
            className="hidden items-center gap-1 lg:flex"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative rounded-full px-4 py-2 text-sm font-medium transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C08A3E] ${
                    isActive
                      ? 'text-[#F7F0E6]'
                      : 'text-[#D5C5B0] hover:text-[#F7F0E6]'
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute bottom-1 left-4 right-4 h-0.5 rounded-full bg-[#C08A3E] transition-all duration-300 ${
                      isActive ? 'opacity-100 scale-x-100' : 'opacity-0 scale-x-0'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:block">
            <a
              href={WHATSAPP_ORDER_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#C08A3E] px-5 py-2.5 text-sm font-semibold text-[#1E140F] shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#d19a4c] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F7F0E6]"
            >
              <MessageCircle className="h-4 w-4" />
              Pesan Sekarang
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav"
            aria-label={mobileMenuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#F7F0E6]/15 bg-[#2B1B12]/75 text-[#F7F0E6] transition-colors hover:border-[#C08A3E]/60 hover:text-[#C08A3E] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C08A3E] lg:hidden"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Mobile Drawer */}
        <div
          id="mobile-nav"
          className={`overflow-hidden transition-all duration-300 lg:hidden ${
            mobileMenuOpen ? 'max-h-[460px] opacity-100' : 'max-h-0 opacity-0'
          }`}
        >
          <nav
            aria-label="Navigasi seluler"
            className="border-t border-[#F7F0E6]/10 bg-[#1E140F]/98 px-5 pb-6 pt-3 sm:px-8"
          >
            <ul className="space-y-1">
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <li key={link.id}>
                    <a
                      href={`#${link.id}`}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`flex items-center justify-between rounded-xl px-4 py-3 text-base font-medium transition-colors ${
                        isActive
                          ? 'bg-[#2B1B12] text-[#C08A3E]'
                          : 'text-[#F7F0E6]/85 hover:bg-[#2B1B12]/60 hover:text-[#F7F0E6]'
                      }`}
                    >
                      <span>{link.label}</span>
                      {isActive && (
                        <span className="h-2 w-2 rounded-full bg-[#C08A3E]" />
                      )}
                    </a>
                  </li>
                );
              })}
            </ul>
            <a
              href={WHATSAPP_ORDER_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-[#C08A3E] px-5 py-3 text-sm font-semibold text-[#1E140F] transition-colors hover:bg-[#d19a4c]"
            >
              <MessageCircle className="h-4 w-4" />
              Pesan Sekarang
            </a>
          </nav>
        </div>
      </header>

      <main>
        {/* Hero Section */}
        <section
          id="beranda"
          className="grain-dark relative flex min-h-screen flex-col justify-between bg-[#1E140F] pb-7 pt-24 text-[#F7F0E6] sm:pb-9 sm:pt-28"
        >
          {/* Warm ambient espresso vignette (no purple/blue) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 overflow-hidden"
          >
            <div className="absolute -left-24 top-1/4 h-96 w-96 rounded-full bg-[#C08A3E]/10 blur-3xl" />
            <div className="absolute bottom-0 right-0 h-[28rem] w-[28rem] rounded-full bg-[#2B1B12]/90 blur-3xl" />
          </div>

          <div className="flex flex-1 items-center py-8 sm:py-10 lg:py-12">
            <div className="mx-auto grid w-full max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10">
            {/* Left Copy */}
            <div className="lg:col-span-6 xl:col-span-6">
              <p className="inline-flex items-center gap-2.5 rounded-full border border-[#C08A3E]/30 bg-[#2B1B12]/80 px-4 py-1.5 text-xs font-medium text-[#E8DCC8] sm:text-sm">
                <span className="h-1.5 w-1.5 rounded-full bg-[#C08A3E]" />
                Specialty Coffee — Sejak 2024
              </p>

              <h1 className="mt-6 font-display text-[2.65rem] font-medium leading-[1.06] tracking-tight text-[#F7F0E6] sm:text-6xl lg:text-[4.15rem]">
                {HERO_WORDS.map((word, index) => (
                  <span key={`${word.text}-${index}`}>
                    {word.lineBreak && <br />}
                    <span
                      style={{ animationDelay: word.delay }}
                      className={`hero-word ${
                        word.accent ? 'italic text-[#C08A3E]' : ''
                      }`}
                    >
                      {word.text}
                    </span>{' '}
                  </span>
                ))}
              </h1>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-[#D5C5B0] sm:text-lg">
                Kala Coffee menyeduh biji pilihan dari petani lokal Indonesia —
                diseduh pelan, dinikmati tanpa buru-buru.
              </p>

              {/* Hero CTAs */}
              <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
                <a
                  href="#menu"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#C08A3E] px-7 py-3.5 text-sm font-semibold text-[#1E140F] shadow-lg shadow-[#1E140F]/30 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#d19a4c] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F7F0E6] sm:text-base"
                >
                  Lihat Menu Andalan
                </a>
                <a
                  href={WHATSAPP_ORDER_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[#E8DCC8]/30 bg-[#2B1B12]/60 px-7 py-3.5 text-sm font-semibold text-[#F7F0E6] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#C08A3E] hover:bg-[#2B1B12] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C08A3E] sm:text-base"
                >
                  <MessageCircle className="h-4 w-4 text-[#C08A3E]" />
                  Pesan via WhatsApp
                </a>
              </div>

              {/* Stats Row */}
              <div className="mt-10 border-t border-[#F7F0E6]/12 pt-6">
                <p className="flex flex-wrap items-center gap-x-3 gap-y-2 text-xs font-medium text-[#E8DCC8]/90 sm:text-sm">
                  <span className="inline-flex items-center gap-2">
                    <span className="font-display text-base font-semibold text-[#C08A3E]">
                      12+
                    </span>
                    Single Origin
                  </span>
                  <span aria-hidden="true" className="text-[#C08A3E]/60">
                    •
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <span className="font-display text-base font-semibold text-[#C08A3E]">
                      100%
                    </span>
                    Arabika
                  </span>
                  <span aria-hidden="true" className="text-[#C08A3E]/60">
                    •
                  </span>
                  <span>Diseduh Manual</span>
                </p>
              </div>
            </div>

            {/* Right Editorial Coffee Frame */}
            <div className="lg:col-span-6 xl:col-span-6">
              <div className="relative mx-auto max-w-lg lg:max-w-none">
                <div className="relative overflow-hidden rounded-3xl border border-[#F7F0E6]/12 bg-[#2B1B12] shadow-2xl shadow-black/40">
                  <img
                    src="https://images.unsplash.com/photo-1512568400610-62da28bc8a13?q=80&w=1200&auto=format&fit=crop"
                    alt="Secangkir kopi specialty hangat dengan latte art di atas biji kopi sangrai Kala Coffee"
                    className="aspect-[4/4.2] w-full object-cover object-[50%_46%] transition-transform duration-700 hover:scale-[1.03] sm:aspect-[4/3.6]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1E140F]/75 via-[#1E140F]/10 to-transparent"
                  />
                  {/* Grounded roast batch card inside frame */}
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-3 rounded-2xl border border-[#F7F0E6]/15 bg-[#1E140F]/82 px-4 py-3.5 backdrop-blur-md sm:bottom-6 sm:left-6 sm:right-6 sm:px-5">
                    <div>
                      <p className="text-xs text-[#D5C5B0]">Seduhan Minggu Ini</p>
                      <p className="font-display text-base font-medium text-[#F7F0E6] sm:text-lg">
                        Aceh Gayo Wine &amp; Bali Kintamani
                      </p>
                    </div>
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#C08A3E]/20 text-[#C08A3E]">
                      <Clock className="h-5 w-5" />
                    </span>
                  </div>
                </div>
              </div>
            </div>
            </div>
          </div>

          {/* Subtle Scroll Indicator */}
          <div className="flex justify-center pt-2">
            <a
              href="#tentang"
              aria-label="Gulir ke bagian berikutnya"
              className="group inline-flex flex-col items-center gap-1.5 rounded-full p-2 text-[#E8DCC8]/75 transition-colors hover:text-[#C08A3E] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C08A3E]"
            >
              <span
                aria-hidden="true"
                className="flex h-8 w-5 items-start justify-center rounded-full border border-[#E8DCC8]/35 p-1 transition-colors group-hover:border-[#C08A3E]/70"
              >
                <span className="scroll-hint h-1.5 w-1 rounded-full bg-[#C08A3E]" />
              </span>
              <ChevronDown
                aria-hidden="true"
                className="scroll-hint h-4 w-4 text-[#E8DCC8]/70 transition-colors group-hover:text-[#C08A3E]"
              />
            </a>
          </div>
        </section>

        {/* Marquee Strip */}
        <div
          aria-label="Keunggulan Kala Coffee"
          className="marquee-wrap overflow-hidden border-y border-[#C08A3E]/25 bg-[#2B1B12] py-4 text-[#F7F0E6]"
        >
          <div className="marquee-track">
            {[0, 1].map((dup) => (
              <div
                key={dup}
                aria-hidden={dup === 1}
                className="flex shrink-0 items-center"
              >
                {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
                  <span
                    key={`${dup}-${idx}`}
                    className="inline-flex items-center whitespace-nowrap px-4 font-display text-base tracking-wide text-[#E8DCC8] sm:px-6 sm:text-lg"
                  >
                    {item}
                    <span className="ml-8 text-[#C08A3E] sm:ml-12">•</span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Tentang Kami */}
        <section id="tentang" className="bg-[#F7F0E6] pb-20 pt-12 sm:pb-24 sm:pt-16">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
              {/* Photo Column */}
              <Reveal className="lg:col-span-5">
                <div className="relative">
                  <div className="overflow-hidden rounded-3xl bg-[#E8DCC8] shadow-xl shadow-[#1E140F]/10">
                    <img
                      src="https://images.unsplash.com/photo-1442512595331-e89e73853f31?q=80&w=1200&auto=format&fit=crop"
                      alt="Barista Kala Coffee menyeduh kopi dengan tenang"
                      loading="lazy"
                      className="aspect-[4/5] w-full object-cover"
                    />
                  </div>
                  <div className="mt-4 rounded-2xl border border-[#1E140F]/8 bg-[#E8DCC8] px-5 py-4 sm:absolute sm:bottom-4 sm:right-4 sm:mt-0 sm:max-w-[260px] sm:shadow-lg sm:shadow-[#1E140F]/15 lg:-bottom-6 lg:-right-6">
                    <p className="font-display text-lg font-semibold text-[#1E140F]">
                      “Kala” berarti waktu.
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#5C473B]">
                      Sebuah jeda hangat di tengah hari yang berjalan terlalu cepat.
                    </p>
                  </div>
                </div>
              </Reveal>

              {/* Text Column */}
              <div className="lg:col-span-7">
                <Reveal>
                  <p className="text-sm font-semibold text-[#C08A3E]">
                    Tentang Kami
                  </p>
                  <h2 className="mt-3 font-display text-3xl font-medium leading-tight text-[#1E140F] sm:text-4xl lg:text-[2.75rem]">
                    Kopi terbaik selalu meminta satu hal: waktu.
                  </h2>
                  <p className="mt-5 max-w-[60ch] text-base leading-relaxed text-[#5C473B] sm:text-lg">
                    Kala lahir dari keyakinan bahwa kopi terbaik butuh waktu — dari
                    memilih biji langsung bersama petani, memanggangnya perlahan dalam
                    batch kecil, sampai menyeduhnya dengan ritme yang tenang.
                  </p>
                  <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-[#5C473B]">
                    Di meja kayu kami, tidak ada antrean yang mendesak. Hanya aroma
                    kopi segar, percakapan pelan, dan ruang untuk berhenti sejenak
                    dengan setiap tegukan.
                  </p>
                </Reveal>

                {/* 3 Value Cards */}
                <div className="mt-10 grid gap-4 sm:grid-cols-3">
                  {VALUES.map((val, idx) => {
                    const Icon = val.icon;
                    return (
                      <Reveal key={val.title} delay={idx * 90}>
                        <div className="h-full rounded-2xl border border-[#1E140F]/8 bg-[#E8DCC8]/75 p-5 transition-all duration-300 hover:-translate-y-1 hover:bg-[#E8DCC8] hover:shadow-md hover:shadow-[#1E140F]/8">
                          <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#1E140F] text-[#C08A3E]">
                            <Icon className="h-6 w-6" />
                          </span>
                          <h3 className="mt-4 font-display text-lg font-semibold text-[#1E140F]">
                            {val.title}
                          </h3>
                          <p className="mt-2 text-sm leading-relaxed text-[#5C473B]">
                            {val.description}
                          </p>
                        </div>
                      </Reveal>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Menu Andalan */}
        <section
          id="menu"
          className="border-t border-[#1E140F]/8 bg-[#EFE6D7] py-20 sm:py-28"
        >
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <Reveal>
              <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
                <div className="max-w-xl">
                  <p className="text-sm font-semibold text-[#C08A3E]">
                    Menu Andalan
                  </p>
                  <h2 className="mt-3 font-display text-3xl font-medium leading-tight text-[#1E140F] sm:text-4xl lg:text-[2.75rem]">
                    Diseduh segar, disajikan hangat maupun dingin.
                  </h2>
                </div>

                {/* Filter Controls */}
                <div
                  role="tablist"
                  aria-label="Filter kategori menu"
                  className="flex flex-wrap gap-2"
                >
                  {MENU_FILTERS.map((filter) => {
                    const selected = activeFilter === filter;
                    return (
                      <button
                        key={filter}
                        type="button"
                        role="tab"
                        aria-selected={selected}
                        onClick={() => setActiveFilter(filter)}
                        className={`rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C08A3E] ${
                          selected
                            ? 'bg-[#1E140F] text-[#F7F0E6] shadow-sm'
                            : 'border border-[#1E140F]/12 bg-[#F7F0E6] text-[#5C473B] hover:border-[#C08A3E] hover:text-[#1E140F]'
                        }`}
                      >
                        {filter}
                      </button>
                    );
                  })}
                </div>
              </div>
            </Reveal>

            {/* Menu Grid */}
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredMenu.map((item) => (
                <article
                  key={item.id}
                  className="group flex flex-col overflow-hidden rounded-3xl border border-[#1E140F]/8 bg-[#F7F0E6] shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-[#1E140F]/10"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-[#E8DCC8]">
                    <img
                      src={item.image}
                      alt={item.alt}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span
                      className={`absolute left-4 top-4 rounded-full px-3.5 py-1 text-xs font-semibold shadow-sm ${getTagClasses(
                        item.tag
                      )}`}
                    >
                      {item.tag}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="font-display text-xl font-semibold text-[#1E140F]">
                        {item.name}
                      </h3>
                      <span className="shrink-0 font-display text-lg font-semibold text-[#A6732C]">
                        {item.price}
                      </span>
                    </div>

                    <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#5C473B]">
                      {item.description}
                    </p>

                    <div className="mt-5 flex items-center justify-between border-t border-[#1E140F]/8 pt-4">
                      <span className="text-xs font-medium text-[#5C473B]">
                        Kategori: {item.category}
                      </span>
                      <a
                        href={`${WHATSAPP_URL}?text=${encodeURIComponent(
                          `Halo Kala Coffee, saya ingin pesan ${item.name} (${item.price}).`
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1E140F] transition-colors hover:text-[#A6732C]"
                      >
                        <MessageCircle className="h-3.5 w-3.5 text-[#C08A3E]" />
                        Pesan menu ini
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Cara Kami Menyeduh (3 Steps) */}
        <section className="grain-dark bg-[#1E140F] py-20 text-[#F7F0E6] sm:py-28">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <Reveal>
              <div className="max-w-2xl">
                <p className="text-sm font-semibold text-[#C08A3E]">
                  Cara Kami Menyeduh
                </p>
                <h2 className="mt-3 font-display text-3xl font-medium leading-tight text-[#F7F0E6] sm:text-4xl lg:text-[2.75rem]">
                  Tiga langkah sabar sebelum sampai ke tanganmu.
                </h2>
              </div>
            </Reveal>

            <div className="relative mt-14 grid gap-6 md:grid-cols-3">
              {/* Subtle horizontal connector line on desktop */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-16 right-16 top-14 hidden h-px bg-[#C08A3E]/25 md:block"
              />

              {BREW_STEPS.map((step, idx) => {
                const Icon = step.icon;
                return (
                  <Reveal key={step.number} delay={idx * 110}>
                    <div className="relative flex h-full flex-col rounded-3xl border border-[#F7F0E6]/10 bg-[#2B1B12]/90 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#C08A3E]/40">
                      <div className="flex items-center justify-between">
                        <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#1E140F] text-[#C08A3E] ring-1 ring-[#C08A3E]/30">
                          <Icon className="h-5 w-5" />
                        </span>
                        <span className="font-display text-3xl font-medium text-[#C08A3E]/45">
                          {step.number}
                        </span>
                      </div>

                      <h3 className="mt-6 font-display text-2xl font-medium text-[#F7F0E6]">
                        {step.title}
                      </h3>
                      <p className="mt-1 text-sm font-medium text-[#C08A3E]">
                        {step.subtitle}
                      </p>
                      <p className="mt-4 text-sm leading-relaxed text-[#D5C5B0]">
                        {step.description}
                      </p>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* Galeri */}
        <section id="galeri" className="bg-[#F7F0E6] py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <Reveal>
              <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
                <div className="max-w-xl">
                  <p className="text-sm font-semibold text-[#C08A3E]">Galeri</p>
                  <h2 className="mt-3 font-display text-3xl font-medium leading-tight text-[#1E140F] sm:text-4xl lg:text-[2.75rem]">
                    Potongan suasana dari balik meja seduh.
                  </h2>
                </div>
                <p className="max-w-sm text-sm leading-relaxed text-[#5C473B]">
                  Cahaya pagi, uap kopi hangat, dan sudut tenang yang selalu
                  menunggu kepulanganmu.
                </p>
              </div>
            </Reveal>

            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {GALLERY_ITEMS.map((photo, idx) => (
                <Reveal key={photo.title} delay={(idx % 3) * 80}>
                  <figure className="group relative overflow-hidden rounded-3xl bg-[#E8DCC8] shadow-sm transition-shadow duration-300 hover:shadow-xl hover:shadow-[#1E140F]/15">
                    <div className="aspect-[4/3] overflow-hidden">
                      <img
                        src={photo.image}
                        alt={`${photo.title} — ${photo.caption}`}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-108"
                      />
                    </div>
                    <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#1E140F]/90 via-[#1E140F]/55 to-transparent p-5 pt-12 text-[#F7F0E6]">
                      <p className="font-display text-lg font-medium">
                        {photo.title}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-[#E8DCC8]/90">
                        {photo.caption}
                      </p>
                    </figcaption>
                  </figure>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Testimoni */}
        <section
          id="testimoni"
          className="border-y border-[#1E140F]/8 bg-[#E8DCC8]/55 py-20 sm:py-28"
        >
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <Reveal>
              <div className="mx-auto max-w-2xl text-center">
                <p className="text-sm font-semibold text-[#A6732C]">Testimoni</p>
                <h2 className="mt-3 font-display text-3xl font-medium leading-tight text-[#1E140F] sm:text-4xl lg:text-[2.75rem]">
                  Cerita dari mereka yang mampir melambat.
                </h2>
              </div>
            </Reveal>

            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {TESTIMONIALS.map((item, idx) => (
                <Reveal key={item.name} delay={idx * 90}>
                  <article className="flex h-full flex-col rounded-3xl border border-[#1E140F]/8 bg-[#F7F0E6] p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-[#1E140F]/8">
                    <div
                      className="flex items-center gap-1 text-[#C08A3E]"
                      aria-label="Penilaian 5 dari 5 bintang"
                    >
                      {[0, 1, 2, 3, 4].map((star) => (
                        <Star
                          key={star}
                          className="h-4 w-4 fill-[#C08A3E] text-[#C08A3E]"
                        />
                      ))}
                    </div>

                    <blockquote className="mt-5 flex-1 text-sm leading-relaxed text-[#1E140F]/90 sm:text-[15px]">
                      “{item.quote}”
                    </blockquote>

                    <div className="mt-6 flex items-center justify-between gap-3 border-t border-[#1E140F]/8 pt-4">
                      <div>
                        <p className="font-display text-base font-semibold text-[#1E140F]">
                          {item.name}
                        </p>
                        <p className="text-xs text-[#5C473B]">{item.role}</p>
                      </div>
                      <span className="rounded-full bg-[#E8DCC8] px-3 py-1 text-[11px] font-semibold text-[#2B1B12]">
                        {item.favorite}
                      </span>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Lokasi & Jam */}
        <section id="lokasi" className="bg-[#F7F0E6] py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-12">
              {/* Contact & Hours */}
              <Reveal className="lg:col-span-5">
                <p className="text-sm font-semibold text-[#C08A3E]">
                  Lokasi &amp; Jam Buka
                </p>
                <h2 className="mt-3 font-display text-3xl font-medium leading-tight text-[#1E140F] sm:text-4xl">
                  Singgah sejenak, meja hangat selalu siap.
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-[#5C473B] sm:text-base">
                  Datang sendiri membawa buku atau bersama teman lama — kami
                  menyeduh dari pagi hingga malam.
                </p>

                <dl className="mt-8 space-y-5">
                  <div className="flex items-start gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#E8DCC8] text-[#1E140F]">
                      <MapPin className="h-5 w-5 text-[#A6732C]" />
                    </span>
                    <div>
                      <dt className="text-xs font-semibold text-[#5C473B]">
                        Alamat (Contoh)
                      </dt>
                      <dd className="mt-0.5 font-medium text-[#1E140F]">
                        Jl. Contoh No. 00, Kota Fiktif
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#E8DCC8] text-[#1E140F]">
                      <Clock className="h-5 w-5 text-[#A6732C]" />
                    </span>
                    <div>
                      <dt className="text-xs font-semibold text-[#5C473B]">
                        Jam Buka (Contoh)
                      </dt>
                      <dd className="mt-0.5 font-medium text-[#1E140F]">
                        Senin–Minggu, 08.00–22.00 WIB
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#E8DCC8] text-[#1E140F]">
                      <Phone className="h-5 w-5 text-[#A6732C]" />
                    </span>
                    <div>
                      <dt className="text-xs font-semibold text-[#5C473B]">
                        Telepon / WhatsApp (Contoh)
                      </dt>
                      <dd className="mt-0.5">
                        <a
                          href={WHATSAPP_URL}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-medium text-[#1E140F] underline decoration-[#C08A3E]/50 underline-offset-4 transition-colors hover:text-[#A6732C]"
                        >
                          +62 800-0000-0000
                        </a>
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#E8DCC8] text-[#1E140F]">
                      <Instagram className="h-5 w-5 text-[#A6732C]" />
                    </span>
                    <div>
                      <dt className="text-xs font-semibold text-[#5C473B]">
                        Instagram (Contoh)
                      </dt>
                      <dd className="mt-0.5">
                        <a
                          href="https://instagram.com/kalacoffee.contoh"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-medium text-[#1E140F] underline decoration-[#C08A3E]/50 underline-offset-4 transition-colors hover:text-[#A6732C]"
                        >
                          @kalacoffee.contoh
                        </a>
                      </dd>
                    </div>
                  </div>
                </dl>

                {/* Fictional shop note */}
                <div className="mt-8 rounded-2xl border border-[#C08A3E]/30 bg-[#E8DCC8]/65 p-4 text-xs leading-relaxed text-[#5C473B]">
                  <p className="flex items-center gap-1.5 font-semibold text-[#1E140F]">
                    <Sparkles className="h-3.5 w-3.5 text-[#A6732C]" />
                    Catatan Kedai Fiktif
                  </p>
                  <p className="mt-1">
                    Kala Coffee adalah kedai kopi fiktif yang dibuat sebagai
                    proyek contoh. Alamat, nomor WhatsApp, akun media sosial,
                    dan jam buka di atas hanyalah data contoh.
                  </p>
                </div>
              </Reveal>

              {/* Styled Dummy Map Panel */}
              <Reveal className="lg:col-span-7" delay={100}>
                <DummyMapPanel />
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="grain-dark border-t border-[#F7F0E6]/10 bg-[#1E140F] text-[#F7F0E6]">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
          <div className="grid gap-10 md:grid-cols-12">
            {/* Brand & Tagline */}
            <div className="md:col-span-5">
              <BrandMark />
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#D5C5B0]">
                Ngopi pelan, waktu berhenti. Specialty coffee dari petani lokal
                Indonesia, diseduh dengan sabar untuk menemani jeda harimu.
              </p>
            </div>

            {/* Quick Links */}
            <div className="md:col-span-4">
              <h3 className="font-display text-base font-semibold text-[#F7F0E6]">
                Tautan Cepat
              </h3>
              <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm text-[#D5C5B0]">
                {NAV_LINKS.map((link) => (
                  <li key={link.id}>
                    <a
                      href={`#${link.id}`}
                      className="transition-colors hover:text-[#C08A3E]"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Social Icons */}
            <div className="md:col-span-3">
              <h3 className="font-display text-base font-semibold text-[#F7F0E6]">
                Ikuti Kala
              </h3>
              <p className="mt-3 text-xs text-[#D5C5B0]">
                Catatan roasting mingguan dan cerita seduhan baru.
              </p>
              <div className="mt-4 flex items-center gap-3">
                <a
                  href="https://instagram.com/kalacoffee.contoh"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram Kala Coffee"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[#F7F0E6]/15 bg-[#2B1B12] text-[#E8DCC8] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#C08A3E] hover:text-[#C08A3E]"
                >
                  <Instagram className="h-4 w-4" />
                </a>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp Kala Coffee"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[#F7F0E6]/15 bg-[#2B1B12] text-[#E8DCC8] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#C08A3E] hover:text-[#C08A3E]"
                >
                  <MessageCircle className="h-4 w-4" />
                </a>
                <a
                  href="https://tiktok.com/@kalacoffee.contoh"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="TikTok Kala Coffee"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[#F7F0E6]/15 bg-[#2B1B12] text-[#E8DCC8] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#C08A3E] hover:text-[#C08A3E]"
                >
                  <TikTokIcon className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>

          <div className="mt-12 flex flex-col gap-3 border-t border-[#F7F0E6]/10 pt-8 text-xs text-[#D5C5B0]/80 sm:flex-row sm:items-center sm:justify-between">
            <p>© 2026 Kala Coffee. Hak cipta dilindungi.</p>
            <p className="max-w-xl sm:text-right">
              Disclaimer: Kala Coffee adalah kedai kopi fiktif yang dibuat untuk
              keperluan contoh; seluruh alamat, nomor WhatsApp, dan detail kontak
              hanya bersifat ilustratif.
            </p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <a
        href={WHATSAPP_ORDER_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat dan pesan via WhatsApp Kala Coffee"
        className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 rounded-full bg-[#25D366] px-4 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#1E140F]/30 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1ebe5d] hover:shadow-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E140F] focus-visible:ring-offset-2 sm:bottom-6 sm:right-6 sm:px-5"
      >
        <MessageCircle className="h-5 w-5 shrink-0 fill-white/15" />
        <span className="hidden sm:inline">WhatsApp</span>
      </a>
    </div>
  );
}
