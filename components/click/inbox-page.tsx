'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  Bell,
  MessageCircle,
  Heart,
  UserPlus,
  AtSign,
  Settings,
  Check,
  CheckCheck,
} from 'lucide-react'

type Tab = 'all' | 'messages'

const notifications = [
  {
    id: '1',
    type: 'like',
    user: 'سارة',
    avatar: 'S',
    message: 'أعجبت بفيديوهك',
    time: '2 دقيقة',
    isNew: true,
  },
  {
    id: '2',
    type: 'follow',
    user: 'علي',
    avatar: 'ع',
    message: 'بدأ بمتابعتك',
    time: '15 دقيقة',
    isNew: true,
  },
  {
    id: '3',
    type: 'comment',
    user: 'نور',
    avatar: 'ن',
    message: 'علق على فيديوهك: "رائع جداً!"',
    time: '1 ساعة',
    isNew: true,
  },
  {
    id: '4',
    type: 'mention',
    user: 'ليان',
    avatar: 'ل',
    message: 'ذكرك في تعليق',
    time: '3 ساعة',
    isNew: false,
  },
  {
    id: '5',
    type: 'like',
    user: 'محمد',
    avatar: 'م',
    message: 'أعجب بتعليقك',
    time: '5 ساعة',
    isNew: false,
  },
]

const messages = [
  {
    id: '1',
    user: 'سارة',
    avatar: 'S',
    lastMessage: 'شكراً على الدعم!',
    time: '2 دقيقة',
    unread: 2,
    isOnline: true,
  },
  {
    id: '2',
    user: 'علي',
    avatar: 'ع',
    lastMessage: 'هل يمكننا التعاون؟',
    time: '1 ساعة',
    unread: 0,
    isOnline: true,
  },
  {
    id: '3',
    user: 'نور',
    avatar: 'ن',
    lastMessage: 'أحببت الفيديو الأخير',
    time: '3 ساعة',
    unread: 1,
    isOnline: false,
  },
  {
    id: '4',
    user: 'ليان',
    avatar: 'ل',
    lastMessage: 'متى الفيديو القادم؟',
    time: '1 يوم',
    unread: 0,
    isOnline: false,
  },
]

export function InboxPage() {
  const [activeTab, setActiveTab] = useState<Tab>('all')

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'like':
        return <Heart className="h-4 w-4 fill-red-500 text-red-500" />
      case 'follow':
        return <UserPlus className="h-4 w-4 text-primary" />
      case 'comment':
        return <MessageCircle className="h-4 w-4 text-accent" />
      case 'mention':
        return <AtSign className="h-4 w-4 text-amber-500" />
      default:
        return <Bell className="h-4 w-4" />
    }
  }

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <div className="flex items-center justify-between p-4">
        <h1 className="text-xl font-bold">صندوق الوارد</h1>
        <button className="flex h-10 w-10 items-center justify-center rounded-full bg-muted">
          <Settings className="h-5 w-5" />
        </button>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-border">
        <button
          onClick={() => setActiveTab('all')}
          className={`relative flex-1 py-3 text-center font-medium ${
            activeTab === 'all' ? 'text-foreground' : 'text-muted-foreground'
          }`}
        >
          النشاط
          {activeTab === 'all' && (
            <motion.div
              layoutId="inboxTab"
              className="absolute bottom-0 left-0 right-0 h-0.5 bg-foreground"
            />
          )}
        </button>
        <button
          onClick={() => setActiveTab('messages')}
          className={`relative flex-1 py-3 text-center font-medium ${
            activeTab === 'messages' ? 'text-foreground' : 'text-muted-foreground'
          }`}
        >
          الرسائل
          {messages.filter((m) => m.unread > 0).length > 0 && (
            <span className="absolute right-1/4 top-2 h-2 w-2 rounded-full bg-red-500" />
          )}
          {activeTab === 'messages' && (
            <motion.div
              layoutId="inboxTab"
              className="absolute bottom-0 left-0 right-0 h-0.5 bg-foreground"
            />
          )}
        </button>
      </div>

      {/* Content */}
      {activeTab === 'all' ? (
        <div className="divide-y divide-border">
          {notifications.map((notification, index) => (
            <motion.div
              key={notification.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
              className={`flex items-center gap-3 p-4 ${
                notification.isNew ? 'bg-primary/5' : ''
              }`}
            >
              <div className="relative">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-primary/50 to-accent/50 text-lg font-bold text-white">
                  {notification.avatar}
                </div>
                <div className="absolute -bottom-1 -right-1 flex h-6 w-6 items-center justify-center rounded-full bg-card">
                  {getNotificationIcon(notification.type)}
                </div>
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-1">
                  <span className="font-semibold">{notification.user}</span>
                  <span className="text-sm text-muted-foreground">{notification.message}</span>
                </div>
                <div className="text-xs text-muted-foreground">{notification.time}</div>
              </div>
              {notification.isNew && (
                <div className="h-2 w-2 rounded-full bg-primary" />
              )}
            </motion.div>
          ))}
        </div>
      ) : (
        <div className="divide-y divide-border">
          {messages.map((message, index) => (
            <motion.button
              key={message.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
              className="flex w-full items-center gap-3 p-4 text-right"
            >
              <div className="relative">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-primary/50 to-accent/50 text-xl font-bold text-white">
                  {message.avatar}
                </div>
                {message.isOnline && (
                  <div className="absolute bottom-0 right-0 h-4 w-4 rounded-full border-2 border-card bg-green-500" />
                )}
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <span className="font-semibold">{message.user}</span>
                  <span className="text-xs text-muted-foreground">{message.time}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground line-clamp-1">
                    {message.lastMessage}
                  </span>
                  {message.unread > 0 ? (
                    <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1.5 text-xs font-bold text-white">
                      {message.unread}
                    </span>
                  ) : (
                    <CheckCheck className="h-4 w-4 text-accent" />
                  )}
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      )}
    </div>
  )
}
