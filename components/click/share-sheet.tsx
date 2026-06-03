'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  X,
  Link2,
  Download,
  Flag,
  UserMinus,
  Copy,
  Check,
  MessageCircle,
} from 'lucide-react'

interface ShareSheetProps {
  isOpen: boolean
  onClose: () => void
}

const shareOptions = [
  { id: 'whatsapp', name: 'واتساب', icon: '📱', color: 'bg-green-500' },
  { id: 'twitter', name: 'تويتر', icon: '🐦', color: 'bg-sky-500' },
  { id: 'instagram', name: 'انستقرام', icon: '📸', color: 'bg-gradient-to-br from-purple-500 to-pink-500' },
  { id: 'snapchat', name: 'سناب شات', icon: '👻', color: 'bg-yellow-400' },
  { id: 'telegram', name: 'تيليجرام', icon: '✈️', color: 'bg-blue-500' },
  { id: 'email', name: 'إيميل', icon: '📧', color: 'bg-gray-500' },
]

const actions = [
  { id: 'link', name: 'نسخ الرابط', icon: Link2 },
  { id: 'download', name: 'تحميل', icon: Download },
  { id: 'duet', name: 'ديو', icon: MessageCircle },
  { id: 'report', name: 'إبلاغ', icon: Flag },
  { id: 'hide', name: 'إخفاء', icon: UserMinus },
]

export function ShareSheet({ isOpen, onClose }: ShareSheetProps) {
  const [copied, setCopied] = useState(false)

  const handleCopy = () => {
    navigator.clipboard.writeText('https://click.app/v/abc123')
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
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
            className="fixed bottom-0 left-0 right-0 z-50 rounded-t-3xl bg-card"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-border p-4">
              <span className="text-lg font-bold">مشاركة</span>
              <button
                onClick={onClose}
                className="flex h-8 w-8 items-center justify-center rounded-full bg-muted"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Share Options */}
            <div className="hide-scrollbar flex gap-4 overflow-x-auto p-4">
              {shareOptions.map((option, index) => (
                <motion.button
                  key={option.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="flex flex-col items-center gap-2"
                >
                  <div
                    className={`flex h-14 w-14 items-center justify-center rounded-full ${option.color} text-2xl`}
                  >
                    {option.icon}
                  </div>
                  <span className="text-xs text-muted-foreground">{option.name}</span>
                </motion.button>
              ))}
            </div>

            {/* Actions */}
            <div className="grid grid-cols-5 gap-2 border-t border-border p-4">
              {actions.map((action, index) => {
                const Icon = action.icon
                const isCopy = action.id === 'link'
                return (
                  <motion.button
                    key={action.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 + 0.3 }}
                    onClick={isCopy ? handleCopy : undefined}
                    className="flex flex-col items-center gap-2"
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-muted">
                      {isCopy && copied ? (
                        <Check className="h-5 w-5 text-green-500" />
                      ) : (
                        <Icon className="h-5 w-5" />
                      )}
                    </div>
                    <span className="text-[10px] text-muted-foreground">
                      {isCopy && copied ? 'تم النسخ' : action.name}
                    </span>
                  </motion.button>
                )
              })}
            </div>

            {/* Safe area */}
            <div className="safe-area-bottom" />
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
