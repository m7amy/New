'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Search, TrendingUp, Music, Hash, Users, Play, Eye } from 'lucide-react'
import { videos, trendingSounds, formatNumber } from '@/lib/data'

interface ExplorePageProps {
  onVideoSelect: (index: number) => void
}

const categories = [
  { id: 'all', name: 'الكل', icon: TrendingUp },
  { id: 'music', name: 'موسيقى', icon: Music },
  { id: 'trending', name: 'رائج', icon: Hash },
  { id: 'following', name: 'متابعين', icon: Users },
]

const trendingHashtags = [
  { tag: 'تحدي_الصيف', posts: 125000 },
  { tag: 'سعودية', posts: 890000 },
  { tag: 'قهوة', posts: 450000 },
  { tag: 'سفر', posts: 320000 },
  { tag: 'موضة', posts: 210000 },
]

export function ExplorePage({ onVideoSelect }: ExplorePageProps) {
  const [searchQuery, setSearchQuery] = useState('')
  const [activeCategory, setActiveCategory] = useState('all')

  return (
    <div className="min-h-screen bg-background pb-24 pt-4">
      {/* Search Bar */}
      <div className="sticky top-0 z-10 bg-background px-4 pb-4">
        <div className="relative">
          <Search className="absolute right-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="ابحث عن فيديوهات، مبدعين، أصوات..."
            className="w-full rounded-xl bg-muted py-3 pr-12 pl-4 text-sm outline-none placeholder:text-muted-foreground focus:ring-2 focus:ring-primary"
          />
        </div>
      </div>

      {/* Categories */}
      <div className="hide-scrollbar mb-6 flex gap-2 overflow-x-auto px-4">
        {categories.map((category) => {
          const Icon = category.icon
          const isActive = activeCategory === category.id
          return (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`flex items-center gap-2 whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                isActive
                  ? 'bg-primary text-white'
                  : 'bg-muted text-muted-foreground'
              }`}
            >
              <Icon className="h-4 w-4" />
              {category.name}
            </button>
          )
        })}
      </div>

      {/* Trending Hashtags */}
      <div className="mb-6 px-4">
        <h2 className="mb-3 font-bold">الهاشتاقات الرائجة</h2>
        <div className="flex flex-wrap gap-2">
          {trendingHashtags.map((hashtag, index) => (
            <motion.button
              key={hashtag.tag}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.05 }}
              className="flex items-center gap-2 rounded-full bg-muted px-3 py-2 text-sm"
            >
              <Hash className="h-4 w-4 text-primary" />
              <span>{hashtag.tag}</span>
              <span className="text-xs text-muted-foreground">
                {formatNumber(hashtag.posts)}
              </span>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Trending Sounds */}
      <div className="mb-6 px-4">
        <h2 className="mb-3 font-bold">الأصوات الرائجة</h2>
        <div className="space-y-3">
          {trendingSounds.slice(0, 4).map((sound, index) => (
            <motion.button
              key={sound.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="flex w-full items-center gap-3 rounded-xl bg-muted/50 p-3 text-right"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-primary/50 to-accent/50">
                <Music className="h-6 w-6 text-white" />
              </div>
              <div className="flex-1">
                <div className="font-medium">{sound.name}</div>
                <div className="text-xs text-muted-foreground">{sound.artist}</div>
              </div>
              <div className="text-xs text-muted-foreground">
                {formatNumber(sound.usageCount)} استخدام
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Video Grid */}
      <div className="px-4">
        <h2 className="mb-3 font-bold">اكتشف</h2>
        <div className="grid grid-cols-2 gap-2">
          {videos.map((video, index) => (
            <motion.button
              key={video.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              onClick={() => onVideoSelect(index)}
              className="relative aspect-[9/16] overflow-hidden rounded-xl"
            >
              <div
                className={`absolute inset-0 bg-gradient-to-b ${video.color}`}
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <Play className="h-10 w-10 text-white/80" />
              </div>
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-3">
                <div className="flex items-center gap-1 text-xs text-white">
                  <Eye className="h-3 w-3" />
                  {formatNumber(video.views)}
                </div>
                <div className="mt-1 truncate text-sm font-medium text-white">
                  {video.title}
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </div>
  )
}
