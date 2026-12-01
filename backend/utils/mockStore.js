import bcrypt from 'bcryptjs';

// Pre-hashed password for 'admin123' and 'user123' using salt 10
// Hash of 'admin123'
const adminHash = bcrypt.hashSync('admin123', 10);
// Hash of 'user123'
const userHash = bcrypt.hashSync('user123', 10);

export const mockUsers = [
  {
    _id: '65b1c9a123456789012345a1',
    name: 'Admin Evaluator',
    email: 'admin@budgetbuddy.com',
    password: adminHash,
    role: 'admin',
    monthlyBudget: 25000,
    currency: '₹',
    phone: '+91 98800 12345',
    savedAddresses: [
      {
        street: '42 MG Road, Brigade Towers',
        city: 'Bengaluru',
        state: 'Karnataka',
        postalCode: '560001',
        country: 'India',
        isDefault: true
      }
    ],
    preferences: {
      favoriteCategories: ['electronics', 'men\'s clothing'],
      priceSensitivity: 'medium',
      budgetAlertThreshold: 70
    },
    createdAt: new Date('2026-01-01')
  },
  {
    _id: '65b1c9a123456789012345u1',
    name: 'Ananya Sharma',
    email: 'user@budgetbuddy.com',
    password: userHash,
    role: 'user',
    monthlyBudget: 15000,
    currency: '₹',
    phone: '+91 98765 43210',
    savedAddresses: [
      {
        street: 'Flat 304, Green Glen Layout, Bellandur',
        city: 'Bengaluru',
        state: 'Karnataka',
        postalCode: '560103',
        country: 'India',
        isDefault: true
      },
      {
        street: '12th Cross, Indiranagar',
        city: 'Bengaluru',
        state: 'Karnataka',
        postalCode: '560038',
        country: 'India',
        isDefault: false
      }
    ],
    preferences: {
      favoriteCategories: ['women\'s clothing', 'jewelery', 'electronics'],
      priceSensitivity: 'high',
      budgetAlertThreshold: 70
    },
    createdAt: new Date('2026-02-15')
  }
];

// Rich Product Catalog with FakeStoreAPI base items + Indian real-world brands enriched with INR prices,
// Smart Alternative pairings, Best Value indicators, and discount tags
export const mockProducts = [
  {
    id: 1,
    title: 'Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops',
    price: 3499,
    originalPriceUSD: 109.95,
    mrp: 4999,
    description: 'Your perfect pack for everyday use and walks in the forest. Stash your laptop (up to 15 inches) in the padded sleeve, your everyday essentials in the main compartment.',
    category: 'men\'s clothing',
    image: 'https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_.jpg',
    rating: { rate: 3.9, count: 120 },
    stock: 45,
    isBestValue: false,
    isBudgetFriendly: false,
    savingsPercentage: 30,
    alternativeFor: [],
    aiTags: ['travel', 'backpack', 'laptop', 'durable', 'premium'],
    features: ['Water resistant', 'Padded 15" laptop sleeve', 'Ergonomic shoulder straps']
  },
  {
    id: 2,
    title: 'Mens Casual Premium Slim Fit T-Shirts',
    price: 699,
    originalPriceUSD: 22.3,
    mrp: 1299,
    description: 'Slim-fitting style, contrast raglan long sleeve, three-button henley placket, light weight & soft fabric for breathable and comfortable wearing.',
    category: 'men\'s clothing',
    image: 'https://fakestoreapi.com/img/71-3HjGNDUL._AC_SY879._SX._UX._SY._UT_.jpg',
    rating: { rate: 4.1, count: 259 },
    stock: 80,
    isBestValue: true,
    isBudgetFriendly: true,
    savingsPercentage: 46,
    alternativeFor: [3, 4],
    aiTags: ['casual', 'breathable', 'budget-pick', 'cotton'],
    features: ['100% combed cotton', 'Pre-shrunk fabric', 'Machine washable']
  },
  {
    id: 3,
    title: 'Mens Cotton Jacket Winter Outdoor Coat',
    price: 2899,
    originalPriceUSD: 55.99,
    mrp: 4499,
    description: 'Great outerwear jackets for Spring/Autumn/Winter, suitable for many occasions, such as working, hiking, camping, mountain/rock climbing, cycling.',
    category: 'men\'s clothing',
    image: 'https://fakestoreapi.com/img/71li-ujtlUL._AC_UX679_.jpg',
    rating: { rate: 4.7, count: 500 },
    stock: 25,
    isBestValue: false,
    isBudgetFriendly: false,
    savingsPercentage: 35,
    alternativeFor: [],
    aiTags: ['winterwear', 'outdoor', 'thermal', 'heavy-duty'],
    features: ['Windproof shell', 'Multiple utility pockets', 'Detachable hood']
  },
  {
    id: 4,
    title: 'Mens Casual Slim Fit Button Down Shirt',
    price: 899,
    originalPriceUSD: 15.99,
    mrp: 1599,
    description: 'The color could be slightly different between on the screen and in practice. Hand wash or gentle machine wash.',
    category: 'men\'s clothing',
    image: 'https://fakestoreapi.com/img/71YXzeOuslL._AC_UY879_.jpg',
    rating: { rate: 4.2, count: 430 },
    stock: 60,
    isBestValue: true,
    isBudgetFriendly: true,
    savingsPercentage: 44,
    alternativeFor: [1, 3],
    aiTags: ['formal', 'office', 'slim-fit', 'budget-deal'],
    features: ['Easy-iron fabric', 'Modern collar', 'Durable stitching']
  },
  {
    id: 5,
    title: 'John Hardy Women\'s Legends Naga Gold & Silver Dragon Bracelet',
    price: 18999,
    originalPriceUSD: 695.0,
    mrp: 24999,
    description: 'From our Legends Collection, the Naga was inspired by the mythical water dragon that protects the ocean\'s pearl. Wear facing inward to be bestowed with love and abundance.',
    category: 'jewelery',
    image: 'https://fakestoreapi.com/img/71pWzhdJNwL._AC_UL640_QL65_ML3_.jpg',
    rating: { rate: 4.6, count: 400 },
    stock: 12,
    isBestValue: false,
    isBudgetFriendly: false,
    savingsPercentage: 24,
    alternativeFor: [],
    aiTags: ['luxury', 'silver', 'handcrafted', 'gift', 'statement'],
    features: ['Sterling Silver & 18K Gold', 'Artisan handcrafted in Bali', 'Authenticity certificate']
  },
  {
    id: 6,
    title: 'Solid Gold Petite Micropave Diamond Ring',
    price: 5499,
    originalPriceUSD: 168.0,
    mrp: 8999,
    description: 'Satisfaction Guaranteed. Return or exchange any order within 30 days. Designed and sold by Hafeez Center in the United States.',
    category: 'jewelery',
    image: 'https://fakestoreapi.com/img/61sbMiUnoGL._AC_UL640_QL65_ML3_.jpg',
    rating: { rate: 3.9, count: 70 },
    stock: 18,
    isBestValue: false,
    isBudgetFriendly: false,
    savingsPercentage: 39,
    alternativeFor: [5],
    aiTags: ['gold', 'ring', 'diamond', 'elegant'],
    features: ['14k Yellow Gold', 'Conflict-free stones', 'Gift box included']
  },
  {
    id: 7,
    title: 'White Gold Plated Princess Cubic Zirconia Ring',
    price: 799,
    originalPriceUSD: 9.99,
    mrp: 1999,
    description: 'Classic Created Wedding Engagement Solitaire Diamond Promise Ring for Her. Perfect gift for Valentine\'s, Birthday, Anniversary.',
    category: 'jewelery',
    image: 'https://fakestoreapi.com/img/71YAIFU48IL._AC_UL640_QL65_ML3_.jpg',
    rating: { rate: 4.5, count: 420 },
    stock: 95,
    isBestValue: true,
    isBudgetFriendly: true,
    savingsPercentage: 60,
    alternativeFor: [5, 6],
    aiTags: ['budget-jewelery', 'princess-cut', 'cz', 'top-saver'],
    features: ['Tarnish resistant plating', 'Hypoallergenic alloy', 'Velvet pouch']
  },
  {
    id: 8,
    title: 'Pierced Owl Rose Gold Plated Stainless Steel Double Flared Tunnel',
    price: 499,
    originalPriceUSD: 10.99,
    mrp: 999,
    description: 'Rose Gold Plated Double Flared Tunnel Plug Earrings. Made of 316L Surgical Stainless Steel.',
    category: 'jewelery',
    image: 'https://fakestoreapi.com/img/51UDEzMJVpL._AC_UL640_QL65_ML3_.jpg',
    rating: { rate: 4.0, count: 180 },
    stock: 110,
    isBestValue: true,
    isBudgetFriendly: true,
    savingsPercentage: 50,
    alternativeFor: [5, 6],
    aiTags: ['earrings', 'rose-gold', 'minimalist', 'under-500'],
    features: ['316L Surgical steel', 'Double flared', 'Skin friendly']
  },
  {
    id: 9,
    title: 'WD 2TB Elements Portable External Hard Drive - USB 3.0',
    price: 3299,
    originalPriceUSD: 64.0,
    mrp: 5499,
    description: 'USB 3.0 and USB 2.0 Compatibility Fast data transfers Improve PC Performance High Capacity; Compatibility Formatted NTFS for Windows 10, Windows 8.1.',
    category: 'electronics',
    image: 'https://fakestoreapi.com/img/61IBBVJvSDL._AC_SY879_.jpg',
    rating: { rate: 4.5, count: 320 },
    stock: 55,
    isBestValue: true,
    isBudgetFriendly: false,
    savingsPercentage: 40,
    alternativeFor: [10, 11],
    aiTags: ['storage', 'backup', 'usb-3', 'high-capacity', 'best-value'],
    features: ['2TB plug-and-play', 'Ultra fast 5Gbps transfer', 'Shock tolerant chassis']
  },
  {
    id: 10,
    title: 'SanDisk SSD PLUS 1TB Internal SSD - SATA III 6 Gb/s',
    price: 4599,
    originalPriceUSD: 109.0,
    mrp: 7499,
    description: 'Easy upgrade for faster boot up, shutdown, application load and response. Boosts burst write performance, making it ideal for typical PC workloads.',
    category: 'electronics',
    image: 'https://fakestoreapi.com/img/61U7T1koQqL._AC_SX679_.jpg',
    rating: { rate: 4.4, count: 470 },
    stock: 35,
    isBestValue: false,
    isBudgetFriendly: false,
    savingsPercentage: 38,
    alternativeFor: [11],
    aiTags: ['internal-ssd', 'pc-upgrade', 'sata', 'high-speed'],
    features: ['Sequential read up to 535MB/s', 'Dashboard monitor tool', 'Shock resistant']
  },
  {
    id: 11,
    title: 'Silicon Power 256GB SSD 3D NAND A55 SLC Cache Performance',
    price: 1499,
    originalPriceUSD: 29.0,
    mrp: 2999,
    description: '3D NAND flash are applied to deliver high transfer speeds. Remarkable transfer speeds that enable faster bootup and improved overall system performance.',
    category: 'electronics',
    image: 'https://fakestoreapi.com/img/71kWymZ+c+L._AC_SX679_.jpg',
    rating: { rate: 4.8, count: 319 },
    stock: 65,
    isBestValue: true,
    isBudgetFriendly: true,
    savingsPercentage: 50,
    alternativeFor: [9, 10, 12],
    aiTags: ['ssd', 'budget-upgrade', 'super-fast', 'top-rated'],
    features: ['3D NAND technology', 'Ultra slim 7mm casing', '3-year warranty']
  },
  {
    id: 12,
    title: 'WD 4TB Gaming Drive Works with Playstation 4 Portable External',
    price: 6199,
    originalPriceUSD: 114.0,
    mrp: 9999,
    description: 'Expand your PS4 gaming experience, Play anywhere Fast and easy, setup Sleek design with high capacity, 3-year manufacturer\'s limited warranty.',
    category: 'electronics',
    image: 'https://fakestoreapi.com/img/61mtL65D4cL._AC_SX679_.jpg',
    rating: { rate: 4.8, count: 400 },
    stock: 20,
    isBestValue: false,
    isBudgetFriendly: false,
    savingsPercentage: 38,
    alternativeFor: [],
    aiTags: ['gaming', 'console', '4tb', 'storage'],
    features: ['Optimized for PS4/PS5/PC', 'Blue LED accent', 'High performance buffer']
  },
  {
    id: 13,
    title: 'Acer SB220Q bi 21.5 inches Full HD IPS Ultra-Thin Monitor',
    price: 6499,
    originalPriceUSD: 129.99,
    mrp: 9999,
    description: '21.5 inches Full HD widescreen IPS display and Radeon free Sync technology. No-frame design, ultra-thin, 75Hz refresh rate with HDMI port.',
    category: 'electronics',
    image: 'https://fakestoreapi.com/img/81QpkIctqPL._AC_SX679_.jpg',
    rating: { rate: 4.6, count: 250 },
    stock: 15,
    isBestValue: true,
    isBudgetFriendly: false,
    savingsPercentage: 35,
    alternativeFor: [14],
    aiTags: ['monitor', 'frameless', 'ips', '75hz', 'workstation'],
    features: ['ZeroFrame ultra-thin design', 'AMD FreeSync', 'FHD 1080p IPS panel']
  },
  {
    id: 14,
    title: 'Samsung 49-Inch CHG90 144Hz Curved Gaming Monitor',
    price: 49999,
    originalPriceUSD: 999.99,
    mrp: 69999,
    description: '49 INCH SUPER ULTRAWIDE 32:9 CURVED GAMING MONITOR with dual 27 inch screen side by side. Quantum Dot (QLED) technology, HDR support and factory calibration.',
    category: 'electronics',
    image: 'https://fakestoreapi.com/img/81Zt42ioCgL._AC_SX679_.jpg',
    rating: { rate: 4.7, count: 140 },
    stock: 6,
    isBestValue: false,
    isBudgetFriendly: false,
    savingsPercentage: 28,
    alternativeFor: [],
    aiTags: ['ultrawide', 'curved', 'qled', '144hz', 'premium-flagship'],
    features: ['32:9 Super Ultra-Wide', '144Hz high refresh rate', '1ms response time']
  },
  {
    id: 15,
    title: 'BIYLACLESEN Women\'s 3-in-1 Snowboard Jacket Winter Coats',
    price: 3199,
    originalPriceUSD: 56.99,
    mrp: 4999,
    description: 'Note: The Jackets is US standard size, Please choose size as your usual wear. Material: 100% Polyester; Detachable fleece liner warm and breathable.',
    category: 'women\'s clothing',
    image: 'https://fakestoreapi.com/img/51Y5NI-I5jL._AC_UX679_.jpg',
    rating: { rate: 4.3, count: 235 },
    stock: 30,
    isBestValue: false,
    isBudgetFriendly: false,
    savingsPercentage: 36,
    alternativeFor: [],
    aiTags: ['winterwear', 'snowboard', 'waterproof', '3-in-1'],
    features: ['Detachable fleece liner', 'Waterproof zipper pockets', 'Adjustable storm cuffs']
  },
  {
    id: 16,
    title: 'Lock and Love Women\'s Removable Hooded Faux Leather Moto Biker Jacket',
    price: 1799,
    originalPriceUSD: 29.95,
    mrp: 3499,
    description: '100% POLYURETHANE (shell) 100% POLYESTER (lining). Faux leather material for style and comfort / 2 pockets of front, 2-For-One Hooded denim style.',
    category: 'women\'s clothing',
    image: 'https://fakestoreapi.com/img/81XH0e8fefL._AC_UY879_.jpg',
    rating: { rate: 4.5, count: 340 },
    stock: 45,
    isBestValue: true,
    isBudgetFriendly: false,
    savingsPercentage: 48,
    alternativeFor: [15],
    aiTags: ['moto-jacket', 'leather-look', 'hooded', 'trendy', 'budget-alternative'],
    features: ['Removable sweatshirt hood', 'Detailed stitching', 'Zipper closure']
  },
  {
    id: 17,
    title: 'Rain Jacket Women Windbreaker Striped Climbing Raincoat',
    price: 1599,
    originalPriceUSD: 39.99,
    mrp: 2999,
    description: 'Lightweight with breathable fabric, packing into small carry pouch. Waterproof function, quick-drying when it rains lightly or snows and breezes.',
    category: 'women\'s clothing',
    image: 'https://fakestoreapi.com/img/71HblAHs5xL._AC_UY879_-2.jpg',
    rating: { rate: 4.1, count: 679 },
    stock: 50,
    isBestValue: true,
    isBudgetFriendly: true,
    savingsPercentage: 47,
    alternativeFor: [15],
    aiTags: ['raincoat', 'windbreaker', 'lightweight', 'packable'],
    features: ['Striped cotton lining', 'Adjustable drawstring waist', 'Quick dry outer']
  },
  {
    id: 18,
    title: 'MBJ Women\'s Solid Short Sleeve Boat Neck V Neck T-Shirt',
    price: 549,
    originalPriceUSD: 9.85,
    mrp: 999,
    description: '95% RAYON 5% SPANDEX, Made in USA or Imported, Do Not Bleach, Lightweight fabric with great stretch for comfort, Ribbed on sleeves and neckline.',
    category: 'women\'s clothing',
    image: 'https://fakestoreapi.com/img/71z3kpMAYUL._AC_UY879_.jpg',
    rating: { rate: 4.7, count: 130 },
    stock: 90,
    isBestValue: true,
    isBudgetFriendly: true,
    savingsPercentage: 45,
    alternativeFor: [15, 16],
    aiTags: ['basics', 'casual', 'everyday-comfort', 'super-saver'],
    features: ['Silky soft rayon spandex', 'Side ruched styling', 'Breathable stretch']
  },
  {
    id: 19,
    title: 'Opna Women\'s Short Sleeve Moisture Wicking Athletic Shirt',
    price: 499,
    originalPriceUSD: 7.95,
    mrp: 999,
    description: '100% Polyester, Machine wash, 100% cationic polyester interlock, Lightweight, roomy and highly breathable with moisture wicking fabric.',
    category: 'women\'s clothing',
    image: 'https://fakestoreapi.com/img/51eg55uWmdL._AC_UX679_.jpg',
    rating: { rate: 4.5, count: 146 },
    stock: 75,
    isBestValue: true,
    isBudgetFriendly: true,
    savingsPercentage: 50,
    alternativeFor: [18],
    aiTags: ['activewear', 'gym', 'moisture-wicking', 'value-pick'],
    features: ['Dry-fit tech', 'V-neck contour', 'Anti-odor finish']
  },
  {
    id: 20,
    title: 'DANVOUY Women\'s Casual T-Shirt Cotton Striped Casual Top',
    price: 699,
    originalPriceUSD: 12.99,
    mrp: 1399,
    description: '95% Cotton, 5% Spandex, Features: Casual, Short Sleeve, Letter Print, V-Neck, Fashion Tees. The Fabric is soft and has some stretch.',
    category: 'women\'s clothing',
    image: 'https://fakestoreapi.com/img/61pHAEJ4NML._AC_UX679_.jpg',
    rating: { rate: 4.2, count: 145 },
    stock: 60,
    isBestValue: true,
    isBudgetFriendly: true,
    savingsPercentage: 50,
    alternativeFor: [],
    aiTags: ['summer', 'printed', 'cotton-blend', 'trendy'],
    features: ['Soft hand feel', 'Vibrant striped print', 'Pre-washed against shrinkage']
  },
  {
    id: 21,
    title: 'boAt Airdopes 141 Bluetooth Truly Wireless in Ear Earbuds (42H Playtime)',
    brand: 'boAt',
    price: 1299,
    originalPriceUSD: 16.25,
    mrp: 4490,
    description: 'boAt Airdopes 141 comes with 42H playtime, Beast Mode for ultra low latency gaming, ENx Tech for crystal clear calls, ASAP charge (5 mins = 75 mins playtime), and IPX4 water resistance.',
    category: 'electronics',
    image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=600&auto=format&fit=crop',
    rating: { rate: 4.6, count: 1840 },
    stock: 120,
    isBestValue: true,
    isBudgetFriendly: true,
    savingsPercentage: 71,
    alternativeFor: [22],
    aiTags: ['boat', 'earbuds', 'wireless', 'bluetooth', 'audio', 'bass', 'gaming', 'best-value'],
    features: ['42H Total Playtime', 'ENx Environmental Noise Cancellation', 'ASAP Fast Charging', 'IPX4 Sweat Resistant']
  },
  {
    id: 22,
    title: 'Sony WH-1000XM5 Wireless Active Noise Cancelling Over-Ear Headphones',
    brand: 'Sony',
    price: 26990,
    originalPriceUSD: 337.5,
    mrp: 34990,
    description: 'Industry-leading noise canceling with two processors and 8 microphones. Magnificent Sound, engineered to perfection with High-Res Audio and 30-hour battery life with quick charge.',
    category: 'electronics',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&auto=format&fit=crop',
    rating: { rate: 4.8, count: 940 },
    stock: 25,
    isBestValue: false,
    isBudgetFriendly: false,
    savingsPercentage: 23,
    alternativeFor: [],
    aiTags: ['sony', 'headphones', 'noise-cancelling', 'anc', 'flagship', 'audiophile', 'premium'],
    features: ['Auto NC Optimizer', 'Ultra-comfortable lightweight design', '30hr Battery Life', 'Multipoint connection']
  },
  {
    id: 23,
    title: 'Noise ColorFit Pulse 2 Max 1.85" Display Bluetooth Calling Smart Watch',
    brand: 'Noise',
    price: 1499,
    originalPriceUSD: 18.75,
    mrp: 5999,
    description: '1.85" biggest TFT LCD with 550 nits brightness. Bluetooth calling with Tru Sync technology, 100 sports modes, 10 days battery life, and complete 24*7 heart rate & SpO2 monitoring.',
    category: 'electronics',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&auto=format&fit=crop',
    rating: { rate: 4.5, count: 2150 },
    stock: 95,
    isBestValue: true,
    isBudgetFriendly: true,
    savingsPercentage: 75,
    alternativeFor: [24],
    aiTags: ['noise', 'smartwatch', 'calling', 'fitness', 'display', 'value-king'],
    features: ['1.85" High Bright Display', 'Single-chip BT Calling', 'Noise Health Suite', '10-Day Battery']
  },
  {
    id: 24,
    title: 'Fastrack Limitless FS1 Pro Smart Watch with 1.96" Super AMOLED Arched Display',
    brand: 'Fastrack',
    price: 1999,
    originalPriceUSD: 24.99,
    mrp: 4995,
    description: 'Fastrack Limitless FS1 Pro with Horizon Curve 1.96" Super AMOLED Arched Display (410x502 resolution), Always-On Display, SingleSync BT Calling, and Advanced AI Health Tracker.',
    category: 'electronics',
    image: 'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=600&auto=format&fit=crop',
    rating: { rate: 4.4, count: 830 },
    stock: 70,
    isBestValue: true,
    isBudgetFriendly: false,
    savingsPercentage: 60,
    alternativeFor: [],
    aiTags: ['fastrack', 'amoled', 'curved', 'smartwatch', 'trendy', 'youth'],
    features: ['Super AMOLED Arched Display', 'Always On Display', '110+ Sports Modes', 'AI Voice Assistant']
  },
  {
    id: 25,
    title: 'OnePlus Nord CE 3 Lite 5G (Pastel Lime, 8GB RAM, 128GB Storage, 108MP Camera)',
    brand: 'OnePlus',
    price: 17499,
    originalPriceUSD: 218.75,
    mrp: 19999,
    description: '108 MP 3x Lossless Zoom Primary Camera. 67W SUPERVOOC fast charging + 5,000 mAh battery. 6.72" FHD+ 120Hz Adaptive Display. Powered by Qualcomm Snapdragon 695 5G.',
    category: 'electronics',
    image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600&auto=format&fit=crop',
    rating: { rate: 4.5, count: 1250 },
    stock: 35,
    isBestValue: true,
    isBudgetFriendly: false,
    savingsPercentage: 13,
    alternativeFor: [],
    aiTags: ['oneplus', 'smartphone', 'mobile', '5g', 'snapdragon', '108mp', 'fast-charge'],
    features: ['108MP 3x Zoom Camera', '67W SUPERVOOC Endurance Edition', '120 Hz Large Display', 'Dual Stereo Speakers']
  },
  {
    id: 26,
    title: 'Nike Men\'s Revolution 6 Next Nature Breathable Running Shoes',
    brand: 'Nike',
    price: 3195,
    originalPriceUSD: 39.95,
    mrp: 3995,
    description: 'Plush mesh is placed along the collar for a comfortable feel. Additional skins throughout add durability. A foam midsole delivers a softer ride than the Revolution 5.',
    category: 'men\'s clothing',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&auto=format&fit=crop',
    rating: { rate: 4.6, count: 620 },
    stock: 40,
    isBestValue: false,
    isBudgetFriendly: false,
    savingsPercentage: 20,
    alternativeFor: [],
    aiTags: ['nike', 'shoes', 'running', 'footwear', 'sports', 'sneakers'],
    features: ['100% Recycled polyester laces', 'Soft foam midsole', 'Traction rubber outsole']
  },
  {
    id: 27,
    title: 'Puma Men\'s Smashic Casual Lightweight Court Sneakers',
    brand: 'Puma',
    price: 1699,
    originalPriceUSD: 21.25,
    mrp: 3999,
    description: 'Classic tennis silhouette updated with modern comfort. Synthetic leather upper with soft cushioned footbed and durable rubber outsole for all-day comfort and street style.',
    category: 'men\'s clothing',
    image: 'https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=600&auto=format&fit=crop',
    rating: { rate: 4.5, count: 780 },
    stock: 65,
    isBestValue: true,
    isBudgetFriendly: false,
    savingsPercentage: 58,
    alternativeFor: [26],
    aiTags: ['puma', 'sneakers', 'white-shoes', 'casual', 'budget-alternative', 'streetwear'],
    features: ['SoftFoam+ comfort sockliner', 'Low boot silhouette', 'Rubber cupsole']
  },
  {
    id: 28,
    title: 'Levi\'s Men\'s 511 Slim Fit Mid Rise Stretch Denim Jeans',
    brand: 'Levi\'s',
    price: 2199,
    originalPriceUSD: 27.5,
    mrp: 3999,
    description: 'A modern slim with room to move. Added stretch for all-day comfort. Lean look with added comfort, designed to fit like it’s been tailored just for you.',
    category: 'men\'s clothing',
    image: 'https://images.unsplash.com/photo-1542272604-780c96856592?w=600&auto=format&fit=crop',
    rating: { rate: 4.7, count: 890 },
    stock: 50,
    isBestValue: true,
    isBudgetFriendly: false,
    savingsPercentage: 45,
    alternativeFor: [],
    aiTags: ['levis', 'jeans', 'denim', 'slim-fit', 'casual', 'classic'],
    features: ['Levi’s Flex advanced stretch', 'Zip fly with button closure', '5-pocket styling']
  },
  {
    id: 29,
    title: 'Allen Solly Men\'s Regular Fit Solid Cotton Polo T-Shirt',
    brand: 'Allen Solly',
    price: 799,
    originalPriceUSD: 9.99,
    mrp: 1499,
    description: 'Made from premium combed cotton with pique knit. Features a classic ribbed collar, two-button placket, and signature Allen Solly stag embroidery on chest.',
    category: 'men\'s clothing',
    image: 'https://images.unsplash.com/photo-1581655353564-df123a1eb820?w=600&auto=format&fit=crop',
    rating: { rate: 4.3, count: 540 },
    stock: 85,
    isBestValue: true,
    isBudgetFriendly: true,
    savingsPercentage: 47,
    alternativeFor: [2, 4],
    aiTags: ['allen-solly', 'polo', 'tshirt', 'cotton', 'office-casual', 'budget-pick'],
    features: ['100% Pique Cotton', 'Colorfast bio-wash finish', 'Ribbed cuffs']
  },
  {
    id: 30,
    title: 'Zara Textured Floral Print Summer Midi Dress with Side Slit',
    brand: 'Zara',
    price: 3590,
    originalPriceUSD: 44.88,
    mrp: 4990,
    description: 'V-neck dress featuring short sleeves with elastic trim. Front slit at the hem. Invisible back zip fastening. Lightweight woven fabric ideal for warm weather.',
    category: 'women\'s clothing',
    image: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=600&auto=format&fit=crop',
    rating: { rate: 4.6, count: 410 },
    stock: 28,
    isBestValue: false,
    isBudgetFriendly: false,
    savingsPercentage: 28,
    alternativeFor: [],
    aiTags: ['zara', 'dress', 'floral', 'summer', 'midi', 'elegant', 'fashion'],
    features: ['Flowy viscose fabric', 'Feminine side slit', 'Concealed zipper']
  },
  {
    id: 31,
    title: 'H&M Ribbed Jersey Slim-Fit Summer Midi Dress',
    brand: 'H&M',
    price: 1299,
    originalPriceUSD: 16.25,
    mrp: 2299,
    description: 'Fitted, calf-length dress in soft, ribbed cotton jersey. Square neckline, wide shoulder straps, and a straight hem with a slit at one side.',
    category: 'women\'s clothing',
    image: 'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=600&auto=format&fit=crop',
    rating: { rate: 4.5, count: 670 },
    stock: 75,
    isBestValue: true,
    isBudgetFriendly: true,
    savingsPercentage: 43,
    alternativeFor: [30],
    aiTags: ['hm', 'dress', 'ribbed', 'bodycon', 'budget-alternative', 'casual-chic'],
    features: ['Organic cotton blend jersey', 'Flattering square neckline', 'High elasticity']
  },
  {
    id: 32,
    title: 'Titan Karishma Analog Black Dial Quartz Watch for Men (Stainless Steel)',
    brand: 'Titan',
    price: 1895,
    originalPriceUSD: 23.68,
    mrp: 2495,
    description: 'Titan Karishma watch featuring a sleek sunray black dial with golden hands and indices, polished stainless steel case and metal strap, and 3 ATM water resistance.',
    category: 'jewelery',
    image: 'https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=600&auto=format&fit=crop',
    rating: { rate: 4.7, count: 1120 },
    stock: 60,
    isBestValue: true,
    isBudgetFriendly: false,
    savingsPercentage: 24,
    alternativeFor: [5, 6],
    aiTags: ['titan', 'watch', 'analog', 'formal', 'mens-watch', 'reliable', 'classic'],
    features: ['Precision quartz movement', 'Mineral glass crystal', '24-month manufacturer warranty']
  },
  {
    id: 33,
    title: 'GIVA 925 Sterling Silver Classic Solitaire Zircon Pendant with Box Chain',
    brand: 'GIVA',
    price: 1399,
    originalPriceUSD: 17.5,
    mrp: 2999,
    description: 'Handcrafted in genuine 925 sterling silver with rhodium e-coat to prevent tarnish. Adorned with AAA+ quality brilliant cubic zirconia solitaire stone.',
    category: 'jewelery',
    image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=600&auto=format&fit=crop',
    rating: { rate: 4.8, count: 950 },
    stock: 80,
    isBestValue: true,
    isBudgetFriendly: true,
    savingsPercentage: 53,
    alternativeFor: [5, 6],
    aiTags: ['giva', 'silver', 'necklace', 'pendant', 'gift', 'hallmarked', 'solitaire', 'best-value'],
    features: ['925 Silver Hallmark', 'AAA+ Grade Cubic Zirconia', 'Includes GIVA Authenticity Certificate']
  }
];

// Mock User Cart
export const mockCarts = {
  '65b1c9a123456789012345u1': {
    userId: '65b1c9a123456789012345u1',
    items: [
      {
        productId: 2,
        title: 'Mens Casual Premium Slim Fit T-Shirts',
        price: 699,
        mrp: 1299,
        image: 'https://fakestoreapi.com/img/71-3HjGNDUL._AC_SY879._SX._UX._SY._UT_.jpg',
        category: 'men\'s clothing',
        quantity: 2,
        potentialSavings: 1200
      },
      {
        productId: 11,
        title: 'Silicon Power 256GB SSD 3D NAND A55 SLC Cache Performance',
        price: 1499,
        mrp: 2999,
        image: 'https://fakestoreapi.com/img/71kWymZ+c+L._AC_SX679_.jpg',
        category: 'electronics',
        quantity: 1,
        potentialSavings: 1500
      }
    ],
    subtotal: 2897,
    tax: 145,
    totalAmount: 3042,
    totalSavings: 2700
  }
};

// Mock User Wishlist
export const mockWishlists = {
  '65b1c9a123456789012345u1': {
    userId: '65b1c9a123456789012345u1',
    items: [
      {
        productId: 7,
        title: 'White Gold Plated Princess Cubic Zirconia Ring',
        price: 799,
        image: 'https://fakestoreapi.com/img/71YAIFU48IL._AC_UL640_QL65_ML3_.jpg',
        category: 'jewelery',
        rating: { rate: 4.5, count: 420 },
        addedAt: new Date('2026-11-10')
      },
      {
        productId: 13,
        title: 'Acer SB220Q bi 21.5 inches Full HD IPS Ultra-Thin Monitor',
        price: 6499,
        image: 'https://fakestoreapi.com/img/81QpkIctqPL._AC_SX679_.jpg',
        category: 'electronics',
        rating: { rate: 4.6, count: 250 },
        addedAt: new Date('2026-11-12')
      }
    ]
  }
};

// Mock Orders
export const mockOrders = [
  {
    _id: '65b200000000000000000001',
    orderId: 'BB-2026-8942',
    userId: '65b1c9a123456789012345u1',
    userName: 'Ananya Sharma',
    userEmail: 'user@budgetbuddy.com',
    items: [
      {
        productId: 9,
        title: 'WD 2TB Elements Portable External Hard Drive',
        price: 3299,
        quantity: 1,
        image: 'https://fakestoreapi.com/img/61IBBVJvSDL._AC_SY879_.jpg',
        category: 'electronics'
      },
      {
        productId: 4,
        title: 'Mens Casual Slim Fit Button Down Shirt',
        price: 899,
        quantity: 2,
        image: 'https://fakestoreapi.com/img/71YXzeOuslL._AC_UY879_.jpg',
        category: 'men\'s clothing'
      }
    ],
    shippingAddress: {
      fullName: 'Ananya Sharma',
      street: 'Flat 304, Green Glen Layout, Bellandur',
      city: 'Bengaluru',
      state: 'Karnataka',
      postalCode: '560103',
      phone: '+91 98765 43210',
      email: 'user@budgetbuddy.com'
    },
    paymentDetails: {
      method: 'upi',
      transactionId: 'UPI-BB-77291034',
      status: 'success',
      paidAt: new Date('2026-11-04')
    },
    subtotal: 5097,
    tax: 255,
    savingsAmount: 2200,
    totalAmount: 5352,
    status: 'Delivered',
    trackingSteps: [
      { status: 'Placed', description: 'Order verified by merchant', completed: true, timestamp: new Date('2026-11-04T10:00:00Z') },
      { status: 'Processing', description: 'Packed at Bengaluru central warehouse', completed: true, timestamp: new Date('2026-11-04T15:30:00Z') },
      { status: 'Shipped', description: 'Dispatched with BlueDart Express', completed: true, timestamp: new Date('2026-11-05T08:00:00Z') },
      { status: 'Delivered', description: 'Delivered to resident at Bellandur', completed: true, timestamp: new Date('2026-11-06T14:20:00Z') }
    ],
    orderDate: new Date('2026-11-04')
  },
  {
    _id: '65b200000000000000000002',
    orderId: 'BB-2026-9120',
    userId: '65b1c9a123456789012345u1',
    userName: 'Ananya Sharma',
    userEmail: 'user@budgetbuddy.com',
    items: [
      {
        productId: 16,
        title: 'Lock and Love Women\'s Faux Leather Moto Biker Jacket',
        price: 1799,
        quantity: 1,
        image: 'https://fakestoreapi.com/img/81XH0e8fefL._AC_UY879_.jpg',
        category: 'women\'s clothing'
      },
      {
        productId: 18,
        title: 'MBJ Women\'s Solid Short Sleeve Boat Neck T-Shirt',
        price: 549,
        quantity: 2,
        image: 'https://fakestoreapi.com/img/71z3kpMAYUL._AC_UY879_.jpg',
        category: 'women\'s clothing'
      }
    ],
    shippingAddress: {
      fullName: 'Ananya Sharma',
      street: 'Flat 304, Green Glen Layout, Bellandur',
      city: 'Bengaluru',
      state: 'Karnataka',
      postalCode: '560103',
      phone: '+91 98765 43210',
      email: 'user@budgetbuddy.com'
    },
    paymentDetails: {
      method: 'card',
      transactionId: 'TXN-CARD-992144',
      status: 'success',
      paidAt: new Date('2026-11-12')
    },
    subtotal: 2897,
    tax: 145,
    savingsAmount: 2500,
    totalAmount: 3042,
    status: 'Shipped',
    trackingSteps: [
      { status: 'Placed', description: 'Order confirmed', completed: true, timestamp: new Date('2026-11-12T11:20:00Z') },
      { status: 'Processing', description: 'Quality inspection complete', completed: true, timestamp: new Date('2026-11-12T16:00:00Z') },
      { status: 'Shipped', description: 'In transit to local hub', completed: true, timestamp: new Date('2026-11-13T09:15:00Z') },
      { status: 'Delivered', description: 'Expected delivery by tomorrow', completed: false, timestamp: null }
    ],
    orderDate: new Date('2026-11-12')
  },
  {
    _id: '65b200000000000000000003',
    orderId: 'BB-2026-7744',
    userId: '65b1c9a123456789012345u1',
    userName: 'Ananya Sharma',
    userEmail: 'user@budgetbuddy.com',
    items: [
      {
        productId: 8,
        title: 'Pierced Owl Rose Gold Plated Stainless Steel Tunnel',
        price: 499,
        quantity: 1,
        image: 'https://fakestoreapi.com/img/51UDEzMJVpL._AC_UL640_QL65_ML3_.jpg',
        category: 'jewelery'
      }
    ],
    shippingAddress: {
      fullName: 'Ananya Sharma',
      street: 'Flat 304, Green Glen Layout, Bellandur',
      city: 'Bengaluru',
      state: 'Karnataka',
      postalCode: '560103',
      phone: '+91 98765 43210',
      email: 'user@budgetbuddy.com'
    },
    paymentDetails: {
      method: 'upi',
      transactionId: 'UPI-BB-11883344',
      status: 'success',
      paidAt: new Date('2026-10-20')
    },
    subtotal: 499,
    tax: 25,
    savingsAmount: 500,
    totalAmount: 524,
    status: 'Delivered',
    trackingSteps: [
      { status: 'Placed', description: 'Order completed', completed: true, timestamp: new Date('2026-10-20T14:00:00Z') },
      { status: 'Processing', description: 'Dispatched', completed: true, timestamp: new Date('2026-10-20T17:00:00Z') },
      { status: 'Shipped', description: 'Delivered via courier', completed: true, timestamp: new Date('2026-10-22T11:00:00Z') },
      { status: 'Delivered', description: 'Handed to recipient', completed: true, timestamp: new Date('2026-10-23T10:00:00Z') }
    ],
    orderDate: new Date('2026-10-20')
  }
];

// Mock Budget Data
export const mockBudgets = {
  '65b1c9a123456789012345u1_2026-11': {
    userId: '65b1c9a123456789012345u1',
    month: '2026-11',
    budgetAmount: 15000,
    currentSpent: 8394, // 5352 + 3042
    savingsGenerated: 4700,
    categorySpending: [
      { category: 'electronics', amount: 3464, percentage: 41.3, itemCount: 1 },
      { category: 'women\'s clothing', amount: 3042, percentage: 36.2, itemCount: 3 },
      { category: 'men\'s clothing', amount: 1888, percentage: 22.5, itemCount: 2 }
    ],
    alerts: [
      {
        type: 'INFO',
        message: 'Monthly budget initialized at ₹15,000 for November 2026.',
        threshold: 0,
        date: new Date('2026-11-01'),
        read: true
      },
      {
        type: 'SAVINGS_TIP',
        message: 'Great job! You achieved ₹4,700 in smart savings by selecting recommended value alternatives.',
        threshold: 30,
        date: new Date('2026-11-06'),
        read: true
      },
      {
        type: 'WARNING_70',
        message: 'Notice: You have reached 55.9% of your monthly shopping budget. ₹6,606 remaining.',
        threshold: 70,
        date: new Date('2026-11-12'),
        read: false
      }
    ]
  }
};
