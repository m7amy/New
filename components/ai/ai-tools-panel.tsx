'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Languages, 
  Volume2, 
  X, 
  Copy, 
  Check, 
  Loader2, 
  ArrowRightLeft,
  Sparkles,
  Wand2,
  MessageSquarePlus
} from 'lucide-react'
import { cn } from '@/lib/utils'

interface AIToolsPanelProps {
  streamId: string
  isOpen: boolean
  onClose: () => void
  onTextGenerated?: (text: string) => void
}

const languages = [
  { code: 'ar', name: 'العربية', flag: '🇸🇦' },
  { code: 'en', name: 'English', flag: '🇺🇸' },
  { code: 'fr', name: 'Francais', flag: '🇫🇷' },
  { code: 'es', name: 'Espanol', flag: '🇪🇸' },
  { code: 'tr', name: 'Turkce', flag: '🇹🇷' },
  { code: 'de', name: 'Deutsch', flag: '🇩🇪' },
  { code: 'ur', name: 'اردو', flag: '🇵🇰' },
  { code: 'hi', name: 'हिंदी', flag: '🇮🇳' },
]

const rewriteStyles = [
  { id: 'casual', name: 'عفوي', icon: '💬' },
  { id: 'professional', name: 'احترافي', icon: '💼' },
  { id: 'funny', name: 'مضحك', icon: '😄' },
  { id: 'dramatic', name: 'درامي', icon: '🎭' },
]

const generateTypes = [
  { id: 'greeting', name: 'ترحيب', icon: '👋' },
  { id: 'announcement', name: 'إعلان', icon: '📢' },
  { id: 'question', name: 'سؤال', icon: '❓' },
  { id: 'activity', name: 'نشاط', icon: '🎮' },
  { id: 'farewell', name: 'وداع', icon: '👋' },
]

type TabType = 'translate' | 'rewrite' | 'generate' | 'tts'

export function AIToolsPanel({ streamId, isOpen, onClose, onTextGenerated }: AIToolsPanelProps) {
  const [activeTab, setActiveTab] = useState<TabType>('translate')
  const [inputText, setInputText] = useState('')
  const [outputText, setOutputText] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [copied, setCopied] = useState(false)
  const [selectedLanguage, setSelectedLanguage] = useState('en')
  const [selectedStyle, setSelectedStyle] = useState('casual')
  const [selectedGenType, setSelectedGenType] = useState('greeting')
  const [isSpeaking, setIsSpeaking] = useState(false)

  const handleTranslate = async () => {
    if (!inputText.trim()) return
    setIsLoading(true)
    try {
      const res = await fetch('/api/ai/translate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          text: inputText,
          targetLanguage: selectedLanguage,
          streamId,
        }),
      })
      const data = await res.json()
      if (data.success) {
        setOutputText(data.translatedText)
      }
    } catch (error) {
      console.error('Translation error:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleRewrite = async () => {
    if (!inputText.trim()) return
    setIsLoading(true)
    try {
      const res = await fetch('/api/ai/rewrite', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          text: inputText,
          style: selectedStyle,
        }),
      })
      const data = await res.json()
      if (data.success) {
        setOutputText(data.rewrittenText)
      }
    } catch (error) {
      console.error('Rewrite error:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleGenerate = async () => {
    if (!inputText.trim()) return
    setIsLoading(true)
    try {
      const res = await fetch('/api/ai/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          topic: inputText,
          type: selectedGenType,
        }),
      })
      const data = await res.json()
      if (data.success) {
        setOutputText(data.content)
      }
    } catch (error) {
      console.error('Generate error:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleSpeak = (text: string) => {
    if (!text || isSpeaking) return
    
    // Use Web Speech API
    const utterance = new SpeechSynthesisUtterance(text)
    utterance.lang = selectedLanguage === 'ar' ? 'ar-SA' : selectedLanguage
    utterance.rate = 0.9
    
    utterance.onstart = () => setIsSpeaking(true)
    utterance.onend = () => setIsSpeaking(false)
    utterance.onerror = () => setIsSpeaking(false)
    
    window.speechSynthesis.speak(utterance)
  }

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleUseText = () => {
    if (outputText && onTextGenerated) {
      onTextGenerated(outputText)
      onClose()
    }
  }

  const handleAction = () => {
    switch (activeTab) {
      case 'translate':
        handleTranslate()
        break
      case 'rewrite':
        handleRewrite()
        break
      case 'generate':
        handleGenerate()
        break
      case 'tts':
        handleSpeak(inputText)
        break
    }
  }

  const tabs = [
    { id: 'translate' as TabType, name: 'ترجمة', icon: Languages },
    { id: 'rewrite' as TabType, name: 'إعادة صياغة', icon: Wand2 },
    { id: 'generate' as TabType, name: 'توليد', icon: Sparkles },
    { id: 'tts' as TabType, name: 'نطق', icon: Volume2 },
  ]

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.95 }}
          transition={{ duration: 0.2 }}
          className="absolute bottom-36 left-4 right-4 bg-card/95 backdrop-blur-md rounded-2xl border border-border overflow-hidden shadow-xl"
        >
          {/* Header */}
          <div className="flex items-center justify-between p-3 border-b border-border bg-muted/50">
            <h3 className="text-sm font-bold text-foreground">أدوات الذكاء الاصطناعي</h3>
            <button
              onClick={onClose}
              className="p-1.5 hover:bg-muted rounded-full transition-colors"
            >
              <X className="w-4 h-4 text-muted-foreground" />
            </button>
          </div>

          {/* Tabs */}
          <div className="flex border-b border-border">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveTab(tab.id)
                  setOutputText('')
                }}
                className={cn(
                  'flex-1 flex items-center justify-center gap-1.5 py-2.5 text-xs font-medium transition-colors',
                  activeTab === tab.id
                    ? 'text-primary border-b-2 border-primary bg-primary/5'
                    : 'text-muted-foreground hover:text-foreground'
                )}
              >
                <tab.icon className="w-3.5 h-3.5" />
                <span>{tab.name}</span>
              </button>
            ))}
          </div>

          {/* Content */}
          <div className="p-3 space-y-3">
            {/* Options based on tab */}
            {activeTab === 'translate' && (
              <div className="flex flex-wrap gap-1.5">
                {languages.map((lang) => (
                  <button
                    key={lang.code}
                    onClick={() => setSelectedLanguage(lang.code)}
                    className={cn(
                      'px-2.5 py-1 rounded-full text-xs transition-all flex items-center gap-1',
                      selectedLanguage === lang.code
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-muted hover:bg-muted/80'
                    )}
                  >
                    <span>{lang.flag}</span>
                    <span>{lang.name}</span>
                  </button>
                ))}
              </div>
            )}

            {activeTab === 'rewrite' && (
              <div className="flex flex-wrap gap-1.5">
                {rewriteStyles.map((style) => (
                  <button
                    key={style.id}
                    onClick={() => setSelectedStyle(style.id)}
                    className={cn(
                      'px-2.5 py-1 rounded-full text-xs transition-all flex items-center gap-1',
                      selectedStyle === style.id
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-muted hover:bg-muted/80'
                    )}
                  >
                    <span>{style.icon}</span>
                    <span>{style.name}</span>
                  </button>
                ))}
              </div>
            )}

            {activeTab === 'generate' && (
              <div className="flex flex-wrap gap-1.5">
                {generateTypes.map((type) => (
                  <button
                    key={type.id}
                    onClick={() => setSelectedGenType(type.id)}
                    className={cn(
                      'px-2.5 py-1 rounded-full text-xs transition-all flex items-center gap-1',
                      selectedGenType === type.id
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-muted hover:bg-muted/80'
                    )}
                  >
                    <span>{type.icon}</span>
                    <span>{type.name}</span>
                  </button>
                ))}
              </div>
            )}

            {/* Input */}
            <textarea
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder={
                activeTab === 'translate'
                  ? 'اكتب النص للترجمة...'
                  : activeTab === 'rewrite'
                  ? 'اكتب النص لإعادة صياغته...'
                  : activeTab === 'generate'
                  ? 'اكتب الموضوع...'
                  : 'اكتب النص للنطق...'
              }
              className="w-full h-16 bg-background rounded-xl px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary resize-none"
            />

            {/* Action Button */}
            <button
              onClick={handleAction}
              disabled={!inputText.trim() || isLoading}
              className={cn(
                'w-full py-2.5 rounded-xl font-medium text-sm transition-all flex items-center justify-center gap-2',
                inputText.trim() && !isLoading
                  ? 'bg-primary text-primary-foreground hover:bg-primary/90'
                  : 'bg-muted text-muted-foreground'
              )}
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>جاري المعالجة...</span>
                </>
              ) : activeTab === 'tts' ? (
                <>
                  <Volume2 className="w-4 h-4" />
                  <span>نطق النص</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  <span>
                    {activeTab === 'translate'
                      ? 'ترجم'
                      : activeTab === 'rewrite'
                      ? 'أعد الصياغة'
                      : 'أنشئ'}
                  </span>
                </>
              )}
            </button>

            {/* Output */}
            {outputText && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-muted/50 rounded-xl p-3"
              >
                <p className="text-sm text-foreground mb-2">{outputText}</p>
                <div className="flex gap-2">
                  <button
                    onClick={() => handleCopy(outputText)}
                    className="flex items-center gap-1 px-2 py-1 rounded-lg bg-background hover:bg-muted transition-colors text-xs"
                  >
                    {copied ? (
                      <Check className="w-3 h-3 text-success" />
                    ) : (
                      <Copy className="w-3 h-3" />
                    )}
                    <span>{copied ? 'تم النسخ' : 'نسخ'}</span>
                  </button>
                  <button
                    onClick={() => handleSpeak(outputText)}
                    disabled={isSpeaking}
                    className="flex items-center gap-1 px-2 py-1 rounded-lg bg-background hover:bg-muted transition-colors text-xs"
                  >
                    <Volume2 className={cn('w-3 h-3', isSpeaking && 'animate-pulse text-primary')} />
                    <span>{isSpeaking ? 'جاري النطق...' : 'نطق'}</span>
                  </button>
                  {onTextGenerated && (
                    <button
                      onClick={handleUseText}
                      className="flex items-center gap-1 px-2 py-1 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-colors text-xs"
                    >
                      <MessageSquarePlus className="w-3 h-3" />
                      <span>استخدم</span>
                    </button>
                  )}
                </div>
              </motion.div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
