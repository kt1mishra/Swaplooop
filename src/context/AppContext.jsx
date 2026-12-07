import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import {
  DEMO_USERS,
  INITIAL_PRODUCTS,
  INITIAL_ORDERS,
  INITIAL_MESSAGES,
  INITIAL_NOTIFICATIONS
} from '../data/mockData';
import api from '../services/api';

const AppContext = createContext();

const STORAGE_KEYS = {
  USERS: 'swaploop_users_v3',
  CURRENT_USER_ID: 'swaploop_current_user_id_v3',
  PRODUCTS: 'swaploop_products_v3',
  WISHLIST: 'swaploop_wishlist_v3',
  ORDERS: 'swaploop_orders_v3',
  MESSAGES: 'swaploop_messages_v3',
  NOTIFICATIONS: 'swaploop_notifications_v3'
};

const normalizeProduct = (p) => {
  if (!p) return null;
  const price = Number(p.price !== undefined && p.price !== null ? p.price : (p.dailyPrice || 999));
  const originalPrice = Number(p.originalPrice || 0);
  return {
    ...p,
    price,
    originalPrice,
    category: p.categoryName || p.category || 'Other Items',
    condition: p.condition || 'Good',
    negotiable: p.negotiable !== undefined ? p.negotiable : true,
    isAvailable: p.isSold ? false : (p.isAvailable !== undefined ? p.isAvailable : true)
  };
};

const safeJsonParse = (key, fallback) => {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : fallback;
  } catch (err) {
    console.error(`Error loading key "${key}" from localStorage:`, err);
    return fallback;
  }
};

export const AppProvider = ({ children }) => {
  // Database Connection Status
  const [dbStatus, setDbStatus] = useState({
    status: 'checking',
    dbConnected: false,
    mongoUriConfigured: false,
    databaseName: null
  });

  // Demo Users list
  const [users, setUsers] = useState(() => safeJsonParse(STORAGE_KEYS.USERS, DEMO_USERS));

  // Current Logged-in User ID (starts with Aarav by default for smooth demo presentation)
  const [currentUserId, setCurrentUserId] = useState(() => {
    return localStorage.getItem(STORAGE_KEYS.CURRENT_USER_ID) || DEMO_USERS[0].id;
  });

  const currentUser = users.find(u => u.id === currentUserId) || null;

  // Auth Modal State
  const [authModal, setAuthModal] = useState({
    isOpen: false,
    mode: 'signin'
  });

  const openAuthModal = (mode = 'signin') => {
    if (typeof window !== 'undefined') {
      window.location.href = mode === 'signup' ? '/signup' : '/login';
    }
  };

  const closeAuthModal = () => {
    setAuthModal({ isOpen: false, mode: 'signin' });
  };

  // Products
  const [products, setProducts] = useState(() => {
    const raw = safeJsonParse(STORAGE_KEYS.PRODUCTS, INITIAL_PRODUCTS);
    return Array.isArray(raw) ? raw.map(normalizeProduct) : INITIAL_PRODUCTS.map(normalizeProduct);
  });

  // Wishlist (array of product IDs)
  const [wishlist, setWishlist] = useState(() => safeJsonParse(STORAGE_KEYS.WISHLIST, ['prod-1', 'prod-3']));

  // Orders / Purchase activity
  const [orders, setOrders] = useState(() => safeJsonParse(STORAGE_KEYS.ORDERS, INITIAL_ORDERS));

  // Messages & Offers
  const [messages, setMessages] = useState(() => safeJsonParse(STORAGE_KEYS.MESSAGES, INITIAL_MESSAGES));

  // Notifications
  const [notifications, setNotifications] = useState(() => safeJsonParse(STORAGE_KEYS.NOTIFICATIONS, INITIAL_NOTIFICATIONS));

  // Global search & filters state
  const [filters, setFiltersState] = useState({
    searchQuery: '',
    category: 'all',
    minPrice: '',
    maxPrice: '',
    condition: 'all',
    sortBy: 'newest',
    availableOnly: true
  });

  // Toasts
  const [toasts, setToasts] = useState([]);

  // Check Database Connection on startup & sync with MongoDB Atlas if available
  const checkDatabase = useCallback(async () => {
    try {
      const health = await api.checkHealth();
      setDbStatus(health);

      if (health.dbConnected) {
        try {
          const [dbProducts, dbUsers, dbOrders] = await Promise.all([
            api.getProducts(),
            api.getUsers(),
            api.getOrders()
          ]);

          if (dbProducts && dbProducts.length > 0) {
            setProducts(dbProducts.map(normalizeProduct));
          }
          if (dbUsers && dbUsers.length > 0) setUsers(dbUsers);
          if (dbOrders && dbOrders.length > 0) setOrders(dbOrders);
        } catch (fetchErr) {
          console.warn('MongoDB initial data sync failed, using mock data:', fetchErr);
        }
      }
    } catch (err) {
      setDbStatus({
        status: 'offline',
        dbConnected: false,
        mongoUriConfigured: false,
        error: err.message
      });
    }
  }, []);

  useEffect(() => {
    checkDatabase();
  }, [checkDatabase]);

  // Persist State to LocalStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
    } catch (e) {
      console.warn('Failed saving users', e);
    }
  }, [users]);

  useEffect(() => {
    if (currentUserId) {
      localStorage.setItem(STORAGE_KEYS.CURRENT_USER_ID, currentUserId);
    } else {
      localStorage.removeItem(STORAGE_KEYS.CURRENT_USER_ID);
    }
  }, [currentUserId]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(products));
    } catch (e) {
      console.warn('Failed saving products', e);
    }
  }, [products]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.WISHLIST, JSON.stringify(wishlist));
    } catch (e) {
      console.warn('Failed saving wishlist', e);
    }
  }, [wishlist]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(orders));
    } catch (e) {
      console.warn('Failed saving orders', e);
    }
  }, [orders]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.MESSAGES, JSON.stringify(messages));
    } catch (e) {
      console.warn('Failed saving messages', e);
    }
  }, [messages]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.NOTIFICATIONS, JSON.stringify(notifications));
    } catch (e) {
      console.warn('Failed saving notifications', e);
    }
  }, [notifications]);

  // Toast System
  const addToast = (message, type = 'info', duration = 4000) => {
    const id = Date.now() + Math.random().toString(36).substring(2, 6);
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      removeToast(id);
    }, duration);
  };

  const removeToast = (id) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  // Auth Operations
  const loginUser = (user) => {
    setUsers(prev => {
      const matchIdx = prev.findIndex(u =>
        u.id === user.id ||
        (user.email && u.email && u.email.toLowerCase() === user.email.toLowerCase()) ||
        (user.phone && u.phone && u.phone === user.phone)
      );
      if (matchIdx !== -1) {
        const updated = [...prev];
        updated[matchIdx] = { ...updated[matchIdx], ...user, id: updated[matchIdx].id };
        return updated;
      }
      return [user, ...prev];
    });
    setCurrentUserId(user.id);
    closeAuthModal();
    addToast(`Welcome back, ${user.name}! You are signed in.`, 'success');
  };

  const logoutUser = () => {
    setCurrentUserId('');
    addToast('You have signed out successfully.', 'info');
  };

  const switchUser = (userId) => {
    const target = users.find(u => u.id === userId);
    if (target) {
      setCurrentUserId(target.id);
      addToast(`Switched account to ${target.name}`, 'success');
    }
  };

  const registerDemoUser = async ({ name, email, role, college, phone }) => {
    const newId = `user_${Date.now()}`;
    const newUser = {
      id: newId,
      name,
      email: email || `${name.toLowerCase().replace(/\s+/g, '.')}@campus.edu`,
      phone: phone || '+91 99000 11223',
      avatar: `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(name)}&backgroundColor=0b2546`,
      role: role || 'Campus Student',
      college: college || 'University Campus',
      rating: 5.0,
      reviewsCount: 0,
      completedSales: 0,
      totalSalesValue: 0,
      joinedDate: new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' }),
      verifiedStudent: true
    };

    if (dbStatus.dbConnected) {
      try {
        await api.createUser(newUser);
      } catch (err) {
        console.warn('MongoDB user save error:', err);
      }
    }

    setUsers(prev => [newUser, ...prev]);
    setCurrentUserId(newId);
    closeAuthModal();
    addToast(`Welcome to SwapLoop, ${name}! Your student account is active.`, 'success');
    return newUser;
  };

  const updateUserProfile = async (updatedFields) => {
    if (currentUserId && dbStatus.dbConnected) {
      try {
        await api.updateUser(currentUserId, updatedFields);
      } catch (err) {
        console.warn('MongoDB user update error:', err);
      }
    }

    setUsers(prev => prev.map(u => u.id === currentUserId ? { ...u, ...updatedFields } : u));
    addToast('Profile updated successfully', 'success');
  };

  // Product CRUD
  const addProduct = async (productData) => {
    const owner = currentUser || users[0] || DEMO_USERS[0];
    const newId = `prod-${Date.now()}`;
    const newProduct = {
      id: newId,
      ...productData,
      price: Number(productData.price),
      originalPrice: Number(productData.originalPrice) || 0,
      ownerId: owner.id,
      ownerName: owner.name,
      ownerAvatar: owner.avatar,
      ownerCollege: owner.college || 'University Campus',
      rating: 5.0,
      reviewsCount: 0,
      isAvailable: true,
      isSold: false,
      negotiable: productData.negotiable !== undefined ? productData.negotiable : true,
      createdAt: new Date().toISOString().split('T')[0]
    };

    if (dbStatus.dbConnected) {
      try {
        await api.createProduct(newProduct);
        addToast(`"${newProduct.title}" saved to MongoDB Atlas!`, 'success');
      } catch (err) {
        console.warn('MongoDB product save error:', err);
      }
    } else {
      addToast(`"${newProduct.title}" has been listed on SwapLoop!`, 'success');
    }

    setProducts(prev => [newProduct, ...prev]);
    return newProduct;
  };

  const updateProduct = async (id, updatedFields) => {
    if (dbStatus.dbConnected) {
      try {
        await api.updateProduct(id, updatedFields);
      } catch (err) {
        console.warn('MongoDB product update error:', err);
      }
    }

    setProducts(prev => prev.map(p => p.id === id ? { ...p, ...updatedFields } : p));
    addToast('Listing updated successfully', 'success');
  };

  const markProductSold = async (id, isSold = true, soldTo = '') => {
    if (dbStatus.dbConnected) {
      try {
        await api.markProductSold(id, isSold, soldTo);
      } catch (err) {
        console.warn('MongoDB mark sold error:', err);
      }
    }

    setProducts(prev => prev.map(p => {
      if (p.id === id) {
        return {
          ...p,
          isSold,
          isAvailable: !isSold,
          soldTo: soldTo || p.soldTo || 'Campus Buyer',
          soldAt: isSold ? new Date().toISOString() : null
        };
      }
      return p;
    }));

    // Update seller stats
    const targetProduct = products.find(p => p.id === id);
    if (targetProduct && isSold) {
      setUsers(prev => prev.map(u => {
        if (u.id === targetProduct.ownerId) {
          return {
            ...u,
            completedSales: (u.completedSales || 0) + 1,
            totalSalesValue: (u.totalSalesValue || 0) + targetProduct.price
          };
        }
        return u;
      }));

      // Add notification for sold product
      addNotification({
        userId: targetProduct.ownerId,
        type: 'sold',
        title: 'Item Marked as Sold! 🎉',
        message: `Your listing "${targetProduct.title}" is now marked as sold.`,
        link: '/dashboard?tab=listings'
      });
    }

    addToast(isSold ? 'Item marked as Sold!' : 'Item marked back as Available for sale', 'info');
  };

  const deleteProduct = async (id) => {
    const target = products.find(p => p.id === id);

    if (dbStatus.dbConnected) {
      try {
        await api.deleteProduct(id);
      } catch (err) {
        console.warn('MongoDB product delete error:', err);
      }
    }

    setProducts(prev => prev.filter(p => p.id !== id));
    setWishlist(prev => prev.filter(wid => wid !== id));
    addToast(`Listing "${target?.title || 'Item'}" removed`, 'info');
  };

  // Wishlist Actions
  const toggleWishlist = (productId) => {
    setWishlist(prev => {
      const exists = prev.includes(productId);
      if (exists) {
        addToast('Removed from your saved items', 'info');
        return prev.filter(id => id !== productId);
      } else {
        const prod = products.find(p => p.id === productId);
        addToast(`Saved "${prod?.title?.substring(0, 24) || 'Item'}..." to Favourites`, 'success');
        return [...prev, productId];
      }
    });
  };

  const isInWishlist = (productId) => wishlist.includes(productId);

  // Buy Now / Orders
  const createOrder = async ({ product, buyerInfo, paymentMethod, pickupLocation, notes }) => {
    const buyer = currentUser || users[0] || DEMO_USERS[0];
    const orderId = `ORD-${Math.floor(10000 + Math.random() * 90000)}`;

    const newOrder = {
      id: orderId,
      buyerId: buyer.id,
      buyerName: buyerInfo?.name || buyer.name,
      buyerEmail: buyerInfo?.email || buyer.email,
      buyerPhone: buyerInfo?.phone || buyer.phone,
      sellerId: product.ownerId,
      sellerName: product.ownerName,
      sellerCollege: product.ownerCollege,
      productId: product.id,
      productTitle: product.title,
      productImage: product.image,
      price: product.price,
      status: 'Confirmed',
      paymentMethod: paymentMethod || 'In-person Cash / UPI at Handover',
      pickupLocation: pickupLocation || product.location || 'Campus Center',
      notes: notes || 'Student order via SwapLoop',
      createdAt: new Date().toISOString()
    };

    if (dbStatus.dbConnected) {
      try {
        await api.createOrder(newOrder);
      } catch (err) {
        console.warn('MongoDB order error:', err);
      }
    }

    // Mark product as sold
    await markProductSold(product.id, true, buyer.name);

    setOrders(prev => [newOrder, ...prev]);

    // Send automated buyer & seller notifications
    addNotification({
      userId: product.ownerId,
      type: 'order',
      title: 'New Buyer Order Placed!',
      message: `${buyer.name} confirmed purchase of "${product.title}" for ₹${product.price.toLocaleString()}.`,
      link: '/dashboard?tab=sales'
    });

    addToast(`🎉 Purchase interest confirmed! Order #${orderId} generated. Contact seller to meetup.`, 'success', 6000);
    return newOrder;
  };

  // Messaging System
  const sendMessage = async ({ productId, productTitle, productPrice, productImage, receiverId, receiverName, text, offerPrice = null }) => {
    const sender = currentUser || users[0] || DEMO_USERS[0];
    const conversationId = `conv_${[sender.id, receiverId].sort().join('_')}_${productId}`;
    const newMsg = {
      id: `msg-${Date.now()}`,
      conversationId,
      productId,
      productTitle,
      productPrice,
      productImage,
      senderId: sender.id,
      senderName: sender.name,
      senderAvatar: sender.avatar,
      receiverId,
      receiverName,
      receiverAvatar: `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(receiverName)}`,
      text,
      offerPrice: offerPrice ? Number(offerPrice) : null,
      read: false,
      createdAt: new Date().toISOString()
    };

    if (dbStatus.dbConnected) {
      try {
        await api.sendMessage(newMsg);
      } catch (err) {
        console.warn('MongoDB message send error:', err);
      }
    }

    setMessages(prev => [...prev, newMsg]);

    // Notify receiver
    addNotification({
      userId: receiverId,
      type: 'message',
      title: offerPrice ? `New Price Offer: ₹${offerPrice}` : `New message from ${sender.name}`,
      message: `"${text}" regarding ${productTitle}`,
      link: '/dashboard?tab=messages'
    });

    addToast('Message sent to seller!', 'success');
    return newMsg;
  };

  // Notifications
  const addNotification = (notif) => {
    const newN = {
      id: `notif-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
      read: false,
      createdAt: new Date().toISOString(),
      ...notif
    };
    setNotifications(prev => [newN, ...prev]);
  };

  const markNotificationRead = (notifId) => {
    setNotifications(prev => prev.map(n => n.id === notifId ? { ...n, read: true } : n));
  };

  const clearAllNotifications = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  // User's specific items for Dashboard
  const myListedProducts = currentUser ? products.filter(p => p.ownerId === currentUser.id) : [];
  const myPurchases = currentUser ? orders.filter(o => o.buyerId === currentUser.id) : [];
  const mySales = currentUser ? orders.filter(o => o.sellerId === currentUser.id) : [];

  const myConversations = currentUser ? (() => {
    const convMap = new Map();
    messages.forEach(m => {
      if (m.senderId === currentUser.id || m.receiverId === currentUser.id) {
        if (!convMap.has(m.conversationId)) {
          convMap.set(m.conversationId, []);
        }
        convMap.get(m.conversationId).push(m);
      }
    });
    return Array.from(convMap.entries()).map(([convId, msgList]) => {
      const lastMsg = msgList[msgList.length - 1];
      const otherUser = lastMsg.senderId === currentUser.id
        ? { id: lastMsg.receiverId, name: lastMsg.receiverName, avatar: lastMsg.receiverAvatar }
        : { id: lastMsg.senderId, name: lastMsg.senderName, avatar: lastMsg.senderAvatar };
      return {
        conversationId: convId,
        productTitle: lastMsg.productTitle,
        productId: lastMsg.productId,
        productPrice: lastMsg.productPrice,
        productImage: lastMsg.productImage,
        otherUser,
        lastMessage: lastMsg,
        messages: msgList,
        unreadCount: msgList.filter(m => m.receiverId === currentUser.id && !m.read).length
      };
    });
  })() : [];

  const unreadMessagesCount = currentUser ? messages.filter(m => m.receiverId === currentUser.id && !m.read).length : 0;
  const unreadNotificationsCount = currentUser ? notifications.filter(n => n.userId === currentUser.id && !n.read).length : 0;

  // Filters helper
  const updateFilters = (newFilters) => {
    setFiltersState(prev => ({ ...prev, ...newFilters }));
  };

  const resetFilters = () => {
    setFiltersState({
      searchQuery: '',
      category: 'all',
      minPrice: '',
      maxPrice: '',
      condition: 'all',
      sortBy: 'newest',
      availableOnly: false
    });
  };

  // Reset demo data to factory defaults
  const resetAllDemoData = () => {
    localStorage.clear();
    setUsers(DEMO_USERS);
    setCurrentUserId(DEMO_USERS[0].id);
    setProducts(INITIAL_PRODUCTS);
    setWishlist(['prod-1', 'prod-3']);
    setOrders(INITIAL_ORDERS);
    setMessages(INITIAL_MESSAGES);
    setNotifications(INITIAL_NOTIFICATIONS);
    resetFilters();
    addToast('Demo data reset to default marketplace state!', 'success');
  };

  return (
    <AppContext.Provider
      value={{
        dbStatus,
        recheckDatabaseConnection: checkDatabase,
        currentUser,
        currentUserId,
        users,
        loginUser,
        logoutUser,
        switchUser,
        registerDemoUser,
        updateUserProfile,
        authModal,
        openAuthModal,
        closeAuthModal,
        products,
        addProduct,
        updateProduct,
        markProductSold,
        deleteProduct,
        wishlist,
        toggleWishlist,
        isInWishlist,
        orders,
        createOrder,
        messages,
        sendMessage,
        notifications,
        addNotification,
        markNotificationRead,
        clearAllNotifications,
        unreadMessagesCount,
        unreadNotificationsCount,
        myListedProducts,
        myPurchases,
        mySales,
        myConversations,
        filters,
        updateFilters,
        resetFilters,
        toasts,
        addToast,
        removeToast,
        resetAllDemoData,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
