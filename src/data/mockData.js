// Mock Data for SwapLoop University Marketplace (Buy & Sell Model)

export const CATEGORIES = [
  { id: 'all', name: 'All Categories', icon: 'Sparkles', count: 8 },
  { id: 'electronics', name: 'Electronics', icon: 'Headphones', count: 2 },
  { id: 'books', name: 'Books & Study Materials', icon: 'BookOpen', count: 1 },
  { id: 'bicycles', name: 'Bicycles & Vehicles', icon: 'Bike', count: 1 },
  { id: 'clothing', name: 'Clothing & Fashion', icon: 'Shirt', count: 1 },
  { id: 'furniture', name: 'Furniture', icon: 'Armchair', count: 1 },
  { id: 'sports', name: 'Sports Equipment', icon: 'Trophy', count: 1 },
  { id: 'accessories', name: 'Accessories', icon: 'Watch', count: 1 },
  { id: 'other', name: 'Other Items', icon: 'Package', count: 0 }
];

export const DEMO_USERS = [
  {
    id: 'user_aarav',
    name: 'Aarav Sharma',
    email: 'aarav.sharma@campus.edu',
    phone: '+91 98765 43210',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&q=80',
    role: 'Computer Science (Year 3)',
    college: 'IIT Delhi - Karakoram Hostel',
    rating: 4.9,
    reviewsCount: 38,
    completedSales: 12,
    totalSalesValue: 46500,
    joinedDate: 'August 2025',
    verifiedStudent: true
  },
  {
    id: 'user_priya',
    name: 'Priya Patel',
    email: 'priya.design@campus.edu',
    phone: '+91 98112 34567',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80',
    role: 'Design & Visual Arts (Year 2)',
    college: 'NID / Delhi Campus - Block C',
    rating: 4.95,
    reviewsCount: 29,
    completedSales: 9,
    totalSalesValue: 32000,
    joinedDate: 'September 2025',
    verifiedStudent: true
  },
  {
    id: 'user_rohan',
    name: 'Rohan Mehta',
    email: 'rohan.eng@campus.edu',
    phone: '+91 97234 56789',
    avatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&w=200&q=80',
    role: 'Mechanical Engineering (Year 4 - Graduating Senior)',
    college: 'Delhi Tech University - Hostel 4',
    rating: 4.8,
    reviewsCount: 19,
    completedSales: 16,
    totalSalesValue: 28400,
    joinedDate: 'July 2025',
    verifiedStudent: true
  }
];

export const SAMPLE_PHOTO_PRESETS = [
  {
    label: 'Urban Mountain Bicycle 21-Speed',
    url: 'https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&w=800&q=80'
  },
  {
    label: 'Engineering Textbook Bundle',
    url: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=800&q=80'
  },
  {
    label: 'Casio Scientific Calculator',
    url: 'https://images.unsplash.com/photo-1594980596870-8aa52a78d8cd?auto=format&fit=crop&w=800&q=80'
  },
  {
    label: 'Sony Wireless Headphones',
    url: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80'
  },
  {
    label: 'Hostel Mesh Study Chair',
    url: 'https://images.unsplash.com/photo-1580481077195-c3a821a506cb?auto=format&fit=crop&w=800&q=80'
  },
  {
    label: 'Yonex Badminton Racket & Kit',
    url: 'https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?auto=format&fit=crop&w=800&q=80'
  },
  {
    label: 'Placement Suit & Navy Blazer',
    url: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=800&q=80'
  },
  {
    label: 'Apple iPad & Digital Note Setup',
    url: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=800&q=80'
  }
];

export const INITIAL_PRODUCTS = [
  {
    id: 'prod-1',
    title: 'Firefox Target 29T 21-Speed Mountain Bicycle with Helmet & Lock',
    category: 'bicycles',
    categoryName: 'Bicycles & Vehicles',
    price: 4800,
    originalPrice: 13500,
    image: 'https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1532298229144-0ec0c57515c7?auto=format&fit=crop&w=800&q=80'
    ],
    ownerId: 'user_rohan',
    ownerName: 'Rohan Mehta',
    ownerAvatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&w=200&q=80',
    ownerCollege: 'DTU Main Campus',
    location: 'Hostel 4 Bicycle Stand, DTU',
    condition: 'Good',
    isAvailable: true,
    isSold: false,
    negotiable: true,
    description: 'Selling my campus bicycle as I am graduating this semester. Well-maintained Shimano gears, front suspension, dual disc brakes. Includes sturdy combination lock and helmet.',
    specifications: [
      '29-inch double-wall alloy wheels',
      '21-speed Shimano Tourney thumb shifters',
      'Front zoom suspension fork',
      'Free combination cable lock + safety helmet included'
    ],
    createdAt: '2026-11-01'
  },
  {
    id: 'prod-2',
    title: 'Complete 3rd Year B.Tech Engineering Books Bundle & Hand-Written Notes',
    category: 'books',
    categoryName: 'Books & Study Materials',
    price: 650,
    originalPrice: 2800,
    image: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=800&q=80'
    ],
    ownerId: 'user_aarav',
    ownerName: 'Aarav Sharma',
    ownerAvatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&q=80',
    ownerCollege: 'IIT Delhi',
    location: 'Central Library Stairs, IIT Delhi',
    condition: 'Good',
    isAvailable: true,
    isSold: false,
    negotiable: true,
    description: 'Full semester textbook bundle including DBMS, Computer Networks, and OS. Comes with neat spiral-bound class notes and past 5 years solved question papers.',
    specifications: [
      'Includes 4 standard university textbooks',
      'Includes 3 sets of verified topper handwritten notes',
      'Highlighted key formula sheets included free',
      'No missing pages'
    ],
    createdAt: '2026-11-03'
  },
  {
    id: 'prod-3',
    title: 'Casio FX-991EX ClassWiz Scientific Calculator (552 Functions)',
    category: 'electronics',
    categoryName: 'Electronics',
    price: 750,
    originalPrice: 1795,
    image: 'https://images.unsplash.com/photo-1594980596870-8aa52a78d8cd?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1594980596870-8aa52a78d8cd?auto=format&fit=crop&w=800&q=80'
    ],
    ownerId: 'user_priya',
    ownerName: 'Priya Patel',
    ownerAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80',
    ownerCollege: 'NID / Delhi Campus',
    location: 'Design Studio Block, Campus',
    condition: 'Like New',
    isAvailable: true,
    isSold: false,
    negotiable: false,
    description: 'High-resolution ClassWiz scientific calculator with 552 functions. Standard non-programmable model approved for all engineering university exams. Slide cover in mint condition.',
    specifications: [
      'Natural textbook display',
      'Matrix, vector, equation and integration solver',
      'Dual power: Solar + Battery backup',
      'Original hard slide-on protective case'
    ],
    createdAt: '2026-11-05'
  },
  {
    id: 'prod-4',
    title: 'Sony WH-1000XM4 Wireless Noise Cancelling Headphones (Midnight Black)',
    category: 'electronics',
    categoryName: 'Electronics',
    price: 9500,
    originalPrice: 22990,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80'
    ],
    ownerId: 'user_aarav',
    ownerName: 'Aarav Sharma',
    ownerAvatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&q=80',
    ownerCollege: 'IIT Delhi',
    location: 'Karakoram Hostel, Campus',
    condition: 'Like New',
    isAvailable: true,
    isSold: false,
    negotiable: true,
    description: 'Industry-leading noise cancellation. Perfect for studying in noisy hostels or libraries. Battery health is great (30+ hours on single charge). Original travel pouch and auxiliary cable included.',
    specifications: [
      'Active Noise Cancellation with Speak-to-Chat',
      'LDAC Hi-Res Audio wireless streaming',
      '30-hour battery life with USB-C quick charge',
      'Original carrying case and headphone cable'
    ],
    createdAt: '2026-11-06'
  },
  {
    id: 'prod-5',
    title: 'Ergonomic Mesh Study Chair with Lumbar Support for Hostel Room',
    category: 'furniture',
    categoryName: 'Furniture',
    price: 1800,
    originalPrice: 5200,
    image: 'https://images.unsplash.com/photo-1580481077195-c3a821a506cb?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1580481077195-c3a821a506cb?auto=format&fit=crop&w=800&q=80'
    ],
    ownerId: 'user_rohan',
    ownerName: 'Rohan Mehta',
    ownerAvatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&w=200&q=80',
    ownerCollege: 'DTU Main Campus',
    location: 'Hostel 4 Ground Floor, DTU',
    condition: 'Good',
    isAvailable: true,
    isSold: false,
    negotiable: true,
    description: 'Upgrading my hostel room setup. Breathable mesh back with adjustable lumbar support and pneumatic seat height adjustment. Smooth rolling caster wheels.',
    specifications: [
      'Pneumatic seat-height adjustment (Class 4 gas lift)',
      'Breathable contour mesh back',
      '360-degree swivel with heavy-duty nylon base',
      'Can be picked up directly from Hostel 4'
    ],
    createdAt: '2026-11-08'
  },
  {
    id: 'prod-6',
    title: 'Yonex Nanoray Carbon Fiber Badminton Racket + Full Kit Bag',
    category: 'sports',
    categoryName: 'Sports Equipment',
    price: 1200,
    originalPrice: 3400,
    image: 'https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?auto=format&fit=crop&w=800&q=80'
    ],
    ownerId: 'user_priya',
    ownerName: 'Priya Patel',
    ownerAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80',
    ownerCollege: 'NID Delhi',
    location: 'Campus Sports Complex / Badminton Court',
    condition: 'Good',
    isAvailable: true,
    isSold: false,
    negotiable: true,
    description: 'Head-light racket design for rapid speed and sharp smashes. Freshly strung at 24 lbs with BG65 string. Comes with Yonex full thermal cover bag and a tube of 3 Mavis 350 shuttles.',
    specifications: [
      'High modulus graphite frame',
      'Isometric head shape for enlarged sweet spot',
      'Fresh Yonex BG-65 strings at 24lbs tension',
      'Free tube of 3 nylon shuttles'
    ],
    createdAt: '2026-11-09'
  },
  {
    id: 'prod-7',
    title: 'Raymond Navy Blue 2-Piece Placement Suit & Blazer (Size 38 / Medium)',
    category: 'clothing',
    categoryName: 'Clothing & Fashion',
    price: 1600,
    originalPrice: 6500,
    image: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=800&q=80'
    ],
    ownerId: 'user_rohan',
    ownerName: 'Rohan Mehta',
    ownerAvatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&w=200&q=80',
    ownerCollege: 'DTU Main Campus',
    location: 'Hostel 4, DTU',
    condition: 'Like New',
    isAvailable: true,
    isSold: false,
    negotiable: true,
    description: 'Worn only twice during campus placement interviews! Freshly dry-cleaned and ready for your presentations or placement drives. Includes matching trousers.',
    specifications: [
      'Size 38 Slim Fit Jacket + Size 32 Trousers',
      'Premium poly-viscose wrinkle-resistant blend',
      'Freshly dry-cleaned and bagged',
      'Ideal for campus recruitment interviews'
    ],
    createdAt: '2026-11-10'
  },
  {
    id: 'prod-8',
    title: 'Apple iPad 9th Gen 64GB WiFi with Apple Pencil (1st Gen) & Case',
    category: 'accessories',
    categoryName: 'Accessories',
    price: 17500,
    originalPrice: 38000,
    image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=800&q=80'
    ],
    ownerId: 'user_aarav',
    ownerName: 'Aarav Sharma',
    ownerAvatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&q=80',
    ownerCollege: 'IIT Delhi',
    location: 'Computer Center / Karakoram Hostel',
    condition: 'Like New',
    isAvailable: true,
    isSold: false,
    negotiable: true,
    description: 'The ultimate paperless note-taking setup for university lectures! 10.2-inch Retina display with True Tone. Original Apple Pencil with extra nib and magnetic folio case included.',
    specifications: [
      'A13 Bionic chip with Neural Engine',
      '10.2-inch Retina display with paper-feel screen protector',
      'Original Apple Pencil included',
      'Battery health 93%'
    ],
    createdAt: '2026-11-11'
  }
];

export const INITIAL_ORDERS = [
  {
    id: 'ORD-54812',
    buyerId: 'user_priya',
    buyerName: 'Priya Patel',
    buyerEmail: 'priya.design@campus.edu',
    buyerPhone: '+91 98112 34567',
    sellerId: 'user_rohan',
    sellerName: 'Rohan Mehta',
    sellerCollege: 'DTU Main Campus',
    productId: 'prod-1',
    productTitle: 'Firefox Target 29T 21-Speed Mountain Bicycle with Helmet & Lock',
    productImage: 'https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&w=800&q=80',
    price: 4800,
    status: 'Completed',
    paymentMethod: 'In-person Cash / UPI at Handover',
    pickupLocation: 'Hostel 4 Bicycle Stand, DTU',
    notes: 'Smooth in-person handover completed at DTU campus.',
    createdAt: '2026-11-04'
  }
];

export const INITIAL_MESSAGES = [
  {
    id: 'msg-1',
    conversationId: 'conv_aarav_rohan_prod-1',
    productId: 'prod-1',
    productTitle: 'Firefox Target 29T 21-Speed Mountain Bicycle',
    productPrice: 4800,
    productImage: 'https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&w=800&q=80',
    senderId: 'user_aarav',
    senderName: 'Aarav Sharma',
    senderAvatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&q=80',
    receiverId: 'user_rohan',
    receiverName: 'Rohan Mehta',
    receiverAvatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&w=200&q=80',
    text: 'Hey Rohan! Is the bicycle still available? Can we do ₹4,500 if I pick it up tomorrow at Hostel 4?',
    offerPrice: 4500,
    read: true,
    createdAt: '2026-11-03T10:15:00.000Z'
  },
  {
    id: 'msg-2',
    conversationId: 'conv_aarav_rohan_prod-1',
    productId: 'prod-1',
    productTitle: 'Firefox Target 29T 21-Speed Mountain Bicycle',
    productPrice: 4800,
    productImage: 'https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&w=800&q=80',
    senderId: 'user_rohan',
    senderName: 'Rohan Mehta',
    senderAvatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&w=200&q=80',
    receiverId: 'user_aarav',
    receiverName: 'Aarav Sharma',
    receiverAvatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&q=80',
    text: 'Hey Aarav! Yes, ₹4,500 works. Meet me around 4 PM near the student canteen with your student ID.',
    offerPrice: 4500,
    read: true,
    createdAt: '2026-11-03T11:20:00.000Z'
  }
];

export const INITIAL_NOTIFICATIONS = [
  {
    id: 'notif-1',
    userId: 'user_aarav',
    type: 'message',
    title: 'New Message from Rohan Mehta',
    message: 'Hey Aarav! Yes, ₹4,500 works. Meet me around 4 PM near the student canteen...',
    link: '/dashboard?tab=messages',
    read: false,
    createdAt: '2026-11-03T11:20:00.000Z'
  },
  {
    id: 'notif-2',
    userId: 'user_aarav',
    type: 'offer',
    title: 'Price Inquiry Received',
    message: 'A student inquired about "Sony WH-1000XM4 Headphones".',
    link: '/dashboard?tab=messages',
    read: true,
    createdAt: '2026-11-07T14:30:00.000Z'
  }
];
