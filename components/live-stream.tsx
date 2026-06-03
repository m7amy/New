'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Users, Gift, Heart, MessageCircle, Share2, MoreHorizontal, Mic, MicOff, Video, VideoOff, BadgeCheck, UserPlus, Bot, Sparkles, Languages } from 'lucide-react'
import { liveStreams, gifts, formatNumber, formatCurrency } from '@/lib/data'
import type { LiveStream, Gift as GiftType } from '@/lib/types'
import { cn } from '@/lib/utils'
import { AIChatPanel } from '@/components/ai/ai-chat-panel'
import { AIToolsPanel } from '@/components/ai/ai-tools-panel'
import { EmotionBadge } from '@/components/ai/emotion-badge'

interface LiveStreamViewProps {
  stream: LiveStream
  onClose: () => void
}

interface FloatingGift {
  id: string
  gift: GiftType
  x: number
}

interface ChatMessage {
  id: string
  user: string
  text: string
  isGift?: boolean
  gift?: GiftType
}

export function LiveStreamView({ stream, onClose }: LiveStreamViewProps) {
  const [viewers, setViewers] = useState(stream.viewers)
  const [isFollowing, setIsFollowing] = useState(false)
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: '1', user: 'مها', text: 'مرحبا بالجميع' },
    { id: '2', user: 'خالد', text: 'البث رائع' },
    { id: '3', user: 'ريم', text: 'استمر' },
  ])
  const [newMessage, setNewMessage] = useState('')
  const [showGifts, setShowGifts] = useState(false)
  const [floatingGifts, setFloatingGifts] = useState<FloatingGift[]>([])
  const [totalGifts, setTotalGifts] = useState(stream.gifts)
  
  // AI Feature States
  const [showAIChat, setShowAIChat] = useState(false)
  const [showAITools, setShowAITools] = useState(false)
  const userId = 'user-' + Math.random().toString(36).slice(2, 9)
  const userName = 'أنت'
  
  // Simulate viewers changing
  useEffect(() => {
    const interval = setInterval(() => {
      setViewers(prev => prev + Math.floor(Math.random() * 10) - 3)
    }, 5000)
    return () => clearInterval(interval)
  }, [])
  
  // Simulate incoming messages
  useEffect(() => {
    const names = ['فهد', 'نورة', 'سارة', 'أحمد', 'ليان', 'محمد']
    const texts = ['رائع', 'استمر', 'ماشاء الله', 'حلو', 'يا سلام', 'نار']
    
    const interval = setInterval(() => {
      const newMsg: ChatMessage = {
        id: Date.now().toString(),
        user: names[Math.floor(Math.random() * names.length)],
        text: texts[Math.floor(Math.random() * texts.length)],
      }
      setMessages(prev => [...prev.slice(-20), newMsg])
    }, 3000)
    
    return () => clearInterval(interval)
  }, [])
  
  const sendMessage = () => {
    if (!newMessage.trim()) return
    setMessages(prev => [...prev, { id: Date.now().toString(), user: 'أنت', text: newMessage }])
    setNewMessage('')
  }
  
  const sendGift = (gift: GiftType) => {
    const floatingGift: FloatingGift = {
      id: Date.now().toString(),
      gift,
      x: Math.random() * 60 + 20,
    }
    setFloatingGifts(prev => [...prev, floatingGift])
    setTotalGifts(prev => prev + gift.price)
    setMessages(prev => [...prev, { 
      id: Date.now().toString(), 
      user: 'أنت', 
      text: `أرسل ${gift.name}`,
      isGift: true,
      gift
    }])
    
    setTimeout(() => {
      setFloatingGifts(prev => prev.filter(g => g.id !== floatingGift.id))
    }, 3000)
  }
  
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 bg-background"
    >
      {/* Live video area */}
      <div className="absolute inset-0 bg-gradient-to-b from-destructive/30 via-primary/20 to-background">
        {/* Floating gifts */}
        <AnimatePresence>
          {floatingGifts.map(fg => (
            <motion.div
              key={fg.id}
              initial={{ y: '100%', x: `${fg.x}%`, opacity: 1, scale: 0.5 }}
              animate={{ y: '20%', opacity: 0, scale: 2 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 3, ease: 'easeOut' }}
              className="absolute text-5xl pointer-events-none"
            >
              {fg.gift.icon}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
      
      {/* Header */}
      <div className="absolute top-0 right-0 left-0 p-4 pt-14 safe-area-top">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center text-lg font-bold ring-2 ring-destructive">
                {stream.user[0]}
              </div>
              <span className="absolute -bottom-1 right-0 left-0 mx-auto w-fit px-1.5 py-0.5 bg-destructive text-[8px] font-bold rounded">
                LIVE
              </span>
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-bold text-foreground">{stream.user}</span>
                {stream.isVerified && <BadgeCheck className="w-4 h-4 text-accent" fill="currentColor" />}
              </div>
              <div className="flex items-center gap-2 text-xs text-foreground/70">
                <span className="flex items-center gap-1">
                  <Users className="w-3 h-3" />
                  {formatNumber(viewers)}
                </span>
                <span className="flex items-center gap-1">
                  <Gift className="w-3 h-3 text-warning" />
                  {formatNumber(totalGifts)}
                </span>
              </div>
            </div>
            <button
              onClick={() => setIsFollowing(!isFollowing)}
              className={cn(
                "px-3 py-1 rounded-full text-xs font-semibold transition-all",
                isFollowing ? "bg-muted text-foreground" : "bg-primary text-primary-foreground"
              )}
            >
              {isFollowing ? 'متابَع' : 'متابعة'}
            </button>
          </div>
          
          <button onClick={onClose} className="p-2 bg-background/30 backdrop-blur-sm rounded-full">
            <X className="w-6 h-6 text-foreground" />
          </button>
        </div>
        
        {/* Live title */}
        <div className="mt-4 bg-background/30 backdrop-blur-sm rounded-xl p-3">
          <h2 className="font-bold text-foreground">{stream.title}</h2>
        </div>
      </div>
      
      {/* Chat messages */}
      <div className="absolute bottom-32 right-4 left-4 max-h-64 overflow-y-auto hide-scrollbar">
        <div className="space-y-2">
          {messages.map(msg => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className={cn(
                "inline-flex flex-col gap-1 px-3 py-2 rounded-xl max-w-[85%]",
                msg.isGift ? "bg-warning/20" : "bg-background/40 backdrop-blur-sm"
              )}
            >
              <div className="flex items-center gap-2">
                <span className="font-semibold text-sm text-accent">{msg.user}:</span>
                {msg.isGift && <span className="text-lg">{msg.gift?.icon}</span>}
                <span className="text-sm text-foreground">{msg.text}</span>
              </div>
              {!msg.isGift && msg.text.length > 5 && (
                <EmotionBadge streamId={stream.id} text={msg.text} className="self-start" />
              )}
            </motion.div>
          ))}
        </div>
      </div>
      
      {/* AI Chat Panel */}
      <AIChatPanel
        streamId={stream.id}
        userId={userId}
        userName={userName}
        isOpen={showAIChat}
        onClose={() => setShowAIChat(false)}
      />
      
      {/* AI Tools Panel */}
      <AIToolsPanel
        streamId={stream.id}
        isOpen={showAITools}
        onClose={() => setShowAITools(false)}
        onTextGenerated={(text) => setNewMessage(text)}
      />
      
      {/* Bottom controls */}
      <div className="absolute bottom-0 right-0 left-0 p-4 safe-area-bottom">
        {/* Gift selector */}
        <AnimatePresence>
          {showGifts && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              className="mb-4 bg-card/95 backdrop-blur-sm rounded-2xl p-4"
            >
              <div className="grid grid-cols-4 gap-2">
                {gifts.slice(0, 8).map(gift => (
                  <button
                    key={gift.id}
                    onClick={() => sendGift(gift)}
                    className="flex flex-col items-center gap-1 p-2 rounded-xl hover:bg-muted transition-colors"
                  >
                    <span className="text-2xl">{gift.icon}</span>
                    <span className="text-[10px] text-muted-foreground">{gift.price}</span>
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
        
        {/* Input and actions */}
        <div className="flex gap-2">
          <input
            type="text"
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
            placeholder="أرسل رسالة..."
            className="flex-1 bg-card/80 backdrop-blur-sm border border-border rounded-full px-4 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
          />
          <button 
            onClick={() => setShowGifts(!showGifts)}
            className={cn(
              "p-3 rounded-full transition-all",
              showGifts ? "bg-warning text-warning-foreground" : "bg-warning/20 text-warning"
            )}
          >
            <Gift className="w-6 h-6" />
          </button>
          <button className="p-3 bg-destructive/20 text-destructive rounded-full">
            <Heart className="w-6 h-6" />
          </button>
        </div>
      </div>
      
      {/* Side actions */}
      <div className="absolute left-4 bottom-40 flex flex-col gap-3">
        {/* AI Chat Button */}
        <button 
          onClick={() => {
            setShowAIChat(!showAIChat)
            setShowAITools(false)
          }}
          className={cn(
            "p-3 rounded-full transition-all",
            showAIChat 
              ? "bg-gradient-to-br from-primary to-accent text-white shadow-lg shadow-primary/30" 
              : "bg-background/30 backdrop-blur-sm"
          )}
        >
          <Bot className="w-6 h-6" />
        </button>
        
        {/* AI Tools Button */}
        <button 
          onClick={() => {
            setShowAITools(!showAITools)
            setShowAIChat(false)
          }}
          className={cn(
            "p-3 rounded-full transition-all",
            showAITools 
              ? "bg-gradient-to-br from-accent to-success text-white shadow-lg shadow-accent/30" 
              : "bg-background/30 backdrop-blur-sm"
          )}
        >
          <Languages className="w-6 h-6" />
        </button>
        
        <button className="p-3 bg-background/30 backdrop-blur-sm rounded-full">
          <Share2 className="w-6 h-6 text-foreground" />
        </button>
        <button className="p-3 bg-background/30 backdrop-blur-sm rounded-full">
          <UserPlus className="w-6 h-6 text-foreground" />
        </button>
        <button className="p-3 bg-background/30 backdrop-blur-sm rounded-full">
          <MoreHorizontal className="w-6 h-6 text-foreground" />
        </button>
      </div>
    </motion.div>
  )
}

interface LiveListProps {
  onSelectStream: (stream: LiveStream) => void
  onClose: () => void
}

export function LiveList({ onSelectStream, onClose }: LiveListProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 bg-background"
    >
      <div className="p-4 pt-14 safe-area-top">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold text-foreground">البث المباشر</h1>
          <button onClick={onClose} className="p-2">
            <X className="w-6 h-6" />
          </button>
        </div>
        
        <div className="grid grid-cols-2 gap-4">
          {liveStreams.map(stream => (
            <button
              key={stream.id}
              onClick={() => onSelectStream(stream)}
              className="relative rounded-2xl overflow-hidden aspect-[3/4] bg-gradient-to-b from-destructive/30 via-primary/20 to-muted"
            >
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center text-2xl font-bold">
                  {stream.user[0]}
                </div>
              </div>
              
              <div className="absolute top-2 right-2 flex items-center gap-1 px-2 py-1 bg-destructive rounded-full">
                <span className="w-2 h-2 bg-white rounded-full animate-pulse" />
                <span className="text-[10px] font-bold text-destructive-foreground">LIVE</span>
              </div>
              
              <div className="absolute top-2 left-2 flex items-center gap-1 px-2 py-1 bg-background/50 backdrop-blur-sm rounded-full">
                <Users className="w-3 h-3" />
                <span className="text-[10px] font-semibold">{formatNumber(stream.viewers)}</span>
              </div>
              
              <div className="absolute bottom-0 right-0 left-0 p-3 bg-gradient-to-t from-background/90 to-transparent">
                <div className="flex items-center gap-1.5">
                  <span className="font-semibold text-sm text-foreground">{stream.user}</span>
                  {stream.isVerified && <BadgeCheck className="w-3 h-3 text-accent" fill="currentColor" />}
                </div>
                <p className="text-xs text-foreground/70 truncate mt-0.5">{stream.title}</p>
              </div>
            </button>
          ))}
        </div>
        
        {liveStreams.length === 0 && (
          <div className="text-center py-20">
            <div className="w-20 h-20 mx-auto bg-muted rounded-full flex items-center justify-center mb-4">
              <Video className="w-10 h-10 text-muted-foreground" />
            </div>
            <p className="text-muted-foreground">لا يوجد بث مباشر حاليا</p>
          </div>
        )}
      </div>
    </motion.div>
  )
}

interface GoLiveProps {
  onClose: () => void
}

export function GoLive({ onClose }: GoLiveProps) {
  const [title, setTitle] = useState('')
  const [isAudioOn, setIsAudioOn] = useState(true)
  const [isVideoOn, setIsVideoOn] = useState(true)
  
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 bg-background"
    >
      {/* Camera preview placeholder */}
      <div className="absolute inset-0 bg-gradient-to-b from-muted via-muted/50 to-background flex items-center justify-center">
        <div className="w-32 h-32 rounded-full bg-muted border-4 border-border flex items-center justify-center">
          <Video className="w-12 h-12 text-muted-foreground" />
        </div>
      </div>
      
      {/* Header */}
      <div className="absolute top-0 right-0 left-0 p-4 pt-14 safe-area-top">
        <div className="flex items-center justify-between">
          <button onClick={onClose} className="p-2">
            <X className="w-6 h-6" />
          </button>
          <h1 className="text-lg font-bold">بث مباشر جديد</h1>
          <div className="w-10" />
        </div>
      </div>
      
      {/* Controls */}
      <div className="absolute bottom-0 right-0 left-0 p-4 safe-area-bottom">
        <div className="bg-card rounded-2xl p-4 space-y-4">
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="عنوان البث..."
            className="w-full bg-muted rounded-xl px-4 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
          />
          
          <div className="flex justify-center gap-4">
            <button
              onClick={() => setIsAudioOn(!isAudioOn)}
              className={cn(
                "p-4 rounded-full transition-all",
                isAudioOn ? "bg-muted" : "bg-destructive/20"
              )}
            >
              {isAudioOn ? <Mic className="w-6 h-6" /> : <MicOff className="w-6 h-6 text-destructive" />}
            </button>
            <button
              onClick={() => setIsVideoOn(!isVideoOn)}
              className={cn(
                "p-4 rounded-full transition-all",
                isVideoOn ? "bg-muted" : "bg-destructive/20"
              )}
            >
              {isVideoOn ? <Video className="w-6 h-6" /> : <VideoOff className="w-6 h-6 text-destructive" />}
            </button>
          </div>
          
          <button className="w-full py-4 bg-destructive text-destructive-foreground rounded-xl font-bold text-lg flex items-center justify-center gap-2">
            <span className="w-3 h-3 bg-white rounded-full animate-pulse" />
            بدء البث
          </button>
        </div>
      </div>
    </motion.div>
  )
}
