'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { X, TrendingUp, TrendingDown, Eye, Heart, Users, DollarSign, Play, Calendar, ChevronLeft, ChevronRight, ArrowUpRight, Wallet } from 'lucide-react'
import { formatNumber, formatCurrency, videos } from '@/lib/data'
import { cn } from '@/lib/utils'
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from 'recharts'

interface CreatorStatsProps {
  onClose: () => void
}

const viewsData = [
  { day: 'سبت', views: 12400 },
  { day: 'أحد', views: 18200 },
  { day: 'اثنين', views: 15600 },
  { day: 'ثلاثاء', views: 22100 },
  { day: 'أربعاء', views: 19800 },
  { day: 'خميس', views: 28500 },
  { day: 'جمعة', views: 35200 },
]

const earningsData = [
  { day: 'سبت', earnings: 124 },
  { day: 'أحد', earnings: 182 },
  { day: 'اثنين', earnings: 156 },
  { day: 'ثلاثاء', earnings: 221 },
  { day: 'أربعاء', earnings: 198 },
  { day: 'خميس', earnings: 285 },
  { day: 'جمعة', earnings: 352 },
]

const audienceData = [
  { name: 'السعودية', value: 45, color: 'oklch(0.7 0.25 330)' },
  { name: 'الإمارات', value: 20, color: 'oklch(0.75 0.18 195)' },
  { name: 'مصر', value: 15, color: 'oklch(0.7 0.2 145)' },
  { name: 'الكويت', value: 12, color: 'oklch(0.8 0.18 85)' },
  { name: 'أخرى', value: 8, color: 'oklch(0.65 0.22 280)' },
]

const ageData = [
  { age: '13-17', percentage: 15 },
  { age: '18-24', percentage: 35 },
  { age: '25-34', percentage: 30 },
  { age: '35-44', percentage: 15 },
  { age: '45+', percentage: 5 },
]

type Period = '7d' | '30d' | '90d' | 'all'
type Tab = 'overview' | 'content' | 'audience' | 'earnings'

export function CreatorStats({ onClose }: CreatorStatsProps) {
  const [period, setPeriod] = useState<Period>('7d')
  const [activeTab, setActiveTab] = useState<Tab>('overview')
  
  const stats = {
    totalViews: 1520000,
    viewsChange: 12.5,
    totalLikes: 234000,
    likesChange: 8.3,
    totalFollowers: 45600,
    followersChange: 15.2,
    totalEarnings: 12450,
    earningsChange: 22.1,
  }
  
  const tabs = [
    { id: 'overview' as Tab, label: 'نظرة عامة' },
    { id: 'content' as Tab, label: 'المحتوى' },
    { id: 'audience' as Tab, label: 'الجمهور' },
    { id: 'earnings' as Tab, label: 'الأرباح' },
  ]
  
  const periods = [
    { id: '7d' as Period, label: '7 أيام' },
    { id: '30d' as Period, label: '30 يوم' },
    { id: '90d' as Period, label: '90 يوم' },
    { id: 'all' as Period, label: 'الكل' },
  ]
  
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 bg-background overflow-y-auto"
    >
      <div className="min-h-screen pb-20">
        {/* Header */}
        <div className="sticky top-0 bg-background/95 backdrop-blur-sm z-10 border-b border-border">
          <div className="p-4 pt-14 safe-area-top">
            <div className="flex items-center justify-between mb-4">
              <button onClick={onClose} className="p-2">
                <X className="w-6 h-6" />
              </button>
              <h1 className="text-xl font-bold">لوحة المبدعين</h1>
              <button className="p-2 bg-primary/20 rounded-full">
                <Wallet className="w-5 h-5 text-primary" />
              </button>
            </div>
            
            {/* Period selector */}
            <div className="flex gap-2 mb-4">
              {periods.map(p => (
                <button
                  key={p.id}
                  onClick={() => setPeriod(p.id)}
                  className={cn(
                    "flex-1 py-2 rounded-xl text-sm font-semibold transition-all",
                    period === p.id 
                      ? "bg-primary text-primary-foreground" 
                      : "bg-muted text-muted-foreground"
                  )}
                >
                  {p.label}
                </button>
              ))}
            </div>
            
            {/* Tabs */}
            <div className="flex gap-1 bg-muted rounded-xl p-1">
              {tabs.map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    "flex-1 py-2 rounded-lg text-sm font-semibold transition-all",
                    activeTab === tab.id 
                      ? "bg-card text-card-foreground shadow-sm" 
                      : "text-muted-foreground"
                  )}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </div>
        
        <div className="p-4 space-y-6">
          {activeTab === 'overview' && (
            <>
              {/* Stats cards */}
              <div className="grid grid-cols-2 gap-3">
                <StatCard
                  icon={Eye}
                  label="المشاهدات"
                  value={formatNumber(stats.totalViews)}
                  change={stats.viewsChange}
                  color="primary"
                />
                <StatCard
                  icon={Heart}
                  label="الإعجابات"
                  value={formatNumber(stats.totalLikes)}
                  change={stats.likesChange}
                  color="destructive"
                />
                <StatCard
                  icon={Users}
                  label="المتابعين"
                  value={formatNumber(stats.totalFollowers)}
                  change={stats.followersChange}
                  color="accent"
                />
                <StatCard
                  icon={DollarSign}
                  label="الأرباح"
                  value={formatCurrency(stats.totalEarnings)}
                  change={stats.earningsChange}
                  color="success"
                />
              </div>
              
              {/* Views chart */}
              <div className="bg-card rounded-2xl p-4">
                <h3 className="font-bold text-card-foreground mb-4">المشاهدات</h3>
                <div className="h-48">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={viewsData}>
                      <defs>
                        <linearGradient id="viewsGradient" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="oklch(0.7 0.25 330)" stopOpacity={0.3} />
                          <stop offset="100%" stopColor="oklch(0.7 0.25 330)" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.25 0 0)" />
                      <XAxis dataKey="day" stroke="oklch(0.65 0 0)" fontSize={12} />
                      <YAxis stroke="oklch(0.65 0 0)" fontSize={12} tickFormatter={(v) => formatNumber(v)} />
                      <Tooltip 
                        contentStyle={{ 
                          backgroundColor: 'oklch(0.12 0 0)', 
                          border: 'none', 
                          borderRadius: '12px',
                          color: 'oklch(0.98 0 0)'
                        }}
                        formatter={(value: number) => [formatNumber(value), 'مشاهدة']}
                      />
                      <Area 
                        type="monotone" 
                        dataKey="views" 
                        stroke="oklch(0.7 0.25 330)" 
                        strokeWidth={2}
                        fill="url(#viewsGradient)" 
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </>
          )}
          
          {activeTab === 'content' && (
            <>
              {/* Top videos */}
              <div>
                <h3 className="font-bold text-foreground mb-4">أفضل الفيديوهات</h3>
                <div className="space-y-3">
                  {videos.slice(0, 5).map((video, idx) => (
                    <div key={video.id} className="flex gap-3 p-3 bg-card rounded-2xl">
                      <div className="relative">
                        <div className={cn(
                          "w-20 h-28 rounded-xl bg-gradient-to-b flex items-end p-2",
                          video.color
                        )}>
                          <Play className="w-4 h-4" fill="white" />
                        </div>
                        <span className="absolute top-1 right-1 w-6 h-6 bg-background/80 rounded-full flex items-center justify-center text-xs font-bold">
                          {idx + 1}
                        </span>
                      </div>
                      <div className="flex-1">
                        <h4 className="font-semibold text-card-foreground line-clamp-1">{video.title}</h4>
                        <p className="text-xs text-muted-foreground mt-1">{video.description}</p>
                        <div className="flex gap-4 mt-2 text-xs text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <Eye className="w-3 h-3" />
                            {formatNumber(video.views)}
                          </span>
                          <span className="flex items-center gap-1">
                            <Heart className="w-3 h-3" />
                            {formatNumber(video.likes)}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}
          
          {activeTab === 'audience' && (
            <>
              {/* Geographic distribution */}
              <div className="bg-card rounded-2xl p-4">
                <h3 className="font-bold text-card-foreground mb-4">التوزيع الجغرافي</h3>
                <div className="flex items-center gap-4">
                  <div className="w-32 h-32">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={audienceData}
                          cx="50%"
                          cy="50%"
                          innerRadius={30}
                          outerRadius={50}
                          dataKey="value"
                        >
                          {audienceData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="flex-1 space-y-2">
                    {audienceData.map(item => (
                      <div key={item.name} className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                          <span className="text-sm text-card-foreground">{item.name}</span>
                        </div>
                        <span className="text-sm font-semibold text-card-foreground">{item.value}%</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              
              {/* Age distribution */}
              <div className="bg-card rounded-2xl p-4">
                <h3 className="font-bold text-card-foreground mb-4">الفئات العمرية</h3>
                <div className="h-40">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={ageData} layout="vertical">
                      <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.25 0 0)" />
                      <XAxis type="number" stroke="oklch(0.65 0 0)" fontSize={12} />
                      <YAxis dataKey="age" type="category" stroke="oklch(0.65 0 0)" fontSize={12} width={50} />
                      <Tooltip 
                        contentStyle={{ 
                          backgroundColor: 'oklch(0.12 0 0)', 
                          border: 'none', 
                          borderRadius: '12px',
                          color: 'oklch(0.98 0 0)'
                        }}
                        formatter={(value: number) => [`${value}%`, 'نسبة']}
                      />
                      <Bar dataKey="percentage" fill="oklch(0.75 0.18 195)" radius={[0, 4, 4, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </>
          )}
          
          {activeTab === 'earnings' && (
            <>
              {/* Total earnings */}
              <div className="bg-gradient-to-br from-success/20 to-accent/20 rounded-2xl p-6 text-center">
                <div className="text-sm text-foreground/70 mb-1">إجمالي الأرباح</div>
                <div className="text-4xl font-black text-foreground mb-2">{formatCurrency(stats.totalEarnings)}</div>
                <div className="flex items-center justify-center gap-1 text-success">
                  <TrendingUp className="w-4 h-4" />
                  <span className="text-sm font-semibold">+{stats.earningsChange}% هذا الأسبوع</span>
                </div>
              </div>
              
              {/* Earnings breakdown */}
              <div className="bg-card rounded-2xl p-4">
                <h3 className="font-bold text-card-foreground mb-4">مصادر الأرباح</h3>
                <div className="space-y-3">
                  <EarningsRow label="الهدايا" amount={6200} percentage={50} color="warning" />
                  <EarningsRow label="الإعلانات" amount={3700} percentage={30} color="primary" />
                  <EarningsRow label="الاشتراكات" amount={1800} percentage={14} color="accent" />
                  <EarningsRow label="المتجر" amount={750} percentage={6} color="success" />
                </div>
              </div>
              
              {/* Earnings chart */}
              <div className="bg-card rounded-2xl p-4">
                <h3 className="font-bold text-card-foreground mb-4">الأرباح اليومية</h3>
                <div className="h-48">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={earningsData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.25 0 0)" />
                      <XAxis dataKey="day" stroke="oklch(0.65 0 0)" fontSize={12} />
                      <YAxis stroke="oklch(0.65 0 0)" fontSize={12} tickFormatter={(v) => `${v} ر.س`} />
                      <Tooltip 
                        contentStyle={{ 
                          backgroundColor: 'oklch(0.12 0 0)', 
                          border: 'none', 
                          borderRadius: '12px',
                          color: 'oklch(0.98 0 0)'
                        }}
                        formatter={(value: number) => [formatCurrency(value), 'أرباح']}
                      />
                      <Line 
                        type="monotone" 
                        dataKey="earnings" 
                        stroke="oklch(0.7 0.2 145)" 
                        strokeWidth={2}
                        dot={{ fill: 'oklch(0.7 0.2 145)', strokeWidth: 0 }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>
              
              {/* Withdraw button */}
              <button className="w-full py-4 bg-success text-success-foreground rounded-2xl font-bold text-lg flex items-center justify-center gap-2">
                <Wallet className="w-5 h-5" />
                سحب الأرباح
              </button>
            </>
          )}
        </div>
      </div>
    </motion.div>
  )
}

interface StatCardProps {
  icon: React.ElementType
  label: string
  value: string
  change: number
  color: 'primary' | 'destructive' | 'accent' | 'success'
}

function StatCard({ icon: Icon, label, value, change, color }: StatCardProps) {
  const isPositive = change >= 0
  const colorClasses = {
    primary: 'bg-primary/10 text-primary',
    destructive: 'bg-destructive/10 text-destructive',
    accent: 'bg-accent/10 text-accent',
    success: 'bg-success/10 text-success',
  }
  
  return (
    <div className="bg-card rounded-2xl p-4">
      <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center mb-3", colorClasses[color])}>
        <Icon className="w-5 h-5" />
      </div>
      <div className="text-sm text-muted-foreground">{label}</div>
      <div className="text-xl font-bold text-card-foreground mt-1">{value}</div>
      <div className={cn(
        "flex items-center gap-1 mt-2 text-xs font-semibold",
        isPositive ? "text-success" : "text-destructive"
      )}>
        {isPositive ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
        <span>{isPositive ? '+' : ''}{change}%</span>
      </div>
    </div>
  )
}

interface EarningsRowProps {
  label: string
  amount: number
  percentage: number
  color: 'warning' | 'primary' | 'accent' | 'success'
}

function EarningsRow({ label, amount, percentage, color }: EarningsRowProps) {
  const colorClasses = {
    warning: 'bg-warning',
    primary: 'bg-primary',
    accent: 'bg-accent',
    success: 'bg-success',
  }
  
  return (
    <div>
      <div className="flex items-center justify-between mb-1">
        <span className="text-sm text-card-foreground">{label}</span>
        <span className="text-sm font-semibold text-card-foreground">{formatCurrency(amount)}</span>
      </div>
      <div className="h-2 bg-muted rounded-full overflow-hidden">
        <div 
          className={cn("h-full rounded-full", colorClasses[color])}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  )
}
