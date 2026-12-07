import React from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { Heart, Star, MapPin, ShieldCheck, ShoppingBag, Eye, MessageSquare, CheckCircle } from 'lucide-react';

export const ProductCard = ({ product, onQuickContact }) => {
  const { currentUser, toggleWishlist, isInWishlist } = useApp();

  const isLiked = isInWishlist(product.id);
  const isOwner = currentUser ? currentUser.id === product.ownerId : false;

  const handleWishlistClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product.id);
  };

  const conditionColors = {
    'Like New': 'bg-emerald-100 text-emerald-800 border-emerald-200',
    'Good': 'bg-blue-100 text-[#0b2546] border-blue-200',
    'Fair': 'bg-amber-100 text-amber-800 border-amber-200',
    'Used': 'bg-slate-100 text-slate-700 border-slate-200'
  };

  return (
    <div className={`group bg-white rounded-2xl border transition-all duration-300 flex flex-col overflow-hidden relative ${
      product.isSold
        ? 'border-slate-200 opacity-80'
        : 'border-slate-200/90 hover:border-orange-400 shadow-xs hover:shadow-xl'
    }`}>
      {/* Top Image Container */}
      <Link to={`/product/${product.id}`} className="relative block aspect-[4/3] overflow-hidden bg-slate-100">
        <img
          src={product.image}
          alt={product.title}
          className={`w-full h-full object-cover transition-transform duration-500 ease-out ${
            product.isSold ? 'grayscale-[40%]' : 'group-hover:scale-105'
          }`}
          loading="lazy"
        />

        {/* Gradient overlay on hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-black/20 opacity-30 group-hover:opacity-50 transition-opacity" />

        {/* Top Badges */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none">
          {/* Category Tag */}
          <span className="text-[11px] font-semibold bg-white/95 backdrop-blur-md text-[#0b2546] px-2.5 py-1 rounded-full shadow-xs">
            {product.categoryName || product.category}
          </span>

          {/* Sold / Own listing / Available badge */}
          {product.isSold ? (
            <span className="text-[10px] font-extrabold bg-slate-900/90 text-white px-2.5 py-1 rounded-full shadow-xs uppercase tracking-wider flex items-center gap-1 border border-white/20">
              <CheckCircle className="w-3 h-3 text-emerald-400" />
              Sold
            </span>
          ) : isOwner ? (
            <span className="text-[10px] font-bold bg-[#ea580c] text-white px-2.5 py-1 rounded-full shadow-xs uppercase tracking-wide">
              Your Listing
            </span>
          ) : (
            <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full shadow-xs border ${
              conditionColors[product.condition] || 'bg-slate-100 text-slate-700'
            }`}>
              {product.condition || 'Pre-owned'}
            </span>
          )}
        </div>

        {/* Wishlist Floating Button */}
        <button
          onClick={handleWishlistClick}
          className={`absolute bottom-3 right-3 w-9 h-9 rounded-full flex items-center justify-center transition-all shadow-md backdrop-blur-md cursor-pointer ${
            isLiked
              ? 'bg-[#ea580c] text-white scale-105'
              : 'bg-white/90 text-slate-600 hover:text-white hover:bg-[#ea580c] hover:scale-110'
          }`}
          title={isLiked ? 'Remove from saved' : 'Save product'}
        >
          <Heart className={`w-4 h-4 ${isLiked ? 'fill-current' : ''}`} />
        </button>

        {/* Campus Pickup Location Bottom Left */}
        {product.location && (
          <span className="absolute bottom-3 left-3 text-[10px] font-medium bg-[#0b2546]/90 text-white px-2 py-0.5 rounded-md backdrop-blur-xs flex items-center gap-1">
            <MapPin className="w-3 h-3 text-[#ea580c]" />
            <span className="truncate max-w-[150px]">{product.location}</span>
          </span>
        )}
      </Link>

      {/* Content Section */}
      <div className="p-4 flex-1 flex flex-col justify-between">
        <div>
          {/* Seller & Verification */}
          <div className="flex items-center justify-between text-xs text-slate-500 mb-1.5">
            <div className="flex items-center gap-1.5 truncate">
              <img
                src={product.ownerAvatar || `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(product.ownerName || 'User')}`}
                alt=""
                className="w-5 h-5 rounded-full object-cover ring-1 ring-slate-200 shrink-0"
              />
              <span className="truncate text-slate-700 font-medium">{product.ownerName}</span>
              <ShieldCheck className="w-3.5 h-3.5 text-[#ea580c] shrink-0" title="Verified University Student" />
            </div>

            <div className="flex items-center gap-1 text-[11px] text-slate-400">
              <Star className="w-3 h-3 text-amber-500 fill-amber-500" />
              <span>{product.rating ? product.rating.toFixed(1) : '5.0'}</span>
            </div>
          </div>

          {/* Title */}
          <Link to={`/product/${product.id}`} className="block group-hover:text-[#ea580c] transition-colors">
            <h3 className="font-bold text-slate-900 text-sm line-clamp-2 leading-snug" title={product.title}>
              {product.title}
            </h3>
          </Link>
        </div>

        {/* Pricing & Actions */}
        <div className="mt-4 pt-3 border-t border-slate-100 flex items-end justify-between gap-2">
          <div>
            <div className="flex items-baseline gap-1.5">
              <span className="text-xl font-black text-[#ea580c]">₹{(product.price ?? product.dailyPrice ?? 0).toLocaleString()}</span>
              {(product.originalPrice || 0) > (product.price ?? product.dailyPrice ?? 0) && (
                <span className="text-xs text-slate-400 line-through">₹{Number(product.originalPrice).toLocaleString()}</span>
              )}
            </div>
            {product.negotiable ? (
              <span className="text-[10px] text-emerald-700 font-semibold block leading-tight">
                Price Negotiable
              </span>
            ) : (
              <span className="text-[10px] text-slate-400 block leading-tight">
                Fixed Price
              </span>
            )}
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-1.5">
            <Link
              to={`/product/${product.id}`}
              className="p-2 text-slate-600 hover:text-white hover:bg-[#ea580c] rounded-xl transition-colors cursor-pointer"
              title="View Details"
            >
              <Eye className="w-4 h-4" />
            </Link>

            {isOwner ? (
              <Link
                to={`/list-item?edit=${product.id}`}
                className="px-3 py-1.5 text-xs font-semibold bg-slate-100 hover:bg-[#ea580c] hover:text-white text-slate-700 rounded-xl transition-colors"
              >
                Edit
              </Link>
            ) : product.isSold ? (
              <span className="px-3 py-1.5 text-xs font-bold text-slate-400 bg-slate-100 rounded-xl">
                Sold Out
              </span>
            ) : (
              <Link
                to={`/product/${product.id}`}
                className="flex items-center gap-1 px-3.5 py-1.5 bg-[#0b2546] hover:bg-[#ea580c] text-white text-xs font-bold rounded-xl transition-all shadow-xs active:scale-95 cursor-pointer"
              >
                <ShoppingBag className="w-3.5 h-3.5" />
                <span>Buy Now</span>
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
