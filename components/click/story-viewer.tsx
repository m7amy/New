'use client'

import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ChevronLeft, ChevronRight, Heart, Send, MoreHorizontal } from 'lucide-react'
import type { Story } from '@/lib/types'

interface StoryViewerProps {
  stories: Story[]
  initialIndex: number
  isOpen: boolean
  onClose: () => void
}

export function StoryViewer({ stories, initialIndex, isOpen, onClose }: StoryViewerProps) {
  const [currentStoryIndex, setCurrentStoryIndex] = useState(initialIndex)
  const [currentItemIndex, setCurrentItemIndex] = useState(0)
  const [progress, setProgress] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const [message, setMessage] = useState('')

  const currentStory = stories[currentStoryIndex]
  const currentItem = currentStory?.items[currentItemIndex]
  const duration = currentItem?.duration || 5

  const goToNextStory = useCallback(() => {
    if (currentStoryIndex < stories.length - 1) {
      setCurrentStoryIndex((prev) => prev + 1)
      setCurrentItemIndex(0)
      setProgress(0)
    } else {
      onClose()
    }
  }, [currentStoryIndex, stories.length, onClose])

  const goToPrevStory = useCallback(() => {
    if (currentItemIndex > 0) {
      setCurrentItemIndex((prev) => prev - 1)
      setProgress(0)
    } else if (currentStoryIndex > 0) {
      setCurrentStoryIndex((prev) => prev - 1)
      setCurrentItemIndex(0)
      setProgress(0)
    }
  }, [currentItemIndex, currentStoryIndex])

  const goToNextItem = useCallback(() => {
    if (currentItemIndex < currentStory.items.length - 1) {
      setCurrentItemIndex((prev) => prev + 1)
      setProgress(0)
    } else {
      goToNextStory()
    }
  }, [currentItemIndex, currentStory?.items.length, goToNextStory])

  useEffect(() => {
    setCurrentStoryIndex(initialIndex)
    setCurrentItemIndex(0)
    setProgress(0)
  }, [initialIndex, isOpen])

  useEffect(() => {
    if (!isOpen || isPaused) return

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          goToNextItem()
          return 0
        }
        return prev + 100 / (duration * 10)
      })
    }, 100)

    return () => clearInterval(interval)
  }, [isOpen, isPaused, duration, goToNextItem])

  const handleTap = (e: React.MouseEvent) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = e.clientX - rect.left
    const width = rect.width

    if (x < width / 3) {
      goToPrevStory()
    } else if (x > (width * 2) / 3) {
      goToNextItem()
    }
  }

  if (!currentStory) return null

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] bg-black"
        >
          {/* Story Content */}
          <div
            className="relative h-full w-full"
            onClick={handleTap}
            onMouseDown={() => setIsPaused(true)}
            onMouseUp={() => setIsPaused(false)}
            onTouchStart={() => setIsPaused(true)}
            onTouchEnd={() => setIsPaused(false)}
          >
            {/* Background */}
            <div className="absolute inset-0 bg-gradient-to-b from-zinc-800 via-zinc-900 to-black">
              <div className="flex h-full w-full items-center justify-center">
                <span className="text-8xl">{currentStory.user.charAt(0)}</span>
              </div>
            </div>

            {/* Progress Bars */}
            <div className="absolute left-0 right-0 top-0 z-10 flex gap-1 p-3 pt-12">
              {currentStory.items.map((_, idx) => (
                <div key={idx} className="h-0.5 flex-1 overflow-hidden rounded-full bg-white/30">
                  <motion.div
                    className="h-full bg-white"
                    initial={{ width: '0%' }}
                    animate={{
                      width:
                        idx < currentItemIndex
                          ? '100%'
                          : idx === currentItemIndex
                            ? `${progress}%`
                            : '0%',
                    }}
                    transition={{ duration: 0.1 }}
                  />
                </div>
              ))}
            </div>

            {/* Header */}
            <div className="absolute left-0 right-0 top-14 z-10 flex items-center justify-between px-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-primary to-accent text-lg font-bold text-white">
                  {currentStory.user.charAt(0)}
                </div>
                <div>
                  <div className="font-semibold text-white">{currentStory.user}</div>
                  <div className="text-xs text-white/60">قبل 2 ساعة</div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button className="flex h-10 w-10 items-center justify-center rounded-full text-white">
                  <MoreHorizontal className="h-6 w-6" />
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    onClose()
                  }}
                  className="flex h-10 w-10 items-center justify-center rounded-full text-white"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>
            </div>

            {/* Navigation Arrows */}
            {currentStoryIndex > 0 && (
              <button
                onClick={(e) => {
                  e.stopPropagation()
                  goToPrevStory()
                }}
                className="absolute left-2 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur-sm"
              >
                <ChevronRight className="h-6 w-6" />
              </button>
            )}
            {currentStoryIndex < stories.length - 1 && (
              <button
                onClick={(e) => {
                  e.stopPropagation()
                  goToNextStory()
                }}
                className="absolute right-2 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur-sm"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>
            )}

            {/* Bottom Actions */}
            <div className="absolute bottom-0 left-0 right-0 z-10 p-4 safe-area-bottom">
              <div className="flex items-center gap-3">
                <div className="relative flex-1">
                  <input
                    type="text"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    onClick={(e) => e.stopPropagation()}
                    placeholder="إرسال رسالة..."
                    className="w-full rounded-full border border-white/30 bg-transparent px-4 py-3 text-white outline-none placeholder:text-white/50"
                  />
                </div>
                <button className="flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white">
                  <Heart className="h-6 w-6" />
                </button>
                <button className="flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white">
                  <Send className="h-6 w-6" />
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
