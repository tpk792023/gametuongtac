import React, { useState } from 'react'
import Header from './components/Header'
import Sidebar from './components/Sidebar'
import MainEditor from './components/MainEditor'
import Timeline from './components/Timeline'
import './App.css'

function App() {
  const [videos, setVideos] = useState<any[]>([])
  const [selectedVideo, setSelectedVideo] = useState<any>(null)
  const [interactions, setInteractions] = useState<any[]>([])

  const handleVideoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const url = URL.createObjectURL(file)
      const newVideo = {
        id: Date.now(),
        name: file.name,
        url,
        duration: 0,
        interactions: []
      }
      setVideos([...videos, newVideo])
      setSelectedVideo(newVideo)
      setInteractions([])
    }
  }

  const addInteraction = (timestamp: number, type: string, content: string) => {
    const newInteraction = {
      id: Date.now(),
      timestamp,
      type,
      content,
      answers: []
    }
    const updated = [...interactions, newInteraction]
    setInteractions(updated)
    if (selectedVideo) {
      setSelectedVideo({
        ...selectedVideo,
        interactions: updated
      })
    }
  }

  return (
    <div className="flex flex-col h-screen bg-slate-950 text-slate-50 overflow-hidden">
      <Header />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar 
          adminName={import.meta.env.VITE_ADMIN_NAME}
          adminTitle={import.meta.env.VITE_ADMIN_TITLE}
          adminEmail={import.meta.env.VITE_ADMIN_EMAIL}
        />
        <MainEditor 
          selectedVideo={selectedVideo}
          onVideoUpload={handleVideoUpload}
        />
        <Timeline 
          interactions={interactions}
          onAddInteraction={addInteraction}
        />
      </div>
    </div>
  )
}

export default App
