import type { Video, Story, Sound, Gift, Product, Subscription, Comment, LiveStream } from './types'

export const sounds: Sound[] = [
  { id: '1', name: 'Blinding Lights', artist: 'The Weeknd', cover: '', duration: 30, usageCount: 1200000 },
  { id: '2', name: 'Shape of You', artist: 'Ed Sheeran', cover: '', duration: 25, usageCount: 890000 },
  { id: '3', name: 'Bad Guy', artist: 'Billie Eilish', cover: '', duration: 28, usageCount: 750000 },
  { id: '4', name: 'Levitating', artist: 'Dua Lipa', cover: '', duration: 32, usageCount: 620000 },
  { id: '5', name: 'Original Sound', artist: 'Creator', cover: '', duration: 60, usageCount: 0 },
]

export const videos: Video[] = [
  {
    id: '1',
    user: 'سارة',
    username: 'sarah_adventures',
    avatar: '',
    title: 'رحلة في الخبر',
    description: 'أجمل الأماكن السياحية في مدينة الخبر',
    likes: 125400,
    comments: 3420,
    shares: 890,
    views: 1250000,
    sound: sounds[0],
    color: 'from-fuchsia-600 via-pink-600 to-rose-500',
    isVerified: true,
    products: [
      { id: '1', name: 'حقيبة سفر فاخرة', price: 299, originalPrice: 450, image: '', rating: 4.8, sold: 1240, shopName: 'متجر الرحالة' }
    ]
  },
  {
    id: '2',
    user: 'علي',
    username: 'ali_coffee',
    avatar: '',
    title: 'أفضل قهوة صباحية',
    description: 'طريقة تحضير أفضل قهوة في المنزل',
    likes: 98000,
    comments: 2100,
    shares: 450,
    views: 890000,
    sound: sounds[1],
    color: 'from-amber-500 via-orange-500 to-red-500',
    isVerified: false,
    products: [
      { id: '2', name: 'ماكينة قهوة احترافية', price: 1299, originalPrice: 1800, image: '', rating: 4.9, sold: 3420, shopName: 'كوفي هاوس' }
    ]
  },
  {
    id: '3',
    user: 'نور',
    username: 'noor_challenges',
    avatar: '',
    title: 'تحدي اليوم',
    description: 'تحدي الـ 100 تمرين في يوم واحد',
    likes: 221000,
    comments: 8900,
    shares: 2300,
    views: 3400000,
    sound: sounds[2],
    color: 'from-emerald-500 via-teal-500 to-cyan-500',
    isVerified: true,
  },
  {
    id: '4',
    user: 'ليان',
    username: 'layan_nights',
    avatar: '',
    title: 'جولة ليلية جميلة',
    description: 'أجواء الرياض الليلية الساحرة',
    likes: 340000,
    comments: 12000,
    shares: 5600,
    views: 5200000,
    sound: sounds[3],
    color: 'from-violet-600 via-purple-600 to-fuchsia-500',
    isVerified: true,
    isLive: true,
  },
  {
    id: '5',
    user: 'محمد',
    username: 'mohammed_food',
    avatar: '',
    title: 'أفضل مطاعم الدمام',
    description: 'جولة في أشهر المطاعم بالدمام',
    likes: 410000,
    comments: 15600,
    shares: 7800,
    views: 6100000,
    sound: sounds[0],
    color: 'from-sky-500 via-blue-600 to-indigo-600',
    isVerified: true,
    products: [
      { id: '3', name: 'كتاب وصفات عربية', price: 89, originalPrice: 120, image: '', rating: 4.7, sold: 890, shopName: 'دار الطبخ' }
    ]
  },
  {
    id: '6',
    user: 'هدى',
    username: 'huda_fashion',
    avatar: '',
    title: 'موضة الصيف',
    description: 'أحدث صيحات الموضة لهذا الصيف',
    likes: 567000,
    comments: 23400,
    shares: 12000,
    views: 8900000,
    sound: sounds[4],
    color: 'from-rose-500 via-pink-500 to-fuchsia-500',
    isVerified: true,
    products: [
      { id: '4', name: 'فستان صيفي أنيق', price: 450, originalPrice: 699, image: '', rating: 4.6, sold: 2100, shopName: 'أزياء هدى' }
    ]
  },
]

export const stories: Story[] = [
  {
    id: '1',
    user: 'سارة',
    username: 'sarah_adventures',
    avatar: '',
    items: [
      { id: '1', type: 'image', url: '', duration: 5, createdAt: new Date() }
    ],
    hasUnwatched: true,
  },
  {
    id: '2',
    user: 'علي',
    username: 'ali_coffee',
    avatar: '',
    items: [
      { id: '2', type: 'video', url: '', duration: 15, createdAt: new Date() }
    ],
    hasUnwatched: true,
    isLive: true,
  },
  {
    id: '3',
    user: 'نور',
    username: 'noor_challenges',
    avatar: '',
    items: [
      { id: '3', type: 'image', url: '', duration: 5, createdAt: new Date() }
    ],
    hasUnwatched: false,
  },
  {
    id: '4',
    user: 'ليان',
    username: 'layan_nights',
    avatar: '',
    items: [
      { id: '4', type: 'video', url: '', duration: 20, createdAt: new Date() }
    ],
    hasUnwatched: true,
  },
  {
    id: '5',
    user: 'محمد',
    username: 'mohammed_food',
    avatar: '',
    items: [
      { id: '5', type: 'image', url: '', duration: 5, createdAt: new Date() }
    ],
    hasUnwatched: true,
  },
]

export const gifts: Gift[] = [
  { id: '1', name: 'وردة', icon: '🌹', price: 1 },
  { id: '2', name: 'قلب', icon: '❤️', price: 5 },
  { id: '3', name: 'نجمة', icon: '⭐', price: 10 },
  { id: '4', name: 'ألماسة', icon: '💎', price: 50 },
  { id: '5', name: 'تاج', icon: '👑', price: 100 },
  { id: '6', name: 'صاروخ', icon: '🚀', price: 500 },
  { id: '7', name: 'كوكب', icon: '🪐', price: 1000 },
  { id: '8', name: 'مجرة', icon: '🌌', price: 5000 },
]

export const subscriptions: Subscription[] = [
  {
    id: '1',
    name: 'أساسي',
    price: 0,
    period: 'monthly',
    features: [
      'مشاهدة غير محدودة',
      'إعجاب وتعليق',
      'مشاركة الفيديوهات',
    ]
  },
  {
    id: '2',
    name: 'بريميوم',
    price: 29,
    period: 'monthly',
    features: [
      'كل مميزات الأساسي',
      'بدون إعلانات',
      'شارة التحقق الذهبية',
      'تحميل الفيديوهات',
      'دعم أولوية',
    ],
    isPopular: true,
  },
  {
    id: '3',
    name: 'مبدع محترف',
    price: 99,
    period: 'monthly',
    features: [
      'كل مميزات بريميوم',
      'تحليلات متقدمة',
      'أولوية في الظهور',
      'روابط خارجية',
      'بث مباشر HD',
      'دعم مدير حساب',
    ]
  },
]

export const sampleComments: Comment[] = [
  { id: '1', user: 'مها', username: 'maha', avatar: '', text: 'رائع جدا', likes: 234, time: '2 ساعة', isLiked: false },
  { id: '2', user: 'خالد', username: 'khaled', avatar: '', text: 'استمر يا بطل', likes: 156, time: '1 ساعة', isLiked: true },
  { id: '3', user: 'ريم', username: 'reem', avatar: '', text: 'أفضل محتوى', likes: 89, time: '45 دقيقة', isLiked: false },
  { id: '4', user: 'فهد', username: 'fahad', avatar: '', text: 'من وين هذا المكان؟', likes: 67, time: '30 دقيقة', isLiked: false },
  { id: '5', user: 'نورة', username: 'noura', avatar: '', text: 'حلو كثير', likes: 45, time: '15 دقيقة', isLiked: false },
]

export const liveStreams: LiveStream[] = [
  { id: '1', user: 'ليان', username: 'layan_nights', avatar: '', title: 'جولة ليلية مباشرة', viewers: 12500, gifts: 45000, duration: 3600, isVerified: true },
  { id: '2', user: 'علي', username: 'ali_coffee', avatar: '', title: 'تحضير قهوة مباشر', viewers: 3400, gifts: 8900, duration: 1800, isVerified: false },
]

export const reactions = [
  { id: '1', emoji: '❤️', label: 'حب', count: 0 },
  { id: '2', emoji: '😂', label: 'ضحك', count: 0 },
  { id: '3', emoji: '😮', label: 'واو', count: 0 },
  { id: '4', emoji: '😢', label: 'حزين', count: 0 },
  { id: '5', emoji: '😡', label: 'غاضب', count: 0 },
  { id: '6', emoji: '🔥', label: 'نار', count: 0 },
]

export const trendingSounds = sounds.sort((a, b) => b.usageCount - a.usageCount)

export function formatNumber(num: number): string {
  if (num >= 1000000) {
    return (num / 1000000).toFixed(1).replace(/\.0$/, '') + 'M'
  }
  if (num >= 1000) {
    return (num / 1000).toFixed(1).replace(/\.0$/, '') + 'K'
  }
  return num.toString()
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('ar-SA', {
    style: 'currency',
    currency: 'SAR',
    minimumFractionDigits: 0,
  }).format(amount)
}
