'use client'

import { motion, AnimatePresence } from 'framer-motion'
import {
  X,
  Camera,
  Upload,
  Image as ImageIcon,
  Music,
  Sparkles,
  Users,
  Radio,
  Layers,
} from 'lucide-react'

interface CreateModalProps {
  isOpen: boolean
  onClose: () => void
}

const createOptions = [
  {
    id: 'video',
    name: 'فيديو',
    description: 'سجّل فيديو قصير',
    icon: Camera,
    color: 'from-pink-500 to-rose-500',
  },
  {
    id: 'upload',
    name: 'رفع',
    description: 'ارفع من معرض الصور',
    icon: Upload,
    color: 'from-blue-500 to-cyan-500',
  },
  {
    id: 'story',
    name: 'قصة',
    description: 'أنشئ قصة تختفي',
    icon: ImageIcon,
    color: 'from-purple-500 to-violet-500',
  },
  {
    id: 'live',
    name: 'بث مباشر',
    description: 'ابدأ بثاً مباشراً',
    icon: Radio,
    color: 'from-red-500 to-orange-500',
  },
  {
    id: 'duet',
    name: 'ديو',
    description: 'تفاعل مع فيديو آخر',
    icon: Users,
    color: 'from-emerald-500 to-teal-500',
  },
  {
    id: 'template',
    name: 'قالب',
    description: 'استخدم قالباً جاهزاً',
    icon: Layers,
    color: 'from-amber-500 to-yellow-500',
  },
]

const filters = [
  { id: '1', name: 'طبيعي', color: 'bg-zinc-600' },
  { id: '2', name: 'دافئ', color: 'bg-amber-500' },
  { id: '3', name: 'بارد', color: 'bg-blue-500' },
  { id: '4', name: 'درامي', color: 'bg-purple-500' },
  { id: '5', name: 'عتيق', color: 'bg-orange-700' },
  { id: '6', name: 'نيون', color: 'bg-pink-500' },
]

const effects = [
  { id: '1', name: 'وجه', icon: '😊' },
  { id: '2', name: 'زمن', icon: '⏰' },
  { id: '3', name: 'سحر', icon: '✨' },
  { id: '4', name: 'جمال', icon: '💄' },
  { id: '5', name: 'مضحك', icon: '🤪' },
  { id: '6', name: 'حيوانات', icon: '🐱' },
]

export function CreateModal({ isOpen, onClose }: CreateModalProps) {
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
            className="fixed inset-0 z-50 bg-black/90"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="fixed inset-4 z-50 flex flex-col overflow-hidden rounded-3xl bg-card"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-border p-4">
              <h2 className="text-xl font-bold">إنشاء</h2>
              <button
                onClick={onClose}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-muted"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto p-4">
              {/* Create Options */}
              <div className="mb-6 grid grid-cols-2 gap-3">
                {createOptions.map((option, index) => {
                  const Icon = option.icon
                  return (
                    <motion.button
                      key={option.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="flex flex-col items-center gap-2 rounded-2xl bg-muted/50 p-4 text-center"
                    >
                      <div
                        className={`flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${option.color}`}
                      >
                        <Icon className="h-7 w-7 text-white" />
                      </div>
                      <div>
                        <div className="font-semibold">{option.name}</div>
                        <div className="text-xs text-muted-foreground">
                          {option.description}
                        </div>
                      </div>
                    </motion.button>
                  )
                })}
              </div>

              {/* Filters */}
              <div className="mb-6">
                <div className="mb-3 flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-primary" />
                  <h3 className="font-bold">الفلاتر</h3>
                </div>
                <div className="hide-scrollbar flex gap-3 overflow-x-auto">
                  {filters.map((filter) => (
                    <button
                      key={filter.id}
                      className="flex flex-col items-center gap-2"
                    >
                      <div
                        className={`h-16 w-16 rounded-2xl ${filter.color}`}
                      />
                      <span className="text-xs">{filter.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Effects */}
              <div>
                <div className="mb-3 flex items-center gap-2">
                  <Music className="h-5 w-5 text-accent" />
                  <h3 className="font-bold">التأثيرات</h3>
                </div>
                <div className="hide-scrollbar flex gap-3 overflow-x-auto">
                  {effects.map((effect) => (
                    <button
                      key={effect.id}
                      className="flex flex-col items-center gap-2"
                    >
                      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-muted text-3xl">
                        {effect.icon}
                      </div>
                      <span className="text-xs">{effect.name}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="border-t border-border p-4 safe-area-bottom">
              <motion.button
                whileTap={{ scale: 0.98 }}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-primary to-accent py-4 font-bold text-white"
              >
                <Camera className="h-5 w-5" />
                ابدأ التسجيل
              </motion.button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
