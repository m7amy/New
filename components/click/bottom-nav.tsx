'use client'

import { motion } from 'framer-motion'
import { Home, Search, Plus, MessageCircle, User } from 'lucide-react'

type Tab = 'home' | 'explore' | 'create' | 'inbox' | 'profile'

interface BottomNavProps {
  activeTab: Tab
  onTabChange: (tab: Tab) => void
  unreadCount?: number
}

export function BottomNav({ activeTab, onTabChange, unreadCount = 0 }: BottomNavProps) {
  const tabs: { id: Tab; icon: typeof Home; label: string }[] = [
    { id: 'home', icon: Home, label: 'الرئيسية' },
    { id: 'explore', icon: Search, label: 'استكشف' },
    { id: 'create', icon: Plus, label: '' },
    { id: 'inbox', icon: MessageCircle, label: 'الرسائل' },
    { id: 'profile', icon: User, label: 'أنا' },
  ]

  return (
    <nav className="safe-area-bottom fixed bottom-0 left-0 right-0 z-40 border-t border-border/30 bg-background/95 backdrop-blur-lg">
      <div className="flex items-center justify-around py-2">
        {tabs.map((tab) => {
          const Icon = tab.icon
          const isCreate = tab.id === 'create'
          const isActive = activeTab === tab.id

          return (
            <motion.button
              key={tab.id}
              whileTap={{ scale: 0.9 }}
              onClick={() => onTabChange(tab.id)}
              className={`relative flex flex-col items-center gap-0.5 px-4 py-1 ${
                isActive ? 'text-foreground' : 'text-muted-foreground'
              }`}
            >
              {isCreate ? (
                <div className="flex h-10 w-14 items-center justify-center rounded-lg bg-gradient-to-r from-primary to-accent shadow-lg shadow-primary/30">
                  <Icon className="h-6 w-6 text-white" strokeWidth={2.5} />
                </div>
              ) : (
                <>
                  <div className="relative">
                    <Icon
                      className={`h-6 w-6 ${isActive ? 'fill-current' : ''}`}
                      strokeWidth={isActive ? 2.5 : 2}
                    />
                    {tab.id === 'inbox' && unreadCount > 0 && (
                      <span className="absolute -right-2 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-red-500 px-1 text-[10px] font-bold text-white">
                        {unreadCount > 99 ? '99+' : unreadCount}
                      </span>
                    )}
                  </div>
                  <span className="text-[10px] font-medium">{tab.label}</span>
                  {isActive && (
                    <motion.div
                      layoutId="activeTab"
                      className="absolute -bottom-1 h-0.5 w-6 rounded-full bg-foreground"
                    />
                  )}
                </>
              )}
            </motion.button>
          )
        })}
      </div>
    </nav>
  )
}
