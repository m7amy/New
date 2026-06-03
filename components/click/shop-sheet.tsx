'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Star, ShoppingCart, Check, Package } from 'lucide-react'
import type { Product } from '@/lib/types'
import { formatCurrency } from '@/lib/data'

interface ShopSheetProps {
  isOpen: boolean
  onClose: () => void
  products: Product[]
}

export function ShopSheet({ isOpen, onClose, products }: ShopSheetProps) {
  const [cart, setCart] = useState<string[]>([])
  const [showSuccess, setShowSuccess] = useState(false)

  const addToCart = (productId: string) => {
    setCart([...cart, productId])
    setShowSuccess(true)
    setTimeout(() => setShowSuccess(false), 2000)
  }

  const discount = (product: Product) => {
    if (!product.originalPrice) return 0
    return Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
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

          {/* Success Toast */}
          <AnimatePresence>
            {showSuccess && (
              <motion.div
                initial={{ opacity: 0, y: -50 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -50 }}
                className="fixed left-1/2 top-20 z-[60] flex -translate-x-1/2 items-center gap-2 rounded-full bg-green-500 px-4 py-2 text-white shadow-lg"
              >
                <Check className="h-5 w-5" />
                <span className="font-medium">تمت الإضافة للسلة</span>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Sheet */}
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="fixed bottom-0 left-0 right-0 z-50 flex max-h-[80vh] flex-col rounded-t-3xl bg-card"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-border p-4">
              <div className="flex items-center gap-2">
                <Package className="h-5 w-5 text-primary" />
                <span className="text-lg font-bold">المنتجات</span>
              </div>
              <div className="flex items-center gap-3">
                <button className="relative">
                  <ShoppingCart className="h-6 w-6" />
                  {cart.length > 0 && (
                    <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-xs font-bold text-white">
                      {cart.length}
                    </span>
                  )}
                </button>
                <button
                  onClick={onClose}
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-muted"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            {/* Products */}
            <div className="flex-1 overflow-y-auto p-4">
              <div className="space-y-4">
                {products.map((product, index) => (
                  <motion.div
                    key={product.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="flex gap-4 rounded-2xl bg-muted/50 p-4"
                  >
                    {/* Product Image */}
                    <div className="relative h-24 w-24 flex-shrink-0 overflow-hidden rounded-xl bg-gradient-to-br from-primary/30 to-accent/30">
                      <div className="flex h-full w-full items-center justify-center">
                        <Package className="h-10 w-10 text-white/50" />
                      </div>
                      {discount(product) > 0 && (
                        <div className="absolute left-1 top-1 rounded-md bg-red-500 px-1.5 py-0.5 text-[10px] font-bold text-white">
                          -{discount(product)}%
                        </div>
                      )}
                    </div>

                    {/* Product Info */}
                    <div className="flex flex-1 flex-col">
                      <h3 className="font-bold">{product.name}</h3>
                      <p className="text-xs text-muted-foreground">{product.shopName}</p>
                      <div className="mt-1 flex items-center gap-1">
                        <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                        <span className="text-xs">{product.rating}</span>
                        <span className="text-xs text-muted-foreground">
                          ({product.sold.toLocaleString('ar-SA')} مبيع)
                        </span>
                      </div>
                      <div className="mt-auto flex items-center justify-between">
                        <div className="flex items-baseline gap-2">
                          <span className="text-lg font-bold text-primary">
                            {formatCurrency(product.price)}
                          </span>
                          {product.originalPrice && (
                            <span className="text-xs text-muted-foreground line-through">
                              {formatCurrency(product.originalPrice)}
                            </span>
                          )}
                        </div>
                        <motion.button
                          whileTap={{ scale: 0.95 }}
                          onClick={() => addToCart(product.id)}
                          className="rounded-full bg-primary px-4 py-2 text-sm font-bold text-white"
                        >
                          إضافة
                        </motion.button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Checkout Button */}
            {cart.length > 0 && (
              <div className="border-t border-border p-4 safe-area-bottom">
                <motion.button
                  whileTap={{ scale: 0.98 }}
                  className="w-full rounded-full bg-gradient-to-r from-primary to-accent py-3 font-bold text-white"
                >
                  إتمام الشراء ({cart.length} منتج)
                </motion.button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
