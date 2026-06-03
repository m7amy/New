'use client'

import { motion } from 'framer-motion'
import {
  TrendingUp,
  Eye,
  Heart,
  Users,
  DollarSign,
  Coins,
  ArrowUpRight,
  ArrowDownRight,
  Play,
  BarChart3,
} from 'lucide-react'
import { formatNumber, formatCurrency } from '@/lib/data'

interface CreatorDashboardProps {
  stats: {
    totalViews: number
    totalLikes: number
    totalFollowers: number
    totalEarnings: number
    coins: number
    viewsChange: number
    likesChange: number
    followersChange: number
    earningsChange: number
    topVideos: { title: string; views: number; earnings: number }[]
    recentActivity: { type: string; amount: number; time: string }[]
  }
}

export function CreatorDashboard({ stats }: CreatorDashboardProps) {
  const statCards = [
    {
      label: 'المشاهدات',
      value: formatNumber(stats.totalViews),
      change: stats.viewsChange,
      icon: Eye,
      color: 'from-blue-500 to-cyan-500',
    },
    {
      label: 'الإعجابات',
      value: formatNumber(stats.totalLikes),
      change: stats.likesChange,
      icon: Heart,
      color: 'from-pink-500 to-rose-500',
    },
    {
      label: 'المتابعين',
      value: formatNumber(stats.totalFollowers),
      change: stats.followersChange,
      icon: Users,
      color: 'from-violet-500 to-purple-500',
    },
    {
      label: 'الأرباح',
      value: formatCurrency(stats.totalEarnings),
      change: stats.earningsChange,
      icon: DollarSign,
      color: 'from-emerald-500 to-teal-500',
    },
  ]

  return (
    <div className="min-h-screen bg-background pb-24 pt-4">
      {/* Header */}
      <div className="mb-6 px-4">
        <h1 className="text-2xl font-bold">لوحة التحكم</h1>
        <p className="text-sm text-muted-foreground">مرحباً بك، إليك إحصائياتك</p>
      </div>

      {/* Coins Balance */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mx-4 mb-6 overflow-hidden rounded-2xl bg-gradient-to-br from-amber-500 via-amber-600 to-orange-600 p-4"
      >
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2 text-amber-100">
              <Coins className="h-5 w-5" />
              <span className="text-sm">رصيد العملات</span>
            </div>
            <div className="mt-1 text-3xl font-bold text-white">
              {stats.coins.toLocaleString('ar-SA')}
            </div>
          </div>
          <button className="rounded-full bg-white/20 px-4 py-2 text-sm font-bold text-white backdrop-blur-sm">
            سحب الأرباح
          </button>
        </div>
      </motion.div>

      {/* Stats Grid */}
      <div className="mb-6 grid grid-cols-2 gap-3 px-4">
        {statCards.map((stat, index) => {
          const Icon = stat.icon
          const isPositive = stat.change >= 0
          return (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="rounded-2xl bg-card p-4"
            >
              <div className="flex items-center justify-between">
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${stat.color}`}
                >
                  <Icon className="h-5 w-5 text-white" />
                </div>
                <div
                  className={`flex items-center gap-0.5 text-xs ${
                    isPositive ? 'text-green-500' : 'text-red-500'
                  }`}
                >
                  {isPositive ? (
                    <ArrowUpRight className="h-3 w-3" />
                  ) : (
                    <ArrowDownRight className="h-3 w-3" />
                  )}
                  {Math.abs(stat.change)}%
                </div>
              </div>
              <div className="mt-3 text-xl font-bold">{stat.value}</div>
              <div className="text-xs text-muted-foreground">{stat.label}</div>
            </motion.div>
          )
        })}
      </div>

      {/* Chart Placeholder */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="mx-4 mb-6 rounded-2xl bg-card p-4"
      >
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-bold">تحليل الأداء</h2>
          <select className="rounded-lg bg-muted px-3 py-1.5 text-sm outline-none">
            <option>آخر 7 أيام</option>
            <option>آخر 30 يوم</option>
            <option>آخر 3 أشهر</option>
          </select>
        </div>
        <div className="flex h-40 items-end justify-around gap-2">
          {[65, 45, 80, 55, 90, 70, 85].map((height, i) => (
            <motion.div
              key={i}
              initial={{ height: 0 }}
              animate={{ height: `${height}%` }}
              transition={{ delay: 0.5 + i * 0.1, duration: 0.5 }}
              className="w-8 rounded-t-lg bg-gradient-to-t from-primary/50 to-primary"
            />
          ))}
        </div>
        <div className="mt-2 flex justify-around text-xs text-muted-foreground">
          {['سبت', 'أحد', 'إثنين', 'ثلاثاء', 'أربعاء', 'خميس', 'جمعة'].map((day) => (
            <span key={day}>{day}</span>
          ))}
        </div>
      </motion.div>

      {/* Top Videos */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="mx-4 mb-6 rounded-2xl bg-card p-4"
      >
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-bold">أفضل الفيديوهات</h2>
          <BarChart3 className="h-5 w-5 text-muted-foreground" />
        </div>
        <div className="space-y-3">
          {stats.topVideos.map((video, index) => (
            <div
              key={index}
              className="flex items-center gap-3 rounded-xl bg-muted/50 p-3"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br from-primary/50 to-accent/50">
                <Play className="h-5 w-5 text-white" />
              </div>
              <div className="flex-1">
                <div className="font-medium">{video.title}</div>
                <div className="flex items-center gap-3 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Eye className="h-3 w-3" />
                    {formatNumber(video.views)}
                  </span>
                  <span className="flex items-center gap-1 text-green-500">
                    <DollarSign className="h-3 w-3" />
                    {formatCurrency(video.earnings)}
                  </span>
                </div>
              </div>
              <TrendingUp className="h-5 w-5 text-green-500" />
            </div>
          ))}
        </div>
      </motion.div>

      {/* Recent Activity */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        className="mx-4 rounded-2xl bg-card p-4"
      >
        <h2 className="mb-4 font-bold">النشاط الأخير</h2>
        <div className="space-y-3">
          {stats.recentActivity.map((activity, index) => (
            <div
              key={index}
              className="flex items-center justify-between border-b border-border pb-3 last:border-0 last:pb-0"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                  <Coins className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <div className="text-sm font-medium">{activity.type}</div>
                  <div className="text-xs text-muted-foreground">{activity.time}</div>
                </div>
              </div>
              <div className="font-bold text-green-500">
                +{formatCurrency(activity.amount)}
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  )
}
