'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Video, Image, Music2, Sparkles, Type, Sticker, Timer, Layers, Palette, Wand2, Film, Camera, RotateCcw, ZoomIn, Contrast, Sun, Droplets } from 'lucide-react'
import { cn } from '@/lib/utils'
import { trendingSounds, formatNumber } from '@/lib/data'

type CreateMode = 'video' | 'story' | 'duet'
type EditorTab = 'filters' | 'effects' | 'text' | 'stickers' | 'sounds' | 'timer'

interface CreatorStudioProps {
  mode: CreateMode
  onClose: () => void
}

const filters = [
  { id: 'none', name: 'عادي', preview: 'bg-muted' },
  { id: 'warm', name: 'دافئ', preview: 'bg-gradient-to-br from-amber-500/30 to-orange-500/30' },
  { id: 'cool', name: 'بارد', preview: 'bg-gradient-to-br from-blue-500/30 to-cyan-500/30' },
  { id: 'vintage', name: 'قديم', preview: 'bg-gradient-to-br from-yellow-700/30 to-amber-800/30' },
  { id: 'dramatic', name: 'درامي', preview: 'bg-gradient-to-br from-gray-900/50 to-gray-700/30' },
  { id: 'vivid', name: 'حيوي', preview: 'bg-gradient-to-br from-pink-500/30 to-purple-500/30' },
  { id: 'bw', name: 'أبيض وأسود', preview: 'bg-gradient-to-br from-gray-400/50 to-gray-600/50' },
  { id: 'retro', name: 'ريترو', preview: 'bg-gradient-to-br from-orange-400/30 to-pink-400/30' },
]

const effects = [
  { id: 'blur', name: 'ضبابي', icon: Droplets },
  { id: 'zoom', name: 'تكبير', icon: ZoomIn },
  { id: 'contrast', name: 'تباين', icon: Contrast },
  { id: 'brightness', name: 'سطوع', icon: Sun },
  { id: 'rotate', name: 'دوران', icon: RotateCcw },
  { id: 'split', name: 'انقسام', icon: Layers },
]

const stickers = [
  '🔥', '💯', '🎉', '✨', '💕', '🌟', '👏', '🙌',
  '😂', '😍', '🥺', '😎', '🤩', '💪', '🎵', '🎬',
]

export function CreatorStudio({ mode, onClose }: CreatorStudioProps) {
  const [activeTab, setActiveTab] = useState<EditorTab>('filters')
  const [selectedFilter, setSelectedFilter] = useState('none')
  const [selectedEffects, setSelectedEffects] = useState<string[]>([])
  const [addedStickers, setAddedStickers] = useState<{ emoji: string; x: number; y: number }[]>([])
  const [textOverlays, setTextOverlays] = useState<{ text: string; x: number; y: number }[]>([])
  const [newText, setNewText] = useState('')
  const [timerDuration, setTimerDuration] = useState(0)
  const [selectedSound, setSelectedSound] = useState<string | null>(null)
  const [isRecording, setIsRecording] = useState(false)
  const [recordingTime, setRecordingTime] = useState(0)
  
  const toggleEffect = (effectId: string) => {
    setSelectedEffects(prev => 
      prev.includes(effectId) 
        ? prev.filter(e => e !== effectId)
        : [...prev, effectId]
    )
  }
  
  const addSticker = (emoji: string) => {
    setAddedStickers(prev => [...prev, { 
      emoji, 
      x: 30 + Math.random() * 40, 
      y: 30 + Math.random() * 40 
    }])
  }
  
  const addText = () => {
    if (!newText.trim()) return
    setTextOverlays(prev => [...prev, { 
      text: newText, 
      x: 50, 
      y: 50 
    }])
    setNewText('')
  }
  
  const tabs = [
    { id: 'filters' as EditorTab, icon: Palette, label: 'فلاتر' },
    { id: 'effects' as EditorTab, icon: Wand2, label: 'تأثيرات' },
    { id: 'text' as EditorTab, icon: Type, label: 'نص' },
    { id: 'stickers' as EditorTab, icon: Sticker, label: 'ملصقات' },
    { id: 'sounds' as EditorTab, icon: Music2, label: 'أصوات' },
    { id: 'timer' as EditorTab, icon: Timer, label: 'مؤقت' },
  ]
  
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 bg-background"
    >
      {/* Camera/Video preview area */}
      <div className={cn(
        "absolute inset-0 flex items-center justify-center transition-all duration-300",
        filters.find(f => f.id === selectedFilter)?.preview || 'bg-muted'
      )}>
        {/* Stickers */}
        {addedStickers.map((sticker, idx) => (
          <motion.div
            key={idx}
            drag
            dragMomentum={false}
            className="absolute text-5xl cursor-move"
            style={{ left: `${sticker.x}%`, top: `${sticker.y}%` }}
          >
            {sticker.emoji}
          </motion.div>
        ))}
        
        {/* Text overlays */}
        {textOverlays.map((overlay, idx) => (
          <motion.div
            key={idx}
            drag
            dragMomentum={false}
            className="absolute text-2xl font-bold text-white drop-shadow-lg cursor-move px-4 py-2 bg-background/30 backdrop-blur-sm rounded-xl"
            style={{ left: `${overlay.x}%`, top: `${overlay.y}%`, transform: 'translate(-50%, -50%)' }}
          >
            {overlay.text}
          </motion.div>
        ))}
        
        {/* Center content */}
        <div className="text-center">
          {mode === 'duet' ? (
            <div className="flex gap-4">
              <div className="w-40 h-72 bg-background/20 rounded-2xl flex items-center justify-center">
                <Video className="w-10 h-10 text-foreground/50" />
              </div>
              <div className="w-40 h-72 bg-background/20 rounded-2xl flex items-center justify-center">
                <Camera className="w-10 h-10 text-foreground/50" />
              </div>
            </div>
          ) : (
            <Camera className="w-20 h-20 text-foreground/30" />
          )}
        </div>
        
        {/* Recording indicator */}
        {isRecording && (
          <div className="absolute top-20 right-0 left-0 flex justify-center">
            <div className="flex items-center gap-2 px-4 py-2 bg-destructive rounded-full">
              <span className="w-3 h-3 bg-white rounded-full animate-pulse" />
              <span className="text-sm font-bold text-destructive-foreground">
                {Math.floor(recordingTime / 60)}:{(recordingTime % 60).toString().padStart(2, '0')}
              </span>
            </div>
          </div>
        )}
        
        {/* Timer countdown */}
        {timerDuration > 0 && !isRecording && (
          <div className="absolute inset-0 flex items-center justify-center">
            <motion.div
              key={timerDuration}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 2, opacity: 0 }}
              className="text-8xl font-black text-foreground/80"
            >
              {timerDuration}
            </motion.div>
          </div>
        )}
      </div>
      
      {/* Header */}
      <div className="absolute top-0 right-0 left-0 p-4 pt-14 safe-area-top">
        <div className="flex items-center justify-between">
          <button onClick={onClose} className="p-2 bg-background/30 backdrop-blur-sm rounded-full">
            <X className="w-6 h-6" />
          </button>
          <h1 className="text-lg font-bold">
            {mode === 'video' ? 'فيديو جديد' : mode === 'story' ? 'قصة جديدة' : 'ديو'}
          </h1>
          <button className="px-4 py-2 bg-primary text-primary-foreground rounded-full text-sm font-semibold">
            التالي
          </button>
        </div>
      </div>
      
      {/* Side tools */}
      <div className="absolute left-4 top-1/2 -translate-y-1/2 flex flex-col gap-3">
        <button className="p-3 bg-background/30 backdrop-blur-sm rounded-full">
          <RotateCcw className="w-5 h-5" />
        </button>
        <button className="p-3 bg-background/30 backdrop-blur-sm rounded-full">
          <Sparkles className="w-5 h-5" />
        </button>
        <button className="p-3 bg-background/30 backdrop-blur-sm rounded-full">
          <Film className="w-5 h-5" />
        </button>
      </div>
      
      {/* Bottom editor */}
      <div className="absolute bottom-0 right-0 left-0 safe-area-bottom">
        {/* Tab content */}
        <div className="bg-card/95 backdrop-blur-sm rounded-t-3xl">
          <div className="p-4 max-h-48 overflow-y-auto">
            {activeTab === 'filters' && (
              <div className="flex gap-3 overflow-x-auto hide-scrollbar pb-2">
                {filters.map(filter => (
                  <button
                    key={filter.id}
                    onClick={() => setSelectedFilter(filter.id)}
                    className={cn(
                      "flex flex-col items-center gap-2 flex-shrink-0",
                      selectedFilter === filter.id && "scale-110"
                    )}
                  >
                    <div className={cn(
                      "w-16 h-16 rounded-2xl border-2 transition-all",
                      filter.preview,
                      selectedFilter === filter.id ? "border-primary" : "border-transparent"
                    )} />
                    <span className="text-xs text-card-foreground">{filter.name}</span>
                  </button>
                ))}
              </div>
            )}
            
            {activeTab === 'effects' && (
              <div className="grid grid-cols-3 gap-3">
                {effects.map(effect => {
                  const Icon = effect.icon
                  const isActive = selectedEffects.includes(effect.id)
                  return (
                    <button
                      key={effect.id}
                      onClick={() => toggleEffect(effect.id)}
                      className={cn(
                        "flex flex-col items-center gap-2 p-4 rounded-2xl transition-all",
                        isActive ? "bg-primary/20 ring-2 ring-primary" : "bg-muted"
                      )}
                    >
                      <Icon className={cn("w-6 h-6", isActive && "text-primary")} />
                      <span className="text-xs">{effect.name}</span>
                    </button>
                  )
                })}
              </div>
            )}
            
            {activeTab === 'text' && (
              <div className="space-y-3">
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={newText}
                    onChange={(e) => setNewText(e.target.value)}
                    placeholder="أضف نص..."
                    className="flex-1 bg-muted rounded-xl px-4 py-3 text-card-foreground placeholder:text-muted-foreground"
                  />
                  <button 
                    onClick={addText}
                    className="px-4 py-3 bg-primary text-primary-foreground rounded-xl font-semibold"
                  >
                    إضافة
                  </button>
                </div>
                {textOverlays.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {textOverlays.map((overlay, idx) => (
                      <span key={idx} className="px-3 py-1.5 bg-muted rounded-full text-sm">
                        {overlay.text}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            )}
            
            {activeTab === 'stickers' && (
              <div className="grid grid-cols-8 gap-2">
                {stickers.map((emoji, idx) => (
                  <button
                    key={idx}
                    onClick={() => addSticker(emoji)}
                    className="text-2xl p-2 hover:bg-muted rounded-xl transition-colors"
                  >
                    {emoji}
                  </button>
                ))}
              </div>
            )}
            
            {activeTab === 'sounds' && (
              <div className="space-y-2">
                {trendingSounds.map(sound => (
                  <button
                    key={sound.id}
                    onClick={() => setSelectedSound(sound.id)}
                    className={cn(
                      "w-full flex items-center gap-3 p-3 rounded-xl transition-all",
                      selectedSound === sound.id ? "bg-primary/20 ring-2 ring-primary" : "bg-muted"
                    )}
                  >
                    <div className="w-12 h-12 bg-secondary rounded-xl flex items-center justify-center">
                      <Music2 className="w-5 h-5" />
                    </div>
                    <div className="flex-1 text-right">
                      <div className="font-semibold text-card-foreground">{sound.name}</div>
                      <div className="text-xs text-muted-foreground">{sound.artist} - {formatNumber(sound.usageCount)} استخدام</div>
                    </div>
                  </button>
                ))}
              </div>
            )}
            
            {activeTab === 'timer' && (
              <div className="flex justify-center gap-4">
                {[0, 3, 5, 10].map(seconds => (
                  <button
                    key={seconds}
                    onClick={() => setTimerDuration(seconds)}
                    className={cn(
                      "w-16 h-16 rounded-full flex items-center justify-center text-lg font-bold transition-all",
                      timerDuration === seconds 
                        ? "bg-primary text-primary-foreground" 
                        : "bg-muted text-card-foreground"
                    )}
                  >
                    {seconds === 0 ? 'بدون' : `${seconds}ث`}
                  </button>
                ))}
              </div>
            )}
          </div>
          
          {/* Tabs */}
          <div className="flex border-t border-border">
            {tabs.map(tab => {
              const Icon = tab.icon
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    "flex-1 flex flex-col items-center gap-1 py-3 transition-colors",
                    activeTab === tab.id ? "text-primary" : "text-muted-foreground"
                  )}
                >
                  <Icon className="w-5 h-5" />
                  <span className="text-[10px]">{tab.label}</span>
                </button>
              )
            })}
          </div>
        </div>
        
        {/* Record button */}
        <div className="absolute -top-20 right-0 left-0 flex justify-center">
          <button
            onClick={() => setIsRecording(!isRecording)}
            className={cn(
              "w-20 h-20 rounded-full border-4 border-foreground flex items-center justify-center transition-all",
              isRecording ? "bg-destructive" : "bg-transparent"
            )}
          >
            <div className={cn(
              "transition-all",
              isRecording ? "w-8 h-8 rounded-md bg-foreground" : "w-16 h-16 rounded-full bg-destructive"
            )} />
          </button>
        </div>
      </div>
    </motion.div>
  )
}
