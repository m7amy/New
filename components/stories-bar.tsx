'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, X, ChevronRight, ChevronLeft } from 'lucide-react'
import { stories } from '@/lib/data'
import type { Story } from '@/lib/types'
import { cn } from '@/lib/utils'

interface StoriesBarProps {
  onOpenStory: (story: Story) => void
  onCreateStory: () => void
}

export function StoriesBar({ onOpenStory, onCreateStory }: StoriesBarProps) {
  return (
    <div className="px-4 py-3 overflow-x-auto hide-scrollbar">
      <div className="flex gap-4">
        {/* Create story */}
        <button
          onClick={onCreateStory}
          className="flex flex-col items-center gap-1.5 flex-shrink-0"
        >
          <div className="relative">
            <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center">
              <Plus className="w-6 h-6 text-muted-foreground" />
            </div>
            <div className="absolute -bottom-1 -left-1 w-6 h-6 bg-primary rounded-full flex items-center justify-center border-2 border-background">
              <Plus className="w-3 h-3 text-primary-foreground" />
            </div>
          </div>
          <span className="text-xs text-muted-foreground">قصتك</span>
        </button>
        
        {/* Stories */}
        {stories.map(story => (
          <button
            key={story.id}
            onClick={() => onOpenStory(story)}
            className="flex flex-col items-center gap-1.5 flex-shrink-0"
          >
            <div className={cn(
              "p-0.5 rounded-full",
              story.isLive 
                ? "bg-gradient-to-br from-destructive via-primary to-accent" 
                : story.hasUnwatched 
                  ? "bg-gradient-to-br from-primary via-accent to-success"
                  : "bg-muted"
            )}>
              <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center text-xl font-bold border-2 border-background">
                {story.user[0]}
              </div>
            </div>
            <span className="text-xs text-foreground truncate w-16 text-center">
              {story.isLive ? (
                <span className="text-destructive font-bold">LIVE</span>
              ) : story.user}
            </span>
          </button>
        ))}
      </div>
    </div>
  )
}

interface StoryViewerProps {
  story: Story
  onClose: () => void
  onNext: () => void
  onPrev: () => void
}

export function StoryViewer({ story, onClose, onNext, onPrev }: StoryViewerProps) {
  const [currentItem, setCurrentItem] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  
  const item = story.items[currentItem]
  
  const handleNext = () => {
    if (currentItem < story.items.length - 1) {
      setCurrentItem(prev => prev + 1)
    } else {
      onNext()
    }
  }
  
  const handlePrev = () => {
    if (currentItem > 0) {
      setCurrentItem(prev => prev - 1)
    } else {
      onPrev()
    }
  }
  
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 bg-background"
    >
      {/* Story content */}
      <div 
        className="absolute inset-0 bg-gradient-to-b from-primary/30 via-accent/20 to-background"
        onMouseDown={() => setIsPaused(true)}
        onMouseUp={() => setIsPaused(false)}
        onTouchStart={() => setIsPaused(true)}
        onTouchEnd={() => setIsPaused(false)}
      >
        {/* Progress bars */}
        <div className="absolute top-4 right-4 left-4 flex gap-1 safe-area-top">
          {story.items.map((_, idx) => (
            <div key={idx} className="flex-1 h-1 bg-foreground/30 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-foreground"
                initial={{ width: idx < currentItem ? '100%' : '0%' }}
                animate={{ 
                  width: idx < currentItem ? '100%' : idx === currentItem && !isPaused ? '100%' : '0%' 
                }}
                transition={{ 
                  duration: idx === currentItem ? (item?.duration || 5) : 0,
                  ease: 'linear'
                }}
                onAnimationComplete={() => {
                  if (idx === currentItem && !isPaused) {
                    handleNext()
                  }
                }}
              />
            </div>
          ))}
        </div>
        
        {/* Header */}
        <div className="absolute top-10 right-4 left-4 flex items-center justify-between safe-area-top">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center font-bold">
              {story.user[0]}
            </div>
            <div>
              <div className="font-semibold text-foreground">{story.user}</div>
              <div className="text-xs text-foreground/70">الآن</div>
            </div>
          </div>
          <button onClick={onClose} className="p-2">
            <X className="w-6 h-6 text-foreground" />
          </button>
        </div>
        
        {/* Navigation areas */}
        <button 
          onClick={handlePrev}
          className="absolute right-0 top-1/2 -translate-y-1/2 h-1/2 w-1/3 flex items-center justify-end pr-4"
        >
          <ChevronRight className="w-8 h-8 text-foreground/50" />
        </button>
        <button 
          onClick={handleNext}
          className="absolute left-0 top-1/2 -translate-y-1/2 h-1/2 w-1/3 flex items-center justify-start pl-4"
        >
          <ChevronLeft className="w-8 h-8 text-foreground/50" />
        </button>
        
        {/* Story content placeholder */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <div className="text-6xl mb-4">{story.user[0]}</div>
            <div className="text-xl font-bold">{story.user}</div>
          </div>
        </div>
        
        {/* Reply input */}
        <div className="absolute bottom-4 right-4 left-4 safe-area-bottom">
          <div className="flex gap-2">
            <input
              type="text"
              placeholder="أرسل رسالة..."
              className="flex-1 bg-foreground/10 backdrop-blur-sm border border-foreground/20 rounded-full px-4 py-3 text-foreground placeholder:text-foreground/50"
            />
            <button className="p-3 bg-primary rounded-full">
              <ChevronLeft className="w-5 h-5 text-primary-foreground" />
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  )
}
