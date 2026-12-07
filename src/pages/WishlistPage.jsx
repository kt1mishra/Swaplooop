import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import {
  Heart,
  ShoppingBag,
  Trash2,
  ArrowRight,
  Eye,
  Star,
  MapPin,
  Sparkles,
  Tag
} from 'lucide-react';

export const WishlistPage = () => {
  const navigate = useNavigate();
  const {
    products,
    wishlist,
    toggleWishlist,
    currentUser
  } = useApp();

  const savedProducts = products.filter(p => wishlist.includes(p.id));

  return (
    <div className="bg-slate-50 min-h-screen py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-slate-200/80 mb-8 gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-100 text-rose-800 text-xs font-bold uppercase tracking-wider mb-2">
              <Heart className="w-3.5 h-3.5 text-rose-600 fill-current" />
              <span>Saved Items</span>
            </div>
            <h1 className="text-3xl font-black text-slate-900 tracking-tight">
              Your Campus Wishlist
            </h1>
            <p className="text-slate-500 text-sm mt-1">
              Pre-owned university items you bookmarked to buy or keep an eye on.
            </p>
          </div>

          <span className="text-xs sm:text-sm text-slate-600 font-medium">
            Saved items: <strong className="text-slate-900 font-bold">{savedProducts.length}</strong>
          </span>
        </div>

        {savedProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {savedProducts.map(product => {
              const isOwner = currentUser ? currentUser.id === product.ownerId : false;

              return (
                <div
                  key={product.id}
                  className="bg-white rounded-2xl border border-slate-200/80 hover:border-orange-300 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col overflow-hidden"
                >
                  <Link to={`/product/${product.id}`} className="relative aspect-[4/3] bg-slate-100 block overflow-hidden group">
                    <img
                      src={product.image}
                      alt={product.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <span className="absolute top-3 left-3 text-[11px] font-semibold bg-white/95 text-slate-800 px-2.5 py-1 rounded-full shadow-xs">
                      {product.category}
                    </span>

                    <button
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        toggleWishlist(product.id);
                      }}
                      className="absolute top-3 right-3 w-8 h-8 rounded-full bg-rose-500 text-white flex items-center justify-center shadow-md hover:bg-rose-600 transition-colors cursor-pointer"
                      title="Remove from Wishlist"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </Link>

                  <div className="p-4 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between text-xs text-slate-500 mb-1">
                        <span className="flex items-center gap-1 font-semibold text-slate-700">
                          <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                          {product.rating ? product.rating.toFixed(1) : '5.0'}
                        </span>
                        <span className="flex items-center gap-1 text-[11px] text-slate-400 truncate max-w-[120px]">
                          <MapPin className="w-3 h-3 text-[#ea580c]" />
                          {product.location}
                        </span>
                      </div>

                      <Link
                        to={`/product/${product.id}`}
                        className="font-bold text-slate-900 text-sm line-clamp-2 hover:text-[#ea580c] transition-colors"
                      >
                        {product.title}
                      </Link>

                      <p className="text-xs text-slate-500 mt-1">
                        Seller: {product.ownerName}
                      </p>
                    </div>

                    <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
                      <div>
                        <span className="text-[10px] text-slate-400 block uppercase font-bold">Price</span>
                        <span className="text-base font-black text-slate-900">
                          ₹{Number(product.price ?? product.dailyPrice ?? 0).toLocaleString('en-IN')}
                        </span>
                      </div>

                      <div className="flex items-center gap-1.5">
                        <Link
                          to={`/product/${product.id}`}
                          className="flex items-center gap-1 px-3 py-1.5 bg-[#0b2546] hover:bg-[#ea580c] text-white text-xs font-bold rounded-xl transition-all shadow-xs"
                        >
                          <ShoppingBag className="w-3.5 h-3.5" />
                          <span>Buy Now</span>
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          /* Empty State */
          <div className="bg-white rounded-3xl border border-slate-200/80 p-12 text-center max-w-lg mx-auto">
            <div className="w-16 h-16 rounded-2xl bg-rose-50 text-rose-500 flex items-center justify-center mx-auto mb-4">
              <Heart className="w-8 h-8 fill-rose-500/20" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">Your wishlist is empty</h3>
            <p className="text-xs sm:text-sm text-slate-500 mt-1 max-w-xs mx-auto">
              Save calculators, cycles, textbooks, notes, and accessories for later by clicking the heart button on any item card.
            </p>
            <Link
              to="/"
              className="mt-6 inline-flex items-center gap-2 px-6 py-3 bg-[#0b2546] hover:bg-[#ea580c] text-white text-xs sm:text-sm font-bold rounded-xl transition-all shadow-md cursor-pointer"
            >
              <span>Browse Campus Marketplace</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default WishlistPage;
