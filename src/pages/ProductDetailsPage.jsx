import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import {
  Heart,
  Star,
  MapPin,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  Share2,
  ArrowLeft,
  Calendar,
  Clock,
  MessageCircle,
  Tag,
  ShoppingBag,
  DollarSign,
  Phone,
  User,
  X,
  Send,
  Sparkles,
  Check
} from 'lucide-react';

export const ProductDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const {
    products,
    currentUser,
    isInWishlist,
    toggleWishlist,
    createOrder,
    sendMessage,
    addToast
  } = useApp();

  const product = products.find(p => p.id === id);

  const [selectedImage, setSelectedImage] = useState('');
  const [showBuyModal, setShowBuyModal] = useState(false);
  const [showOfferModal, setShowOfferModal] = useState(false);

  // Buy Now Form State
  const [meetupLocation, setMeetupLocation] = useState('Central Campus Library');
  const [meetupDate, setMeetupDate] = useState(
    new Date(Date.now() + 86400000).toISOString().split('T')[0]
  );
  const [meetupTime, setMeetupTime] = useState('16:00');
  const [buyerPhone, setBuyerPhone] = useState(currentUser?.phone || '+91 98765 43210');
  const [paymentMethod, setPaymentMethod] = useState('In-person UPI at Handover');
  const [orderNotes, setOrderNotes] = useState('');
  const [isSubmittingOrder, setIsSubmittingOrder] = useState(false);

  // Contact / Offer Form State
  const [offerPrice, setOfferPrice] = useState('');
  const [messageText, setMessageText] = useState('');
  const [isSendingMessage, setIsSendingMessage] = useState(false);

  useEffect(() => {
    if (product) {
      setSelectedImage(product.image);
      setOfferPrice(product.price ? String(product.price) : '');
      if (product.location) {
        setMeetupLocation(product.location);
      }
    }
  }, [product]);

  if (!product) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center">
        <h2 className="text-2xl font-bold text-slate-800">Item Not Found</h2>
        <p className="text-sm text-slate-500 mt-2">The product you are looking for does not exist or has been removed from campus listings.</p>
        <Link to="/" className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 bg-[#0b2546] hover:bg-[#ea580c] text-white rounded-xl text-sm font-semibold transition-colors">
          <ArrowLeft className="w-4 h-4" /> Back to Marketplace
        </Link>
      </div>
    );
  }

  const displayPrice = Number(product.price !== undefined && product.price !== null ? product.price : (product.dailyPrice || 0));
  const displayOriginalPrice = Number(product.originalPrice || 0);
  const isLiked = isInWishlist(product.id);
  const isOwner = currentUser ? currentUser.id === product.ownerId : false;
  const hasDiscount = displayOriginalPrice > displayPrice;
  const discountPercent = hasDiscount
    ? Math.round(((displayOriginalPrice - displayPrice) / displayOriginalPrice) * 100)
    : 0;

  const handleShare = () => {
    navigator.clipboard?.writeText(window.location.href);
    addToast('Product link copied to clipboard!', 'info');
  };

  const handleBuyNowSubmit = async (e) => {
    e.preventDefault();
    if (isOwner) {
      addToast("You cannot purchase your own listing! Switch demo user to test purchasing.", 'warning');
      return;
    }

    setIsSubmittingOrder(true);
    try {
      await createOrder({
        product,
        buyerInfo: {
          name: currentUser?.name || 'Campus Student',
          email: currentUser?.email || 'student@campus.edu',
          phone: buyerPhone
        },
        paymentMethod,
        pickupLocation: `${meetupLocation} (Preferred Time: ${meetupDate} at ${meetupTime})`,
        notes: orderNotes
      });
      setShowBuyModal(false);
      navigate('/dashboard?tab=purchases');
    } catch (err) {
      addToast('Error placing order. Please try again.', 'error');
    } finally {
      setIsSubmittingOrder(false);
    }
  };

  const handleSendMessageSubmit = async (e) => {
    e.preventDefault();
    if (!messageText.trim()) {
      addToast('Please enter a message for the seller', 'warning');
      return;
    }
    if (isOwner) {
      addToast("You cannot message yourself. Switch demo user in top right to test messaging.", 'warning');
      return;
    }

    setIsSendingMessage(true);
    try {
      await sendMessage({
        productId: product.id,
        productTitle: product.title,
        productPrice: product.price,
        productImage: product.image,
        receiverId: product.ownerId,
        receiverName: product.ownerName || 'Student Seller',
        text: messageText,
        offerPrice: offerPrice && Number(offerPrice) !== product.price ? Number(offerPrice) : null
      });
      setShowOfferModal(false);
      setMessageText('');
      navigate('/dashboard?tab=messages');
    } catch (err) {
      addToast('Error sending message. Please try again.', 'error');
    } finally {
      setIsSendingMessage(false);
    }
  };

  const galleryImages = product.gallery && product.gallery.length > 0
    ? product.gallery
    : [product.image];

  return (
    <div className="bg-slate-50 min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Navigation Breadcrumb */}
        <div className="flex items-center justify-between mb-6">
          <button
            onClick={() => navigate(-1)}
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-slate-600 hover:text-[#ea580c] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to listings</span>
          </button>

          <button
            onClick={handleShare}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold shadow-2xs transition-colors cursor-pointer"
          >
            <Share2 className="w-3.5 h-3.5" />
            <span>Share Listing</span>
          </button>
        </div>

        {/* Owner notice banner */}
        {isOwner && (
          <div className="mb-6 p-4 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <AlertCircle className="w-5 h-5 text-amber-600 shrink-0" />
              <div>
                <p className="text-sm font-bold">This is your listed product</p>
                <p className="text-xs text-amber-700">You are logged in as the seller ({currentUser?.name}). Switch to another demo user in the top right to test purchasing or negotiating.</p>
              </div>
            </div>
            <Link
              to={`/list-item?edit=${product.id}`}
              className="px-4 py-2 bg-[#0b2546] hover:bg-[#ea580c] text-white rounded-xl text-xs font-bold shrink-0 transition-colors shadow-xs"
            >
              Edit Listing
            </Link>
          </div>
        )}

        {/* Product Sold Banner */}
        {product.isSold && (
          <div className="mb-6 p-4 rounded-2xl bg-slate-900 text-white flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 rounded-full bg-emerald-400 animate-ping" />
              <div>
                <p className="text-sm font-bold">Item Sold Out 🎉</p>
                <p className="text-xs text-slate-300">
                  This product has been marked as sold to {product.soldTo || 'a fellow student'}.
                </p>
              </div>
            </div>
            <span className="px-3 py-1 bg-white/20 text-white text-xs font-bold rounded-lg uppercase tracking-wider">
              Completed Sale
            </span>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* LEFT COLUMN: Gallery & Details (Col 7) */}
          <div className="lg:col-span-7 space-y-6">
            {/* Main Showcase Image */}
            <div className="bg-white rounded-3xl p-3 border border-slate-200/90 shadow-sm overflow-hidden">
              <div className="aspect-[16/10] sm:aspect-[16/11] rounded-2xl overflow-hidden relative bg-slate-100">
                <img
                  src={selectedImage || product.image}
                  alt={product.title}
                  className="w-full h-full object-cover transition-all duration-300"
                />

                {/* Wishlist button */}
                <button
                  onClick={() => toggleWishlist(product.id)}
                  className={`absolute top-4 right-4 w-11 h-11 rounded-full flex items-center justify-center transition-all shadow-md backdrop-blur-md cursor-pointer ${
                    isLiked
                      ? 'bg-rose-500 text-white hover:bg-rose-600'
                      : 'bg-white/90 text-slate-700 hover:text-rose-600 hover:bg-white'
                  }`}
                  title={isLiked ? 'Saved in Wishlist' : 'Add to Wishlist'}
                >
                  <Heart className={`w-5 h-5 ${isLiked ? 'fill-current' : ''}`} />
                </button>

                {/* Condition badge */}
                <span className="absolute bottom-4 left-4 bg-slate-900/85 backdrop-blur-md text-white text-xs font-bold px-3 py-1.5 rounded-lg flex items-center gap-1.5">
                  <Tag className="w-3.5 h-3.5 text-amber-400" />
                  Condition: {product.condition || 'Good'}
                </span>

                {product.isSold && (
                  <span className="absolute top-4 left-4 bg-rose-600 text-white text-xs font-black uppercase tracking-wider px-3.5 py-1.5 rounded-xl shadow-lg">
                    SOLD
                  </span>
                )}
              </div>

              {/* Thumbnails */}
              {galleryImages.length > 1 && (
                <div className="flex gap-2.5 mt-3 pt-2 px-1 overflow-x-auto">
                  {galleryImages.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setSelectedImage(img)}
                      className={`w-20 h-16 rounded-xl overflow-hidden shrink-0 border-2 transition-all cursor-pointer ${
                        selectedImage === img
                          ? 'border-[#ea580c] ring-2 ring-orange-500/30'
                          : 'border-slate-200 opacity-70 hover:opacity-100'
                      }`}
                    >
                      <img src={img} alt="" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Product Metadata & Description */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-sm space-y-6">
              <div>
                <div className="flex items-center gap-2 mb-2 flex-wrap">
                  <span className="text-xs font-bold text-[#0b2546] bg-orange-100 px-3 py-1 rounded-full uppercase tracking-wide">
                    {product.category}
                  </span>
                  <span className="text-xs font-medium text-slate-600 bg-slate-100 px-2.5 py-1 rounded-full flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-[#ea580c]" />
                    {product.location || 'Campus Center'}
                  </span>
                  <span className="text-xs font-medium text-slate-500 bg-slate-100 px-2.5 py-1 rounded-full flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-slate-400" />
                    Listed: {product.createdAt || 'Recent'}
                  </span>
                </div>

                <h1 className="text-2xl sm:text-3xl font-black text-slate-900 leading-snug">
                  {product.title}
                </h1>

                {/* Rating & reviews */}
                <div className="flex items-center gap-3 mt-3 text-sm flex-wrap">
                  <div className="flex items-center gap-1 font-bold text-slate-800">
                    <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
                    <span>{product.rating ? product.rating.toFixed(1) : '5.0'}</span>
                  </div>
                  <span className="text-slate-300">•</span>
                  <span className="text-slate-600">{product.reviewsCount || 0} reviews</span>
                  <span className="text-slate-300">•</span>
                  <span className="text-emerald-700 font-semibold flex items-center gap-1">
                    <ShieldCheck className="w-4 h-4 text-emerald-600" />
                    Verified Student Listing
                  </span>
                </div>
              </div>

              {/* Description */}
              <div className="border-t border-slate-100 pt-5">
                <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-2">
                  Product Description
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed whitespace-pre-line">
                  {product.description}
                </p>
              </div>

              {/* Specifications / Features */}
              {product.specifications && product.specifications.length > 0 && (
                <div className="border-t border-slate-100 pt-5">
                  <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-3">
                    Features & Inclusions
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {product.specifications.map((spec, i) => (
                      <div key={i} className="flex items-start gap-2 text-xs sm:text-sm text-slate-700 bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                        <CheckCircle2 className="w-4 h-4 text-orange-600 shrink-0 mt-0.5" />
                        <span>{spec}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Campus Meetup & Inspection Guidelines */}
              <div className="border-t border-slate-100 pt-5">
                <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-[#0b2546]" />
                  Campus Safety & Meetup Guidelines
                </h3>
                <div className="bg-orange-50/70 border border-orange-200/80 rounded-2xl p-4 text-xs sm:text-sm text-slate-700 space-y-2">
                  <p className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-orange-600 shrink-0 mt-0.5" />
                    <span>Always meetup in crowded campus spots (Library lobby, Student Canteen, Main Gate).</span>
                  </p>
                  <p className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-orange-600 shrink-0 mt-0.5" />
                    <span>Inspect the product condition physically before transferring payment via UPI or Cash.</span>
                  </p>
                  <p className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-orange-600 shrink-0 mt-0.5" />
                    <span>Both buyer and seller have verified student accounts with official university IDs.</span>
                  </p>
                </div>
              </div>

              {/* Seller Information Card */}
              <div className="border-t border-slate-100 pt-5">
                <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-3">
                  Seller Information
                </h3>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between p-4 rounded-2xl bg-slate-50 border border-slate-200/80 gap-4">
                  <div className="flex items-center gap-3.5">
                    <img
                      src={product.ownerAvatar || `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(product.ownerName || 'User')}`}
                      alt={product.ownerName}
                      className="w-13 h-13 rounded-full object-cover ring-2 ring-orange-500"
                    />
                    <div>
                      <div className="flex items-center gap-1.5">
                        <h4 className="text-sm font-bold text-slate-900">{product.ownerName}</h4>
                        <span className="text-[10px] bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded-full">
                          Verified Student
                        </span>
                      </div>
                      <p className="text-xs text-slate-500">{product.ownerCollege || 'University Student'}</p>
                      <div className="flex items-center gap-2 mt-1 text-[11px] text-slate-500 flex-wrap">
                        <span className="flex items-center gap-0.5 text-amber-600 font-semibold">
                          <Star className="w-3 h-3 fill-amber-500" /> 4.9 Rating
                        </span>
                        <span>•</span>
                        <span className="font-semibold text-slate-700">Campus Seller</span>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => setShowOfferModal(true)}
                    className="px-4 py-2 bg-white hover:bg-[#ea580c] text-slate-800 hover:text-white border border-slate-200 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-all shadow-xs cursor-pointer"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span>Contact Seller</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Buy & Pricing Box (Col 5) */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-4">
            <div className="bg-white rounded-3xl p-6 sm:p-7 border border-slate-200/90 shadow-xl space-y-6">
              {/* Selling Price Display */}
              <div className="border-b border-slate-100 pb-5">
                <span className="text-xs text-slate-400 font-bold uppercase tracking-wider block">
                  Selling Price
                </span>
                <div className="flex items-baseline gap-3 mt-1 flex-wrap">
                  <span className="text-3xl sm:text-4xl font-black text-slate-900">
                    ₹{displayPrice.toLocaleString('en-IN')}
                  </span>
                  {hasDiscount && (
                    <span className="text-base font-semibold text-slate-400 line-through">
                      ₹{displayOriginalPrice.toLocaleString('en-IN')}
                    </span>
                  )}
                  {hasDiscount && (
                    <span className="text-xs font-black text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-lg">
                      {discountPercent}% OFF
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-2 mt-2">
                  <span className={`text-xs font-bold px-2.5 py-1 rounded-md ${
                    product.negotiable !== false
                      ? 'bg-orange-100 text-orange-800'
                      : 'bg-slate-100 text-slate-700'
                  }`}>
                    {product.negotiable !== false ? '💬 Price Negotiable' : '🔒 Fixed Price'}
                  </span>
                  <span className="text-xs text-slate-500">
                    Campus in-person deal
                  </span>
                </div>
              </div>

              {/* Campus Meetup Summary */}
              <div className="space-y-3 bg-slate-50 p-4 rounded-2xl border border-slate-200/70">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-500 flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#ea580c]" /> Pickup Spot:
                  </span>
                  <span className="font-bold text-slate-800">{product.location || 'Campus Center'}</span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-500 flex items-center gap-1.5">
                    <DollarSign className="w-3.5 h-3.5 text-emerald-600" /> Payment:
                  </span>
                  <span className="font-bold text-slate-800">Direct UPI / Cash</span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-500 flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-blue-600" /> Platform Fee:
                  </span>
                  <span className="font-bold text-emerald-600">₹0 (Free for Students)</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-3 pt-1">
                {product.isSold ? (
                  <div className="p-4 bg-slate-100 text-slate-600 rounded-2xl text-center font-bold text-sm">
                    This item has already been sold.
                  </div>
                ) : isOwner ? (
                  <Link
                    to={`/list-item?edit=${product.id}`}
                    className="w-full flex items-center justify-center gap-2 py-3.5 bg-[#0b2546] hover:bg-[#ea580c] text-white rounded-xl font-bold text-sm transition-all shadow-md cursor-pointer"
                  >
                    Edit Your Product Listing
                  </Link>
                ) : (
                  <>
                    <button
                      onClick={() => setShowBuyModal(true)}
                      className="w-full flex items-center justify-center gap-2 py-3.5 bg-[#0b2546] hover:bg-[#ea580c] text-white rounded-xl font-bold text-sm shadow-lg shadow-blue-950/20 transition-all hover:scale-[1.01] active:scale-[0.99] cursor-pointer"
                    >
                      <ShoppingBag className="w-4 h-4" />
                      <span>Buy Now (Meetup on Campus)</span>
                    </button>

                    <button
                      onClick={() => setShowOfferModal(true)}
                      className="w-full flex items-center justify-center gap-2 py-3 bg-white hover:bg-[#ea580c] text-slate-800 hover:text-white border-2 border-slate-200 hover:border-[#ea580c] rounded-xl font-bold text-sm transition-all cursor-pointer group"
                    >
                      <MessageCircle className="w-4 h-4 text-orange-600 group-hover:text-white" />
                      <span>Contact Seller / Make an Offer</span>
                    </button>
                  </>
                )}
              </div>

              {/* Campus Trust Banner */}
              <div className="bg-blue-50/70 p-3.5 rounded-xl border border-blue-100 flex items-center gap-2.5 text-xs text-blue-900">
                <Sparkles className="w-4 h-4 text-orange-600 shrink-0" />
                <span>Zero commission • Direct student-to-student handover</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* MODAL 1: Buy Now / Campus Meetup Modal */}
      {showBuyModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-7 shadow-2xl border border-slate-200 max-h-[90vh] overflow-y-auto animate-in fade-in zoom-in-95">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <div className="w-9 h-9 rounded-xl bg-orange-100 text-orange-700 flex items-center justify-center">
                  <ShoppingBag className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-extrabold text-slate-900 text-base">Arrange Campus Purchase</h3>
                  <p className="text-xs text-slate-500">Coordinate in-person transaction with seller</p>
                </div>
              </div>
              <button
                onClick={() => setShowBuyModal(false)}
                className="p-1.5 text-slate-400 hover:text-slate-600 rounded-lg cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Product Snapshot */}
            <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-2xl border border-slate-100 my-4">
              <img src={product.image} alt="" className="w-14 h-14 rounded-xl object-cover" />
              <div className="flex-1 min-w-0">
                <h4 className="font-bold text-slate-900 text-xs sm:text-sm truncate">{product.title}</h4>
                <p className="text-xs text-slate-500">Seller: {product.ownerName}</p>
                <p className="text-sm font-black text-slate-900">₹{displayPrice.toLocaleString('en-IN')}</p>
              </div>
            </div>

            <form onSubmit={handleBuyNowSubmit} className="space-y-4">
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  Campus Meetup Location
                </label>
                <select
                  value={meetupLocation}
                  onChange={(e) => setMeetupLocation(e.target.value)}
                  className="w-full text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl p-2.5 font-medium text-slate-800 focus:ring-2 focus:ring-orange-500 focus:outline-none"
                >
                  <option value="Central Campus Library">Central Campus Library</option>
                  <option value="Student Activity Center (SAC)">Student Activity Center (SAC)</option>
                  <option value="Campus Main Cafeteria">Campus Main Cafeteria</option>
                  <option value="Academic Block A Lobby">Academic Block A Lobby</option>
                  <option value="Boys / Girls Hostel Gate">Hostel Gate 1 / 2</option>
                  <option value="Campus Sports Complex">Campus Sports Complex</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    Preferred Date
                  </label>
                  <input
                    type="date"
                    min={new Date().toISOString().split('T')[0]}
                    value={meetupDate}
                    onChange={(e) => setMeetupDate(e.target.value)}
                    required
                    className="w-full text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl p-2.5 font-medium text-slate-800 focus:ring-2 focus:ring-orange-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    Preferred Time
                  </label>
                  <input
                    type="time"
                    value={meetupTime}
                    onChange={(e) => setMeetupTime(e.target.value)}
                    required
                    className="w-full text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl p-2.5 font-medium text-slate-800 focus:ring-2 focus:ring-orange-500 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  Your Phone / WhatsApp (For Meetup Coordination)
                </label>
                <input
                  type="text"
                  value={buyerPhone}
                  onChange={(e) => setBuyerPhone(e.target.value)}
                  required
                  placeholder="+91 98765 43210"
                  className="w-full text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl p-2.5 font-medium text-slate-800 focus:ring-2 focus:ring-orange-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  Payment Method
                </label>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <label className={`p-3 rounded-xl border flex items-center gap-2 cursor-pointer transition-all ${
                    paymentMethod.includes('UPI')
                      ? 'border-[#ea580c] bg-orange-50/50 text-[#0b2546] font-bold'
                      : 'border-slate-200 bg-white text-slate-600'
                  }`}>
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="In-person UPI at Handover"
                      checked={paymentMethod.includes('UPI')}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                      className="accent-[#ea580c]"
                    />
                    <span>UPI (GPay / PhonePe)</span>
                  </label>

                  <label className={`p-3 rounded-xl border flex items-center gap-2 cursor-pointer transition-all ${
                    paymentMethod.includes('Cash')
                      ? 'border-[#ea580c] bg-orange-50/50 text-[#0b2546] font-bold'
                      : 'border-slate-200 bg-white text-slate-600'
                  }`}>
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="In-person Cash at Handover"
                      checked={paymentMethod.includes('Cash')}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                      className="accent-[#ea580c]"
                    />
                    <span>Cash on Handover</span>
                  </label>
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  Note to Seller (Optional)
                </label>
                <textarea
                  rows={2}
                  value={orderNotes}
                  onChange={(e) => setOrderNotes(e.target.value)}
                  placeholder="e.g., I'll be coming directly after my 4 PM lecture in Block B."
                  className="w-full text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl p-2.5 font-medium text-slate-800 focus:ring-2 focus:ring-orange-500 focus:outline-none"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isSubmittingOrder}
                  className="w-full py-3.5 bg-[#0b2546] hover:bg-[#ea580c] text-white rounded-xl font-bold text-sm transition-all shadow-md cursor-pointer flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>{isSubmittingOrder ? 'Confirming Meetup...' : 'Confirm Campus Meetup & Buy'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 2: Contact Seller & Price Negotiation Modal */}
      {showOfferModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-7 shadow-2xl border border-slate-200 max-h-[90vh] overflow-y-auto animate-in fade-in zoom-in-95">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <div className="w-9 h-9 rounded-xl bg-orange-100 text-orange-700 flex items-center justify-center">
                  <MessageCircle className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-extrabold text-slate-900 text-base">Contact Seller & Negotiate</h3>
                  <p className="text-xs text-slate-500">Direct message with {product.ownerName}</p>
                </div>
              </div>
              <button
                onClick={() => setShowOfferModal(false)}
                className="p-1.5 text-slate-400 hover:text-slate-600 rounded-lg cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Product Snapshot */}
            <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-2xl border border-slate-100 my-4">
              <img src={product.image} alt="" className="w-14 h-14 rounded-xl object-cover" />
              <div className="flex-1 min-w-0">
                <h4 className="font-bold text-slate-900 text-xs sm:text-sm truncate">{product.title}</h4>
                <p className="text-xs text-slate-500">Listed Price: ₹{displayPrice.toLocaleString('en-IN')}</p>
              </div>
            </div>

            <form onSubmit={handleSendMessageSubmit} className="space-y-4">
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  Propose Price Offer (₹) {product.negotiable !== false && <span className="text-emerald-600 font-semibold">(Negotiable)</span>}
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-2.5 font-bold text-slate-400 text-sm">₹</span>
                  <input
                    type="number"
                    value={offerPrice}
                    onChange={(e) => setOfferPrice(e.target.value)}
                    placeholder="Enter your proposed offer price"
                    className="w-full text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl p-2.5 pl-8 font-bold text-slate-900 focus:ring-2 focus:ring-orange-500 focus:outline-none"
                  />
                </div>
                <p className="text-[11px] text-slate-400 mt-1">Leave empty or keep listed price if not negotiating.</p>
              </div>

              {/* Quick suggestions */}
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1.5">
                  Quick Campus Prompts
                </label>
                <div className="flex flex-wrap gap-1.5">
                  {[
                    "Hi! Is this still available? Can we meetup today?",
                    "Would you consider ₹" + Math.round(product.price * 0.9) + " for quick pickup?",
                    "Can I inspect the item at the campus library?",
                    "I'm interested! When are you free on campus?"
                  ].map((preset, idx) => (
                    <button
                      type="button"
                      key={idx}
                      onClick={() => setMessageText(preset)}
                      className="text-[11px] bg-slate-100 hover:bg-orange-100 hover:text-orange-800 text-slate-700 px-2.5 py-1 rounded-lg transition-colors cursor-pointer text-left"
                    >
                      {preset}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  Your Message
                </label>
                <textarea
                  rows={4}
                  value={messageText}
                  onChange={(e) => setMessageText(e.target.value)}
                  required
                  placeholder="Type your message, questions, or campus meetup request..."
                  className="w-full text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl p-2.5 font-medium text-slate-800 focus:ring-2 focus:ring-orange-500 focus:outline-none"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isSendingMessage}
                  className="w-full py-3.5 bg-[#0b2546] hover:bg-[#ea580c] text-white rounded-xl font-bold text-sm transition-all shadow-md cursor-pointer flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  <Send className="w-4 h-4" />
                  <span>{isSendingMessage ? 'Sending...' : 'Send Message & Offer'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductDetailsPage;
