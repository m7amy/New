'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Heart, Send } from 'lucide-react'
import { sampleComments, formatNumber } from '@/lib/data'
import type { Comment } from '@/lib/types'

interface CommentsSheetProps {
  isOpen: boolean
  onClose: () => void
  videoId: string
}

export function CommentsSheet({ isOpen, onClose }: CommentsSheetProps) {
  const [comments, setComments] = useState<Comment[]>(sampleComments)
  const [newComment, setNewComment] = useState('')

  const handleAddComment = () => {
    if (!newComment.trim()) return
    const comment: Comment = {
      id: Date.now().toString(),
      user: 'أنت',
      username: 'you',
      avatar: '',
      text: newComment,
      likes: 0,
      time: 'الآن',
      isLiked: false,
    }
    setComments([comment, ...comments])
    setNewComment('')
  }

  const handleLikeComment = (commentId: string) => {
    setComments(
      comments.map((c) =>
        c.id === commentId
          ? { ...c, isLiked: !c.isLiked, likes: c.isLiked ? c.likes - 1 : c.likes + 1 }
          : c
      )
    )
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-black/60"
          />

          {/* Sheet */}
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="fixed bottom-0 left-0 right-0 z-50 flex h-[70vh] flex-col rounded-t-3xl bg-card"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-border p-4">
              <span className="text-lg font-bold">{formatNumber(comments.length)} تعليق</span>
              <button
                onClick={onClose}
                className="flex h-8 w-8 items-center justify-center rounded-full bg-muted"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Comments List */}
            <div className="flex-1 overflow-y-auto p-4">
              <div className="space-y-4">
                {comments.map((comment, index) => (
                  <motion.div
                    key={comment.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="flex gap-3"
                  >
                    <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-primary/50 to-accent/50 text-sm font-bold text-white">
                      {comment.user.charAt(0)}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <span className="font-semibold">{comment.user}</span>
                        <span className="text-xs text-muted-foreground">{comment.time}</span>
                      </div>
                      <p className="mt-1 text-sm text-foreground/90">{comment.text}</p>
                      <div className="mt-2 flex items-center gap-4">
                        <button
                          onClick={() => handleLikeComment(comment.id)}
                          className="flex items-center gap-1 text-xs text-muted-foreground"
                        >
                          <Heart
                            className={`h-4 w-4 ${
                              comment.isLiked ? 'fill-red-500 text-red-500' : ''
                            }`}
                          />
                          {comment.likes > 0 && formatNumber(comment.likes)}
                        </button>
                        <button className="text-xs text-muted-foreground">رد</button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Input */}
            <div className="border-t border-border p-4 safe-area-bottom">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-primary to-accent text-sm font-bold text-white">
                  أ
                </div>
                <div className="relative flex-1">
                  <input
                    type="text"
                    value={newComment}
                    onChange={(e) => setNewComment(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleAddComment()}
                    placeholder="أضف تعليقاً..."
                    className="w-full rounded-full bg-muted px-4 py-2.5 pr-4 text-sm outline-none placeholder:text-muted-foreground"
                  />
                </div>
                <motion.button
                  whileTap={{ scale: 0.9 }}
                  onClick={handleAddComment}
                  disabled={!newComment.trim()}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-white disabled:opacity-50"
                >
                  <Send className="h-5 w-5" />
                </motion.button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
