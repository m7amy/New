'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  Settings,
  Share2,
  Grid3X3,
  Bookmark,
  Heart,
  Lock,
  BadgeCheck,
  Edit,
  Play,
  Eye,
  BarChart3,
  Crown,
} from 'lucide-react'
import { formatNumber } from '@/lib/data'
import { videos } from '@/lib/data'

interface ProfilePageProps {
  onOpenSettings: () => void
  onOpenDashboard: () => void
  onOpenSubscription: () => void
  onVideoSelect: (index: number) => void
}

type Tab = 'videos' | 'saved' | 'liked' | 'private'

export function ProfilePage({
  onOpenSettings,
  onOpenDashboard,
  onOpenSubscription,
  onVideoSelect,
}: ProfilePageProps) {
  const [activeTab, setActiveTab] = useState<Tab>('videos')

  const stats = {
    following: 234,
    followers: 125400,
    likes: 2450000,
  }

  const tabs: { id: Tab; icon: typeof Grid3X3; label: string }[] = [
    { id: 'videos', icon: Grid3X3, label: 'فيديوهات' },
    { id: 'saved', icon: Bookmark, label: 'محفوظ' },
    { id: 'liked', icon: Heart, label: 'إعجاب' },
    { id: 'private', icon: Lock, label: 'خاص' },
  ]

  const userVideos = videos.slice(0, 6)

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <div className="flex items-center justify-between p-4">
        <button
          onClick={onOpenDashboard}
          className="flex h-10 w-10 items-center justify-center rounded-full bg-muted"
        >
          <BarChart3 className="h-5 w-5" />
        </button>
        <h1 className="text-lg font-bold">@mohammed_creator</h1>
        <button
          onClick={onOpenSettings}
          className="flex h-10 w-10 items-center justify-center rounded-full bg-muted"
        >
          <Settings className="h-5 w-5" />
        </button>
      </div>

      {/* Profile Info */}
      <div className="px-4 text-center">
        {/* Avatar */}
        <div className="relative mx-auto w-fit">
          <div className="flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-primary to-accent text-4xl font-bold text-white">
            م
          </div>
          <button className="absolute -bottom-1 -right-1 flex h-8 w-8 items-center justify-center rounded-full bg-primary text-white shadow-lg">
            <Edit className="h-4 w-4" />
          </button>
        </div>

        {/* Name */}
        <div className="mt-4 flex items-center justify-center gap-2">
          <h2 className="text-xl font-bold">محمد المبدع</h2>
          <BadgeCheck className="h-5 w-5 fill-accent text-accent-foreground" />
        </div>

        {/* Bio */}
        <p className="mt-2 text-sm text-muted-foreground">
          مبدع محتوى | مصور | مسافر
        </p>

        {/* Stats */}
        <div className="mt-4 flex justify-center gap-8">
          <div className="text-center">
            <div className="text-lg font-bold">{stats.following}</div>
            <div className="text-xs text-muted-foreground">متابَع</div>
          </div>
          <div className="text-center">
            <div className="text-lg font-bold">{formatNumber(stats.followers)}</div>
            <div className="text-xs text-muted-foreground">متابِع</div>
          </div>
          <div className="text-center">
            <div className="text-lg font-bold">{formatNumber(stats.likes)}</div>
            <div className="text-xs text-muted-foreground">إعجاب</div>
          </div>
        </div>

        {/* Actions */}
        <div className="mt-4 flex justify-center gap-3">
          <button className="rounded-lg bg-muted px-6 py-2.5 font-medium">
            تعديل الملف
          </button>
          <button className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted">
            <Share2 className="h-5 w-5" />
          </button>
          <button
            onClick={onOpenSubscription}
            className="flex items-center gap-2 rounded-lg bg-gradient-to-r from-amber-500 to-orange-500 px-4 py-2.5 font-medium text-white"
          >
            <Crown className="h-4 w-4" />
            Premium
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="mt-6 border-b border-border">
        <div className="flex">
          {tabs.map((tab) => {
            const Icon = tab.icon
            const isActive = activeTab === tab.id
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`relative flex-1 py-3 ${
                  isActive ? 'text-foreground' : 'text-muted-foreground'
                }`}
              >
                <div className="flex flex-col items-center gap-1">
                  <Icon className="h-5 w-5" />
                  <span className="text-[10px]">{tab.label}</span>
                </div>
                {isActive && (
                  <motion.div
                    layoutId="profileTab"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-foreground"
                  />
                )}
              </button>
            )
          })}
        </div>
      </div>

      {/* Content Grid */}
      <div className="grid grid-cols-3 gap-0.5 p-0.5">
        {userVideos.map((video, index) => (
          <motion.button
            key={video.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: index * 0.05 }}
            onClick={() => onVideoSelect(index)}
            className="relative aspect-[9/16]"
          >
            <div
              className={`absolute inset-0 bg-gradient-to-b ${video.color}`}
            />
            <div className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity hover:opacity-100">
              <Play className="h-8 w-8 text-white" />
            </div>
            <div className="absolute bottom-1 left-1 flex items-center gap-1 text-xs text-white">
              <Eye className="h-3 w-3" />
              {formatNumber(video.views)}
            </div>
          </motion.button>
        ))}
      </div>

      {/* Empty State for other tabs */}
      {activeTab !== 'videos' && (
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-muted">
            {activeTab === 'saved' && <Bookmark className="h-8 w-8 text-muted-foreground" />}
            {activeTab === 'liked' && <Heart className="h-8 w-8 text-muted-foreground" />}
            {activeTab === 'private' && <Lock className="h-8 w-8 text-muted-foreground" />}
          </div>
          <h3 className="font-bold">لا يوجد محتوى</h3>
          <p className="mt-1 text-sm text-muted-foreground">
            {activeTab === 'saved' && 'الفيديوهات المحفوظة ستظهر هنا'}
            {activeTab === 'liked' && 'الفيديوهات التي أعجبتك ستظهر هنا'}
            {activeTab === 'private' && 'الفيديوهات الخاصة ستظهر هنا'}
          </p>
        </div>
      )}
    </div>
  )
}
