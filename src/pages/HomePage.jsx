import React, { useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import ProductCard from '../components/ProductCard';
import { CATEGORIES } from '../data/mockData';
import {
  Sparkles,
  ArrowRight,
  PlusCircle,
  ShieldCheck,
  RotateCcw,
  Bike,
  BookOpen,
  Headphones,
  Armchair,
  Shirt,
  Trophy,
  Watch,
  Package,
  Search,
  FilterX,
  MessageSquare,
  BadgeCheck,
  Users,
  Repeat,
  MapPin
} from 'lucide-react';

const CATEGORY_ICONS = {
  Sparkles,
  Headphones,
  BookOpen,
  Bike,
  Shirt,
  Armchair,
  Trophy,
  Watch,
  Package
};

export const HomePage = () => {
  const navigate = useNavigate();
  const { products, filters, updateFilters, resetFilters } = useApp();

  // Filter & Sort logic
  const filteredProducts = useMemo(() => {
    return products.filter(product => {
      // Search Query
      if (filters.searchQuery) {
        const q = filters.searchQuery.toLowerCase();
        const matchesTitle = product.title?.toLowerCase().includes(q);
        const matchesDesc = product.description?.toLowerCase().includes(q);
        const matchesCat = product.categoryName?.toLowerCase().includes(q);
        const matchesLoc = product.location?.toLowerCase().includes(q);
        if (!matchesTitle && !matchesDesc && !matchesCat && !matchesLoc) {
          return false;
        }
      }

      // Category
      if (filters.category && filters.category !== 'all') {
        if (product.category !== filters.category) {
          return false;
        }
      }

      // Min Price
      if (filters.minPrice !== '' && !isNaN(Number(filters.minPrice))) {
        if (product.price < Number(filters.minPrice)) return false;
      }

      // Max Price
      if (filters.maxPrice !== '' && !isNaN(Number(filters.maxPrice))) {
        if (product.price > Number(filters.maxPrice)) return false;
      }

      // Condition filter
      if (filters.condition && filters.condition !== 'all') {
        if (product.condition !== filters.condition) return false;
      }

      // Available Only
      if (filters.availableOnly) {
        if (product.isSold) return false;
      }

      return true;
    }).sort((a, b) => {
      if (filters.sortBy === 'price-asc') return a.price - b.price;
      if (filters.sortBy === 'price-desc') return b.price - a.price;
      if (filters.sortBy === 'newest') return new Date(b.createdAt || 0) - new Date(a.createdAt || 0);
      return new Date(b.createdAt || 0) - new Date(a.createdAt || 0);
    });
  }, [products, filters]);

  const hasActiveFilters = Boolean(
    filters.searchQuery ||
    (filters.category && filters.category !== 'all') ||
    filters.minPrice ||
    filters.maxPrice ||
    (filters.condition && filters.condition !== 'all') ||
    filters.sortBy !== 'newest'
  );

  return (
    <div className="flex-1 flex flex-col bg-slate-50">
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-b from-blue-50/50 via-white to-slate-50 border-b border-slate-200/60 pt-10 pb-16 sm:pt-16 sm:pb-24">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-gradient-to-tr from-blue-200/20 to-orange-200/20 blur-3xl rounded-full pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Headline & CTAs */}
            <div className="lg:col-span-7 text-center lg:text-left">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-100 text-[#ea580c] text-xs font-bold tracking-wide uppercase mb-5 shadow-xs border border-orange-200">
                <Sparkles className="w-3.5 h-3.5 text-[#ea580c]" />
                <span>Exclusive University Marketplace</span>
              </div>

              {/* Main Heading */}
              <h1 className="text-4xl sm:text-6xl font-black text-slate-900 tracking-tight leading-[1.1] sm:leading-[1.12]">
                Buy Smart. Sell Easy.{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0b2546] to-[#ea580c] underline decoration-[#ea580c] decoration-wavy decoration-2">
                  Swap Within Campus.
                </span>
              </h1>

              {/* Supporting Text */}
              <p className="mt-5 text-base sm:text-lg text-slate-600 max-w-xl mx-auto lg:mx-0 leading-relaxed font-normal">
                Your campus marketplace to discover affordable pre-owned products, sell unused items and connect with fellow students. Give your unused belongings a new life with Swaploop.
              </p>

              {/* Action Buttons */}
              <div className="mt-8 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5">
                <a
                  href="#marketplace-products"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-[#0b2546] hover:bg-[#ea580c] text-white font-bold rounded-2xl shadow-lg shadow-blue-900/15 transition-all hover:scale-[1.02] active:scale-[0.98] text-sm sm:text-base cursor-pointer"
                >
                  <span>Browse Campus Deals</span>
                  <ArrowRight className="w-4 h-4" />
                </a>

                <Link
                  to="/list-item"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-white hover:bg-[#ea580c] hover:text-white text-slate-800 font-bold rounded-2xl border-2 border-slate-200 hover:border-[#ea580c] shadow-sm transition-all hover:scale-[1.02] active:scale-[0.98] text-sm sm:text-base"
                >
                  <PlusCircle className="w-4 h-4 text-[#ea580c] group-hover:text-white" />
                  <span>Sell Pre-Owned Item</span>
                </Link>
              </div>

              {/* Quick stats pills */}
              <div className="mt-10 grid grid-cols-3 gap-3 max-w-md mx-auto lg:mx-0 pt-6 border-t border-slate-200/80">
                <div>
                  <div className="text-xl sm:text-2xl font-black text-slate-900">₹1.8L+</div>
                  <div className="text-[11px] sm:text-xs text-slate-500 font-medium">Saved by Students</div>
                </div>
                <div>
                  <div className="text-xl sm:text-2xl font-black text-slate-900">100%</div>
                  <div className="text-[11px] sm:text-xs text-slate-500 font-medium">Campus Verified</div>
                </div>
                <div>
                  <div className="text-xl sm:text-2xl font-black text-slate-900">0%</div>
                  <div className="text-[11px] sm:text-xs text-slate-500 font-medium">Commission Fees</div>
                </div>
              </div>
            </div>

            {/* Right Visual Card Showcase */}
            <div className="lg:col-span-5 relative">
              <div className="relative mx-auto max-w-md lg:max-w-none">
                <div className="bg-white rounded-3xl p-4 shadow-2xl border border-slate-200/80 relative z-20">
                  <div className="relative rounded-2xl overflow-hidden aspect-[4/3]">
                    <img
                      src="https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&w=800&q=80"
                      alt="Student pre-owned bicycle"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-slate-900 shadow-sm flex items-center gap-1">
                      <Sparkles className="w-3.5 h-3.5 text-[#ea580c]" />
                      Graduating Senior Deal
                    </div>
                    <div className="absolute bottom-3 right-3 bg-[#ea580c] text-white px-3.5 py-1.5 rounded-xl text-sm font-black shadow-md">
                      ₹4,800
                    </div>
                  </div>

                  <div className="pt-4 px-2 pb-1">
                    <div className="flex items-center justify-between text-xs text-slate-500 mb-1">
                      <span className="font-bold text-[#0b2546]">Firefox 21-Speed Mountain Bike</span>
                      <span className="bg-orange-50 text-[#ea580c] px-2 py-0.5 rounded font-bold">DTU Campus</span>
                    </div>
                    <p className="text-xs text-slate-600">
                      Rohan (Senior) selling to campus juniors before moving out. Includes helmet and lock.
                    </p>
                  </div>
                </div>

                {/* Floating badge: In-Person Safety */}
                <div className="absolute -top-4 -left-4 sm:-left-6 bg-white rounded-2xl p-3 shadow-xl border border-slate-200/90 z-30 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-orange-100 text-[#ea580c] flex items-center justify-center font-bold">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Campus Safe</span>
                    <span className="text-xs sm:text-sm font-extrabold text-slate-900">Library / Gate Handover</span>
                  </div>
                </div>

                {/* Floating badge: Direct Negotiation */}
                <div className="absolute -bottom-5 -right-4 sm:-right-6 bg-[#07192f] text-white rounded-2xl p-3 shadow-xl border border-slate-800 z-30 flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-blue-500/20 text-blue-400 flex items-center justify-center">
                    <MessageSquare className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] text-orange-300 font-bold block">Direct Chat</span>
                    <span className="text-xs font-bold">Negotiate with Peers</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. CATEGORY SECTION */}
      <section className="py-10 bg-white border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-6 gap-2">
            <div>
              <h2 className="text-2xl sm:text-3xl font-black text-[#ea580c] tracking-tight">
                Top Categories
              </h2>
              <p className="text-xs sm:text-sm text-slate-500">
                Browse pre-owned electronics, books, bicycles, furniture and sports gear listed by university peers
              </p>
            </div>
            {filters.category !== 'all' && (
              <button
                onClick={() => updateFilters({ category: 'all' })}
                className="text-xs font-semibold text-[#ea580c] hover:underline flex items-center gap-1 cursor-pointer"
              >
                <FilterX className="w-3.5 h-3.5" />
                <span>Show All Categories</span>
              </button>
            )}
          </div>

          {/* Category Cards Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-8 gap-3">
            {CATEGORIES.filter(c => c.id !== 'all').map(cat => {
              const IconComp = CATEGORY_ICONS[cat.icon] || Package;
              const isSelected = filters.category === cat.id;

              return (
                <button
                  key={cat.id}
                  onClick={() => {
                    updateFilters({ category: cat.id });
                    document.getElementById('marketplace-products')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className={`flex flex-col items-center text-center p-3 sm:p-4 rounded-2xl border transition-all duration-200 group cursor-pointer ${
                    isSelected
                      ? 'bg-[#0b2546] text-white border-[#0b2546] shadow-md scale-[1.02]'
                      : 'bg-slate-50 hover:bg-orange-50/70 border-slate-200 hover:border-orange-400 text-slate-700'
                  }`}
                >
                  <div className={`w-11 h-11 rounded-xl flex items-center justify-center mb-2.5 transition-colors ${
                    isSelected
                      ? 'bg-white/20 text-white'
                      : 'bg-white text-[#0b2546] shadow-xs group-hover:bg-[#ea580c] group-hover:text-white'
                  }`}>
                    <IconComp className="w-5 h-5" />
                  </div>
                  <span className={`text-xs font-bold leading-tight ${isSelected ? 'text-white' : 'text-slate-800'}`}>
                    {cat.name}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. PRODUCT LISTINGS & SEARCH FILTERS */}
      <section id="marketplace-products" className="py-12 sm:py-16 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#ea580c] uppercase tracking-wider mb-1">
                <BadgeCheck className="w-4 h-4" />
                <span>Pre-Owned Student Items</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                Featured Campus Products for Sale
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 mt-1">
                Buy directly from verified students in your university. Meet on campus to inspect and pay in-person.
              </p>
            </div>

            <div className="text-xs sm:text-sm text-slate-600 font-medium">
              Showing <strong className="text-slate-900 font-bold">{filteredProducts.length}</strong> items for sale
            </div>
          </div>

          {/* Filter Bar */}
          <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200/90 shadow-sm mb-8 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
              {/* Category */}
              <div>
                <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block mb-1">
                  Category
                </label>
                <select
                  value={filters.category}
                  onChange={(e) => updateFilters({ category: e.target.value })}
                  className="w-full text-xs font-semibold bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-800 focus:outline-none focus:border-[#ea580c]"
                >
                  <option value="all">All Categories</option>
                  {CATEGORIES.filter(c => c.id !== 'all').map(c => (
                    <option key={c.id} value={c.id}>{c.name}</option>
                  ))}
                </select>
              </div>

              {/* Condition */}
              <div>
                <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block mb-1">
                  Condition
                </label>
                <select
                  value={filters.condition}
                  onChange={(e) => updateFilters({ condition: e.target.value })}
                  className="w-full text-xs font-semibold bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-800 focus:outline-none focus:border-[#ea580c]"
                >
                  <option value="all">Any Condition</option>
                  <option value="Like New">Like New</option>
                  <option value="Good">Good</option>
                  <option value="Fair">Fair</option>
                  <option value="Used">Used</option>
                </select>
              </div>

              {/* Price Range */}
              <div>
                <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block mb-1">
                  Price Range (₹)
                </label>
                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    placeholder="Min"
                    value={filters.minPrice}
                    onChange={(e) => updateFilters({ minPrice: e.target.value })}
                    className="w-full text-xs bg-slate-50 border border-slate-200 rounded-xl px-2.5 py-2 text-slate-800 focus:outline-none focus:border-[#ea580c]"
                  />
                  <span className="text-slate-400 text-xs">-</span>
                  <input
                    type="number"
                    placeholder="Max"
                    value={filters.maxPrice}
                    onChange={(e) => updateFilters({ maxPrice: e.target.value })}
                    className="w-full text-xs bg-slate-50 border border-slate-200 rounded-xl px-2.5 py-2 text-slate-800 focus:outline-none focus:border-[#ea580c]"
                  />
                </div>
              </div>

              {/* Sort By */}
              <div>
                <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block mb-1">
                  Sort By
                </label>
                <select
                  value={filters.sortBy}
                  onChange={(e) => updateFilters({ sortBy: e.target.value })}
                  className="w-full text-xs font-semibold bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-800 focus:outline-none focus:border-[#ea580c]"
                >
                  <option value="newest">Recently Listed</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                </select>
              </div>

              {/* Availability Toggle & Reset */}
              <div className="flex items-end justify-between gap-2">
                <label className="flex items-center gap-2 cursor-pointer text-xs font-semibold text-slate-700 py-2 select-none">
                  <input
                    type="checkbox"
                    checked={filters.availableOnly}
                    onChange={(e) => updateFilters({ availableOnly: e.target.checked })}
                    className="w-4 h-4 rounded accent-[#ea580c] cursor-pointer"
                  />
                  <span>Exclude Sold</span>
                </label>

                {hasActiveFilters && (
                  <button
                    onClick={resetFilters}
                    className="text-xs font-bold text-rose-600 hover:text-rose-700 bg-rose-50 hover:bg-rose-100 px-3 py-2 rounded-xl transition-colors flex items-center gap-1 shrink-0 cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Clear</span>
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Product Grid */}
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {filteredProducts.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-3xl border border-slate-200/80 p-12 text-center max-w-lg mx-auto">
              <div className="w-16 h-16 rounded-2xl bg-slate-100 text-slate-400 flex items-center justify-center mx-auto mb-4">
                <Search className="w-8 h-8" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">No items match your criteria</h3>
              <p className="text-xs sm:text-sm text-slate-500 mt-1 max-w-xs mx-auto">
                Try clearing price filters or search for something else. You can also list this item to sell to other students!
              </p>
              <div className="mt-6 flex items-center justify-center gap-3">
                <button
                  onClick={resetFilters}
                  className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-xl transition-colors cursor-pointer"
                >
                  Reset All Filters
                </button>
                <Link
                  to="/list-item"
                  className="px-4 py-2 bg-[#ea580c] hover:bg-[#c2410c] text-white text-xs font-semibold rounded-xl transition-colors"
                >
                  Sell an Item
                </Link>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 4. HOW SWAPLOOP BUY & SELL WORKS */}
      <section className="py-16 bg-white border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-bold text-[#ea580c] uppercase tracking-wider block mb-1">
              Convenient & Trustworthy
            </span>
            <h2 className="text-3xl font-black text-slate-900 tracking-tight">
              How Campus Buying & Selling Works
            </h2>
            <p className="text-slate-500 text-sm mt-2">
              No strangers from outside campus. Connect directly with university peers.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            {/* Step 1 */}
            <div className="bg-slate-50 rounded-3xl p-8 border border-slate-200/70 relative flex flex-col items-center text-center group hover:bg-orange-50/50 hover:border-orange-300 transition-all duration-300">
              <div className="absolute -top-4 bg-[#ea580c] text-white text-xs font-black w-8 h-8 rounded-full flex items-center justify-center shadow-md">
                1
              </div>
              <div className="w-16 h-16 rounded-2xl bg-white shadow-md text-[#0b2546] flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                <PlusCircle className="w-8 h-8" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">List What You Don't Need</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Take a quick photo of your used bicycle, books, electronics, or dorm chair. Set your selling price and campus pickup spot.
              </p>
            </div>

            {/* Step 2 */}
            <div className="bg-slate-50 rounded-3xl p-8 border border-slate-200/70 relative flex flex-col items-center text-center group hover:bg-orange-50/50 hover:border-orange-300 transition-all duration-300">
              <div className="absolute -top-4 bg-[#ea580c] text-white text-xs font-black w-8 h-8 rounded-full flex items-center justify-center shadow-md">
                2
              </div>
              <div className="w-16 h-16 rounded-2xl bg-white shadow-md text-[#ea580c] flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                <MessageSquare className="w-8 h-8" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">Chat & Negotiate Price</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Interested students connect directly via Swaploop chat. Make offers, negotiate, and agree on a convenient campus meeting time.
              </p>
            </div>

            {/* Step 3 */}
            <div className="bg-slate-50 rounded-3xl p-8 border border-slate-200/70 relative flex flex-col items-center text-center group hover:bg-orange-50/50 hover:border-orange-300 transition-all duration-300">
              <div className="absolute -top-4 bg-[#ea580c] text-white text-xs font-black w-8 h-8 rounded-full flex items-center justify-center shadow-md">
                3
              </div>
              <div className="w-16 h-16 rounded-2xl bg-white shadow-md text-emerald-600 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                <BadgeCheck className="w-8 h-8" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">Meetup & Inspect In-Person</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Meet at the campus library, hostel gate, or cafeteria. Inspect the item in person and pay via Cash or UPI on the spot!
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. CAMPUS EXCLUSIVE TRUST SECTION */}
      <section className="py-16 bg-white border-t border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-bold text-[#ea580c] uppercase tracking-wider block mb-1">
              Campus-Exclusive Advantages
            </span>
            <h2 className="text-3xl font-black text-slate-900 tracking-tight">
              Why Students Buy & Sell on Swaploop
            </h2>
            <p className="text-slate-500 text-sm mt-2">
              Eliminate shipping costs, delivery delays, and online scams by trading within your university community.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200/80 hover:border-orange-300 transition-all">
              <div className="w-12 h-12 rounded-xl bg-orange-100 text-[#ea580c] flex items-center justify-center mb-4">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-slate-900 text-base mb-1">Verified Peers Only</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Every buyer and seller is a verified campus student with university credentials. No unknown outsiders.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200/80 hover:border-orange-300 transition-all">
              <div className="w-12 h-12 rounded-xl bg-blue-100 text-[#0b2546] flex items-center justify-center mb-4">
                <MapPin className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-slate-900 text-base mb-1">Zero Shipping Cost</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Handover happens right on campus — outside your hostel, department building, or university canteen.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200/80 hover:border-orange-300 transition-all">
              <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center mb-4">
                <Repeat className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-slate-900 text-base mb-1">Senior to Junior Cycle</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Seniors graduating or clearing semesters can easily pass on books, lab coats, tools, and bicycles to juniors.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200/80 hover:border-orange-300 transition-all">
              <div className="w-12 h-12 rounded-xl bg-purple-100 text-purple-800 flex items-center justify-center mb-4">
                <Users className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-slate-900 text-base mb-1">Inspect Before You Pay</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Check the gadget, try on the clothing, or test the bicycle in person before transferring any money.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. BOTTOM CALL TO ACTION */}
      <section className="py-12 bg-gradient-to-r from-[#0b2546] to-[#163a66] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center sm:text-left flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="text-2xl sm:text-3xl font-black tracking-tight">
              Have unused items in your hostel room?
            </h2>
            <p className="text-blue-200 text-sm mt-1 max-w-lg">
              List your books, bicycle, electronics, or furniture in 60 seconds and earn cash from fellow students.
            </p>
          </div>
          <Link
            to="/list-item"
            className="px-6 py-3.5 bg-[#ea580c] hover:bg-[#c2410c] text-white text-sm font-extrabold rounded-xl shadow-lg transition-all hover:scale-105 active:scale-95 shrink-0 flex items-center gap-2 cursor-pointer"
          >
            <PlusCircle className="w-4 h-4 stroke-[2.5]" />
            <span>List an Item for Sale</span>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
