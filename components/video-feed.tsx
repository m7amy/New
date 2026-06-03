'use client'

import { useState, useRef, useEffect, useCallback } from 'react'
import { motion, AnimatePresence, useMotionValue, useTransform, PanInfo } from 'framer-motion'
import { Heart, MessageCircle, Share2, Music2, ShoppingBag, Gift, Plus, Bookmark, MoreHorizontal, Play, Pause, Volume2, VolumeX, BadgeCheck } from 'lucide-react'
import { videos, formatNumber, reactions } from '@/lib/data'
import type { Video, Reaction } from '@/lib/types'
import { cn } from '@/lib/utils'

interface VideoFeedProps {
  onOpenComments: (video: Video) => void
  onOpenShop: (video: Video) => void
  onOpenGifts: (video: Video) => void
  onOpenShare: (video: Video) => void
}

export function VideoFeed({ onOpenComments, onOpenShop, onOpenGifts, onOpenShare }: VideoFeedProps) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [likedVideos, setLikedVideos] = useState<Set<string>>(new Set())
  const [savedVideos, setSavedVideos] = useState<Set<string>>(new Set())
  const [following, setFollowing] = useState<Set<string>>(new Set())
  const [isPlaying, setIsPlaying] = useState(true)
  const [isMuted, setIsMuted] = useState(false)
  const [showReactions, setShowReactions] = useState(false)
  const [videoReactions, setVideoReactions] = useState<Record<string, Reaction[]>>({})
  const [doubleTapLike, setDoubleTapLike] = useState(false)
  
  const containerRef = useRef<HTMLDivElement>(null)
  const y = useMotionValue(0)
  const lastTapRef = useRef(0)
  
  const currentVideo = videos[currentIndex]
  
  const handleDragEnd = (_: unknown, info: PanInfo) => {
    const threshold = 100
    const velocity = info.velocity.y
    
    if (info.offset.y < -threshold || velocity < -500) {
      if (currentIndex < videos.length - 1) {
        setCurrentIndex(prev => prev + 1)
      }
    } else if (info.offset.y > threshold || velocity > 500) {
      if (currentIndex > 0) {
        setCurrentIndex(prev => prev - 1)
      }
    }
    y.set(0)
  }
  
  const handleDoubleTap = useCallback(() => {
    const now = Date.now()
    if (now - lastTapRef.current < 300) {
      if (!likedVideos.has(currentVideo.id)) {
        setLikedVideos(prev => new Set(prev).add(currentVideo.id))
        setDoubleTapLike(true)
        setTimeout(() => setDoubleTapLike(false), 1000)
      }
    }
    lastTapRef.current = now
  }, [currentVideo.id, likedVideos])
  
  const toggleLike = () => {
    setLikedVideos(prev => {
      const newSet = new Set(prev)
      if (newSet.has(currentVideo.id)) {
        newSet.delete(currentVideo.id)
      } else {
        newSet.add(currentVideo.id)
      }
      return newSet
    })
  }
  
  const toggleSave = () => {
    setSavedVideos(prev => {
      const newSet = new Set(prev)
      if (newSet.has(currentVideo.id)) {
        newSet.delete(currentVideo.id)
      } else {
        newSet.add(currentVideo.id)
      }
      return newSet
    })
  }
  
  const toggleFollow = () => {
    setFollowing(prev => {
      const newSet = new Set(prev)
      if (newSet.has(currentVideo.username)) {
        newSet.delete(currentVideo.username)
      } else {
        newSet.add(currentVideo.username)
      }
      return newSet
    })
  }
  
  const addReaction = (reaction: Reaction) => {
    setVideoReactions(prev => {
      const current = prev[currentVideo.id] || []
      const existing = current.find(r => r.id === reaction.id)
      if (existing) {
        return {
          ...prev,
          [currentVideo.id]: current.map(r => 
            r.id === reaction.id ? { ...r, count: r.count + 1 } : r
          )
        }
      }
      return {
        ...prev,
        [currentVideo.id]: [...current, { ...reaction, count: 1 }]
      }
    })
    setShowReactions(false)
  }
  
  const isLiked = likedVideos.has(currentVideo.id)
  const isSaved = savedVideos.has(currentVideo.id)
  const isFollowing = following.has(currentVideo.username)
  const currentReactions = videoReactions[currentVideo.id] || []
  
  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowUp' && currentIndex > 0) {
        setCurrentIndex(prev => prev - 1)
      } else if (e.key === 'ArrowDown' && currentIndex < videos.length - 1) {
        setCurrentIndex(prev => prev + 1)
      } else if (e.key === ' ') {
        e.preventDefault()
        setIsPlaying(prev => !prev)
      } else if (e.key === 'm') {
        setIsMuted(prev => !prev)
      }
    }
    
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [currentIndex])
  
  return (
    <div 
      ref={containerRef}
      className="relative h-full w-full overflow-hidden bg-background"
      onClick={handleDoubleTap}
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={currentVideo.id}
          className={cn(
            "absolute inset-0 bg-gradient-to-b",
            currentVideo.color
          )}
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -100 }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
          drag="y"
          dragConstraints={{ top: 0, bottom: 0 }}
          dragElastic={0.2}
          onDragEnd={handleDragEnd}
          style={{ y }}
        >
          {/* Video content area */}
          <div className="absolute inset-0 flex items-center justify-center">
            {/* Play/Pause indicator */}
            <AnimatePresence>
              {!isPlaying && (
                <motion.div
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0, opacity: 0 }}
                  className="absolute z-10 p-6 rounded-full bg-background/30 backdrop-blur-sm"
                >
                  <Play className="w-12 h-12 text-foreground" fill="currentColor" />
                </motion.div>
              )}
            </AnimatePresence>
            
            {/* Double tap like heart */}
            <AnimatePresence>
              {doubleTapLike && (
                <motion.div
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0, opacity: 0 }}
                  className="absolute z-20"
                >
                  <Heart className="w-32 h-32 text-destructive" fill="currentColor" />
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          
          {/* Video info overlay */}
          <div className="absolute bottom-0 right-0 left-0 p-4 pb-24 bg-gradient-to-t from-background/80 via-background/40 to-transparent">
            {/* User info */}
            <div className="flex items-center gap-3 mb-3">
              <div className="relative">
                <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center text-lg font-bold">
                  {currentVideo.user[0]}
                </div>
                {currentVideo.isLive && (
                  <span className="absolute -bottom-1 right-0 left-0 mx-auto w-fit px-1.5 py-0.5 bg-destructive text-[10px] font-bold rounded">
                    LIVE
                  </span>
                )}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-1.5">
                  <span className="font-bold text-foreground">@{currentVideo.username}</span>
                  {currentVideo.isVerified && (
                    <BadgeCheck className="w-4 h-4 text-accent" fill="currentColor" />
                  )}
                </div>
              </div>
              <button
                onClick={(e) => { e.stopPropagation(); toggleFollow() }}
                className={cn(
                  "px-4 py-1.5 rounded-full text-sm font-semibold transition-all",
                  isFollowing 
                    ? "bg-muted text-foreground" 
                    : "bg-primary text-primary-foreground"
                )}
              >
                {isFollowing ? 'متابَع' : 'متابعة'}
              </button>
            </div>
            
            {/* Title and description */}
            <h3 className="text-lg font-bold text-foreground mb-1">{currentVideo.title}</h3>
            <p className="text-sm text-foreground/80 mb-3 line-clamp-2">{currentVideo.description}</p>
            
            {/* Sound info */}
            <div className="flex items-center gap-2 bg-background/30 backdrop-blur-sm rounded-full px-3 py-2 w-fit">
              <Music2 className="w-4 h-4 text-foreground animate-spin" style={{ animationDuration: '3s' }} />
              <span className="text-sm text-foreground">{currentVideo.sound.name} - {currentVideo.sound.artist}</span>
            </div>
            
            {/* Floating reactions */}
            {currentReactions.length > 0 && (
              <div className="flex gap-2 mt-3 flex-wrap">
                {currentReactions.map(reaction => (
                  <span key={reaction.id} className="bg-background/30 backdrop-blur-sm px-2 py-1 rounded-full text-sm">
                    {reaction.emoji} {reaction.count}
                  </span>
                ))}
              </div>
            )}
          </div>
          
          {/* Side actions */}
          <div className="absolute left-4 bottom-32 flex flex-col items-center gap-5">
            {/* Like */}
            <button 
              onClick={(e) => { e.stopPropagation(); toggleLike() }}
              className="flex flex-col items-center gap-1 group"
            >
              <div className={cn(
                "p-3 rounded-full transition-all",
                isLiked ? "bg-destructive/20" : "bg-background/30 backdrop-blur-sm group-hover:bg-background/50"
              )}>
                <Heart 
                  className={cn("w-7 h-7 transition-all", isLiked && "text-destructive scale-110")} 
                  fill={isLiked ? "currentColor" : "none"} 
                />
              </div>
              <span className="text-xs font-semibold">{formatNumber(currentVideo.likes + (isLiked ? 1 : 0))}</span>
            </button>
            
            {/* Comments */}
            <button 
              onClick={(e) => { e.stopPropagation(); onOpenComments(currentVideo) }}
              className="flex flex-col items-center gap-1 group"
            >
              <div className="p-3 rounded-full bg-background/30 backdrop-blur-sm group-hover:bg-background/50 transition-all">
                <MessageCircle className="w-7 h-7" />
              </div>
              <span className="text-xs font-semibold">{formatNumber(currentVideo.comments)}</span>
            </button>
            
            {/* Reactions */}
            <div className="relative">
              <button 
                onClick={(e) => { e.stopPropagation(); setShowReactions(!showReactions) }}
                className="flex flex-col items-center gap-1 group"
              >
                <div className="p-3 rounded-full bg-background/30 backdrop-blur-sm group-hover:bg-background/50 transition-all">
                  <span className="text-2xl">😊</span>
                </div>
              </button>
              
              <AnimatePresence>
                {showReactions && (
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="absolute bottom-0 right-16 flex gap-1 bg-background/90 backdrop-blur-sm rounded-full p-2"
                    onClick={(e) => e.stopPropagation()}
                  >
                    {reactions.map(reaction => (
                      <button
                        key={reaction.id}
                        onClick={() => addReaction(reaction)}
                        className="p-2 hover:scale-125 transition-transform"
                      >
                        <span className="text-2xl">{reaction.emoji}</span>
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            
            {/* Save */}
            <button 
              onClick={(e) => { e.stopPropagation(); toggleSave() }}
              className="flex flex-col items-center gap-1 group"
            >
              <div className={cn(
                "p-3 rounded-full transition-all",
                isSaved ? "bg-warning/20" : "bg-background/30 backdrop-blur-sm group-hover:bg-background/50"
              )}>
                <Bookmark 
                  className={cn("w-7 h-7 transition-all", isSaved && "text-warning scale-110")} 
                  fill={isSaved ? "currentColor" : "none"} 
                />
              </div>
            </button>
            
            {/* Share */}
            <button 
              onClick={(e) => { e.stopPropagation(); onOpenShare(currentVideo) }}
              className="flex flex-col items-center gap-1 group"
            >
              <div className="p-3 rounded-full bg-background/30 backdrop-blur-sm group-hover:bg-background/50 transition-all">
                <Share2 className="w-7 h-7" />
              </div>
              <span className="text-xs font-semibold">{formatNumber(currentVideo.shares)}</span>
            </button>
            
            {/* Shop (if products available) */}
            {currentVideo.products && currentVideo.products.length > 0 && (
              <button 
                onClick={(e) => { e.stopPropagation(); onOpenShop(currentVideo) }}
                className="flex flex-col items-center gap-1 group"
              >
                <div className="p-3 rounded-full bg-warning/20 backdrop-blur-sm group-hover:bg-warning/30 transition-all">
                  <ShoppingBag className="w-7 h-7 text-warning" />
                </div>
              </button>
            )}
            
            {/* Gift */}
            <button 
              onClick={(e) => { e.stopPropagation(); onOpenGifts(currentVideo) }}
              className="flex flex-col items-center gap-1 group"
            >
              <div className="p-3 rounded-full bg-primary/20 backdrop-blur-sm group-hover:bg-primary/30 transition-all">
                <Gift className="w-7 h-7 text-primary" />
              </div>
            </button>
            
            {/* Sound disc */}
            <div className="w-12 h-12 rounded-full bg-muted border-2 border-foreground/20 flex items-center justify-center animate-spin" style={{ animationDuration: '3s' }}>
              <Music2 className="w-5 h-5" />
            </div>
          </div>
          
          {/* Top controls */}
          <div className="absolute top-0 right-0 left-0 p-4 pt-14 flex justify-between items-center bg-gradient-to-b from-background/50 to-transparent safe-area-top">
            <div className="flex items-center gap-2">
              <button 
                onClick={(e) => { e.stopPropagation(); setIsPlaying(!isPlaying) }}
                className="p-2 rounded-full bg-background/30 backdrop-blur-sm"
              >
                {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
              </button>
              <button 
                onClick={(e) => { e.stopPropagation(); setIsMuted(!isMuted) }}
                className="p-2 rounded-full bg-background/30 backdrop-blur-sm"
              >
                {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
              </button>
            </div>
            
            <button className="p-2 rounded-full bg-background/30 backdrop-blur-sm">
              <MoreHorizontal className="w-5 h-5" />
            </button>
          </div>
          
          {/* Progress indicator */}
          <div className="absolute top-12 right-2 left-2 flex gap-1 safe-area-top">
            {videos.map((_, idx) => (
              <div 
                key={idx} 
                className={cn(
                  "h-1 flex-1 rounded-full transition-all",
                  idx === currentIndex ? "bg-foreground" : "bg-foreground/30"
                )}
              />
            ))}
          </div>
        </motion.div>
      </AnimatePresence>
      
      {/* Swipe hint */}
      <div className="absolute bottom-4 right-0 left-0 flex justify-center pointer-events-none">
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="text-foreground/50 text-xs flex flex-col items-center gap-1"
        >
          <span>اسحب للتصفح</span>
          <div className="w-8 h-1 bg-foreground/30 rounded-full" />
        </motion.div>
      </div>
    </div>
  )
}
