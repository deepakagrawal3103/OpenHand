import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  Search,
  Plus,
  ArrowRight,
  BookOpen,
  Laptop,
  Bike,
  Armchair,
  Wrench,
  Tag,
  MapPin,
  MessageCircle,
  Phone,
  Filter,
  CheckCircle2,
  X,
  Sparkles,
  ShoppingBag,
  Lock,
  UserCheck,
  Repeat,
  HeartPulse,
  Calendar,
  ShieldCheck,
  Clock,
  Video,
  Share2,
  Star,
} from 'lucide-react';
import { useLocality } from '../context/LocalityContext';
import { WhatsAppShareModal, ShareData } from '../components/ui/WhatsAppShareModal';
import { ReviewModal } from '../components/ui/ReviewModal';

const formatINR = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
});

export interface MarketItem {
  id: string;
  title: string;
  category: 'BOOKS' | 'ELECTRONICS' | 'MOBILITY' | 'HOSTEL' | 'TOOLS' | 'MEDICAL_RENTAL' | 'EVENT_GEAR';
  listingType: 'SALE' | 'RENT'; // Buy/Sell vs Community Rental
  price: number; // Purchase price OR Rental rate
  rentalPeriod?: 'day' | 'week' | 'month'; // e.g. /day, /month
  securityDeposit?: number; // Refundable deposit
  originalPrice?: number;
  condition: 'Like New' | 'Good' | 'Fair';
  description: string;
  sellerName: string;
  sellerContact: string;
  location: string;
  distance: string;
  imageUrl: string;
  postedAt: string;
  isSold?: boolean;
  isDemo?: boolean;
}

const INITIAL_ITEMS: MarketItem[] = [
  // --- UNCOMMON ITEMS FOR RENT (WHEELCHAIR, WALKER, MEDICAL & HEAVY GEAR) ---
  {
    id: 'rent-1',
    title: 'Senior Folding Mobility Walker (With Wheels & Comfort Grips)',
    category: 'MEDICAL_RENTAL',
    listingType: 'RENT',
    price: 30,
    rentalPeriod: 'day',
    securityDeposit: 400,
    condition: 'Like New',
    description: 'Height-adjustable reciprocal aluminium walker with dual front glide wheels and comfort handgrips. Fully disinfected and cleaned. Ideal for temporary fracture or post-surgery recovery without buying full price.',
    sellerName: 'Sunita Agrawal',
    sellerContact: '+91 98262 33441',
    location: 'Geeta Bhawan Square, Indore',
    distance: '0.8 km away',
    imageUrl: 'https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?w=700&auto=format&fit=crop&q=80',
    postedAt: '1 hour ago',
  },
  {
    id: 'rent-2',
    title: 'Karma Lightweight Folding Wheelchair (With Brakes & Footrest)',
    category: 'MEDICAL_RENTAL',
    listingType: 'RENT',
    price: 60,
    rentalPeriod: 'day',
    securityDeposit: 1000,
    condition: 'Like New',
    description: 'Compact foldable wheelchair with companion handbrakes, calf support strap, and solid rubber puncture-proof wheels. Easily fits inside any auto rickshaw or car trunk for hospital OPD visits.',
    sellerName: 'Dr. Neeraj Kulkarni',
    sellerContact: '+91 98260 77112',
    location: 'Old Palasia, Indore',
    distance: '1.2 km away',
    imageUrl: 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?w=700&auto=format&fit=crop&q=80',
    postedAt: '3 hours ago',
  },
  {
    id: 'rent-3',
    title: 'Philips EverFlo 5L Medical Oxygen Concentrator (Tested & Serviced)',
    category: 'MEDICAL_RENTAL',
    listingType: 'RENT',
    price: 180,
    rentalPeriod: 'day',
    securityDeposit: 2500,
    condition: 'Like New',
    description: 'Continuous medical oxygen purity up to 5 LPM with built-in purity indicator alarm. Quiet motor suitable for home care. Fresh sealed cannula and bubble humidifier bottle included.',
    sellerName: 'Rajesh Malviya',
    sellerContact: '+91 98264 55667',
    location: 'Anand Bazaar, Indore',
    distance: '1.7 km away',
    imageUrl: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=700&auto=format&fit=crop&q=80',
    postedAt: '5 hours ago',
  },
  {
    id: 'rent-4',
    title: 'Bosch Professional 800W Rotary Hammer Drill + 12pc SDS Bit Set',
    category: 'TOOLS',
    listingType: 'RENT',
    price: 120,
    rentalPeriod: 'day',
    securityDeposit: 800,
    condition: 'Good',
    description: 'Heavy-duty 800W hammer drill for concrete wall anchoring, cooler stand fabrication, and TV mount drilling. Includes 6mm, 8mm, 10mm SDS bits and chuck adapter. Don’t buy a ₹5,000 drill for a 2-hour job.',
    sellerName: 'Vikram Sharma',
    sellerContact: '+91 98263 44556',
    location: 'Bhawarkua Square, Indore',
    distance: '0.9 km away',
    imageUrl: 'https://images.unsplash.com/photo-1504148455328-c376907d081c?w=700&auto=format&fit=crop&q=80',
    postedAt: 'Today',
  },
  {
    id: 'rent-5',
    title: 'Epson Full HD 1080p LED Projector (3600 Lumens + HDMI Cable)',
    category: 'EVENT_GEAR',
    listingType: 'RENT',
    price: 250,
    rentalPeriod: 'day',
    securityDeposit: 1500,
    condition: 'Like New',
    description: 'High-brightness digital projector with 5m HDMI wire, power extension cord, and tripod stand. Perfect for student club events, final year thesis project defense, or weekend hostel movie night.',
    sellerName: 'Aarav Patel',
    sellerContact: '+91 98260 54321',
    location: 'SGSITS CS Department, Indore',
    distance: '0.3 km away',
    imageUrl: 'https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?w=700&auto=format&fit=crop&q=80',
    postedAt: 'Yesterday',
  },
  {
    id: 'rent-6',
    title: 'Quechua 4-Person Waterproof Camping Tent + Dual Groundsheet',
    category: 'EVENT_GEAR',
    listingType: 'RENT',
    price: 150,
    rentalPeriod: 'day',
    securityDeposit: 600,
    condition: 'Good',
    description: '2-minute pitching dome tent with ventilation flaps and mosquito netting. Kept clean and dry. Great for weekend student trips to Choral Dam, Mandu, or Patalpani waterfalls.',
    sellerName: 'Deepak Verma',
    sellerContact: '+91 98261 88772',
    location: 'Vijay Nagar, Indore',
    distance: '2.1 km away',
    imageUrl: 'https://images.unsplash.com/photo-1510312305653-8ed496efae75?w=700&auto=format&fit=crop&q=80',
    postedAt: '2 days ago',
  },

  // --- POPULAR ITEMS FOR PERMANENT SALE ---
  {
    id: 'm-1',
    title: 'Complete 3rd Year B.Tech CS Books (Operating Systems, DBMS, CN)',
    category: 'BOOKS',
    listingType: 'SALE',
    price: 350,
    originalPrice: 1800,
    condition: 'Good',
    description: 'Galvin OS, Korth DBMS, and Tanenbaum Computer Networks. Highlighted with exam notes and previous year question bank included.',
    sellerName: 'Rahul Verma',
    sellerContact: '+91 98261 45678',
    location: 'SGSITS Hostel 2, Indore',
    distance: '0.4 km away',
    imageUrl: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=700&auto=format&fit=crop&q=80',
    postedAt: '2 hours ago',
  },
  {
    id: 'm-2',
    title: 'Casio fx-991ES Plus 2nd Edition Scientific Calculator',
    category: 'ELECTRONICS',
    listingType: 'SALE',
    price: 499,
    originalPrice: 1495,
    condition: 'Like New',
    description: 'Used for 1 semester in SGSITS. Fresh battery installed. Approved for RGPV exams and GATE preparation.',
    sellerName: 'Neha Sen',
    sellerContact: '+91 98263 11223',
    location: 'Geeta Bhawan Square, Indore',
    distance: '1.1 km away',
    imageUrl: 'https://images.unsplash.com/photo-1594980596870-8aa52a78d8cd?w=700&auto=format&fit=crop&q=80',
    postedAt: '4 hours ago',
  },
  {
    id: 'm-3',
    title: 'Hero Sprint Campus Bicycle (With lock & front basket)',
    category: 'MOBILITY',
    listingType: 'SALE',
    price: 1800,
    originalPrice: 6500,
    condition: 'Good',
    description: 'Both tyres replaced 2 months ago. Smooth chain and working brakes. Moving out of campus next week, urgent sale.',
    sellerName: 'Aman Joshi',
    sellerContact: '+91 98265 99887',
    location: 'SGSITS Main Gate, Indore',
    distance: '0.6 km away',
    imageUrl: 'https://images.unsplash.com/photo-1485965120184-e220f721d03e?w=700&auto=format&fit=crop&q=80',
    postedAt: 'Today',
  },
  {
    id: 'm-4',
    title: 'Engineering Mini Drafter + Drawing Board (Rotring / Omega)',
    category: 'TOOLS',
    listingType: 'SALE',
    price: 250,
    originalPrice: 950,
    condition: 'Good',
    description: 'Used for 1st year Engineering Graphics. Unbroken scale, smooth pivot clamping knob, canvas carry case included.',
    sellerName: 'Priya Sharma',
    sellerContact: '+91 98260 12345',
    location: 'SGSITS CS Dept, Indore',
    distance: '0.2 km away',
    imageUrl: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=700&auto=format&fit=crop&q=80',
    postedAt: 'Yesterday',
  },
  {
    id: 'm-5',
    title: 'Room Cooler (Desert Plastic Body, High Air Throw)',
    category: 'HOSTEL',
    listingType: 'SALE',
    price: 1200,
    originalPrice: 4200,
    condition: 'Good',
    description: 'Submersible pump in perfect condition, new honeycomb cooling pads installed. Very low power consumption.',
    sellerName: 'Kunal Patel',
    sellerContact: '+91 98264 33445',
    location: 'New Palasia, Indore',
    distance: '1.8 km away',
    imageUrl: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=700&auto=format&fit=crop&q=80',
    postedAt: '1 day ago',
  },
  {
    id: 'm-6',
    title: 'Arduino Uno R3 + Sensor Starter Kit (37 Sensors + Jumper bundle)',
    category: 'ELECTRONICS',
    listingType: 'SALE',
    price: 600,
    originalPrice: 2200,
    condition: 'Like New',
    description: 'Used once for IoT minor project. Includes Ultrasonic sensor, DHT11 temp/humidity, OLED display, and breadboard.',
    sellerName: 'Aarav Patel',
    sellerContact: '+91 98260 54321',
    location: 'Central Library, Indore',
    distance: '0.8 km away',
    imageUrl: 'https://images.unsplash.com/photo-1553406830-ef2513450d76?w=700&auto=format&fit=crop&q=80',
    postedAt: '2 days ago',
  },
];

const DEMO_ITEMS: MarketItem[] = [
  {
    id: 'demo-books',
    title: 'Second-hand engineering textbooks',
    category: 'BOOKS',
    listingType: 'SALE',
    price: 450,
    condition: 'Good',
    description: 'Sample listing for preview. Replace with a real listing before sharing the marketplace.',
    sellerName: 'Demo listing',
    sellerContact: '',
    location: 'Indore (demo)',
    distance: '',
    imageUrl: 'https://images.unsplash.com/photo-1520467795206-62e33627e6ce?auto=format&fit=crop&fm=jpg&q=80&w=900',
    postedAt: 'Demo data',
    isDemo: true,
  },
  {
    id: 'demo-walker',
    title: 'Folding mobility walker',
    category: 'MEDICAL_RENTAL',
    listingType: 'RENT',
    price: 60,
    rentalPeriod: 'day',
    securityDeposit: 500,
    condition: 'Good',
    description: 'Sample rental listing for preview. Item details and availability are not verified.',
    sellerName: 'Demo listing',
    sellerContact: '',
    location: 'Indore (demo)',
    distance: '',
    imageUrl: 'https://images.unsplash.com/photo-1753698136604-ecdc2d419601?auto=format&fit=crop&fm=jpg&q=80&w=900',
    postedAt: 'Demo data',
    isDemo: true,
  },
  {
    id: 'demo-tools',
    title: 'Cordless drill and bit set',
    category: 'TOOLS',
    listingType: 'RENT',
    price: 120,
    rentalPeriod: 'day',
    condition: 'Fair',
    description: 'Sample rental listing for preview. Item details and availability are not verified.',
    sellerName: 'Demo listing',
    sellerContact: '',
    location: 'Indore (demo)',
    distance: '',
    imageUrl: 'https://images.unsplash.com/photo-1770763233593-74dfd0da7bf0?auto=format&fit=crop&fm=jpg&q=80&w=900',
    postedAt: 'Demo data',
    isDemo: true,
  },
];

export const MarketplacePage: React.FC = () => {
  const { user, switchPersona } = useAuth();
  const navigate = useNavigate();
  const {
    radiusKm,
    setRadiusKm,
    currentLocalityInfo,
    isWithinRadius,
  } = useLocality();

  const [shareModalData, setShareModalData] = useState<ShareData | null>(null);
  const [reviewTarget, setReviewTarget] = useState<{
    id: string;
    name: string;
    role: string;
  } | null>(null);

  const [items, setItems] = useState<MarketItem[]>(() => {
    const saved = localStorage.getItem('openhand_marketplace_items_v2');
    if (!saved) return DEMO_ITEMS;
    try {
      const parsed = JSON.parse(saved);
      const savedItems = Array.isArray(parsed)
        ? parsed.filter((item: MarketItem) => !/^(rent-[1-6]|m-[1-6])$/.test(item.id) && !item.isDemo)
        : [];
      return savedItems.length > 0 ? savedItems : DEMO_ITEMS;
    } catch {
      return DEMO_ITEMS;
    }
  });

  const [modeFilter, setModeFilter] = useState<'ALL' | 'SALE' | 'RENT'>('ALL');
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [maxPrice, setMaxPrice] = useState<number>(3000);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [authModalOpen, setAuthModalOpen] = useState<boolean>(false);
  const [activeItem, setActiveItem] = useState<MarketItem | null>(null);

  // Form State
  const [newItem, setNewItem] = useState<{
    title: string;
    category: MarketItem['category'];
    listingType: 'SALE' | 'RENT';
    price: string;
    rentalPeriod: 'day' | 'month';
    securityDeposit: string;
    condition: MarketItem['condition'];
    description: string;
    sellerName: string;
    sellerContact: string;
    location: string;
    imageUrl: string;
  }>({
    title: '',
    category: 'MEDICAL_RENTAL',
    listingType: 'RENT',
    price: '',
    rentalPeriod: 'day',
    securityDeposit: '',
    condition: 'Like New',
    description: '',
    sellerName: user?.name || '',
    sellerContact: user?.phone || '',
    location: '',
    imageUrl: '',
  });

  const handleOpenListModal = () => {
    if (!user) {
      setAuthModalOpen(true);
      return;
    }
    setNewItem((prev) => ({
      ...prev,
      sellerName: user.name || prev.sellerName,
      sellerContact: user.phone || prev.sellerContact,
    }));
    setIsModalOpen(true);
  };

  const handleCreateListing = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newItem.title || !newItem.price) return;

    const created: MarketItem = {
      id: `${newItem.listingType.toLowerCase()}-${Date.now()}`,
      title: newItem.title,
      category: newItem.category,
      listingType: newItem.listingType,
      price: Number(newItem.price),
      rentalPeriod: newItem.listingType === 'RENT' ? newItem.rentalPeriod : undefined,
      securityDeposit: newItem.securityDeposit ? Number(newItem.securityDeposit) : undefined,
      condition: newItem.condition,
      description: newItem.description,
      sellerName: newItem.sellerName,
      sellerContact: newItem.sellerContact,
      location: newItem.location,
      distance: '',
      imageUrl: newItem.imageUrl,
      postedAt: 'Just now',
    };

    const updated = [created, ...items.filter((item) => !item.isDemo)];
    setItems(updated);
    localStorage.setItem('openhand_marketplace_items_v2', JSON.stringify(updated));
    setIsModalOpen(false);
    setNewItem({
      title: '',
      category: 'MEDICAL_RENTAL',
      listingType: 'RENT',
      price: '',
      rentalPeriod: 'day',
      securityDeposit: '',
      condition: 'Like New',
      description: '',
      sellerName: '',
      sellerContact: '',
      location: '',
      imageUrl: '',
    });
  };

  const saleCount = items.filter((i) => i.listingType === 'SALE').length;
  const rentCount = items.filter((i) => i.listingType === 'RENT').length;

  const filteredItems = items.filter((item) => {
    const matchesMode =
      modeFilter === 'ALL' || item.listingType === modeFilter;
    const matchesCategory =
      selectedCategory === 'ALL' || item.category === selectedCategory;
    const matchesPrice = item.price <= maxPrice;
    const matchesLocality = isWithinRadius(item.location);
    const matchesSearch =
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.location.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesMode && matchesCategory && matchesPrice && matchesLocality && matchesSearch;
  });

  return (
      <div className="bg-[#F5F2EC] text-[#242923] min-h-screen font-sans w-full">
      {/* 1. HEADER BANNER */}
      <div className="bg-[#F5F2EC] border-b border-[#DEDCD4] py-6 sm:py-10 px-5 sm:px-8 lg:px-12 xl:px-16">
        <div className="max-w-[1560px] w-full mx-auto flex flex-col md:flex-row md:items-center justify-between gap-3 sm:gap-6">
          <div>
            <div className="inline-flex items-center gap-2 text-sm font-semibold text-[#35664D] mb-2 sm:mb-3">
              <ShoppingBag className="w-4 h-4" aria-hidden="true" />
              <span>Community marketplace</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-semibold text-[#242923] tracking-tight">
              Buy, sell, or rent an item
            </h1>
            <p className="text-sm sm:text-base text-[#656B64] mt-2 max-w-3xl leading-relaxed">
              Sample listings are for preview only. Your listings are saved in this browser; a shared marketplace feed isn’t connected yet.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 w-full sm:w-auto">
            <button
              onClick={handleOpenListModal}
              className="w-full sm:w-auto min-h-11 px-5 sm:px-6 bg-[#35664D] hover:bg-[#294F3B] text-white font-semibold text-sm transition-colors flex items-center justify-center gap-2 shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#35664D]"
            >
              <Plus className="w-4 h-4 stroke-[3]" />
              <span>List an item</span>
            </button>
          </div>
        </div>
      </div>

      {/* 2. MODE SWITCHER (ALL / FOR SALE / FOR RENT) & HIGHLIGHT BAR */}
      <div className="bg-[#EAE8DF] border-b border-[#DEDCD4] py-3 px-4 sm:px-8 lg:px-12 xl:px-16">
        <div className="max-w-[1560px] w-full mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs">
          {/* Mode Switcher (Horizontal Swipe on Phone) */}
          <div className="flex items-center gap-1 sm:gap-2 bg-white p-1 border border-[#D6D8D0] overflow-x-auto no-scrollbar max-w-full" role="group" aria-label="Listing type">
            <button
              onClick={() => setModeFilter('ALL')}
              className={`px-3 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                modeFilter === 'ALL'
                  ? 'bg-[#35664D] text-white'
                  : 'text-[#565D55] hover:bg-[#F1F5EF]'
              }`}
            >
              All Items ({items.length})
            </button>
            <button
              onClick={() => setModeFilter('RENT')}
              className={`px-3 py-2 text-xs font-semibold transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
                modeFilter === 'RENT'
                  ? 'bg-[#35664D] text-white'
                  : 'text-[#565D55] hover:bg-[#F1F5EF]'
              }`}
            >
              <Repeat className="w-3.5 h-3.5" />
              <span>For Rent ({rentCount})</span>
            </button>
            <button
              onClick={() => setModeFilter('SALE')}
              className={`px-3 py-2 text-xs font-semibold transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
                modeFilter === 'SALE'
                  ? 'bg-[#35664D] text-white'
                  : 'text-[#565D55] hover:bg-[#F1F5EF]'
              }`}
            >
              <Tag className="w-3.5 h-3.5" />
              <span>For Sale ({saleCount})</span>
            </button>
          </div>

          <div className="flex items-center gap-2 text-[#565D55] font-medium text-xs">
            <MapPin className="w-4 h-4 text-[#35664D] shrink-0" />
            <span>
              Browsing: <strong>{currentLocalityInfo.name}</strong>
            </span>
          </div>
        </div>
      </div>

      {/* 3. SEARCH & CATEGORY FILTER BAR */}
      <div className="sticky top-16 z-30 bg-[#F5F2EC] border-b border-[#DEDCD4] py-3 sm:py-4 px-4 sm:px-8 lg:px-12 xl:px-16">
        <div className="max-w-[1560px] w-full mx-auto flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-3 sm:gap-4">
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 flex-1">
            {/* Search Input */}
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-[#73796F] absolute left-3.5 top-1/2 -translate-y-1/2" aria-hidden="true" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search wheelchairs, walkers, tools, books, cycles..."
                className="w-full min-h-11 pl-10 pr-4 py-2 text-sm bg-white border border-[#CBCDC4] focus:outline-none focus:border-[#35664D] focus:ring-2 focus:ring-[#35664D]/15 font-medium"
              />
            </div>

            {/* Locality Radius Slider */}
            <div className="flex items-center justify-between sm:justify-start gap-2 text-xs font-medium text-[#565D55] bg-white border border-[#D6D8D0] px-3 py-1.5 shrink-0">
              <div className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#35664D] shrink-0" aria-hidden="true" />
                <span>Approx. range:</span>
                <input
                  type="range"
                  min="1"
                  max="20"
                  step="1"
                  value={radiusKm}
                  onChange={(e) => setRadiusKm(Number(e.target.value))}
                  className="accent-[#35664D] cursor-pointer w-16"
                />
                <span className="font-semibold text-[#303A32]">{radiusKm} km</span>
              </div>
              <span className="text-[11px] px-2 py-0.5 bg-[#F1F5EF] text-[#34523C] font-semibold border border-[#D8E0D6] truncate max-w-[110px]">
                {currentLocalityInfo.name}
              </span>
            </div>
          </div>

          {/* Category Chips (Smooth Touch Horizontal Swipe) */}
          <div className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto no-scrollbar pb-1 max-w-full">
            {[
              { id: 'ALL', label: 'All Categories' },
              { id: 'MEDICAL_RENTAL', label: 'Wheelchair & Walker (Rent)' },
              { id: 'TOOLS', label: 'Heavy Tools & Drills' },
              { id: 'EVENT_GEAR', label: 'Projector & Camping' },
              { id: 'BOOKS', label: 'Books & Notes' },
              { id: 'ELECTRONICS', label: 'Electronics' },
              { id: 'MOBILITY', label: 'Bicycles' },
              { id: 'HOSTEL', label: 'Hostel Essentials' },
            ].map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3 py-2 text-xs font-semibold whitespace-nowrap transition-colors shrink-0 ${
                  selectedCategory === cat.id
                    ? 'bg-[#35664D] text-white'
                    : 'bg-white border border-[#D6D8D0] text-[#565D55] hover:bg-[#F1F5EF]'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Price Slider */}
          <div className="hidden xl:flex items-center gap-3 text-xs font-medium text-[#565D55] bg-white border border-[#D6D8D0] px-3 py-1.5">
            <span>Max Budget:</span>
            <input
              type="range"
              min="50"
              max="5000"
              step="50"
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="accent-[#35664D] cursor-pointer w-24"
            />
            <span className="font-semibold text-[#303A32]">{formatINR.format(maxPrice)}</span>
          </div>
        </div>
      </div>

      {/* 4. LISTINGS GRID */}
      <div className="max-w-[1560px] w-full mx-auto px-5 sm:px-8 lg:px-12 xl:px-16 py-6 sm:py-10">
        <div className="flex items-center justify-between mb-4 sm:mb-6 text-sm text-[#656B64]">
          <span className="font-semibold text-[#303A32]">
            {filteredItems.length} {modeFilter === 'RENT' ? 'rental' : modeFilter === 'SALE' ? 'for-sale' : ''} listings
          </span>
          <span className="hidden sm:inline-block text-[#73796F]">Contact sellers directly</span>
        </div>

        {filteredItems.length === 0 ? (
          <div className="bg-white border border-[#DEDCD4] p-8 sm:p-12 text-left max-w-lg mx-auto my-8 sm:my-12 space-y-4">
            <div className="w-11 h-11 bg-[#F1F5EF] text-[#35664D] flex items-center justify-center">
              <ShoppingBag className="h-5 w-5" aria-hidden="true" />
            </div>
            <h3 className="text-lg font-semibold text-[#242923]">{items.length === 0 ? 'No listings yet' : 'No matching listings'}</h3>
            <p className="text-sm leading-6 text-[#656B64]">
              {items.length === 0
                ? 'Listings you create are saved in this browser. Shared marketplace listings are not connected yet.'
                : 'Try clearing your search or changing the item type, category, area, or price range.'}
            </p>
            {items.length === 0 ? (
              <button
                onClick={handleOpenListModal}
                className="px-4 py-2.5 bg-[#35664D] hover:bg-[#294F3B] text-white font-semibold text-sm"
              >
                List an item
              </button>
            ) : (
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('ALL');
                setModeFilter('ALL');
                setMaxPrice(5000);
              }}
              className="px-4 py-2.5 bg-[#35664D] hover:bg-[#294F3B] text-white font-semibold text-sm"
            >
              Reset Filters
            </button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
            {filteredItems.map((item) => (
              <div
                key={item.id}
                className="bg-white border border-[#DEDCD4] overflow-hidden transition-colors flex flex-col justify-between group hover:border-[#BFC4BA]"
              >
                <div>
                  {/* Photo Container */}
                  <div className="relative aspect-[16/10] overflow-hidden bg-[#EAE8DF] flex items-center justify-center">
                    {item.imageUrl ? (
                      <img
                        src={item.imageUrl}
                        alt=""
                        loading="lazy"
                        className="absolute inset-0 h-full w-full object-cover"
                      />
                    ) : (
                      <div className="flex flex-col items-center gap-2 text-[#697568]" role="img" aria-label={`No photo provided for ${item.title}`}>
                        <ShoppingBag className="h-7 w-7" aria-hidden="true" />
                        <span className="text-xs font-medium">No photo provided</span>
                      </div>
                    )}

                    {item.isDemo && item.imageUrl && (
                      <span className="absolute bottom-2.5 left-2.5 px-2 py-1 bg-white/95 text-[#565D55] text-[10px] font-semibold uppercase tracking-wider border border-[#DEDCD4]">
                        Demo photo
                      </span>
                    )}

                    {/* Top Badges */}
                    <div className="absolute top-2.5 sm:top-3 left-2.5 sm:left-3 flex flex-wrap items-center gap-1.5">
                      {item.listingType === 'RENT' ? (
                        <span className="px-2 sm:px-2.5 py-1 bg-[#35664D] text-[10px] text-white font-semibold uppercase tracking-wider flex items-center gap-1">
                          <Repeat className="w-3 h-3 text-white/80" />
                          <span>FOR RENT</span>
                        </span>
                      ) : (
                        <span className="px-2 sm:px-2.5 py-1 bg-[#35664D] text-[10px] text-white font-semibold uppercase tracking-wider flex items-center gap-1">
                          <Tag className="w-3 h-3 text-white/80" />
                          <span>FOR SALE</span>
                        </span>
                      )}

                      <span className="px-1.5 sm:px-2 py-0.5 bg-[#303A32] text-white text-[10px] font-semibold">
                        {item.condition}
                      </span>
                    </div>

                    {/* Price Pill */}
                    <div className="absolute bottom-2.5 sm:bottom-3 right-2.5 sm:right-3 px-2.5 py-1 bg-white text-[#242923] font-semibold text-sm border border-[#DEDCD4]">
                      {item.listingType === 'RENT' ? (
                        <span>{formatINR.format(item.price)} <span className="text-xs font-normal text-[#656B64]">/{item.rentalPeriod || 'day'}</span></span>
                      ) : (
                        <span>{formatINR.format(item.price)}</span>
                      )}
                    </div>
                  </div>

                  {/* Body Details */}
                  <div className="p-3.5 sm:p-5 space-y-2 sm:space-y-2.5">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-semibold text-base text-[#242923] leading-snug line-clamp-2">
                        {item.title}
                      </h3>
                    </div>

                    {/* Rent Specific Info: Deposit */}
                    {item.listingType === 'RENT' && item.securityDeposit && (
                      <div className="inline-flex items-center gap-1.5 px-2 py-1 bg-[#F1F5EF] text-[#34523C] border border-[#D8E0D6] text-xs font-medium">
                        <ShieldCheck className="w-3 h-3 text-[#35664D]" />
                        <span>Refundable deposit: {formatINR.format(item.securityDeposit)}</span>
                      </div>
                    )}

                    <p className="text-sm text-[#656B64] line-clamp-2 leading-relaxed">
                      {item.description || 'No description provided.'}
                    </p>

                    <div className="pt-2 flex items-center gap-2 text-xs text-[#656B64]">
                      <MapPin className="w-3.5 h-3.5 text-[#35664D] shrink-0" aria-hidden="true" />
                      <span className="truncate">{item.location || 'Location not provided'}</span>
                    </div>
                  </div>
                </div>

                {/* Footer Action */}
                <div className="p-4 pt-3 border-t border-[#E5E4DE] mt-2 space-y-2.5">
                  <div className="flex items-center justify-between text-xs text-[#73796F]">
                    <div>
                      Listed by: <span className="font-semibold text-[#303A32]">{item.sellerName || 'Name not provided'}</span>
                    </div>
                    {!item.isDemo && <button
                      type="button"
                      onClick={() => setReviewTarget({
                        id: item.id,
                        name: item.sellerName,
                        role: item.listingType === 'RENT' ? 'Rental Owner' : 'Seller'
                      })}
                      className="text-[#565D55] hover:text-[#35664D] font-semibold flex items-center gap-1 transition-colors"
                      title="Rate or endorse community member"
                    >
                      <Star className="w-3 h-3 text-[#697568]" />
                      <span>Endorse</span>
                    </button>}
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setShareModalData({
                        title: item.title,
                        type: item.listingType === 'RENT' ? 'RENTAL' : 'MARKET_ITEM',
                        price: item.price,
                        rentalPeriod: item.rentalPeriod,
                        deposit: item.securityDeposit,
                        location: item.location,
                        sellerOrContact: item.sellerName,
                        details: item.description,
                      })}
                      className="p-2.5 bg-white hover:bg-[#F1F5EF] text-[#565D55] hover:text-[#294F3B] transition-colors border border-[#D6D8D0] flex items-center justify-center shrink-0"
                      title="Share to Hostel / WhatsApp Group"
                    >
                      <Share2 className="w-3.5 h-3.5" />
                    </button>

                    <button
                      onClick={() => setActiveItem(item)}
                      className="flex-1 min-h-10 py-2.5 bg-[#35664D] hover:bg-[#294F3B] text-white font-semibold text-sm transition-colors flex items-center justify-center gap-1.5"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      <span>{item.listingType === 'RENT' ? 'Rent Item' : 'Buy Item'}</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* 5. POST ITEM MODAL (SALE OR RENT) */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-[#18221B]/45 flex items-center justify-center p-4">
          <div className="bg-white border border-[#DEDCD4] max-w-lg w-full p-6 sm:p-8 relative max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-5 right-5 text-[#73796F] hover:text-[#242923] p-1"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="mb-6">
              <span className="text-xs text-[#35664D] font-semibold uppercase tracking-[0.12em]">
                Community marketplace
              </span>
              <h2 className="text-2xl font-semibold text-[#242923] mt-1">
                List an item
              </h2>
              <p className="text-sm leading-5 text-[#656B64] mt-2">
                Add the details someone needs to arrange a handoff.
              </p>
            </div>

            <form onSubmit={handleCreateListing} className="space-y-4 text-xs font-medium">
              {/* Listing Purpose Switcher */}
              <div>
                <label className="block text-sm font-semibold text-[#3B413A] mb-2">What would you like to do?</label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setNewItem({ ...newItem, listingType: 'RENT', category: 'MEDICAL_RENTAL' })}
                    className={`py-3 px-3 border text-left font-semibold transition-colors flex items-center gap-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#35664D] ${
                      newItem.listingType === 'RENT'
                        ? 'bg-[#F1F5EF] border-[#78917D] text-[#294F3B]'
                        : 'border-[#D6D8D0] text-[#565D55] hover:bg-[#F7F8F4]'
                    }`}
                  >
                    <Repeat className="w-4 h-4 text-[#35664D] shrink-0" aria-hidden="true" />
                    <div>
                      <div className="text-xs">Put On Rent</div>
                      <div className="text-xs text-[#73796F] font-normal">Set a rental rate and period</div>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setNewItem({ ...newItem, listingType: 'SALE', category: 'BOOKS' })}
                    className={`py-3 px-3 border text-left font-semibold transition-colors flex items-center gap-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#35664D] ${
                      newItem.listingType === 'SALE'
                        ? 'bg-[#F1F5EF] border-[#78917D] text-[#294F3B]'
                        : 'border-[#D6D8D0] text-[#565D55] hover:bg-[#F7F8F4]'
                    }`}
                  >
                    <Tag className="w-4 h-4 text-[#35664D] shrink-0" aria-hidden="true" />
                    <div>
                      <div className="text-xs">Sell Item</div>
                      <div className="text-xs text-[#73796F] font-normal">Set a sale price</div>
                    </div>
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-[#3B413A] mb-1.5">Item title *</label>
                <input
                  type="text"
                  required
                  placeholder={
                    newItem.listingType === 'RENT'
                      ? 'e.g. Folding Senior Walker with Wheels OR Rotary Hammer Drill'
                      : 'e.g. 3rd Year B.Tech CS Books OR Hero Sprint Bicycle'
                  }
                  value={newItem.title}
                  onChange={(e) => setNewItem({ ...newItem, title: e.target.value })}
                  className="w-full min-h-11 px-3 py-2.5 border border-[#CBCDC4] text-sm bg-white focus:outline-none focus:border-[#35664D] focus:ring-2 focus:ring-[#35664D]/15 font-medium"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-semibold text-[#3B413A] mb-1.5">Category *</label>
                  <select
                    value={newItem.category}
                    onChange={(e) =>
                      setNewItem({ ...newItem, category: e.target.value as MarketItem['category'] })
                    }
                    className="w-full min-h-11 px-3 py-2.5 border border-[#CBCDC4] bg-white text-sm font-medium focus:outline-none focus:border-[#35664D] focus:ring-2 focus:ring-[#35664D]/15"
                  >
                    <option value="MEDICAL_RENTAL">Medical & Mobility (Wheelchair/Walker)</option>
                    <option value="TOOLS">Heavy Tools & Workshop</option>
                    <option value="EVENT_GEAR">Projector & Camping</option>
                    <option value="BOOKS">Books & Exam Notes</option>
                    <option value="ELECTRONICS">Electronics & Kits</option>
                    <option value="MOBILITY">Bicycles / Transport</option>
                    <option value="HOSTEL">Hostel Equipment</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-[#3B413A] mb-1.5">
                    {newItem.listingType === 'RENT' ? 'Rental Rate (₹) *' : 'Selling Price (₹) *'}
                  </label>
                  <input
                    type="number"
                    required
                    placeholder={newItem.listingType === 'RENT' ? 'e.g. 50' : 'e.g. 350'}
                    value={newItem.price}
                    onChange={(e) => setNewItem({ ...newItem, price: e.target.value })}
                    className="w-full min-h-11 px-3 py-2.5 border border-[#CBCDC4] text-sm bg-white focus:outline-none focus:border-[#35664D] focus:ring-2 focus:ring-[#35664D]/15 font-semibold text-[#242923]"
                  />
                </div>
              </div>

              {/* Rent-Specific Inputs */}
              {newItem.listingType === 'RENT' && (
                <div className="grid grid-cols-2 gap-3 p-3 bg-[#F7F8F4] border border-[#D8E0D6]">
                  <div>
                    <label className="block text-sm font-semibold text-[#3B413A] mb-1.5">Rental period</label>
                    <select
                      value={newItem.rentalPeriod}
                      onChange={(e) => setNewItem({ ...newItem, rentalPeriod: e.target.value as 'day' | 'month' })}
                      className="w-full min-h-11 px-3 py-2 border border-[#CBCDC4] bg-white text-sm font-medium text-[#303A32] focus:outline-none focus:border-[#35664D] focus:ring-2 focus:ring-[#35664D]/15"
                    >
                      <option value="day">Per Day (Daily Rate)</option>
                      <option value="month">Per Month (Monthly Rate)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-[#3B413A] mb-1.5">Refundable deposit (₹)</label>
                    <input
                      type="number"
                      placeholder="e.g. 500"
                      value={newItem.securityDeposit}
                      onChange={(e) => setNewItem({ ...newItem, securityDeposit: e.target.value })}
                      className="w-full min-h-11 px-3 py-2 border border-[#CBCDC4] bg-white text-sm font-medium text-[#303A32] focus:outline-none focus:border-[#35664D] focus:ring-2 focus:ring-[#35664D]/15"
                    />
                  </div>
                </div>
              )}

              <div>
                <label className="block text-sm font-semibold text-[#3B413A] mb-1.5">Condition</label>
                <div className="grid grid-cols-3 gap-2">
                  {(['Like New', 'Good', 'Fair'] as const).map((cond) => (
                    <button
                      type="button"
                      key={cond}
                      onClick={() => setNewItem({ ...newItem, condition: cond })}
                      className={`min-h-10 py-2 text-sm font-semibold border transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#35664D] ${
                        newItem.condition === cond
                          ? 'bg-[#35664D] text-white border-[#35664D]'
                          : 'bg-white border-[#D6D8D0] text-[#565D55] hover:bg-[#F7F8F4]'
                      }`}
                    >
                      {cond}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-[#3B413A] mb-1.5">Description</label>
                <textarea
                  rows={3}
                  placeholder={
                    newItem.listingType === 'RENT'
                      ? 'Mention item condition, cleanliness, sanitize status, accessories included, and return terms...'
                      : 'Details about edition, scratches, accessories included...'
                  }
                  value={newItem.description}
                  onChange={(e) => setNewItem({ ...newItem, description: e.target.value })}
                  className="w-full px-3 py-2.5 border border-[#CBCDC4] bg-white text-sm focus:outline-none focus:border-[#35664D] focus:ring-2 focus:ring-[#35664D]/15"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-semibold text-[#3B413A] mb-1.5">Your name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Aman Sharma"
                    value={newItem.sellerName}
                    onChange={(e) => setNewItem({ ...newItem, sellerName: e.target.value })}
                    className="w-full min-h-11 px-3 py-2.5 border border-[#CBCDC4] bg-white text-sm focus:outline-none focus:border-[#35664D] focus:ring-2 focus:ring-[#35664D]/15"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-[#3B413A] mb-1.5">Phone / WhatsApp *</label>
                  <input
                    type="text"
                    required
                    placeholder="+91 98260 XXXXX"
                    value={newItem.sellerContact}
                    onChange={(e) => setNewItem({ ...newItem, sellerContact: e.target.value })}
                    className="w-full min-h-11 px-3 py-2.5 border border-[#CBCDC4] bg-white text-sm focus:outline-none focus:border-[#35664D] focus:ring-2 focus:ring-[#35664D]/15"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-[#3B413A] mb-1.5">Pickup area in Indore *</label>
                <input
                  type="text"
                  required
                  placeholder="Enter a neighbourhood or landmark"
                  value={newItem.location}
                  onChange={(e) => setNewItem({ ...newItem, location: e.target.value })}
                  className="w-full min-h-11 px-3 py-2.5 border border-[#CBCDC4] bg-white text-sm focus:outline-none focus:border-[#35664D] focus:ring-2 focus:ring-[#35664D]/15"
                />
              </div>

              <div className="pt-4 flex gap-3">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="flex-1 min-h-11 py-3 bg-white hover:bg-[#F7F8F4] border border-[#D6D8D0] text-[#3B413A] font-semibold text-sm"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 min-h-11 py-3 bg-[#35664D] hover:bg-[#294F3B] text-white font-semibold text-sm"
                >
                  Publish Listing
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 6. CONTACT OWNER / SELLER POPUP */}
      {activeItem && (
        <div className="fixed inset-0 z-50 bg-[#18221B]/45 flex items-center justify-center p-4">
          <div className="bg-white border border-[#DEDCD4] max-w-md w-full p-6 relative space-y-4">
            <button
              onClick={() => setActiveItem(null)}
              className="absolute top-4 right-4 text-[#73796F] hover:text-[#242923] p-1"
            >
              <X className="w-5 h-5" />
            </button>

            <div>
              <div className="flex items-center gap-2">
                <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase tracking-wider ${
                  'bg-[#F1F5EF] text-[#34523C] border border-[#D8E0D6]'
                }`}>
                  {activeItem.listingType === 'RENT' ? 'AVAILABLE FOR RENT' : 'FOR SALE'}
                </span>
                <span className="text-xs text-[#73796F]">{activeItem.isDemo ? 'Demo listing' : 'Listing'}</span>
              </div>
              <h3 className="text-xl font-semibold text-[#242923] mt-2">
                {activeItem.title}
              </h3>
              <div className="text-2xl font-semibold text-[#242923] mt-1 flex items-baseline gap-1.5">
                <span>{formatINR.format(activeItem.price)}</span>
                {activeItem.listingType === 'RENT' && (
                  <span className="text-xs font-normal text-[#656B64]">/{activeItem.rentalPeriod || 'day'}</span>
                )}
              </div>
            </div>

            <div className="p-4 bg-[#F7F8F4] border border-[#D8E0D6] space-y-2 text-sm">
              {activeItem.listingType === 'RENT' && activeItem.securityDeposit && (
                <div className="flex justify-between pb-2 border-b border-[#DEDCD4]">
                  <span className="text-[#656B64]">Security deposit:</span>
                  <span className="font-semibold text-[#303A32]">{formatINR.format(activeItem.securityDeposit)} (refundable)</span>
                </div>
              )}
              <div className="flex justify-between">
                <span className="text-[#656B64]">{activeItem.listingType === 'RENT' ? 'Owner:' : 'Seller:'}</span>
                <span className="font-semibold text-[#303A32]">{activeItem.sellerName || 'Name not provided'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#656B64]">Location:</span>
                <span className="font-semibold text-[#303A32]">{activeItem.location || 'Location not provided'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#656B64]">Phone / WhatsApp:</span>
                <span className="font-mono font-semibold text-[#303A32]">{activeItem.sellerContact || 'Contact not provided'}</span>
              </div>
            </div>

            <p className="text-sm text-[#656B64] leading-relaxed bg-white p-3 border border-[#E5E4DE]">
              {activeItem.description || 'No description provided.'}
            </p>

            {activeItem.sellerContact ? (
              <div className="flex gap-2 pt-1">
                <a
                  href={`https://wa.me/${activeItem.sellerContact.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(
                    activeItem.listingType === 'RENT'
                      ? `Hi ${activeItem.sellerName}, I saw your listing for rent on OpenHand: "${activeItem.title}" at ${formatINR.format(activeItem.price)}/${activeItem.rentalPeriod || 'day'}. Is it currently available?`
                      : `Hi ${activeItem.sellerName}, I am interested in your OpenHand listing: "${activeItem.title}" for ${formatINR.format(activeItem.price)}. Is it still available?`
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 min-h-11 py-3 bg-[#35664D] hover:bg-[#294F3B] text-white font-semibold text-sm flex items-center justify-center gap-2 transition-colors"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>{activeItem.listingType === 'RENT' ? 'Rent via WhatsApp' : 'Message on WhatsApp'}</span>
                </a>
                <a
                  href={`tel:${activeItem.sellerContact}`}
                  className="px-4 py-3 bg-[#303A32] hover:bg-[#242923] text-white font-semibold text-sm flex items-center justify-center"
                  title="Call directly"
                  aria-label="Call seller"
                >
                  <Phone className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            ) : (
              <p className="text-sm text-[#73796F]">Contact details are unavailable for this listing.</p>
            )}
          </div>
        </div>
      )}

      {/* 7. LOGIN REQUIRED MODAL DIALOG */}
      {authModalOpen && (
        <div className="fixed inset-0 z-50 bg-[#18221B]/45 flex items-center justify-center p-4">
          <div className="bg-white border border-[#DEDCD4] max-w-md w-full p-6 sm:p-8 relative space-y-5">
            <button
              onClick={() => setAuthModalOpen(false)}
              className="absolute top-5 right-5 text-[#73796F] hover:text-[#242923] p-1"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="text-center space-y-2">
              <div className="w-12 h-12 bg-[#F1F5EF] text-[#35664D] border border-[#D8E0D6] mx-auto flex items-center justify-center">
                <Lock className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-semibold text-[#242923]">
                Login Required to List
              </h3>
              <p className="text-sm text-[#656B64] leading-relaxed max-w-sm mx-auto">
                Sign in before posting an item. Your listing will be saved in this browser.
              </p>
            </div>

            <div className="space-y-3 pt-2">
              <button
                onClick={() => navigate('/login', { state: { from: '/marketplace' } })}
                className="w-full min-h-11 py-3 bg-[#35664D] hover:bg-[#294F3B] text-white font-semibold text-sm transition-colors flex items-center justify-center gap-2"
              >
                <span>Go to Sign In Page</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <div className="p-3 bg-[#F7F8F4] border border-[#D8E0D6] space-y-2">
                <span className="text-xs text-[#73796F] uppercase tracking-[0.1em] block font-semibold text-center">
                  Or try a demo account
                </span>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={async () => {
                      await switchPersona('priya');
                      setAuthModalOpen(false);
                      setIsModalOpen(true);
                    }}
                    className="p-2.5 bg-white hover:bg-[#F1F5EF] text-[#303A32] border border-[#D6D8D0] text-left transition-colors flex items-center gap-2"
                  >
                    <UserCheck className="w-3.5 h-3.5 text-[#35664D] shrink-0" />
                    <div>
                      <div className="text-xs font-bold leading-tight">Priya Sharma</div>
                      <div className="text-xs text-[#73796F]">Student</div>
                    </div>
                  </button>

                  <button
                    onClick={async () => {
                      await switchPersona('aarav');
                      setAuthModalOpen(false);
                      setIsModalOpen(true);
                    }}
                    className="p-2.5 bg-white hover:bg-[#F1F5EF] text-[#303A32] border border-[#D6D8D0] text-left transition-colors flex items-center gap-2"
                  >
                    <UserCheck className="w-3.5 h-3.5 text-[#35664D] shrink-0" />
                    <div>
                      <div className="text-xs font-bold leading-tight">Aarav Patel</div>
                      <div className="text-xs text-[#73796F]">Helper</div>
                    </div>
                  </button>
                </div>
              </div>

              <div className="text-center text-sm text-[#656B64] pt-1">
                Don't have an account?{' '}
                <Link to="/signup" className="text-[#35664D] font-semibold hover:underline">
                  Sign up for free
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* WhatsApp Group Share Modal */}
      {shareModalData && (
        <WhatsAppShareModal
          isOpen={!!shareModalData}
          onClose={() => setShareModalData(null)}
          data={shareModalData}
        />
      )}

      {/* Trust Endorsement Review Modal */}
      {reviewTarget && (
        <ReviewModal
          isOpen={!!reviewTarget}
          onClose={() => setReviewTarget(null)}
          targetId={reviewTarget.id}
          targetName={reviewTarget.name}
          targetRole={reviewTarget.role}
        />
      )}
    </div>
  );
};
