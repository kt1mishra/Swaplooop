import React, { useState, useMemo, useEffect } from 'react';
import { useSearchParams, Link, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import ProductCard from '../components/ProductCard';
import { CATEGORIES } from '../data/mockData';
import {
  Search,
  FilterX,
  PlusCircle,
  ArrowLeft,
  Sparkles,
  SlidersHorizontal,
  PackageSearch,
  AlertCircle,
  HelpCircle,
  Bell,
  Tag
} from 'lucide-react';

export const SearchResultsPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const queryParam = searchParams.get('q') || '';
  const categoryParam = searchParams.get('category') || 'all';

  const [searchInput, setSearchInput] = useState(queryParam);
  const [selectedCategory, setSelectedCategory] = useState(categoryParam);
  const [selectedCondition, setSelectedCondition] = useState('all');
  const [sortBy, setSortBy] = useState('newest');
  const [availableOnly, setAvailableOnly] = useState(false);
  const [priceMin, setPriceMin] = useState('');
  const [priceMax, setPriceMax] = useState('');

  const { products, addToast } = useApp();

  // Sync state if URL query param changes
  useEffect(() => {
    setSearchInput(queryParam);
  }, [queryParam]);

  useEffect(() => {
    if (categoryParam) {
      setSelectedCategory(categoryParam);
    }
  }, [categoryParam]);

  // Handle re-search
  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const cleanQ = searchInput.trim();
    const params = {};
    if (cleanQ) params.q = cleanQ;
    if (selectedCategory && selectedCategory !== 'all') params.category = selectedCategory;
    setSearchParams(params);
  };

  // Filtered results
  const searchResults = useMemo(() => {
    const q = queryParam.toLowerCase().trim();

    return products.filter((item) => {
      // 1. Text Search matching
      if (q) {
        const titleMatch = item.title?.toLowerCase().includes(q);
        const descMatch = item.description?.toLowerCase().includes(q);
        const catMatch = item.category?.toLowerCase().includes(q);
        const locMatch = item.location?.toLowerCase().includes(q);
        const specsMatch = item.specifications?.some((s) => s.toLowerCase().includes(q));

        if (!titleMatch && !descMatch && !catMatch && !locMatch && !specsMatch) {
          return false;
        }
      }

      // 2. Category filter
      if (selectedCategory && selectedCategory !== 'all') {
        const matchCategory =
          item.category?.toLowerCase() === selectedCategory.toLowerCase() ||
          (selectedCategory === 'electronics' && item.category?.toLowerCase().includes('electronic')) ||
          (selectedCategory === 'books' && item.category?.toLowerCase().includes('book')) ||
          (selectedCategory === 'vehicles' && item.category?.toLowerCase().includes('bicycle'));
        if (!matchCategory && item.category !== selectedCategory) {
          return false;
        }
      }

      // 3. Condition filter
      if (selectedCondition && selectedCondition !== 'all') {
        if (item.condition?.toLowerCase() !== selectedCondition.toLowerCase()) {
          return false;
        }
      }

      // 4. Availability / Unsold
      if (availableOnly && item.isSold) {
        return false;
      }

      // 5. Min Price
      if (priceMin && !isNaN(Number(priceMin))) {
        if ((item.price || 0) < Number(priceMin)) {
          return false;
        }
      }

      // 6. Max Price
      if (priceMax && !isNaN(Number(priceMax))) {
        if ((item.price || 0) > Number(priceMax)) {
          return false;
        }
      }

      return true;
    }).sort((a, b) => {
      if (sortBy === 'newest') {
        return new Date(b.createdAt || 0) - new Date(a.createdAt || 0);
      }
      if (sortBy === 'price-asc') return (a.price || 0) - (b.price || 0);
      if (sortBy === 'price-desc') return (b.price || 0) - (a.price || 0);
      if (sortBy === 'rating') return (b.rating || 0) - (a.rating || 0);
      return 0;
    });
  }, [products, queryParam, selectedCategory, selectedCondition, availableOnly, priceMin, priceMax, sortBy]);

  const handleRequestItem = () => {
    addToast(`Purchase alert for "${queryParam}" created! We will notify you when a student lists it.`, 'success');
  };

  const SUGGESTED_QUERIES = ['Calculator', 'Cycle', 'Bicycle', 'Engineering Notes', 'Headphones', 'Study Chair', 'Suit', 'Badminton'];

  return (
    <div className="min-h-screen bg-slate-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Navigation Breadcrumb */}
        <div className="mb-6 flex items-center justify-between">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-slate-600 hover:text-[#ea580c] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Marketplace</span>
          </Link>

          <span className="text-xs text-slate-400">
            Search Campus Pre-Owned Marketplace
          </span>
        </div>

        {/* Search Header Banner */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-sm mb-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-100 text-[#ea580c] text-xs font-bold uppercase tracking-wider mb-2">
              <Sparkles className="w-3.5 h-3.5 text-[#ea580c]" />
              <span>Campus Buy & Sell Search</span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              {queryParam ? (
                <>
                  Search results for <span className="text-[#ea580c]">"{queryParam}"</span>
                </>
              ) : (
                'Browse All Campus Items for Sale'
              )}
            </h1>

            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              {searchResults.length > 0 ? (
                <>
                  Showing <strong>{searchResults.length}</strong> student pre-owned item{searchResults.length === 1 ? '' : 's'} available to buy.
                </>
              ) : (
                <>0 matching products found on campus.</>
              )}
            </p>

            {/* Search Input Bar */}
            <form onSubmit={handleSearchSubmit} className="mt-5 flex items-center gap-2 max-w-xl">
              <div className="relative flex-1">
                <input
                  type="text"
                  value={searchInput}
                  onChange={(e) => setSearchInput(e.target.value)}
                  placeholder="Search products, e.g. calculator, cycle, notes, headphones..."
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#ea580c] focus:ring-2 focus:ring-orange-500/20 font-medium"
                />
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              </div>

              <button
                type="submit"
                className="px-5 py-2.5 bg-[#0b2546] hover:bg-[#ea580c] text-white text-xs sm:text-sm font-bold rounded-xl transition-all shadow-sm cursor-pointer shrink-0"
              >
                Search
              </button>
            </form>
          </div>
        </div>

        {/* Filters & Sorting Bar */}
        <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200/90 shadow-xs mb-8 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="flex flex-wrap items-center gap-2 sm:gap-3">
              <span className="font-bold text-slate-700 uppercase tracking-wider text-[11px] flex items-center gap-1">
                <SlidersHorizontal className="w-3.5 h-3.5 text-[#0b2546]" /> Filters:
              </span>

              {/* Category Filter */}
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-800 font-semibold focus:outline-none focus:border-[#ea580c]"
              >
                <option value="all">All Categories</option>
                {CATEGORIES.filter(c => c.id !== 'all').map(c => (
                  <option key={c.id} value={c.name}>{c.name}</option>
                ))}
              </select>

              {/* Condition Filter */}
              <select
                value={selectedCondition}
                onChange={(e) => setSelectedCondition(e.target.value)}
                className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-800 font-semibold focus:outline-none focus:border-[#ea580c]"
              >
                <option value="all">Any Condition</option>
                <option value="Like New">Like New</option>
                <option value="Good">Good</option>
                <option value="Fair">Fair</option>
                <option value="Used">Used</option>
              </select>

              {/* Unsold Only */}
              <label className="flex items-center gap-1.5 cursor-pointer px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl font-semibold text-slate-700 select-none">
                <input
                  type="checkbox"
                  checked={availableOnly}
                  onChange={(e) => setAvailableOnly(e.target.checked)}
                  className="w-3.5 h-3.5 accent-[#ea580c] cursor-pointer"
                />
                <span>Unsold Only</span>
              </label>

              {/* Price Range */}
              <div className="flex items-center gap-1 bg-slate-50 border border-slate-200 rounded-xl px-2.5 py-1">
                <span className="text-slate-400 font-bold">₹ Min:</span>
                <input
                  type="number"
                  placeholder="0"
                  value={priceMin}
                  onChange={(e) => setPriceMin(e.target.value)}
                  className="w-16 bg-transparent text-slate-800 font-semibold focus:outline-none"
                />
              </div>

              <div className="flex items-center gap-1 bg-slate-50 border border-slate-200 rounded-xl px-2.5 py-1">
                <span className="text-slate-400 font-bold">₹ Max:</span>
                <input
                  type="number"
                  placeholder="Max"
                  value={priceMax}
                  onChange={(e) => setPriceMax(e.target.value)}
                  className="w-16 bg-transparent text-slate-800 font-semibold focus:outline-none"
                />
              </div>
            </div>

            {/* Sort By */}
            <div className="flex items-center gap-2">
              <span className="text-slate-500 font-bold">Sort:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-800 font-semibold focus:outline-none focus:border-[#ea580c]"
              >
                <option value="newest">Newest Listings</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
              </select>
            </div>
          </div>
        </div>

        {/* RESULTS SECTION OR EMPTY STATE */}
        {searchResults.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {searchResults.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          /* PRODUCT NOT AVAILABLE EMPTY STATE */
          <div className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-8 sm:p-14 text-center max-w-2xl mx-auto my-6 space-y-6">
            <div className="w-20 h-20 rounded-3xl bg-orange-50 text-[#ea580c] flex items-center justify-center mx-auto shadow-inner">
              <PackageSearch className="w-10 h-10 stroke-[1.8]" />
            </div>

            <div className="space-y-2">
              <div className="inline-block px-3 py-1 bg-red-100 text-red-700 text-xs font-bold rounded-full uppercase tracking-wider">
                Product Not Available
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                No products match "{queryParam}"
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 max-w-md mx-auto leading-relaxed">
                We couldn't find any student items listed for sale matching <strong>"{queryParam}"</strong> right now. No one has listed this item on campus yet.
              </p>
            </div>

            {/* Quick Suggested Searches */}
            <div className="pt-2">
              <p className="text-xs font-semibold text-slate-400 mb-2 uppercase tracking-wider">
                Try searching for these available items:
              </p>
              <div className="flex flex-wrap items-center justify-center gap-2">
                {SUGGESTED_QUERIES.map((term) => (
                  <button
                    key={term}
                    onClick={() => {
                      setSearchInput(term);
                      setSearchParams({ q: term });
                    }}
                    className="px-3 py-1.5 bg-slate-50 hover:bg-[#ea580c] hover:text-white border border-slate-200 rounded-xl text-xs font-semibold text-slate-700 transition-colors cursor-pointer"
                  >
                    {term}
                  </button>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-center gap-3">
              <button
                type="button"
                onClick={handleRequestItem}
                className="w-full sm:w-auto px-5 py-3 bg-[#ea580c] hover:bg-orange-600 text-white text-xs sm:text-sm font-bold rounded-xl transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer"
              >
                <Bell className="w-4 h-4" />
                <span>Notify me when a student lists this</span>
              </button>

              <Link
                to="/list-item"
                className="w-full sm:w-auto px-5 py-3 bg-[#0b2546] hover:bg-[#ea580c] text-white text-xs sm:text-sm font-bold rounded-xl transition-all shadow-md flex items-center justify-center gap-2"
              >
                <PlusCircle className="w-4 h-4" />
                <span>Do you own one? Sell it on SwapLoop</span>
              </Link>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default SearchResultsPage;
