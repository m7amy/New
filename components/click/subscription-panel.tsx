'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Check, Crown, Sparkles, Zap } from 'lucide-react'
import { subscriptions } from '@/lib/data'
import { formatCurrency } from '@/lib/data'

interface SubscriptionPanelProps {
  isOpen: boolean
  onClose: () => void
}

export function SubscriptionPanel({ isOpen, onClose }: SubscriptionPanelProps) {
  const [selectedPlan, setSelectedPlan] = useState<string | null>('2')

  const getIcon = (planId: string) => {
    switch (planId) {
      case '1':
        return Zap
      case '2':
        return Crown
      case '3':
        return Sparkles
      default:
        return Zap
    }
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
            className="fixed inset-0 z-50 bg-black/80"
          />

          {/* Panel */}
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="fixed bottom-0 left-0 right-0 z-50 flex max-h-[90vh] flex-col rounded-t-3xl bg-card"
          >
            {/* Header */}
            <div className="relative overflow-hidden border-b border-border p-6 text-center">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-accent/20" />
              <button
                onClick={onClose}
                className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full bg-muted"
              >
                <X className="h-5 w-5" />
              </button>
              <Crown className="mx-auto mb-3 h-12 w-12 text-amber-400" />
              <h2 className="text-2xl font-bold">Click Premium</h2>
              <p className="mt-1 text-sm text-muted-foreground">
                استمتع بمميزات حصرية واستثنائية
              </p>
            </div>

            {/* Plans */}
            <div className="flex-1 space-y-4 overflow-y-auto p-4">
              {subscriptions.map((plan, index) => {
                const Icon = getIcon(plan.id)
                const isSelected = selectedPlan === plan.id
                const isPopular = plan.isPopular

                return (
                  <motion.button
                    key={plan.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    onClick={() => setSelectedPlan(plan.id)}
                    className={`relative w-full rounded-2xl border-2 p-4 text-right transition-all ${
                      isSelected
                        ? 'border-primary bg-primary/10'
                        : 'border-border bg-muted/30'
                    }`}
                  >
                    {isPopular && (
                      <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-r from-primary to-accent px-3 py-1 text-xs font-bold text-white">
                        الأكثر شعبية
                      </div>
                    )}
                    <div className="flex items-start gap-3">
                      <div
                        className={`flex h-12 w-12 items-center justify-center rounded-xl ${
                          isSelected
                            ? 'bg-primary text-white'
                            : 'bg-muted text-foreground'
                        }`}
                      >
                        <Icon className="h-6 w-6" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <h3 className="text-lg font-bold">{plan.name}</h3>
                          <div className="text-left">
                            {plan.price > 0 ? (
                              <>
                                <span className="text-2xl font-bold">
                                  {formatCurrency(plan.price)}
                                </span>
                                <span className="text-sm text-muted-foreground">/شهر</span>
                              </>
                            ) : (
                              <span className="text-lg font-bold text-green-500">مجاني</span>
                            )}
                          </div>
                        </div>
                        <ul className="mt-3 space-y-2">
                          {plan.features.map((feature, i) => (
                            <li key={i} className="flex items-center gap-2 text-sm">
                              <Check
                                className={`h-4 w-4 ${
                                  isSelected ? 'text-primary' : 'text-muted-foreground'
                                }`}
                              />
                              <span className="text-muted-foreground">{feature}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </motion.button>
                )
              })}
            </div>

            {/* Subscribe Button */}
            <div className="border-t border-border p-4 safe-area-bottom">
              <motion.button
                whileTap={{ scale: 0.98 }}
                className="w-full rounded-full bg-gradient-to-r from-primary to-accent py-4 font-bold text-white"
              >
                {selectedPlan === '1' ? 'البدء مجاناً' : 'اشترك الآن'}
              </motion.button>
              <p className="mt-2 text-center text-xs text-muted-foreground">
                يمكنك إلغاء الاشتراك في أي وقت
              </p>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
