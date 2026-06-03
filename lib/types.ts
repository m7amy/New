export interface Video {
  id: string
  user: string
  username: string
  avatar: string
  title: string
  description: string
  likes: number
  comments: number
  shares: number
  views: number
  sound: Sound
  products?: Product[]
  color: string
  isLive?: boolean
  isFollowing?: boolean
  isVerified?: boolean
}

export interface Sound {
  id: string
  name: string
  artist: string
  cover: string
  duration: number
  usageCount: number
}

export interface Story {
  id: string
  user: string
  username: string
  avatar: string
  items: StoryItem[]
  isLive?: boolean
  hasUnwatched?: boolean
}

export interface StoryItem {
  id: string
  type: 'image' | 'video'
  url: string
  duration: number
  createdAt: Date
}

export interface Comment {
  id: string
  user: string
  username: string
  avatar: string
  text: string
  likes: number
  time: string
  replies?: Comment[]
  isLiked?: boolean
}

export interface Gift {
  id: string
  name: string
  icon: string
  price: number
  animation?: string
}

export interface Product {
  id: string
  name: string
  price: number
  originalPrice?: number
  image: string
  rating: number
  sold: number
  shopName: string
}

export interface Subscription {
  id: string
  name: string
  price: number
  period: 'monthly' | 'yearly'
  features: string[]
  isPopular?: boolean
}

export interface CreatorStats {
  totalViews: number
  totalLikes: number
  totalFollowers: number
  totalEarnings: number
  viewsData: { date: string; views: number }[]
  earningsData: { date: string; amount: number }[]
  topVideos: Video[]
}

export interface Reaction {
  id: string
  emoji: string
  label: string
  count: number
}

export interface LiveStream {
  id: string
  user: string
  username: string
  avatar: string
  title: string
  viewers: number
  gifts: number
  duration: number
  isVerified?: boolean
}
