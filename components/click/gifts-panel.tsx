'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Coins, Plus } from 'lucide-react'
import { gifts } from '@/lib/data'

interface GiftsPanelProps {
  isOpen: boolean
  onClose: () => void
  onSendGift: (giftId: string) => void
}

export function GiftsPanel({ isOpen, onClose, onSendGift }: GiftsPanelProps) {
  const [selectedGift, setSelectedGift] = useState<string | null>(null)
  const [coins, setCoins] = useState(1500)
  const [sentGifts, setSentGifts] = useState<{ id: string; x: number; y: number }[]>([])

  const handleSendGift = () => {
    if (!selectedGift) return
    const gift = gifts.find((g) => g.id === selectedGift)
    if (!gift || coins < gift.price) return

    setCoins((c) => c - gift.price)
    onSendGift(selectedGift)

    // Show animation
    const newGift = {
      id: Date.now().toString(),
      x: Math.random() * 60 + 20,
      y: Math.random() * 40 + 30,
    }
    setSentGifts((prev) => [...prev, newGift])
    setTimeout(() => {
      setSentGifts((prev) => prev.filter((g) => g.id !== newGift.id))
    }, 2000)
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

          {/* Gift Animations */}
          <AnimatePresence>
            {sentGifts.map((sent) => {
              const gift = gifts.find((g) => g.id === selectedGift)
              return (
                <motion.div
                  key={sent.id}
                  initial={{ scale: 0, opacity: 0, x: `${sent.x}%`, y: `${sent.y}%` }}
                  animate={{ scale: [0, 2, 1.5], opacity: [0, 1, 0], y: `${sent.y - 20}%` }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 2 }}
                  className="pointer-events-none fixed z-[60] text-6xl"
                >
                  {gift?.icon}
                </motion.div>
              )
            })}
          </AnimatePresence>

          {/* Panel */}
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="fixed bottom-0 left-0 right-0 z-50 rounded-t-3xl bg-card"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-border p-4">
              <div className="flex items-center gap-2">
                <Coins className="h-5 w-5 text-amber-400" />
                <span className="font-bold">{coins.toLocaleString('ar-SA')}</span>
                <button className="flex items-center gap-1 rounded-full bg-amber-400/20 px-3 py-1 text-xs font-medium text-amber-400">
                  <Plus className="h-3 w-3" />
                  شحن
                </button>
              </div>
              <button
                onClick={onClose}
                className="flex h-8 w-8 items-center justify-center rounded-full bg-muted"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Gifts Grid */}
            <div className="grid grid-cols-4 gap-3 p-4">
              {gifts.map((gift) => (
                <motion.button
                  key={gift.id}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setSelectedGift(gift.id)}
                  className={`flex flex-col items-center gap-1 rounded-xl p-3 transition-colors ${
                    selectedGift === gift.id
                      ? 'bg-primary/20 ring-2 ring-primary'
                      : 'bg-muted/50'
                  }`}
                >
                  <span className="text-3xl">{gift.icon}</span>
                  <span className="text-xs text-muted-foreground">{gift.name}</span>
                  <div className="flex items-center gap-1">
                    <Coins className="h-3 w-3 text-amber-400" />
                    <span className="text-xs font-medium">{gift.price}</span>
                  </div>
                </motion.button>
              ))}
            </div>

            {/* Send Button */}
            <div className="p-4 pt-0 safe-area-bottom">
              <motion.button
                whileTap={{ scale: 0.98 }}
                onClick={handleSendGift}
                disabled={!selectedGift || coins < (gifts.find((g) => g.id === selectedGift)?.price || 0)}
                className="w-full rounded-full bg-gradient-to-r from-primary to-accent py-3 font-bold text-white disabled:opacity-50"
              >
                إرسال الهدية
              </motion.button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
