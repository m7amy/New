'use client'

import { Home, Search, Plus, MessageCircle, User, Radio, Crown, BarChart3 } from 'lucide-react'
import { cn } from '@/lib/utils'

type Tab = 'home' | 'discover' | 'create' | 'inbox' | 'profile' | 'live' | 'premium' | 'stats'

interface BottomNavProps {
  activeTab: Tab
  onTabChange: (tab: Tab) => void
}

export function BottomNav({ activeTab, onTabChange }: BottomNavProps) {
  const tabs = [
    { id: 'home' as Tab, icon: Home, label: 'الرئيسية' },
    { id: 'discover' as Tab, icon: Search, label: 'استكشاف' },
    { id: 'create' as Tab, icon: Plus, label: 'إنشاء', special: true },
    { id: 'inbox' as Tab, icon: MessageCircle, label: 'الرسائل' },
    { id: 'profile' as Tab, icon: User, label: 'الملف' },
  ]
  
  return (
    <nav className="fixed bottom-0 right-0 left-0 bg-card/95 backdrop-blur-lg border-t border-border safe-area-bottom z-30">
      <div className="flex items-center justify-around py-2">
        {tabs.map(tab => {
          const Icon = tab.icon
          const isActive = activeTab === tab.id
          
          if (tab.special) {
            return (
              <button
                key={tab.id}
                onClick={() => onTabChange(tab.id)}
                className="relative -mt-6"
              >
                <div className="w-14 h-14 bg-gradient-to-br from-primary via-accent to-success rounded-2xl flex items-center justify-center shadow-lg glow-primary">
                  <Icon className="w-7 h-7 text-primary-foreground" />
                </div>
              </button>
            )
          }
          
          return (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={cn(
                "flex flex-col items-center gap-1 px-3 py-2 transition-all",
                isActive ? "text-primary" : "text-muted-foreground"
              )}
            >
              <Icon className={cn("w-6 h-6", isActive && "scale-110")} />
              <span className="text-[10px]">{tab.label}</span>
            </button>
          )
        })}
      </div>
    </nav>
  )
}

interface TopNavProps {
  onOpenLive: () => void
  onOpenPremium: () => void
  onOpenStats: () => void
}

export function TopNav({ onOpenLive, onOpenPremium, onOpenStats }: TopNavProps) {
  return (
    <header className="fixed top-0 right-0 left-0 z-30 safe-area-top">
      <div className="flex items-center justify-between px-4 py-3 bg-gradient-to-b from-background/80 to-transparent">
        <div className="flex items-center gap-3">
          <h1 className="text-2xl font-black gradient-text">Click</h1>
        </div>
        
        <div className="flex items-center gap-2">
          <button 
            onClick={onOpenLive}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-destructive/20 rounded-full"
          >
            <Radio className="w-4 h-4 text-destructive animate-pulse" />
            <span className="text-xs font-semibold text-destructive">LIVE</span>
          </button>
          
          <button 
            onClick={onOpenStats}
            className="p-2 bg-background/30 backdrop-blur-sm rounded-full"
          >
            <BarChart3 className="w-5 h-5 text-foreground" />
          </button>
          
          <button 
            onClick={onOpenPremium}
            className="p-2 bg-warning/20 rounded-full"
          >
            <Crown className="w-5 h-5 text-warning" />
          </button>
        </div>
      </div>
    </header>
  )
}
