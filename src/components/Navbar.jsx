import React, { useState, useRef, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import SwapLoopLogo from './SwapLoopLogo';
import DatabaseModal from './DatabaseModal';
import { CATEGORIES } from '../data/mockData';
import {
  Search,
  Heart,
  PlusCircle,
  User,
  ChevronDown,
  ArrowRightLeft,
  PackageCheck,
  RotateCcw,
  Menu,
  X,
  ShieldCheck,
  Database,
  LogIn,
  LogOut,
  UserPlus,
  MapPin,
  CheckCircle2,
  MessageSquare,
  Bell,
  Package,
  ShoppingBag,
  Store
} from 'lucide-react';

export const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const {
    currentUser,
    users,
    switchUser,
    logoutUser,
    wishlist,
    unreadMessagesCount,
    unreadNotificationsCount,
    filters,
    updateFilters,
    resetAllDemoData,
    dbStatus
  } = useApp();

  const [searchVal, setSearchVal] = useState(filters.searchQuery);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [dbModalOpen, setDbModalOpen] = useState(false);

  // Deduplicate demo users for dropdown
  const uniqueUsers = Array.from(
    new Map(users.map(u => [u.email || u.phone || u.id, u])).values()
  );

  const dropdownRef = useRef(null);

  // Sync search input if filters change elsewhere
  useEffect(() => {
    setSearchVal(filters.searchQuery);
  }, [filters.searchQuery]);

  // Close dropdown on outside click
  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setUserDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const query = searchVal.trim();
    if (query) {
      navigate(`/search?q=${encodeURIComponent(query)}`);
    } else {
      navigate('/search');
    }
  };

  const handleSelectCategory = (catId) => {
    updateFilters({ category: catId });
    navigate(`/search?category=${encodeURIComponent(catId)}`);
  };

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-slate-200/90 shadow-sm transition-all">
      {/* 1. TOP ANNOUNCEMENT BAR */}
      <div className="bg-[#0b2546] text-white text-[11px] sm:text-xs py-1.5 px-4 font-medium flex items-center justify-between relative gap-2 border-b border-white/10">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded-full bg-[#ea580c] flex items-center justify-center text-white shrink-0">
            <CheckCircle2 className="w-3 h-3 stroke-[3]" />
          </div>
          <span className="font-semibold hidden sm:inline">Swaploop University Marketplace</span>
          <span className="text-slate-300 hidden md:inline">• Buy Smart. Sell Easy. Swap Within Campus.</span>
        </div>

        <div className="flex items-center gap-4 text-slate-200 text-[11px]">
          <div className="hidden lg:flex items-center gap-1.5 text-slate-300">
            <MapPin className="w-3 h-3 text-[#ea580c]" />
            <span>Campus In-Person Handover</span>
          </div>

          <div className="hidden sm:flex items-center gap-1.5 text-slate-300">
            <ShieldCheck className="w-3 h-3 text-[#ea580c]" />
            <span>100% Verified University Students</span>
          </div>

          {/* MongoDB Atlas Quick Status Badge */}
          <button
            onClick={() => setDbModalOpen(true)}
            className={`shrink-0 flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold transition-all ${
              dbStatus.dbConnected
                ? 'bg-blue-900/60 text-white border border-blue-400/30'
                : 'bg-[#ea580c] text-white'
            }`}
            title="Click to view MongoDB Atlas connection settings"
          >
            <span className={`w-1.5 h-1.5 rounded-full ${
              dbStatus.dbConnected ? 'bg-emerald-400 animate-pulse' : 'bg-white'
            }`} />
            <Database className="w-3 h-3" />
            <span>{dbStatus.dbConnected ? 'Atlas Connected' : 'Connect DB'}</span>
          </button>
        </div>
      </div>

      {/* 2. MAIN NAVBAR */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20 gap-3 sm:gap-6">
          {/* Logo */}
          <div className="shrink-0">
            <SwapLoopLogo />
          </div>

          {/* Prominent Search Bar (NO category dropdown beside it) */}
          <form
            onSubmit={handleSearchSubmit}
            className="hidden md:flex flex-1 max-w-xl items-center relative"
          >
            <div className="relative w-full">
              <input
                type="text"
                value={searchVal}
                onChange={(e) => setSearchVal(e.target.value)}
                placeholder="Search products by title, books, electronics, bicycle..."
                className="w-full pl-11 pr-24 py-2.5 bg-slate-50 hover:bg-slate-100/80 focus:bg-white text-slate-800 placeholder-slate-400 text-sm rounded-full border border-slate-300 focus:border-[#ea580c] focus:outline-none focus:ring-4 focus:ring-orange-500/15 transition-all shadow-inner"
              />
              <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
              {searchVal ? (
                <button
                  type="button"
                  onClick={() => setSearchVal('')}
                  className="absolute right-14 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-slate-600 px-1 py-0.5"
                >
                  Clear
                </button>
              ) : null}
              <button
                type="submit"
                className="absolute right-1.5 top-1/2 -translate-y-1/2 bg-[#0b2546] hover:bg-[#ea580c] text-white text-xs font-semibold px-4 py-1.5 rounded-full transition-colors flex items-center gap-1 shadow-xs cursor-pointer"
              >
                Search
              </button>
            </div>
          </form>

          {/* Nav Actions */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Messages Link */}
            <Link
              to="/dashboard?tab=messages"
              className="relative p-2 sm:p-2.5 text-slate-700 hover:text-[#ea580c] hover:bg-orange-50 rounded-xl transition-all"
              title="Chat & Price Offers"
            >
              <MessageSquare className="w-5 h-5" />
              {unreadMessagesCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#ea580c] text-white text-[10px] font-black w-4 h-4 rounded-full flex items-center justify-center shadow-xs">
                  {unreadMessagesCount}
                </span>
              )}
            </Link>

            {/* Notifications Link */}
            <Link
              to="/dashboard?tab=notifications"
              className="relative p-2 sm:p-2.5 text-slate-700 hover:text-[#ea580c] hover:bg-orange-50 rounded-xl transition-all"
              title="Activity Notifications"
            >
              <Bell className="w-5 h-5" />
              {unreadNotificationsCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-blue-600 text-white text-[10px] font-black w-4 h-4 rounded-full flex items-center justify-center shadow-xs">
                  {unreadNotificationsCount}
                </span>
              )}
            </Link>

            {/* Saved Wishlist Link */}
            <Link
              to="/wishlist"
              className="relative p-2 sm:p-2.5 text-slate-700 hover:text-[#ea580c] hover:bg-orange-50 rounded-xl transition-all"
              title="Saved Items"
            >
              <Heart className="w-5 h-5" />
              {wishlist.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#ea580c] text-white text-[10px] font-black w-4 h-4 rounded-full flex items-center justify-center shadow-xs">
                  {wishlist.length}
                </span>
              )}
            </Link>

            {/* Sell an Item Button */}
            <Link
              to="/list-item"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 sm:px-4 sm:py-2.5 bg-[#ea580c] hover:bg-[#c2410c] text-white text-xs sm:text-sm font-bold rounded-xl shadow-md transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              <PlusCircle className="w-4 h-4 stroke-[2.5]" />
              <span className="hidden sm:inline">Sell an Item</span>
              <span className="sm:hidden">Sell</span>
            </Link>

            {/* User Profile / Auth */}
            {currentUser ? (
              <div className="relative" ref={dropdownRef}>
                <button
                  onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                  className="flex items-center gap-2 p-1.5 sm:px-2.5 sm:py-1.5 rounded-xl border border-slate-200 hover:border-orange-500 hover:bg-orange-50/50 transition-all text-slate-800 cursor-pointer"
                >
                  <img
                    src={currentUser.avatar}
                    alt={currentUser.name}
                    className="w-7 h-7 sm:w-8 sm:h-8 rounded-full object-cover ring-2 ring-[#0b2546]"
                  />
                  <div className="hidden xl:flex flex-col text-left leading-tight">
                    <span className="text-xs font-bold text-slate-800 truncate max-w-[100px]">
                      {currentUser.name}
                    </span>
                    <span className="text-[10px] text-[#ea580c] font-semibold">
                      {currentUser.completedSales || 0} sales
                    </span>
                  </div>
                  <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
                </button>

                {userDropdownOpen && (
                  <div className="absolute right-0 mt-2 w-80 max-h-[calc(100vh-85px)] flex flex-col bg-white rounded-2xl shadow-2xl border border-slate-200/90 z-50 animate-in fade-in zoom-in-95 overflow-hidden">
                    {/* Active User Header */}
                    <div className="px-4 py-3 border-b border-slate-100 bg-[#0b2546] text-white shrink-0">
                      <div className="flex items-center gap-3">
                        <img
                          src={currentUser.avatar}
                          alt={currentUser.name}
                          className="w-10 h-10 rounded-full object-cover ring-2 ring-[#ea580c]"
                        />
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5">
                            <p className="text-sm font-bold text-white truncate">{currentUser.name}</p>
                            <ShieldCheck className="w-3.5 h-3.5 text-[#ea580c] shrink-0" title="Verified University Student" />
                          </div>
                          <p className="text-xs text-slate-300 truncate">{currentUser.email || currentUser.phone}</p>
                          <p className="text-[11px] text-orange-300 font-medium truncate mt-0.5">{currentUser.college}</p>
                        </div>
                      </div>
                    </div>

                    {/* Scrollable Dashboard Links & Switch Demo Users */}
                    <div className="overflow-y-auto flex-1 divide-y divide-slate-100 overscroll-contain">
                      <div className="px-2 py-1.5 space-y-0.5">
                        <Link
                          to="/dashboard?tab=listings"
                          onClick={() => setUserDropdownOpen(false)}
                          className="flex items-center justify-between px-3 py-2 text-xs sm:text-sm font-semibold text-slate-700 hover:text-white hover:bg-[#ea580c] rounded-xl transition-colors"
                        >
                          <div className="flex items-center gap-2.5">
                            <div className="w-7 h-7 rounded-lg bg-orange-100 text-[#ea580c] flex items-center justify-center">
                              <Store className="w-4 h-4" />
                            </div>
                            <div>
                              <div>My Listed Products</div>
                              <div className="text-[10px] text-slate-400 font-normal">Manage & mark items sold</div>
                            </div>
                          </div>
                        </Link>

                        <Link
                          to="/dashboard?tab=purchases"
                          onClick={() => setUserDropdownOpen(false)}
                          className="flex items-center justify-between px-3 py-2 text-xs sm:text-sm font-semibold text-slate-700 hover:text-white hover:bg-[#ea580c] rounded-xl transition-colors"
                        >
                          <div className="flex items-center gap-2.5">
                            <div className="w-7 h-7 rounded-lg bg-blue-100 text-[#0b2546] flex items-center justify-center">
                              <ShoppingBag className="w-4 h-4" />
                            </div>
                            <div>
                              <div>My Purchases / Orders</div>
                              <div className="text-[10px] text-slate-400 font-normal">Campus pickup meetups</div>
                            </div>
                          </div>
                        </Link>

                        <Link
                          to="/dashboard?tab=messages"
                          onClick={() => setUserDropdownOpen(false)}
                          className="flex items-center justify-between px-3 py-2 text-xs sm:text-sm font-semibold text-slate-700 hover:text-white hover:bg-[#ea580c] rounded-xl transition-colors"
                        >
                          <div className="flex items-center gap-2.5">
                            <div className="w-7 h-7 rounded-lg bg-emerald-100 text-emerald-800 flex items-center justify-center">
                              <MessageSquare className="w-4 h-4" />
                            </div>
                            <div>
                              <div>Messages & Offers</div>
                              <div className="text-[10px] text-slate-400 font-normal">Price negotiations with peers</div>
                            </div>
                          </div>
                        </Link>

                        <Link
                          to="/profile"
                          onClick={() => setUserDropdownOpen(false)}
                          className="flex items-center gap-2.5 px-3 py-2 text-xs sm:text-sm font-medium text-slate-700 hover:text-white hover:bg-[#ea580c] rounded-xl transition-colors"
                        >
                          <div className="w-7 h-7 rounded-lg bg-slate-100 text-slate-600 flex items-center justify-center">
                            <User className="w-4 h-4" />
                          </div>
                          <span>Student Profile & Ratings</span>
                        </Link>
                      </div>

                      {/* Switch Demo User */}
                      <div className="px-3 py-2">
                        <div className="flex items-center justify-between mb-1.5">
                          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1">
                            <ArrowRightLeft className="w-3 h-3 text-[#ea580c]" />
                            Switch Student Profile
                          </span>
                          <span className="text-[10px] bg-slate-100 text-slate-500 px-1.5 py-0.5 rounded font-mono">
                            Demo
                          </span>
                        </div>
                        <div className="space-y-1 max-h-36 overflow-y-auto pr-1">
                          {uniqueUsers.map(u => (
                            <button
                              key={u.id}
                              onClick={() => {
                                switchUser(u.id);
                                setUserDropdownOpen(false);
                              }}
                              className={`w-full text-left px-2 py-1.5 rounded-lg text-xs flex items-center justify-between transition-colors cursor-pointer ${
                                u.id === currentUser.id
                                  ? 'bg-orange-50 text-[#ea580c] font-bold border border-orange-200'
                                  : 'text-slate-600 hover:bg-slate-50'
                              }`}
                            >
                              <div className="flex items-center gap-2 truncate">
                                <img src={u.avatar} alt="" className="w-5 h-5 rounded-full object-cover shrink-0" />
                                <span className="truncate">{u.name}</span>
                              </div>
                              {u.id === currentUser.id && (
                                <span className="text-[10px] text-[#ea580c] font-bold shrink-0">Active</span>
                              )}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Fixed Bottom Footer */}
                    <div className="p-2 border-t border-slate-100 bg-slate-50 shrink-0 space-y-1">
                      <button
                        onClick={() => {
                          logoutUser();
                          setUserDropdownOpen(false);
                        }}
                        className="w-full text-left px-3 py-2 text-xs text-rose-600 hover:bg-[#ea580c] hover:text-white rounded-xl flex items-center gap-2 font-bold transition-colors cursor-pointer"
                      >
                        <LogOut className="w-4 h-4 text-rose-500 shrink-0" />
                        <span>Sign Out</span>
                      </button>

                      <button
                        onClick={() => {
                          resetAllDemoData();
                          setUserDropdownOpen(false);
                        }}
                        className="w-full text-left px-3 py-1.5 text-[11px] text-slate-400 hover:text-white hover:bg-[#ea580c] rounded-lg flex items-center gap-2 transition-colors cursor-pointer"
                      >
                        <RotateCcw className="w-3 h-3 shrink-0" />
                        <span>Reset All Demo Data</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Link
                  to="/login"
                  className="px-3.5 py-2 text-xs font-bold text-[#0b2546] hover:bg-[#ea580c] hover:text-white hover:border-[#ea580c] border border-slate-200 rounded-xl transition-all flex items-center gap-1.5"
                >
                  <LogIn className="w-3.5 h-3.5" />
                  <span>Sign In</span>
                </Link>

                <Link
                  to="/signup"
                  className="px-4 py-2 bg-[#0b2546] hover:bg-[#ea580c] text-white text-xs font-bold rounded-xl shadow-md transition-all flex items-center gap-1.5"
                >
                  <UserPlus className="w-3.5 h-3.5" />
                  <span>Register</span>
                </Link>
              </div>
            )}

            {/* Mobile menu trigger */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-slate-600 hover:bg-[#ea580c] hover:text-white rounded-lg transition-colors"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* 3. SUB-NAVIGATION CATEGORY PILLS BAR (8 Categories as requested) */}
        <div className="hidden md:flex items-center gap-2 py-2.5 overflow-x-auto no-scrollbar border-t border-slate-100 text-xs font-medium">
          {CATEGORIES.map(cat => {
            const isActive = filters.category === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => handleSelectCategory(cat.id)}
                className={`whitespace-nowrap px-3.5 py-1.5 rounded-full transition-all cursor-pointer border ${
                  isActive
                    ? 'bg-[#0b2546] text-white border-[#0b2546] font-bold shadow-xs'
                    : 'bg-white text-slate-700 border-slate-200 hover:border-[#ea580c] hover:text-[#ea580c] hover:bg-orange-50'
                }`}
              >
                {cat.name}
              </button>
            );
          })}
        </div>

        {/* Mobile Search Bar */}
        <div className="md:hidden pb-3">
          <form onSubmit={handleSearchSubmit} className="relative">
            <input
              type="text"
              value={searchVal}
              onChange={(e) => setSearchVal(e.target.value)}
              placeholder="Search products to buy..."
              className="w-full pl-10 pr-20 py-2 bg-slate-50 text-slate-800 text-xs rounded-xl border border-slate-300 focus:border-[#ea580c] focus:outline-none"
            />
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <button
              type="submit"
              className="absolute right-1 top-1/2 -translate-y-1/2 bg-[#0b2546] hover:bg-[#ea580c] text-white text-[10px] font-bold px-2.5 py-1 rounded-lg"
            >
              Search
            </button>
          </form>
        </div>

        {/* Mobile menu dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-slate-200 space-y-3 animate-in slide-in-from-top-2">
            {currentUser ? (
              <div className="space-y-1">
                <Link
                  to="/dashboard?tab=listings"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-2 p-2.5 rounded-xl bg-orange-50 text-[#ea580c] text-xs font-bold"
                >
                  <Store className="w-4 h-4" /> My Listed Products
                </Link>
                <Link
                  to="/dashboard?tab=purchases"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-2 p-2.5 rounded-xl bg-blue-50 text-[#0b2546] text-xs font-bold"
                >
                  <ShoppingBag className="w-4 h-4" /> My Purchases
                </Link>
                <Link
                  to="/dashboard?tab=messages"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-100 text-slate-800 text-xs font-bold"
                >
                  <MessageSquare className="w-4 h-4" /> Messages & Offers
                </Link>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-2">
                <Link to="/login" onClick={() => setMobileMenuOpen(false)} className="flex items-center justify-center gap-2 p-2.5 rounded-xl bg-slate-100 text-slate-800 text-xs font-bold hover:bg-[#ea580c] hover:text-white">
                  <LogIn className="w-4 h-4" /> Sign In
                </Link>
                <Link to="/signup" onClick={() => setMobileMenuOpen(false)} className="flex items-center justify-center gap-2 p-2.5 rounded-xl bg-[#ea580c] text-white text-xs font-bold hover:bg-[#c2410c]">
                  <UserPlus className="w-4 h-4" /> Register
                </Link>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Database Connection Modal */}
      <DatabaseModal isOpen={dbModalOpen} onClose={() => setDbModalOpen(false)} />
    </header>
  );
};

export default Navbar;
