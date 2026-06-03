'use client'

import { useState, useEffect } from 'react'
import { AnimatePresence } from 'framer-motion'
import { VideoFeed } from '@/components/video-feed'
import { StoriesBar, StoryViewer } from '@/components/stories-bar'
import { BottomNav, TopNav } from '@/components/bottom-nav'
import { CommentsSheet, GiftsSheet, ShopSheet, ShareSheet, SubscriptionSheet } from '@/components/bottom-sheets'
import { LiveStreamView, LiveList, GoLive } from '@/components/live-stream'
import { CreatorStudio } from '@/components/creator-studio'
import { CreatorStats } from '@/components/creator-stats'
import { stories, liveStreams } from '@/lib/data'
import type { Video, Story, LiveStream } from '@/lib/types'

type Tab = 'home' | 'discover' | 'create' | 'inbox' | 'profile' | 'live' | 'premium' | 'stats'
type CreateMode = 'video' | 'story' | 'duet' | null
type View = 'feed' | 'stories' | 'live' | 'live-list' | 'go-live' | 'create' | 'stats'

export default function ClickApp() {
  const [activeTab, setActiveTab] = useState<Tab>('home')
  const [currentView, setCurrentView] = useState<View>('feed')
  const [createMode, setCreateMode] = useState<CreateMode>(null)
  
  // Selected items
  const [selectedVideo, setSelectedVideo] = useState<Video | null>(null)
  const [selectedStory, setSelectedStory] = useState<Story | null>(null)
  const [selectedStream, setSelectedStream] = useState<LiveStream | null>(null)
  
  // Sheet states
  const [showComments, setShowComments] = useState(false)
  const [showGifts, setShowGifts] = useState(false)
  const [showShop, setShowShop] = useState(false)
  const [showShare, setShowShare] = useState(false)
  const [showSubscription, setShowSubscription] = useState(false)
  
  // Story navigation
  const [currentStoryIndex, setCurrentStoryIndex] = useState(0)
  
  useEffect(() => {
    document.title = 'Click - فيديوهات قصيرة'
  }, [])
  
  const handleTabChange = (tab: Tab) => {
    setActiveTab(tab)
    if (tab === 'create') {
      setCreateMode('video')
      setCurrentView('create')
    } else if (tab === 'home') {
      setCurrentView('feed')
    }
  }
  
  const handleOpenComments = (video: Video) => {
    setSelectedVideo(video)
    setShowComments(true)
  }
  
  const handleOpenGifts = (video: Video) => {
    setSelectedVideo(video)
    setShowGifts(true)
  }
  
  const handleOpenShop = (video: Video) => {
    setSelectedVideo(video)
    setShowShop(true)
  }
  
  const handleOpenShare = (video: Video) => {
    setSelectedVideo(video)
    setShowShare(true)
  }
  
  const handleOpenStory = (story: Story) => {
    const index = stories.findIndex(s => s.id === story.id)
    setCurrentStoryIndex(index)
    setSelectedStory(story)
    setCurrentView('stories')
  }
  
  const handleNextStory = () => {
    if (currentStoryIndex < stories.length - 1) {
      const nextIndex = currentStoryIndex + 1
      setCurrentStoryIndex(nextIndex)
      setSelectedStory(stories[nextIndex])
    } else {
      setCurrentView('feed')
      setSelectedStory(null)
    }
  }
  
  const handlePrevStory = () => {
    if (currentStoryIndex > 0) {
      const prevIndex = currentStoryIndex - 1
      setCurrentStoryIndex(prevIndex)
      setSelectedStory(stories[prevIndex])
    }
  }
  
  const handleCloseStory = () => {
    setCurrentView('feed')
    setSelectedStory(null)
  }
  
  const handleOpenLiveList = () => {
    setCurrentView('live-list')
  }
  
  const handleSelectStream = (stream: LiveStream) => {
    setSelectedStream(stream)
    setCurrentView('live')
  }
  
  const handleCloseLive = () => {
    setCurrentView('feed')
    setSelectedStream(null)
  }
  
  const handleOpenStats = () => {
    setCurrentView('stats')
  }
  
  const handleCloseStats = () => {
    setCurrentView('feed')
  }
  
  const handleOpenPremium = () => {
    setShowSubscription(true)
  }
  
  const handleCreateStory = () => {
    setCreateMode('story')
    setCurrentView('create')
  }
  
  const handleCloseCreate = () => {
    setCurrentView('feed')
    setCreateMode(null)
    setActiveTab('home')
  }
  
  return (
    <div dir="rtl" className="h-screen w-screen overflow-hidden bg-background text-foreground">
      {/* Main Feed View */}
      {currentView === 'feed' && (
        <>
          <TopNav 
            onOpenLive={handleOpenLiveList}
            onOpenPremium={handleOpenPremium}
            onOpenStats={handleOpenStats}
          />
          
          <div className="h-full pt-24 pb-20">
            {/* Stories bar */}
            <StoriesBar 
              onOpenStory={handleOpenStory}
              onCreateStory={handleCreateStory}
            />
            
            {/* Video feed */}
            <div className="h-[calc(100%-80px)]">
              <VideoFeed
                onOpenComments={handleOpenComments}
                onOpenShop={handleOpenShop}
                onOpenGifts={handleOpenGifts}
                onOpenShare={handleOpenShare}
              />
            </div>
          </div>
          
          <BottomNav activeTab={activeTab} onTabChange={handleTabChange} />
        </>
      )}
      
      {/* Story Viewer */}
      <AnimatePresence>
        {currentView === 'stories' && selectedStory && (
          <StoryViewer
            story={selectedStory}
            onClose={handleCloseStory}
            onNext={handleNextStory}
            onPrev={handlePrevStory}
          />
        )}
      </AnimatePresence>
      
      {/* Live Stream View */}
      <AnimatePresence>
        {currentView === 'live' && selectedStream && (
          <LiveStreamView
            stream={selectedStream}
            onClose={handleCloseLive}
          />
        )}
      </AnimatePresence>
      
      {/* Live List */}
      <AnimatePresence>
        {currentView === 'live-list' && (
          <LiveList
            onSelectStream={handleSelectStream}
            onClose={() => setCurrentView('feed')}
          />
        )}
      </AnimatePresence>
      
      {/* Go Live */}
      <AnimatePresence>
        {currentView === 'go-live' && (
          <GoLive onClose={() => setCurrentView('feed')} />
        )}
      </AnimatePresence>
      
      {/* Creator Studio */}
      <AnimatePresence>
        {currentView === 'create' && createMode && (
          <CreatorStudio
            mode={createMode}
            onClose={handleCloseCreate}
          />
        )}
      </AnimatePresence>
      
      {/* Creator Stats */}
      <AnimatePresence>
        {currentView === 'stats' && (
          <CreatorStats onClose={handleCloseStats} />
        )}
      </AnimatePresence>
      
      {/* Bottom Sheets */}
      <CommentsSheet
        isOpen={showComments}
        onClose={() => setShowComments(false)}
        video={selectedVideo}
      />
      
      <GiftsSheet
        isOpen={showGifts}
        onClose={() => setShowGifts(false)}
        video={selectedVideo}
      />
      
      <ShopSheet
        isOpen={showShop}
        onClose={() => setShowShop(false)}
        video={selectedVideo}
      />
      
      <ShareSheet
        isOpen={showShare}
        onClose={() => setShowShare(false)}
        video={selectedVideo}
      />
      
      <SubscriptionSheet
        isOpen={showSubscription}
        onClose={() => setShowSubscription(false)}
      />
    </div>
  )
}
