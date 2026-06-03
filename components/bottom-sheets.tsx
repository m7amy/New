'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Heart, Send, ChevronDown, Star, ShoppingCart, CreditCard, Crown, Check, Copy, Share, MessageCircle } from 'lucide-react'
import { gifts, sampleComments, subscriptions, formatNumber, formatCurrency } from '@/lib/data'
import type { Video, Comment, Gift, Subscription } from '@/lib/types'
import { cn } from '@/lib/utils'

interface SheetProps {
  isOpen: boolean
  onClose: () => void
  children: React.ReactNode
  title?: string
}

function Sheet({ isOpen, onClose, children, title }: SheetProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-background/60 backdrop-blur-sm z-40"
            onClick={onClose}
          />
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="fixed bottom-0 right-0 left-0 bg-card rounded-t-3xl z-50 max-h-[85vh] overflow-hidden flex flex-col"
          >
            <div className="flex items-center justify-between p-4 border-b border-border">
              <h2 className="text-lg font-bold text-card-foreground">{title}</h2>
              <button onClick={onClose} className="p-2 hover:bg-muted rounded-full transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto">
              {children}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}

// Comments Sheet
interface CommentsSheetProps {
  isOpen: boolean
  onClose: () => void
  video: Video | null
}

export function CommentsSheet({ isOpen, onClose, video }: CommentsSheetProps) {
  const [comments, setComments] = useState<Comment[]>(sampleComments)
  const [newComment, setNewComment] = useState('')
  const [likedComments, setLikedComments] = useState<Set<string>>(new Set())
  
  const handleLike = (commentId: string) => {
    setLikedComments(prev => {
      const newSet = new Set(prev)
      if (newSet.has(commentId)) {
        newSet.delete(commentId)
      } else {
        newSet.add(commentId)
      }
      return newSet
    })
  }
  
  const handleSubmit = () => {
    if (!newComment.trim()) return
    const comment: Comment = {
      id: Date.now().toString(),
      user: 'أنت',
      username: 'you',
      avatar: '',
      text: newComment,
      likes: 0,
      time: 'الآن',
      isLiked: false
    }
    setComments([comment, ...comments])
    setNewComment('')
  }
  
  return (
    <Sheet isOpen={isOpen} onClose={onClose} title={`${formatNumber(video?.comments || 0)} تعليق`}>
      <div className="p-4 space-y-4">
        {comments.map(comment => (
          <div key={comment.id} className="flex gap-3">
            <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center text-sm font-bold flex-shrink-0">
              {comment.user[0]}
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <span className="font-semibold text-card-foreground">{comment.user}</span>
                <span className="text-xs text-muted-foreground">{comment.time}</span>
              </div>
              <p className="text-card-foreground/90 mt-1">{comment.text}</p>
              <div className="flex items-center gap-4 mt-2">
                <button 
                  onClick={() => handleLike(comment.id)}
                  className="flex items-center gap-1 text-muted-foreground hover:text-destructive transition-colors"
                >
                  <Heart 
                    className={cn("w-4 h-4", likedComments.has(comment.id) && "text-destructive fill-destructive")} 
                  />
                  <span className="text-xs">{comment.likes + (likedComments.has(comment.id) ? 1 : 0)}</span>
                </button>
                <button className="text-xs text-muted-foreground hover:text-card-foreground">
                  رد
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      {/* Input */}
      <div className="sticky bottom-0 p-4 bg-card border-t border-border safe-area-bottom">
        <div className="flex gap-2">
          <input
            type="text"
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
            placeholder="أضف تعليق..."
            className="flex-1 bg-muted rounded-full px-4 py-3 text-card-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
          />
          <button 
            onClick={handleSubmit}
            className="p-3 bg-primary text-primary-foreground rounded-full hover:opacity-90 transition-opacity"
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
      </div>
    </Sheet>
  )
}

// Gifts Sheet
interface GiftsSheetProps {
  isOpen: boolean
  onClose: () => void
  video: Video | null
}

export function GiftsSheet({ isOpen, onClose, video }: GiftsSheetProps) {
  const [selectedGift, setSelectedGift] = useState<Gift | null>(null)
  const [coins, setCoins] = useState(1500)
  const [sentGifts, setSentGifts] = useState<{ gift: Gift; count: number }[]>([])
  
  const sendGift = () => {
    if (!selectedGift || coins < selectedGift.price) return
    setCoins(prev => prev - selectedGift.price)
    setSentGifts(prev => {
      const existing = prev.find(g => g.gift.id === selectedGift.id)
      if (existing) {
        return prev.map(g => 
          g.gift.id === selectedGift.id ? { ...g, count: g.count + 1 } : g
        )
      }
      return [...prev, { gift: selectedGift, count: 1 }]
    })
  }
  
  return (
    <Sheet isOpen={isOpen} onClose={onClose} title="إرسال هدية">
      <div className="p-4">
        {/* Coins balance */}
        <div className="flex items-center justify-between bg-muted rounded-2xl p-4 mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-warning/20 rounded-full flex items-center justify-center">
              <span className="text-xl">🪙</span>
            </div>
            <div>
              <div className="text-sm text-muted-foreground">رصيدك</div>
              <div className="text-xl font-bold text-card-foreground">{coins.toLocaleString('ar-SA')} عملة</div>
            </div>
          </div>
          <button className="px-4 py-2 bg-primary text-primary-foreground rounded-full text-sm font-semibold">
            شحن
          </button>
        </div>
        
        {/* Gifts grid */}
        <div className="grid grid-cols-4 gap-3">
          {gifts.map(gift => (
            <button
              key={gift.id}
              onClick={() => setSelectedGift(gift)}
              className={cn(
                "flex flex-col items-center gap-2 p-3 rounded-2xl transition-all",
                selectedGift?.id === gift.id 
                  ? "bg-primary/20 ring-2 ring-primary" 
                  : "bg-muted hover:bg-muted/80"
              )}
            >
              <span className="text-3xl">{gift.icon}</span>
              <span className="text-xs text-card-foreground">{gift.name}</span>
              <span className="text-xs text-muted-foreground flex items-center gap-1">
                🪙 {gift.price}
              </span>
            </button>
          ))}
        </div>
        
        {/* Sent gifts */}
        {sentGifts.length > 0 && (
          <div className="mt-6">
            <h3 className="text-sm font-semibold text-muted-foreground mb-3">هداياك المرسلة</h3>
            <div className="flex gap-2 flex-wrap">
              {sentGifts.map(({ gift, count }) => (
                <span key={gift.id} className="px-3 py-1.5 bg-primary/10 rounded-full text-sm">
                  {gift.icon} x{count}
                </span>
              ))}
            </div>
          </div>
        )}
        
        {/* Send button */}
        <button 
          onClick={sendGift}
          disabled={!selectedGift || coins < (selectedGift?.price || 0)}
          className={cn(
            "w-full mt-6 py-4 rounded-2xl font-bold text-lg transition-all",
            selectedGift && coins >= selectedGift.price
              ? "bg-primary text-primary-foreground hover:opacity-90"
              : "bg-muted text-muted-foreground cursor-not-allowed"
          )}
        >
          {selectedGift 
            ? `إرسال ${selectedGift.name} (${selectedGift.price} عملة)`
            : 'اختر هدية'
          }
        </button>
      </div>
    </Sheet>
  )
}

// Shop Sheet
interface ShopSheetProps {
  isOpen: boolean
  onClose: () => void
  video: Video | null
}

export function ShopSheet({ isOpen, onClose, video }: ShopSheetProps) {
  const products = video?.products || []
  
  return (
    <Sheet isOpen={isOpen} onClose={onClose} title="تسوق من الفيديو">
      <div className="p-4 space-y-4">
        {products.map(product => (
          <div key={product.id} className="flex gap-4 p-4 bg-muted rounded-2xl">
            <div className="w-24 h-24 bg-secondary rounded-xl flex items-center justify-center">
              <ShoppingCart className="w-8 h-8 text-muted-foreground" />
            </div>
            <div className="flex-1">
              <h3 className="font-bold text-card-foreground">{product.name}</h3>
              <div className="flex items-center gap-2 mt-1">
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 text-warning fill-warning" />
                  <span className="text-sm text-card-foreground">{product.rating}</span>
                </div>
                <span className="text-xs text-muted-foreground">|</span>
                <span className="text-xs text-muted-foreground">{product.sold} مبيع</span>
              </div>
              <div className="flex items-center gap-2 mt-2">
                <span className="text-lg font-bold text-primary">{formatCurrency(product.price)}</span>
                {product.originalPrice && (
                  <span className="text-sm text-muted-foreground line-through">
                    {formatCurrency(product.originalPrice)}
                  </span>
                )}
              </div>
              <button className="mt-3 w-full py-2 bg-primary text-primary-foreground rounded-xl font-semibold flex items-center justify-center gap-2">
                <ShoppingCart className="w-4 h-4" />
                أضف للسلة
              </button>
            </div>
          </div>
        ))}
        
        {products.length === 0 && (
          <div className="text-center py-12">
            <ShoppingCart className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
            <p className="text-muted-foreground">لا توجد منتجات في هذا الفيديو</p>
          </div>
        )}
      </div>
    </Sheet>
  )
}

// Share Sheet
interface ShareSheetProps {
  isOpen: boolean
  onClose: () => void
  video: Video | null
}

export function ShareSheet({ isOpen, onClose, video }: ShareSheetProps) {
  const [copied, setCopied] = useState(false)
  
  const copyLink = () => {
    navigator.clipboard.writeText(`https://click.app/v/${video?.id}`)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }
  
  const shareOptions = [
    { name: 'واتساب', icon: '💬', color: 'bg-green-500' },
    { name: 'تويتر', icon: '🐦', color: 'bg-sky-500' },
    { name: 'انستجرام', icon: '📸', color: 'bg-pink-500' },
    { name: 'سناب شات', icon: '👻', color: 'bg-yellow-400' },
    { name: 'تيليجرام', icon: '✈️', color: 'bg-blue-500' },
    { name: 'رسالة', icon: '✉️', color: 'bg-green-600' },
  ]
  
  return (
    <Sheet isOpen={isOpen} onClose={onClose} title="مشاركة">
      <div className="p-4">
        {/* Quick share options */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          {shareOptions.map(option => (
            <button
              key={option.name}
              className="flex flex-col items-center gap-2 p-4 rounded-2xl hover:bg-muted transition-colors"
            >
              <div className={cn("w-14 h-14 rounded-full flex items-center justify-center text-2xl", option.color)}>
                {option.icon}
              </div>
              <span className="text-sm text-card-foreground">{option.name}</span>
            </button>
          ))}
        </div>
        
        {/* Copy link */}
        <div className="flex gap-2">
          <div className="flex-1 bg-muted rounded-xl px-4 py-3 text-muted-foreground truncate">
            click.app/v/{video?.id}
          </div>
          <button 
            onClick={copyLink}
            className={cn(
              "px-4 py-3 rounded-xl font-semibold transition-all flex items-center gap-2",
              copied ? "bg-success text-success-foreground" : "bg-primary text-primary-foreground"
            )}
          >
            {copied ? <Check className="w-5 h-5" /> : <Copy className="w-5 h-5" />}
            {copied ? 'تم' : 'نسخ'}
          </button>
        </div>
        
        {/* Other actions */}
        <div className="mt-6 space-y-2">
          <button className="w-full flex items-center gap-4 p-4 rounded-2xl hover:bg-muted transition-colors">
            <div className="w-10 h-10 bg-muted rounded-full flex items-center justify-center">
              <MessageCircle className="w-5 h-5 text-muted-foreground" />
            </div>
            <span className="text-card-foreground">إرسال كرسالة</span>
          </button>
          <button className="w-full flex items-center gap-4 p-4 rounded-2xl hover:bg-muted transition-colors">
            <div className="w-10 h-10 bg-muted rounded-full flex items-center justify-center">
              <Share className="w-5 h-5 text-muted-foreground" />
            </div>
            <span className="text-card-foreground">ديو مع هذا الفيديو</span>
          </button>
        </div>
      </div>
    </Sheet>
  )
}

// Subscription Sheet
interface SubscriptionSheetProps {
  isOpen: boolean
  onClose: () => void
}

export function SubscriptionSheet({ isOpen, onClose }: SubscriptionSheetProps) {
  const [selected, setSelected] = useState<Subscription | null>(subscriptions[1])
  
  return (
    <Sheet isOpen={isOpen} onClose={onClose} title="الاشتراكات">
      <div className="p-4 space-y-4">
        {subscriptions.map(sub => (
          <button
            key={sub.id}
            onClick={() => setSelected(sub)}
            className={cn(
              "w-full p-4 rounded-2xl text-right transition-all relative",
              selected?.id === sub.id 
                ? "bg-primary/10 ring-2 ring-primary" 
                : "bg-muted hover:bg-muted/80"
            )}
          >
            {sub.isPopular && (
              <span className="absolute -top-2 left-4 px-3 py-1 bg-primary text-primary-foreground text-xs font-bold rounded-full">
                الأكثر شعبية
              </span>
            )}
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Crown className={cn(
                  "w-6 h-6",
                  sub.id === '3' ? "text-warning" : sub.id === '2' ? "text-primary" : "text-muted-foreground"
                )} />
                <span className="font-bold text-lg text-card-foreground">{sub.name}</span>
              </div>
              <div className="text-left">
                {sub.price === 0 ? (
                  <span className="text-xl font-bold text-card-foreground">مجاني</span>
                ) : (
                  <>
                    <span className="text-xl font-bold text-card-foreground">{formatCurrency(sub.price)}</span>
                    <span className="text-sm text-muted-foreground">/شهر</span>
                  </>
                )}
              </div>
            </div>
            <ul className="space-y-2">
              {sub.features.map((feature, idx) => (
                <li key={idx} className="flex items-center gap-2 text-sm text-card-foreground/80">
                  <Check className="w-4 h-4 text-success" />
                  {feature}
                </li>
              ))}
            </ul>
          </button>
        ))}
        
        {/* Subscribe button */}
        <button 
          className="w-full py-4 bg-primary text-primary-foreground rounded-2xl font-bold text-lg flex items-center justify-center gap-2 hover:opacity-90 transition-opacity"
        >
          <CreditCard className="w-5 h-5" />
          {selected?.price === 0 ? 'استمرار مجانا' : `اشترك الآن - ${formatCurrency(selected?.price || 0)}/شهر`}
        </button>
      </div>
    </Sheet>
  )
}
