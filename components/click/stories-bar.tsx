'use client'

import { motion } from 'framer-motion'
import { Plus } from 'lucide-react'
import type { Story } from '@/lib/types'

interface StoriesBarProps {
  stories: Story[]
  onStoryClick: (story: Story) => void
  onAddStory: () => void
}

export function StoriesBar({ stories, onStoryClick, onAddStory }: StoriesBarProps) {
  return (
    <div className="hide-scrollbar flex gap-3 overflow-x-auto px-4 py-3">
      {/* Add Story Button */}
      <motion.button
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        onClick={onAddStory}
        className="flex flex-col items-center gap-1"
      >
        <div className="relative rounded-full bg-border p-0.5">
          <div className="rounded-full bg-background p-0.5">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-muted text-lg font-bold text-foreground">
              <Plus className="h-6 w-6" />
            </div>
          </div>
        </div>
        <span className="max-w-16 truncate text-xs text-muted-foreground">
          قصتك
        </span>
      </motion.button>

      {stories.map((story, index) => (
        <motion.button
          key={story.id}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: index * 0.05 }}
          onClick={() => onStoryClick(story)}
          className="flex flex-col items-center gap-1"
        >
          <div
            className={`relative rounded-full p-0.5 ${
              !story.hasUnwatched
                ? 'bg-muted'
                : story.isLive
                  ? 'bg-gradient-to-br from-red-500 via-rose-500 to-pink-500'
                  : 'bg-gradient-to-br from-primary via-accent to-primary'
            }`}
          >
            <div className="rounded-full bg-background p-0.5">
              <div
                className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-zinc-700 to-zinc-800 text-lg font-bold text-white"
              >
                {story.user.charAt(0)}
              </div>
            </div>
            {story.isLive && (
              <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 rounded-sm bg-red-500 px-1.5 py-0.5 text-[10px] font-bold text-white">
                LIVE
              </div>
            )}
          </div>
          <span className="max-w-16 truncate text-xs text-foreground/80">
            {story.user}
          </span>
        </motion.button>
      ))}
    </div>
  )
}
