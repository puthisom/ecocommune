import { Brand, Product, Reward, RewardRedemption, DeliveryAddress, UserProfile, Order } from '../types';
import steelBottleImage from '../assets/images/pexels-water-bottle.jpg';
import bambooToothbrushImage from '../assets/images/pexels-bamboo-toothbrush-trio.jpg';
import herbalSoapImage from '../assets/images/pexels-herbal-soap.jpg';
import riceSackJournalImage from '../assets/images/pexels-recycled-journal.jpg';
import cottonToteImage from '../assets/images/pexels-organic-cotton-tote.jpg';
import bentoContainerImage from '../assets/images/pexels-steel-lunch-box.jpg';
import shampooBarImage from '../assets/images/pexels-shampoo-bar.jpg';
import laundryRefillImage from '../assets/images/pexels-laundry-detergent.jpg';

export const INITIAL_BRANDS: Brand[] = [
  {
    id: 'brand-fairweave',
    name: 'Fairweave',
    logo: '🧵',
    logoImage: '/assets/fairweave-logo.png',
    image: '',
    category: 'Sustainable Lifestyle Stores',
    shortDescription: 'Handmade goods and gifts crafted with care in Phnom Penh.',
    fullDescription: 'Fairweave celebrates handmade craftsmanship and community with goods created with care.',
    address: 'Street 240, Daun Penh, Phnom Penh 12000',
    district: 'Daun Penh',
    phone: '+855 89 296 168',
    openingHours: 'Check Google Maps',
    coordinates: {
      lat: 11.5604467,
      lng: 104.9290777,
      x: 68,
      y: 34
    },
    featured: true,
    status: 'active'
  },
  {
    id: 'brand-dorsu-cambodia',
    name: 'Dorsu Cambodia',
    logo: '👕',
    logoImage: '/assets/dorsu-logo.png',
    image: '',
    category: 'Sustainable Lifestyle Stores',
    shortDescription: 'Locally owned Cambodian clothing made with care for people and the environment.',
    fullDescription: 'Dorsu Cambodia creates locally made clothing with a focus on thoughtful production and reducing environmental impact.',
    address: '33 Street 240, Daun Penh, Phnom Penh 12000',
    district: 'Daun Penh',
    phone: '+855 15 964 115',
    openingHours: 'Check Google Maps',
    coordinates: {
      lat: 11.5604248,
      lng: 104.929002,
      x: 67,
      y: 33
    },
    featured: true,
    status: 'active'
  },
  {
    id: 'brand-green-store-240',
    name: 'The Green Store 240',
    logo: '🌿',
    logoImage: '/assets/green-store-240-logo.png',
    image: '',
    category: 'Sustainable Lifestyle Stores',
    shortDescription: 'Sustainable shopping on Street 240 in Phnom Penh.',
    fullDescription: 'The Green Store 240 is a local shop located on Street 240 in Phnom Penh.',
    address: '49 Street 240, Daun Penh, Phnom Penh',
    district: 'Daun Penh',
    phone: 'Not listed',
    openingHours: 'Check Google Maps',
    coordinates: {
      lat: 11.5601137,
      lng: 104.9283806,
      x: 65,
      y: 31
    },
    featured: true,
    status: 'active'
  },
  {
    id: 'brand-smateria',
    name: 'Smateria',
    logo: '👜',
    logoImage: '/assets/smateria-logo.png',
    image: '',
    category: 'Sustainable Lifestyle Stores',
    shortDescription: 'Locally designed bags and accessories in Phnom Penh.',
    fullDescription: 'Smateria is a Phnom Penh bag and accessories shop located on Street 57.',
    address: 'No. 8Eo, Street 57, Boeung Keng Kang 1, Phnom Penh 12301',
    district: 'Boeung Keng Kang 1',
    phone: '+855 12 371 763',
    openingHours: 'Check Google Maps',
    coordinates: {
      lat: 11.5551292,
      lng: 104.9248301,
      x: 49,
      y: 45
    },
    featured: true,
    status: 'active'
  },
  {
    id: 'brand-zero-waste-center-phnom-penh',
    name: 'Zero Waste Center- Phnom Penh',
    logo: '♻️',
    image: '',
    category: 'Zero Waste Centers',
    shortDescription: 'Zero-waste and waste-management location in Phnom Penh.',
    fullDescription: 'A waste-management and zero-waste location in Phnom Penh. Use the map pin to navigate to the listing location.',
    address: 'Chamrouen Community, Sangkat Chbar Ampov II',
    district: 'Chbar Ampov',
    phone: 'Not listed',
    openingHours: 'Check Google Maps',
    coordinates: {
      lat: 11.5351884,
      lng: 104.945062,
      x: 82,
      y: 82
    },
    featured: true,
    status: 'active'
  },
  {
    id: 'brand-pteah-remade',
    name: 'REMADE',
    logo: '♻️',
    logoImage: '/assets/remade-profile.jpg',
    image: '',
    category: 'Recycled Product Businesses',
    shortDescription: 'Locally made remade and upcycled goods in Phnom Penh.',
    fullDescription: 'REMADE is a Phnom Penh-based local business creating remade and upcycled goods.',
    address: 'Pteah ReMade, BKK, 131C St 113, Phnom Penh 12304',
    district: 'Boeung Keng Kang',
    phone: 'Not listed',
    openingHours: 'Check Google Maps',
    coordinates: {
      lat: 11.5748348,
      lng: 104.9034752,
      x: 30,
      y: 25
    },
    featured: true,
    status: 'active'
  },
  {
    id: 'brand-dai-khmer',
    name: 'DAI KHMER',
    logo: '🌿',
    logoImage: '/assets/dai-khmer-logo.jpg',
    image: '',
    category: 'Sustainable Lifestyle Stores',
    shortDescription: 'Khmer handmade goods from a local Phnom Penh business.',
    fullDescription: 'DAI KHMER is a local Phnom Penh business offering Khmer handmade products.',
    address: 'St 446, Phnom Penh 12310',
    district: 'Boeung Trabek',
    phone: 'Not listed',
    openingHours: 'Check Google Maps',
    coordinates: {
      lat: 11.5406045,
      lng: 104.9184796,
      x: 42,
      y: 76
    },
    featured: true,
    status: 'active'
  },
  {
    id: 'brand-be-eco',
    name: 'BE ECO',
    logo: '🌿',
    logoImage: '/assets/be-eco-logo.png',
    image: '',
    category: 'Sustainable Lifestyle Stores',
    shortDescription: 'Cambodian sustainable shopping and local eco-friendly goods.',
    fullDescription: 'BE ECO is a Cambodian sustainable shopping destination at House 52A, St 464.',
    address: 'House 52A, St 464, Phnom Penh 120110',
    district: 'Tuol Tumpung II',
    phone: 'Not listed',
    openingHours: 'Check Google Maps',
    coordinates: {
      lat: 11.5376455,
      lng: 104.9116466,
      x: 31,
      y: 84
    },
    featured: true,
    status: 'active'
  },
  {
    id: 'brand-goel-community',
    name: 'GOEL COMMUNITY',
    logo: '🌿',
    logoImage: '/assets/goel-community-logo.png',
    image: '',
    category: 'Sustainable Lifestyle Stores',
    shortDescription: 'A local Cambodian sustainable living community.',
    fullDescription: 'GOEL COMMUNITY is a local Phnom Penh community focused on sustainable living.',
    address: '206B St. 12BT, Phnom Penh 12000',
    district: 'Boeung Tumpun I',
    phone: 'Not listed',
    openingHours: 'Check Google Maps',
    coordinates: {
      lat: 11.5340122,
      lng: 104.9096348,
      x: 30,
      y: 90
    },
    featured: true,
    status: 'active'
  }
];

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'prod-1',
    name: 'Insulated Stainless Steel Water Bottle',
    brandId: 'brand-3',
    brandName: 'Reuse Market Phnom Penh',
    price: 8.00,
    category: 'Reusable Products',
    image: steelBottleImage,
    description: 'Double-walled vacuum insulated 750ml water bottle crafted from 18/8 food-grade stainless steel with a natural bamboo cap seal. Keeps drinks cold for 24 hours in the Cambodian tropical heat.',
    sustainabilityNote: 'Verified 100% plastic-free body. Eliminates an estimated 160 single-use plastic bottles per user each month.',
    inStock: true,
    featured: true,
    rating: 4.9,
    reviewsCount: 38
  },
  {
    id: 'prod-2',
    name: 'Biodegradable Bamboo Toothbrush Trio',
    brandId: 'brand-2',
    brandName: 'Eco Living Cambodia',
    price: 2.00,
    category: 'Plastic-Free Alternatives',
    image: bambooToothbrushImage,
    description: 'Set of three ergonomically shaped toothbrushes made from sustainably harvested natural bamboo with charcoal-infused BPA-free soft bristles for gentle gum care.',
    sustainabilityNote: 'The bamboo handle is 100% compostable and home degradable within 6 months. Packaged in unbleached recycled kraft paper.',
    inStock: true,
    featured: true,
    rating: 4.8,
    reviewsCount: 52
  },
  {
    id: 'prod-3',
    name: 'Refillable Herbal Hand & Body Soap (500ml)',
    brandId: 'brand-1',
    brandName: 'Green Corner Refill Store',
    price: 5.00,
    category: 'Refill Products',
    image: herbalSoapImage,
    description: 'Botanical castile liquid soap infused with lemongrass, kaffir lime, and cold-pressed coconut oil. Gentle on skin and naturally biodegradable in greywater systems.',
    sustainabilityNote: 'Sold in deposit glass pump bottles or direct refill for customer jars. 0% synthetic sulfate, palm oil, or microplastics.',
    inStock: true,
    featured: true,
    rating: 4.9,
    reviewsCount: 29
  },
  {
    id: 'prod-4',
    name: 'Upcycled Rice Sack Notebook & Journal',
    brandId: 'brand-4',
    brandName: 'Green Basket Shop',
    price: 4.50,
    category: 'Recycled Products',
    image: riceSackJournalImage,
    description: 'A5 spiral journal featuring a waterproof cover upcycled from washed Cambodian rice bags with 120 pages of unbleached 100% post-consumer recycled paper.',
    sustainabilityNote: 'Saves 0.2kg of discarded polypropylene sack waste per journal and supports local fair-wage artisans in Phnom Penh.',
    inStock: true,
    featured: true,
    rating: 4.7,
    reviewsCount: 24
  },
  {
    id: 'prod-5',
    name: 'Organic Cotton Canvas Shopping Tote',
    brandId: 'brand-3',
    brandName: 'Reuse Market Phnom Penh',
    price: 3.50,
    category: 'Reusable Products',
    image: cottonToteImage,
    description: 'Heavyweight 12oz unbleached organic cotton tote bag with reinforced cross-stitched handles. Spacious enough for weekly market produce and groceries.',
    sustainabilityNote: 'GOTS certified organic cotton. Machine washable and designed for over 500+ shopping trips.',
    inStock: true,
    featured: false,
    rating: 4.8,
    reviewsCount: 41
  },
  {
    id: 'prod-6',
    name: 'Stainless Steel Double-Deck Food Container',
    brandId: 'brand-3',
    brandName: 'Reuse Market Phnom Penh',
    price: 6.00,
    category: 'Reusable Products',
    image: bentoContainerImage,
    description: 'Two-tier leak-resistant bento lunch box with locking clips. Ideal for bringing street food or office lunches without Styrofoam or single-use plastic boxes.',
    sustainabilityNote: '100% reusable stainless steel, zero PFAS, zero hormone-disrupting chemicals. Easy to clean.',
    inStock: true,
    featured: true,
    rating: 4.9,
    reviewsCount: 19
  },
  {
    id: 'prod-7',
    name: 'Organic Solid Coconut Shampoo Bar',
    brandId: 'brand-2',
    brandName: 'Eco Living Cambodia',
    price: 6.50,
    category: 'Plastic-Free Alternatives',
    image: shampooBarImage,
    description: 'Concentrated waterless shampoo bar equivalent to two bottles of conventional liquid shampoo. Made with virgin coconut oil and aloe vera.',
    sustainabilityNote: 'Zero plastic bottle waste, zero chemical preservatives, travel friendly, zero runoff toxicity.',
    inStock: true,
    featured: false,
    rating: 4.6,
    reviewsCount: 15
  },
  {
    id: 'prod-8',
    name: 'Bulk Castile Laundry Detergent (1000ml Refill)',
    brandId: 'brand-1',
    brandName: 'Green Corner Refill Store',
    price: 4.00,
    category: 'Refill Products',
    image: laundryRefillImage,
    description: 'Plant-based laundry concentrate with natural eucalyptus oil. Effectively lifts stains while being safe for septic tanks and waterways.',
    sustainabilityNote: 'Sold by weight to eliminate plastic jug packaging. Refillable in your own jug or ecocommune returnable jug.',
    inStock: true,
    featured: false,
    rating: 4.8,
    reviewsCount: 31
  }
];

export const INITIAL_REWARDS: Reward[] = [
  {
    id: 'reward-1',
    name: '$2 Partner Shop Voucher',
    requiredPoints: 200,
    description: 'Get $2.00 off your next in-store or online purchase at any participating ecocommune partner business in Phnom Penh.',
    image: '🎟️',
    partnerName: 'All Partner Stores',
    terms: 'Valid on orders of $10 or more. Valid for 60 days from redemption.',
    available: true
  },
  {
    id: 'reward-2',
    name: 'Reusable Organic Cotton Shopping Bag',
    requiredPoints: 300,
    description: 'Claim a complimentary ecocommune signature organic cotton market tote, ready for pickup or free inclusion with your next order.',
    image: '🛍️',
    partnerName: 'Reuse Market Phnom Penh',
    terms: 'One redemption per month. Subject to stock availability.',
    available: true
  },
  {
    id: 'reward-3',
    name: 'Bamboo Travel Cutlery Set & Pouch',
    requiredPoints: 400,
    description: 'Compact travel pouch featuring bamboo fork, spoon, knife, straw, and cleaning brush for plastic-free dining on the go.',
    image: '🥢',
    partnerName: 'Eco Living Cambodia',
    terms: 'Redeemable at Eco Living Cambodia store or added to your online order.',
    available: true
  },
  {
    id: 'reward-4',
    name: '$5 Partner Zero-Waste Discount',
    requiredPoints: 500,
    description: 'Generous $5.00 discount on your bulk refills or sustainable essentials purchase across our network.',
    image: '🏷️',
    partnerName: 'Green Corner Refill Store',
    terms: 'Applicable on refills over $15. Non-transferable.',
    available: true
  }
];

export const INITIAL_USER: UserProfile = {
  name: 'Sophea Chan',
  email: 'sophea.chan@ecocommune.kh',
  phone: '+855 12 789 456',
  avatar: '👩',
  pointsBalance: 250,
  totalPointsEarned: 290,
  totalPointsRedeemed: 40,
  favoriteProductIds: ['prod-1', 'prod-3'],
  favoriteBrandIds: ['brand-1'],
  notificationsEnabled: true
};

export const INITIAL_ADDRESSES: DeliveryAddress[] = [
  {
    id: 'addr-1',
    label: 'Home',
    recipientName: 'Sophea Chan',
    phone: '+855 12 789 456',
    streetAddress: 'Apartment 4B, Street 310',
    district: 'Boeung Keng Kang 1 (BKK1)',
    city: 'Phnom Penh',
    isDefault: true
  },
  {
    id: 'addr-2',
    label: 'University Campus',
    recipientName: 'Sophea Chan (RUPP)',
    phone: '+855 12 789 456',
    streetAddress: 'Russian Federation Blvd, Building D',
    district: 'Tuol Kouk',
    city: 'Phnom Penh',
    isDefault: false
  }
];

export const INITIAL_ORDERS: Order[] = [
  {
    id: 'ORD-2026-084',
    customerName: 'Sophea Chan',
    customerEmail: INITIAL_USER.email.toLowerCase(),
    customerPhone: '+855 12 789 456',
    deliveryAddress: 'Apartment 4B, Street 310, BKK1, Phnom Penh',
    items: [
      {
        productId: 'prod-1',
        productName: 'Insulated Stainless Steel Water Bottle',
        brandName: 'Reuse Market Phnom Penh',
        price: 8.00,
        quantity: 1,
        image: '/src/assets/images/product_steel_bottle_1794475240391.jpg'
      },
      {
        productId: 'prod-2',
        productName: 'Biodegradable Bamboo Toothbrush Trio',
        brandName: 'Eco Living Cambodia',
        price: 2.00,
        quantity: 2,
        image: '/src/assets/images/product_bamboo_goods_1794475239108.jpg'
      }
    ],
    subtotal: 12.00,
    deliveryFee: 1.50,
    total: 13.50,
    date: '2026-11-08',
    status: 'Completed',
    pointsAwarded: true,
    sellerId: 'brand-3',
    sellerName: 'Reuse Market Phnom Penh'
  },
  {
    id: 'ORD-2026-092',
    customerName: 'Sophea Chan',
    customerEmail: INITIAL_USER.email.toLowerCase(),
    customerPhone: '+855 12 789 456',
    deliveryAddress: 'Apartment 4B, Street 310, BKK1, Phnom Penh',
    items: [
      {
        productId: 'prod-3',
        productName: 'Refillable Herbal Hand & Body Soap (500ml)',
        brandName: 'Green Corner Refill Store',
        price: 5.00,
        quantity: 2,
        image: '/src/assets/images/shop_refill_corner_1794475239956.jpg'
      }
    ],
    subtotal: 10.00,
    deliveryFee: 1.50,
    total: 11.50,
    date: '2026-11-11',
    status: 'Processing',
    pointsAwarded: false,
    sellerId: 'brand-1',
    sellerName: 'Green Corner Refill Store'
  }
];

export const INITIAL_REDEMPTIONS: RewardRedemption[] = [
  {
    id: 'red-101',
    rewardId: 'reward-1',
    rewardName: '$2 Partner Shop Voucher',
    pointsDeducted: 40,
    code: 'ECO-2USD-BKK1',
    date: '2026-10-25',
    partnerName: 'Green Corner Refill Store',
    status: 'Redeemed'
  }
];
