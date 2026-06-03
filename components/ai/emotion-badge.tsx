'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { cn } from '@/lib/utils'

interface EmotionBadgeProps {
  streamId: string
  text: string
  className?: string
}

interface EmotionAnalysis {
  emotion: 'happy' | 'sad' | 'angry' | 'surprised' | 'neutral' | 'excited' | 'love'
  confidence: number
  sentiment: 'positive' | 'negative' | 'neutral'
  suggestedResponse: string | null
}

const emotionConfig = {
  happy: { icon: '😊', color: 'bg-success/20 text-success', label: 'سعيد' },
  sad: { icon: '😢', color: 'bg-blue-500/20 text-blue-400', label: 'حزين' },
  angry: { icon: '😠', color: 'bg-destructive/20 text-destructive', label: 'غاضب' },
  surprised: { icon: '😲', color: 'bg-warning/20 text-warning', label: 'متفاجئ' },
  neutral: { icon: '😐', color: 'bg-muted text-muted-foreground', label: 'محايد' },
  excited: { icon: '🤩', color: 'bg-primary/20 text-primary', label: 'متحمس' },
  love: { icon: '😍', color: 'bg-pink-500/20 text-pink-400', label: 'محب' },
}

export function EmotionBadge({ streamId, text, className }: EmotionBadgeProps) {
  const [analysis, setAnalysis] = useState<EmotionAnalysis | null>(null)
  const [isAnalyzing, setIsAnalyzing] = useState(false)

  useEffect(() => {
    if (!text || text.length < 3) return

    const analyzeEmotion = async () => {
      setIsAnalyzing(true)
      try {
        const res = await fetch('/api/ai/emotion', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ text, streamId }),
        })
        const data = await res.json()
        if (data.success && data.analysis) {
          setAnalysis(data.analysis)
        }
      } catch (error) {
        console.error('Emotion analysis error:', error)
      } finally {
        setIsAnalyzing(false)
      }
    }

    // Debounce the analysis
    const timeout = setTimeout(analyzeEmotion, 500)
    return () => clearTimeout(timeout)
  }, [text, streamId])

  if (!analysis || isAnalyzing) return null

  const config = emotionConfig[analysis.emotion]

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.8 }}
        className={cn(
          'inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs',
          config.color,
          className
        )}
      >
        <span>{config.icon}</span>
        <span className="font-medium">{config.label}</span>
        {analysis.confidence >= 0.8 && (
          <span className="opacity-60">({Math.round(analysis.confidence * 100)}%)</span>
        )}
      </motion.div>
    </AnimatePresence>
  )
}

interface EmotionStatsProps {
  emotions: Array<{ emotion: string; count: number; avg_confidence: number }>
}

export function EmotionStats({ emotions }: EmotionStatsProps) {
  if (!emotions || emotions.length === 0) return null

  const total = emotions.reduce((sum, e) => sum + Number(e.count), 0)

  return (
    <div className="bg-card/90 backdrop-blur-sm rounded-xl p-3">
      <h4 className="text-xs font-semibold text-foreground mb-2">تحليل مشاعر المشاهدين</h4>
      <div className="space-y-2">
        {emotions.slice(0, 5).map((e) => {
          const config = emotionConfig[e.emotion as keyof typeof emotionConfig]
          const percentage = (Number(e.count) / total) * 100
          
          return (
            <div key={e.emotion} className="flex items-center gap-2">
              <span className="text-lg">{config?.icon || '❓'}</span>
              <div className="flex-1">
                <div className="flex items-center justify-between text-xs mb-0.5">
                  <span className="text-foreground">{config?.label || e.emotion}</span>
                  <span className="text-muted-foreground">{Math.round(percentage)}%</span>
                </div>
                <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${percentage}%` }}
                    transition={{ duration: 0.5, ease: 'easeOut' }}
                    className={cn('h-full rounded-full', config?.color?.split(' ')[0] || 'bg-primary')}
                  />
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
