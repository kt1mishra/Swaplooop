import React, { useState, useEffect } from 'react';
import { useSearchParams, Link, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import {
  Package,
  ShoppingBag,
  DollarSign,
  MessageCircle,
  Bell,
  Heart,
  User,
  ShieldCheck,
  Star,
  CheckCircle2,
  Trash2,
  Edit,
  Eye,
  Plus,
  Send,
  MapPin,
  Calendar,
  Clock,
  Sparkles,
  Tag,
  Check,
  X
} from 'lucide-react';

export const DashboardPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const currentTab = searchParams.get('tab') || 'listings';

  const {
    currentUser,
    users,
    products,
    myListedProducts,
    myPurchases,
    mySales,
    myConversations,
    notifications,
    markNotificationRead,
    clearAllNotifications,
    wishlist,
    toggleWishlist,
    markProductSold,
    deleteProduct,
    sendMessage,
    updateUserProfile,
    addToast
  } = useApp();

  // Active conversation for messages tab
  const [activeConvId, setActiveConvId] = useState('');
  const [replyText, setReplyText] = useState('');
  const [replyOffer, setReplyOffer] = useState('');

  // Profile edit state
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [profileForm, setProfileForm] = useState({
    name: currentUser?.name || '',
    college: currentUser?.college || '',
    phone: currentUser?.phone || ''
  });

  useEffect(() => {
    if (currentUser) {
      setProfileForm({
        name: currentUser.name || '',
        college: currentUser.college || '',
        phone: currentUser.phone || ''
      });
    }
  }, [currentUser]);

  useEffect(() => {
    if (myConversations && myConversations.length > 0 && !activeConvId) {
      setActiveConvId(myConversations[0].conversationId);
    }
  }, [myConversations, activeConvId]);

  const setTab = (tabName) => {
    setSearchParams({ tab: tabName });
  };

  const selectedConversation = myConversations.find(c => c.conversationId === activeConvId);

  const handleSendReply = async (e) => {
    e.preventDefault();
    if (!replyText.trim()) return;
    if (!selectedConversation) return;

    try {
      await sendMessage({
        productId: selectedConversation.productId,
        productTitle: selectedConversation.productTitle,
        productPrice: selectedConversation.productPrice,
        productImage: selectedConversation.productImage,
        receiverId: selectedConversation.otherUser.id,
        receiverName: selectedConversation.otherUser.name,
        text: replyText.trim(),
        offerPrice: replyOffer ? Number(replyOffer) : null
      });
      setReplyText('');
      setReplyOffer('');
    } catch (err) {
      addToast('Error sending reply', 'error');
    }
  };

  const handleProfileSubmit = async (e) => {
    e.preventDefault();
    await updateUserProfile(profileForm);
    setIsEditingProfile(false);
  };

  const savedProducts = products.filter(p => wishlist.includes(p.id));

  // Quick user statistics
  const totalSalesRevenue = mySales.reduce((acc, curr) => acc + (curr.price || 0), 0);
  const unreadNotifsCount = notifications.filter(n => !n.read).length;

  return (
    <div className="bg-slate-50 min-h-screen py-8 sm:py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Header Card */}
        <div className="bg-[#0b2546] rounded-3xl p-6 sm:p-8 text-white mb-8 shadow-xl relative overflow-hidden">
          <div className="absolute right-0 top-0 translate-x-12 -translate-y-8 w-64 h-64 bg-orange-500/10 rounded-full blur-2xl pointer-events-none" />
          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <img
                src={currentUser?.avatar || `https://api.dicebear.com/7.x/initials/svg?seed=Student`}
                alt={currentUser?.name}
                className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover ring-4 ring-orange-500/40"
              />
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <h1 className="text-xl sm:text-2xl font-black">{currentUser?.name}</h1>
                  <span className="text-xs bg-emerald-500/20 text-emerald-300 font-bold px-2.5 py-0.5 rounded-full flex items-center gap-1 border border-emerald-500/30">
                    <ShieldCheck className="w-3.5 h-3.5" /> Verified Campus Student
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-slate-300 mt-1">{currentUser?.email} • {currentUser?.college || 'University Campus'}</p>
                <div className="flex items-center gap-4 mt-2 text-xs text-slate-300 flex-wrap">
                  <span className="flex items-center gap-1 text-amber-400 font-bold">
                    <Star className="w-3.5 h-3.5 fill-current" /> 4.9 Seller Rating
                  </span>
                  <span>•</span>
                  <span>{myListedProducts.length} Active Listings</span>
                  <span>•</span>
                  <span>{mySales.length} Completed Sales</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Link
                to="/list-item"
                className="px-5 py-3 bg-[#ea580c] hover:bg-orange-600 text-white font-bold text-xs sm:text-sm rounded-xl shadow-lg shadow-orange-600/30 flex items-center gap-2 transition-all hover:scale-105 active:scale-95"
              >
                <Plus className="w-4 h-4" />
                <span>Sell an Item</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Dashboard Navigation Tabs */}
        <div className="flex items-center gap-1 overflow-x-auto pb-4 mb-6 border-b border-slate-200 scrollbar-none">
          {[
            { id: 'listings', label: 'My Listed Products', icon: Package, count: myListedProducts.length },
            { id: 'purchases', label: 'My Purchases', icon: ShoppingBag, count: myPurchases.length },
            { id: 'sales', label: 'Selling Activity', icon: DollarSign, count: mySales.length },
            { id: 'messages', label: 'Messages & Offers', icon: MessageCircle, count: myConversations.length },
            { id: 'notifications', label: 'Notifications', icon: Bell, count: unreadNotifsCount, badge: unreadNotifsCount > 0 },
            { id: 'wishlist', label: 'Saved Products', icon: Heart, count: savedProducts.length },
            { id: 'profile', label: 'Student Profile', icon: User }
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = currentTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm whitespace-nowrap transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[#0b2546] text-white shadow-md'
                    : 'bg-white hover:bg-slate-100 text-slate-600 border border-slate-200/80 hover:text-slate-900'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-[#ea580c]' : 'text-slate-400'}`} />
                <span>{tab.label}</span>
                {tab.count !== undefined && tab.count > 0 && (
                  <span className={`text-[11px] px-1.5 py-0.2 rounded-full font-extrabold ${
                    tab.badge
                      ? 'bg-[#ea580c] text-white'
                      : isActive ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-700'
                  }`}>
                    {tab.count}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* TAB 1: MY LISTED PRODUCTS */}
        {currentTab === 'listings' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-black text-slate-900">Your Listed Products</h2>
                <p className="text-xs sm:text-sm text-slate-500">
                  Manage your items, mark items as sold, or update details.
                </p>
              </div>
              <Link
                to="/list-item"
                className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#0b2546] hover:bg-[#ea580c] text-white rounded-xl text-xs font-bold transition-all shadow-xs"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add New Listing</span>
              </Link>
            </div>

            {myListedProducts.length === 0 ? (
              <div className="bg-white rounded-3xl p-12 text-center border border-slate-200">
                <div className="w-14 h-14 rounded-2xl bg-orange-100 text-[#ea580c] flex items-center justify-center mx-auto mb-3">
                  <Package className="w-7 h-7" />
                </div>
                <h3 className="font-bold text-slate-900 text-base">No products listed yet</h3>
                <p className="text-xs text-slate-500 max-w-sm mx-auto mt-1 mb-5">
                  Have textbooks, scientific calculators, bicycles, or electronics you no longer use? List them to sell quickly on campus.
                </p>
                <Link
                  to="/list-item"
                  className="px-5 py-2.5 bg-[#0b2546] hover:bg-[#ea580c] text-white rounded-xl text-xs font-bold inline-flex items-center gap-1.5 transition-colors"
                >
                  <Plus className="w-4 h-4" /> Sell Your First Item
                </Link>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {myListedProducts.map((product) => (
                  <div
                    key={product.id}
                    className="bg-white rounded-3xl border border-slate-200/90 shadow-sm overflow-hidden flex flex-col hover:shadow-md transition-shadow"
                  >
                    <div className="relative aspect-[16/10] bg-slate-100 overflow-hidden">
                      <img src={product.image} alt={product.title} className="w-full h-full object-cover" />
                      <span className={`absolute top-3 left-3 text-[11px] font-bold px-2.5 py-1 rounded-lg ${
                        product.isSold
                          ? 'bg-rose-600 text-white'
                          : 'bg-emerald-600 text-white'
                      }`}>
                        {product.isSold ? 'SOLD' : 'AVAILABLE FOR SALE'}
                      </span>
                      <span className="absolute bottom-3 left-3 text-[11px] font-semibold bg-slate-900/80 text-white px-2.5 py-1 rounded-lg backdrop-blur-xs">
                        {product.category}
                      </span>
                    </div>

                    <div className="p-5 flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between text-xs text-slate-500 mb-1">
                          <span>Condition: <strong className="text-slate-800">{product.condition || 'Good'}</strong></span>
                          <span>{product.negotiable !== false ? 'Negotiable' : 'Fixed'}</span>
                        </div>
                        <h3 className="font-bold text-slate-900 text-base line-clamp-1 mb-1">
                          {product.title}
                        </h3>
                        <p className="text-lg font-black text-slate-900 mb-4">
                          ₹{Number(product.price ?? product.dailyPrice ?? 0).toLocaleString('en-IN')}
                        </p>
                      </div>

                      <div className="space-y-2 pt-2 border-t border-slate-100">
                        {/* Toggle Sold */}
                        <button
                          onClick={() => markProductSold(product.id, !product.isSold)}
                          className={`w-full py-2 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                            product.isSold
                              ? 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                              : 'bg-orange-50 hover:bg-orange-100 text-orange-700 border border-orange-200'
                          }`}
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>{product.isSold ? 'Mark as Available' : 'Mark as Sold'}</span>
                        </button>

                        <div className="grid grid-cols-3 gap-2">
                          <Link
                            to={`/product/${product.id}`}
                            className="py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold flex items-center justify-center gap-1 transition-colors"
                          >
                            <Eye className="w-3.5 h-3.5" />
                            <span>View</span>
                          </Link>

                          <Link
                            to={`/list-item?edit=${product.id}`}
                            className="py-2 bg-[#0b2546] hover:bg-[#ea580c] text-white rounded-xl text-xs font-bold flex items-center justify-center gap-1 transition-colors"
                          >
                            <Edit className="w-3.5 h-3.5" />
                            <span>Edit</span>
                          </Link>

                          <button
                            onClick={() => {
                              if (window.confirm(`Delete listing "${product.title}"?`)) {
                                deleteProduct(product.id);
                              }
                            }}
                            className="py-2 bg-rose-50 hover:bg-rose-100 text-rose-600 rounded-xl text-xs font-bold flex items-center justify-center gap-1 transition-colors cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            <span>Delete</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 2: MY PURCHASES */}
        {currentTab === 'purchases' && (
          <div className="space-y-6">
            <div>
              <h2 className="text-xl font-black text-slate-900">My Purchases & Orders</h2>
              <p className="text-xs sm:text-sm text-slate-500">
                Products you confirmed purchase for. Coordinate with seller for campus in-person handover.
              </p>
            </div>

            {myPurchases.length === 0 ? (
              <div className="bg-white rounded-3xl p-12 text-center border border-slate-200">
                <div className="w-14 h-14 rounded-2xl bg-blue-100 text-blue-700 flex items-center justify-center mx-auto mb-3">
                  <ShoppingBag className="w-7 h-7" />
                </div>
                <h3 className="font-bold text-slate-900 text-base">No purchases yet</h3>
                <p className="text-xs text-slate-500 max-w-sm mx-auto mt-1 mb-5">
                  Explore thousands of pre-owned campus items like electronics, books, bicycles, and furniture.
                </p>
                <Link
                  to="/"
                  className="px-5 py-2.5 bg-[#0b2546] hover:bg-[#ea580c] text-white rounded-xl text-xs font-bold inline-flex items-center gap-1.5 transition-colors"
                >
                  Explore Marketplace
                </Link>
              </div>
            ) : (
              <div className="space-y-4">
                {myPurchases.map((order) => (
                  <div
                    key={order.id}
                    className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-200/90 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-5"
                  >
                    <div className="flex items-center gap-4">
                      <img
                        src={order.productImage}
                        alt=""
                        className="w-20 h-20 rounded-2xl object-cover shrink-0 border border-slate-100"
                      />
                      <div>
                        <div className="flex items-center gap-2 mb-1 flex-wrap">
                          <span className="text-[11px] font-bold bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full">
                            {order.status || 'Confirmed'}
                          </span>
                          <span className="text-xs text-slate-400">Order #{order.id}</span>
                        </div>
                        <h3 className="font-bold text-slate-900 text-base">{order.productTitle}</h3>
                        <p className="text-xs text-slate-500 mt-0.5">Seller: <strong className="text-slate-700">{order.sellerName}</strong></p>
                        <p className="text-xs text-slate-500 mt-1 flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5 text-[#ea580c]" />
                          <span>Meetup: {order.pickupLocation}</span>
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-col sm:flex-row md:flex-col sm:items-center md:items-end justify-between gap-3 pt-3 md:pt-0 border-t md:border-t-0 border-slate-100">
                      <div className="text-left md:text-right">
                        <span className="text-xs text-slate-400 block">Total Agreed Price</span>
                        <span className="text-xl font-black text-slate-900">₹{Number(order.price || 0).toLocaleString('en-IN')}</span>
                        <span className="text-[11px] text-slate-500 block">{order.paymentMethod}</span>
                      </div>

                      <div className="flex items-center gap-2">
                        <Link
                          to={`/product/${order.productId}`}
                          className="px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold transition-colors"
                        >
                          View Item
                        </Link>
                        <button
                          onClick={() => setTab('messages')}
                          className="px-3.5 py-2 bg-[#0b2546] hover:bg-[#ea580c] text-white rounded-xl text-xs font-bold transition-colors"
                        >
                          Chat with Seller
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 3: SELLING ACTIVITY */}
        {currentTab === 'sales' && (
          <div className="space-y-6">
            <div>
              <h2 className="text-xl font-black text-slate-900">Selling Activity & Revenue</h2>
              <p className="text-xs sm:text-sm text-slate-500">
                Track campus orders, buyers, and total revenue earned.
              </p>
            </div>

            {/* Quick Metrics */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-sm">
                <span className="text-xs text-slate-400 font-bold uppercase tracking-wider block">Total Sales Revenue</span>
                <span className="text-2xl sm:text-3xl font-black text-[#ea580c] mt-1 block">
                  ₹{totalSalesRevenue.toLocaleString('en-IN')}
                </span>
                <span className="text-xs text-emerald-600 font-medium mt-1 block">100% direct student payout</span>
              </div>

              <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-sm">
                <span className="text-xs text-slate-400 font-bold uppercase tracking-wider block">Completed Sales</span>
                <span className="text-2xl sm:text-3xl font-black text-slate-900 mt-1 block">
                  {mySales.length}
                </span>
                <span className="text-xs text-slate-500 mt-1 block">Campus handovers finished</span>
              </div>

              <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-sm">
                <span className="text-xs text-slate-400 font-bold uppercase tracking-wider block">Seller Rating</span>
                <div className="flex items-center gap-1.5 mt-1">
                  <Star className="w-5 h-5 text-amber-500 fill-amber-500" />
                  <span className="text-2xl font-black text-slate-900">4.9 / 5.0</span>
                </div>
                <span className="text-xs text-slate-500 mt-1 block">Based on verified campus deals</span>
              </div>
            </div>

            {/* Orders list */}
            {mySales.length === 0 ? (
              <div className="bg-white rounded-3xl p-10 text-center border border-slate-200">
                <div className="w-12 h-12 rounded-2xl bg-orange-100 text-[#ea580c] flex items-center justify-center mx-auto mb-3">
                  <DollarSign className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-slate-900 text-sm">No sales activity yet</h3>
                <p className="text-xs text-slate-500 max-w-sm mx-auto mt-1 mb-4">
                  When other students purchase your listed items or confirm meetups, they will appear here.
                </p>
                <Link
                  to="/list-item"
                  className="px-4 py-2 bg-[#0b2546] hover:bg-[#ea580c] text-white rounded-xl text-xs font-bold inline-flex items-center gap-1.5 transition-colors"
                >
                  <Plus className="w-3.5 h-3.5" /> Sell Another Item
                </Link>
              </div>
            ) : (
              <div className="space-y-3">
                {mySales.map((sale) => (
                  <div
                    key={sale.id}
                    className="bg-white rounded-3xl p-5 border border-slate-200/90 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div className="flex items-center gap-3.5">
                      <img src={sale.productImage} alt="" className="w-14 h-14 rounded-2xl object-cover" />
                      <div>
                        <span className="text-[10px] font-bold bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full">
                          Sold
                        </span>
                        <h4 className="font-bold text-slate-900 text-sm mt-0.5">{sale.productTitle}</h4>
                        <p className="text-xs text-slate-500">
                          Buyer: <strong>{sale.buyerName}</strong> • {sale.buyerPhone}
                        </p>
                        <p className="text-[11px] text-slate-400 mt-0.5">{sale.pickupLocation}</p>
                      </div>
                    </div>

                    <div className="text-left sm:text-right">
                      <span className="text-lg font-black text-slate-900 block">₹{Number(sale.price || 0).toLocaleString('en-IN')}</span>
                      <span className="text-xs text-emerald-600 font-bold">Paid on Handover</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 4: MESSAGES & NEGOTIATIONS */}
        {currentTab === 'messages' && (
          <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden grid grid-cols-1 md:grid-cols-12 min-h-[550px]">
            {/* Conversation list (Col 4) */}
            <div className="md:col-span-4 border-r border-slate-200 flex flex-col">
              <div className="p-4 border-b border-slate-100 bg-slate-50/50">
                <h3 className="font-bold text-slate-900 text-sm flex items-center justify-between">
                  <span>Student Conversations</span>
                  <span className="text-xs text-slate-400 font-normal">{myConversations.length} threads</span>
                </h3>
              </div>

              <div className="divide-y divide-slate-100 overflow-y-auto flex-1 max-h-[500px]">
                {myConversations.length === 0 ? (
                  <div className="p-8 text-center text-slate-400 text-xs">
                    <MessageCircle className="w-8 h-8 mx-auto mb-2 text-slate-300" />
                    <p>No messages yet.</p>
                    <p className="mt-1">When buyers inquire about your items or propose offers, they appear here.</p>
                  </div>
                ) : (
                  myConversations.map((conv) => {
                    const isSelected = conv.conversationId === activeConvId;
                    return (
                      <button
                        key={conv.conversationId}
                        onClick={() => setActiveConvId(conv.conversationId)}
                        className={`w-full p-4 text-left flex items-start gap-3 transition-colors cursor-pointer ${
                          isSelected ? 'bg-orange-50/60' : 'hover:bg-slate-50'
                        }`}
                      >
                        <img
                          src={conv.otherUser.avatar}
                          alt=""
                          className="w-10 h-10 rounded-full object-cover shrink-0 ring-1 ring-slate-200"
                        />
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between">
                            <h4 className="font-bold text-slate-900 text-xs truncate">
                              {conv.otherUser.name}
                            </h4>
                            <span className="text-[10px] text-slate-400">
                              {new Date(conv.lastMessage.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                            </span>
                          </div>
                          <p className="text-[11px] font-semibold text-[#ea580c] truncate mt-0.5">
                            Re: {conv.productTitle}
                          </p>
                          <p className="text-xs text-slate-500 truncate mt-0.5">
                            {conv.lastMessage.offerPrice && (
                              <span className="font-bold text-emerald-600 mr-1">
                                [Offer: ₹{conv.lastMessage.offerPrice}]
                              </span>
                            )}
                            {conv.lastMessage.text}
                          </p>
                        </div>
                      </button>
                    );
                  })
                )}
              </div>
            </div>

            {/* Conversation View (Col 8) */}
            <div className="md:col-span-8 flex flex-col justify-between">
              {selectedConversation ? (
                <>
                  {/* Thread Header */}
                  <div className="p-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/40">
                    <div className="flex items-center gap-3">
                      <img
                        src={selectedConversation.otherUser.avatar}
                        alt=""
                        className="w-10 h-10 rounded-full object-cover ring-2 ring-orange-500/30"
                      />
                      <div>
                        <h4 className="font-bold text-slate-900 text-sm">
                          {selectedConversation.otherUser.name}
                        </h4>
                        <p className="text-xs text-slate-500 flex items-center gap-1">
                          <span className="w-2 h-2 rounded-full bg-emerald-500" /> Online Student
                        </p>
                      </div>
                    </div>

                    {/* Product banner inside conversation */}
                    <div className="flex items-center gap-2.5 bg-white p-2 rounded-xl border border-slate-200/90">
                      <img
                        src={selectedConversation.productImage}
                        alt=""
                        className="w-8 h-8 rounded-lg object-cover"
                      />
                      <div className="text-right">
                        <Link
                          to={`/product/${selectedConversation.productId}`}
                          className="font-bold text-slate-900 text-xs hover:text-[#ea580c] block truncate max-w-[140px]"
                        >
                          {selectedConversation.productTitle}
                        </Link>
                        <span className="text-[11px] font-black text-slate-700">
                          ₹{selectedConversation.productPrice?.toLocaleString('en-IN')}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Messages Scroll Area */}
                  <div className="p-4 sm:p-6 space-y-4 overflow-y-auto max-h-[380px] flex-1 bg-slate-50/20">
                    {selectedConversation.messages.map((msg) => {
                      const isMe = msg.senderId === currentUser?.id;
                      return (
                        <div
                          key={msg.id}
                          className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}
                        >
                          <div
                            className={`max-w-[80%] rounded-2xl p-3.5 shadow-2xs ${
                              isMe
                                ? 'bg-[#0b2546] text-white rounded-br-xs'
                                : 'bg-white text-slate-800 border border-slate-200/80 rounded-bl-xs'
                            }`}
                          >
                            {msg.offerPrice && (
                              <div className={`mb-2 p-2 rounded-xl text-xs font-bold flex items-center justify-between gap-3 ${
                                isMe ? 'bg-white/10 text-orange-300' : 'bg-orange-50 text-orange-900 border border-orange-200'
                              }`}>
                                <span>Proposed Offer:</span>
                                <span className="text-sm font-black">₹{Number(msg.offerPrice || 0).toLocaleString('en-IN')}</span>
                              </div>
                            )}
                            <p className="text-xs sm:text-sm leading-relaxed">{msg.text}</p>
                            <span className={`text-[10px] block mt-1.5 ${isMe ? 'text-slate-300' : 'text-slate-400'}`}>
                              {new Date(msg.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Reply Input Form */}
                  <form onSubmit={handleSendReply} className="p-4 border-t border-slate-100 bg-white">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-xs text-slate-500 font-bold">Counter Offer (₹):</span>
                      <input
                        type="number"
                        placeholder="Optional offer price"
                        value={replyOffer}
                        onChange={(e) => setReplyOffer(e.target.value)}
                        className="w-36 text-xs bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1 text-slate-800 font-bold focus:ring-1 focus:ring-orange-500 focus:outline-none"
                      />
                    </div>
                    <div className="flex items-center gap-2">
                      <input
                        type="text"
                        value={replyText}
                        onChange={(e) => setReplyText(e.target.value)}
                        placeholder="Type reply or propose campus meetup spot..."
                        className="flex-1 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-800 focus:ring-2 focus:ring-orange-500 focus:outline-none"
                      />
                      <button
                        type="submit"
                        className="px-5 py-3 bg-[#0b2546] hover:bg-[#ea580c] text-white rounded-xl text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
                      >
                        <Send className="w-4 h-4" />
                        <span className="hidden sm:inline">Send</span>
                      </button>
                    </div>
                  </form>
                </>
              ) : (
                <div className="p-12 text-center text-slate-400 text-sm flex items-center justify-center flex-1">
                  Select a conversation from the left to view messages
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 5: NOTIFICATIONS */}
        {currentTab === 'notifications' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-black text-slate-900">Notifications</h2>
                <p className="text-xs sm:text-sm text-slate-500">
                  Updates on buyer inquiries, price offers, and listings.
                </p>
              </div>
              {notifications.length > 0 && (
                <button
                  onClick={clearAllNotifications}
                  className="text-xs font-bold text-slate-500 hover:text-[#ea580c] transition-colors cursor-pointer"
                >
                  Mark all as read
                </button>
              )}
            </div>

            {notifications.length === 0 ? (
              <div className="bg-white rounded-3xl p-12 text-center border border-slate-200">
                <Bell className="w-10 h-10 text-slate-300 mx-auto mb-3" />
                <h3 className="font-bold text-slate-900 text-base">All caught up!</h3>
                <p className="text-xs text-slate-500 mt-1">You have no new notifications.</p>
              </div>
            ) : (
              <div className="space-y-2.5">
                {notifications.map((n) => (
                  <div
                    key={n.id}
                    onClick={() => markNotificationRead(n.id)}
                    className={`p-4 rounded-2xl border transition-all flex items-start gap-3.5 cursor-pointer ${
                      n.read
                        ? 'bg-white border-slate-200/80 text-slate-600'
                        : 'bg-orange-50/50 border-orange-200/80 text-slate-900'
                    }`}
                  >
                    <div className="w-9 h-9 rounded-xl bg-orange-100 text-[#ea580c] flex items-center justify-center shrink-0 mt-0.5">
                      <Bell className="w-4 h-4" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <h4 className="font-bold text-xs sm:text-sm">{n.title}</h4>
                        <span className="text-[10px] text-slate-400">
                          {new Date(n.createdAt).toLocaleDateString()}
                        </span>
                      </div>
                      <p className="text-xs text-slate-600 mt-0.5">{n.message}</p>
                      {n.link && (
                        <Link
                          to={n.link}
                          className="inline-block text-[11px] font-bold text-[#ea580c] hover:underline mt-1.5"
                        >
                          View Details →
                        </Link>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 6: SAVED / FAVOURITE PRODUCTS */}
        {currentTab === 'wishlist' && (
          <div className="space-y-6">
            <div>
              <h2 className="text-xl font-black text-slate-900">Saved / Favourite Products</h2>
              <p className="text-xs sm:text-sm text-slate-500">
                Products you marked to buy later or keep an eye on.
              </p>
            </div>

            {savedProducts.length === 0 ? (
              <div className="bg-white rounded-3xl p-12 text-center border border-slate-200">
                <Heart className="w-10 h-10 text-slate-300 mx-auto mb-3" />
                <h3 className="font-bold text-slate-900 text-base">No saved products</h3>
                <p className="text-xs text-slate-500 max-w-sm mx-auto mt-1 mb-5">
                  Click the heart icon on any product card in the marketplace to save it here for later.
                </p>
                <Link
                  to="/"
                  className="px-5 py-2.5 bg-[#0b2546] hover:bg-[#ea580c] text-white rounded-xl text-xs font-bold inline-flex items-center gap-1.5 transition-colors"
                >
                  Explore Items
                </Link>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {savedProducts.map((p) => (
                  <div
                    key={p.id}
                    className="bg-white rounded-3xl border border-slate-200/90 shadow-sm overflow-hidden flex flex-col justify-between"
                  >
                    <div className="relative aspect-[16/10] bg-slate-100 overflow-hidden">
                      <img src={p.image} alt="" className="w-full h-full object-cover" />
                      <button
                        onClick={() => toggleWishlist(p.id)}
                        className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 text-rose-600 flex items-center justify-center shadow-xs cursor-pointer"
                      >
                        <Heart className="w-4 h-4 fill-current" />
                      </button>
                    </div>

                    <div className="p-5 flex-1 flex flex-col justify-between">
                      <div>
                        <span className="text-[11px] font-bold text-[#ea580c] uppercase">{p.category}</span>
                        <h3 className="font-bold text-slate-900 text-sm line-clamp-1 mt-0.5">{p.title}</h3>
                        <p className="text-base font-black text-slate-900 mt-1">₹{Number(p.price ?? p.dailyPrice ?? 0).toLocaleString('en-IN')}</p>
                      </div>

                      <div className="pt-3 border-t border-slate-100 mt-3 flex items-center gap-2">
                        <Link
                          to={`/product/${p.id}`}
                          className="flex-1 py-2 bg-[#0b2546] hover:bg-[#ea580c] text-white rounded-xl text-xs font-bold text-center transition-colors"
                        >
                          View & Buy
                        </Link>
                        <button
                          onClick={() => toggleWishlist(p.id)}
                          className="p-2 bg-slate-100 hover:bg-rose-50 text-slate-400 hover:text-rose-600 rounded-xl transition-colors cursor-pointer"
                          title="Remove"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 7: STUDENT PROFILE */}
        {currentTab === 'profile' && (
          <div className="max-w-3xl space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-black text-slate-900">Student Profile & Settings</h2>
                <p className="text-xs sm:text-sm text-slate-500">
                  Manage your university identity, contact details, and campus verification.
                </p>
              </div>

              {!isEditingProfile && (
                <button
                  onClick={() => setIsEditingProfile(true)}
                  className="px-4 py-2 bg-[#0b2546] hover:bg-[#ea580c] text-white rounded-xl text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <Edit className="w-3.5 h-3.5" />
                  <span>Edit Profile</span>
                </button>
              )}
            </div>

            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-sm space-y-6">
              {isEditingProfile ? (
                <form onSubmit={handleProfileSubmit} className="space-y-4">
                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1">Full Name</label>
                    <input
                      type="text"
                      value={profileForm.name}
                      onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })}
                      required
                      className="w-full text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-900 focus:outline-none focus:ring-2 focus:ring-orange-500 font-medium"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1">University / College Campus</label>
                    <input
                      type="text"
                      value={profileForm.college}
                      onChange={(e) => setProfileForm({ ...profileForm, college: e.target.value })}
                      required
                      className="w-full text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-900 focus:outline-none focus:ring-2 focus:ring-orange-500 font-medium"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1">Phone / WhatsApp Number</label>
                    <input
                      type="text"
                      value={profileForm.phone}
                      onChange={(e) => setProfileForm({ ...profileForm, phone: e.target.value })}
                      required
                      className="w-full text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-900 focus:outline-none focus:ring-2 focus:ring-orange-500 font-medium"
                    />
                  </div>

                  <div className="flex items-center gap-2 pt-2">
                    <button
                      type="submit"
                      className="px-5 py-2.5 bg-[#0b2546] hover:bg-[#ea580c] text-white rounded-xl text-xs font-bold transition-colors cursor-pointer"
                    >
                      Save Changes
                    </button>
                    <button
                      type="button"
                      onClick={() => setIsEditingProfile(false)}
                      className="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold transition-colors cursor-pointer"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              ) : (
                <div className="space-y-4 text-xs sm:text-sm">
                  <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                    <span className="text-slate-500">Student Name</span>
                    <span className="font-bold text-slate-900">{currentUser?.name}</span>
                  </div>

                  <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                    <span className="text-slate-500">Campus Email</span>
                    <span className="font-mono text-slate-800">{currentUser?.email}</span>
                  </div>

                  <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                    <span className="text-slate-500">College Campus</span>
                    <span className="font-bold text-slate-900">{currentUser?.college || 'University Campus'}</span>
                  </div>

                  <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                    <span className="text-slate-500">Contact Number</span>
                    <span className="font-bold text-slate-900">{currentUser?.phone || '+91 99000 11223'}</span>
                  </div>

                  <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                    <span className="text-slate-500">Verification Status</span>
                    <span className="font-bold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full flex items-center gap-1">
                      <ShieldCheck className="w-4 h-4 text-emerald-600" />
                      University ID Verified
                    </span>
                  </div>

                  <div className="flex items-center justify-between pt-1">
                    <span className="text-slate-500">Completed Sales</span>
                    <span className="font-black text-[#ea580c]">{currentUser?.completedSales || mySales.length} items sold</span>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default DashboardPage;
