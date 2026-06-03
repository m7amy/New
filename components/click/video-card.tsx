'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Heart,
  MessageCircle,
  Share2,
  Bookmark,
  Music,
  ShoppingBag,
  BadgeCheck,
  Plus,
  Radio,
} from 'lucide-react'
import type { Video } from '@/lib/types'
import { formatNumber } from '@/lib/data'

interface VideoCardProps {
  video: Video
  isActive: boolean
  onOpenComments: () => void
  onOpenShop: () => void
  onOpenShare: () => void
  onOpenGifts: () => void
}

export function VideoCard({
  video,
  isActive,
  onOpenComments,
  onOpenShop,
  onOpenShare,
  onOpenGifts,
}: VideoCardProps) {
  const [liked, setLiked] = useState(false)
  const [saved, setSaved] = useState(false)
  const [likeCount, setLikeCount] = useState(video.likes)
  const [showHeart, setShowHeart] = useState(false)
  const [following, setFollowing] = useState(video.isFollowing || false)

  const handleLike = () => {
    if (!liked) {
      setLikeCount((c) => c + 1)
      setLiked(true)
      setShowHeart(true)
      setTimeout(() => setShowHeart(false), 800)
    } else {
      setLikeCount((c) => c - 1)
      setLiked(false)
    }
  }

  const handleDoubleTap = () => {
    if (!liked) {
      handleLike()
    } else {
      setShowHeart(true)
      setTimeout(() => setShowHeart(false), 800)
    }
  }

  return (
    <div
      className="relative h-full w-full overflow-hidden"
      onDoubleClick={handleDoubleTap}
    >
      {/* Video Background */}
      <div
        className={`absolute inset-0 bg-gradient-to-b ${video.color} transition-all duration-500`}
      >
        {/* Animated particles for active video */}
        {isActive && (
          <div className="absolute inset-0 overflow-hidden">
            {[...Array(15)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute h-1 w-1 rounded-full bg-white/20"
                initial={{
                  x: Math.random() * 100 + '%',
                  y: '100%',
                  opacity: 0,
                }}
                animate={{
                  y: '-10%',
                  opacity: [0, 0.8, 0],
                }}
                transition={{
                  duration: Math.random() * 3 + 2,
                  repeat: Infinity,
                  delay: Math.random() * 2,
                }}
              />
            ))}
          </div>
        )}
      </div>

      {/* Double tap heart animation */}
      <AnimatePresence>
        {showHeart && (
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1.5, opacity: 1 }}
            exit={{ scale: 2, opacity: 0 }}
            className="absolute inset-0 z-20 flex items-center justify-center pointer-events-none"
          >
            <Heart className="h-32 w-32 fill-white text-white drop-shadow-lg" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Live indicator */}
      {video.isLive && (
        <div className="absolute left-4 top-20 z-10 flex items-center gap-2 rounded-full bg-red-600 px-3 py-1.5 text-sm font-bold text-white shadow-lg">
          <Radio className="h-4 w-4 animate-pulse" />
          <span>مباشر</span>
          <span className="rounded-full bg-white/20 px-2 py-0.5 text-xs">
            {formatNumber(video.views)}
          </span>
        </div>
      )}

      {/* Right side actions */}
      <div className="absolute bottom-32 right-3 z-10 flex flex-col items-center gap-5">
        {/* Avatar */}
        <div className="relative">
          <div
            className={`flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br ${video.color} text-lg font-bold text-white ring-2 ring-white`}
          >
            {video.user.charAt(0)}
          </div>
          {!following && (
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={() => setFollowing(true)}
              className="absolute -bottom-2 left-1/2 flex h-6 w-6 -translate-x-1/2 items-center justify-center rounded-full bg-primary text-white"
            >
              <Plus className="h-4 w-4" />
            </motion.button>
          )}
        </div>

        {/* Like */}
        <motion.button
          whileTap={{ scale: 0.8 }}
          onClick={handleLike}
          className="flex flex-col items-center gap-1"
        >
          <motion.div
            animate={liked ? { scale: [1, 1.3, 1] } : {}}
            className={`flex h-12 w-12 items-center justify-center rounded-full ${
              liked ? 'bg-red-500/20' : 'bg-black/20'
            } backdrop-blur-sm`}
          >
            <Heart
              className={`h-7 w-7 ${
                liked ? 'fill-red-500 text-red-500' : 'text-white'
              }`}
            />
          </motion.div>
          <span className="text-xs font-semibold text-white drop-shadow">
            {formatNumber(likeCount)}
          </span>
        </motion.button>

        {/* Comments */}
        <motion.button
          whileTap={{ scale: 0.8 }}
          onClick={onOpenComments}
          className="flex flex-col items-center gap-1"
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-black/20 backdrop-blur-sm">
            <MessageCircle className="h-7 w-7 text-white" />
          </div>
          <span className="text-xs font-semibold text-white drop-shadow">
            {formatNumber(video.comments)}
          </span>
        </motion.button>

        {/* Gifts (for live) */}
        {video.isLive && (
          <motion.button
            whileTap={{ scale: 0.8 }}
            onClick={onOpenGifts}
            className="flex flex-col items-center gap-1"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-amber-400 to-orange-500 shadow-lg">
              <span className="text-2xl">🎁</span>
            </div>
            <span className="text-xs font-semibold text-white drop-shadow">هدية</span>
          </motion.button>
        )}

        {/* Share */}
        <motion.button
          whileTap={{ scale: 0.8 }}
          onClick={onOpenShare}
          className="flex flex-col items-center gap-1"
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-black/20 backdrop-blur-sm">
            <Share2 className="h-7 w-7 text-white" />
          </div>
          <span className="text-xs font-semibold text-white drop-shadow">
            {formatNumber(video.shares)}
          </span>
        </motion.button>

        {/* Save */}
        <motion.button
          whileTap={{ scale: 0.8 }}
          onClick={() => setSaved(!saved)}
          className="flex flex-col items-center gap-1"
        >
          <div
            className={`flex h-12 w-12 items-center justify-center rounded-full ${
              saved ? 'bg-amber-500/20' : 'bg-black/20'
            } backdrop-blur-sm`}
          >
            <Bookmark
              className={`h-7 w-7 ${
                saved ? 'fill-amber-400 text-amber-400' : 'text-white'
              }`}
            />
          </div>
        </motion.button>

        {/* Shop (for products) */}
        {video.products && video.products.length > 0 && (
          <motion.button
            whileTap={{ scale: 0.8 }}
            onClick={onOpenShop}
            className="flex flex-col items-center gap-1"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-primary to-accent shadow-lg">
              <ShoppingBag className="h-6 w-6 text-white" />
            </div>
            <span className="text-xs font-semibold text-white drop-shadow">تسوق</span>
          </motion.button>
        )}
      </div>

      {/* Bottom info */}
      <div className="absolute bottom-20 left-0 right-16 z-10 p-4">
        {/* User info */}
        <div className="mb-3 flex items-center gap-2">
          <span className="text-lg font-bold text-white">@{video.username}</span>
          {video.isVerified && (
            <BadgeCheck className="h-5 w-5 fill-accent text-accent-foreground" />
          )}
        </div>

        {/* Title */}
        <h2 className="mb-2 text-lg font-semibold text-white drop-shadow-lg">
          {video.title}
        </h2>

        {/* Description */}
        <p className="mb-3 text-sm text-white/90 drop-shadow line-clamp-2">
          {video.description}
        </p>

        {/* Product card */}
        {video.products && video.products.length > 0 && (
          <motion.button
            whileTap={{ scale: 0.98 }}
            onClick={onOpenShop}
            className="mb-3 flex w-full items-center gap-3 rounded-xl bg-black/30 p-3 backdrop-blur-md"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br from-primary/50 to-accent/50">
              <ShoppingBag className="h-6 w-6 text-white" />
            </div>
            <div className="flex-1 text-right">
              <div className="font-bold text-white">{video.products[0].name}</div>
              <div className="flex items-center gap-2">
                <span className="text-sm text-accent">{video.products[0].price} ر.س</span>
                {video.products[0].originalPrice && (
                  <span className="text-xs text-white/50 line-through">
                    {video.products[0].originalPrice} ر.س
                  </span>
                )}
              </div>
            </div>
            <div className="rounded-full bg-primary px-4 py-2 text-sm font-bold text-white">
              تسوق
            </div>
          </motion.button>
        )}

        {/* Music */}
        {video.sound && (
          <div className="flex items-center gap-2">
            <motion.div
              animate={isActive ? { rotate: 360 } : {}}
              transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
              className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-zinc-800 to-zinc-900"
            >
              <Music className="h-4 w-4 text-white" />
            </motion.div>
            <div className="flex-1 overflow-hidden">
              <motion.div
                animate={isActive ? { x: [0, -200] } : {}}
                transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
                className="whitespace-nowrap text-sm text-white/80"
              >
                {video.sound.name} - {video.sound.artist}
              </motion.div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
