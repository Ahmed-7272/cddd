"use client"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Play, Square } from "lucide-react"

export function VoicePlayer() {
  const [isPlaying, setIsPlaying] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const audioRef = useRef<HTMLAudioElement | null>(null)

  useEffect(() => {
    // Initialize audio element
    audioRef.current = new Audio('/ElevenLabs_2025-08-03T12_55_15_Brian_pre_sp101_s50_sb75_se0_b_m2.mp3')
    
    const audio = audioRef.current
    
    const handleEnded = () => setIsPlaying(false)
    const handleError = () => {
      setError('Failed to load audio file')
      setIsPlaying(false)
    }
    const handleCanPlay = () => setError(null)
    
    audio.addEventListener('ended', handleEnded)
    audio.addEventListener('error', handleError)
    audio.addEventListener('canplay', handleCanPlay)
    
    return () => {
      audio.removeEventListener('ended', handleEnded)
      audio.removeEventListener('error', handleError)
      audio.removeEventListener('canplay', handleCanPlay)
      audio.pause()
    }
  }, [])

  const playVoice = async () => {
    if (audioRef.current) {
      try {
        await audioRef.current.play()
        setIsPlaying(true)
        setError(null)
      } catch (err) {
        setError('Failed to play audio')
        setIsPlaying(false)
      }
    }
  }

  const stopVoice = () => {
    if (audioRef.current) {
      audioRef.current.pause()
      audioRef.current.currentTime = 0
      setIsPlaying(false)
    }
  }

  return (
    <div className="flex flex-col items-center gap-4 p-6 bg-white rounded-lg shadow-md border">
      <h3 className="text-lg font-semibold text-gray-800">Voice Recording Player</h3>
      
      {error && (
        <div className="text-sm text-red-600 bg-red-50 px-3 py-2 rounded-md">
          {error}
        </div>
      )}

      <div className="flex gap-3">
        <Button
          onClick={playVoice}
          disabled={isPlaying || !!error}
          className="bg-green-600 hover:bg-green-700 disabled:bg-gray-400 text-white font-medium px-6 py-2 rounded-lg transition-colors duration-200"
        >
          <Play className="w-4 h-4 mr-2" />
          Play Voice
        </Button>

        <Button
          onClick={stopVoice}
          disabled={!isPlaying}
          variant="destructive"
          className="bg-red-600 hover:bg-red-700 disabled:bg-gray-400 text-white font-medium px-6 py-2 rounded-lg transition-colors duration-200"
        >
          <Square className="w-4 h-4 mr-2" />
          Stop Voice
        </Button>
      </div>

      <div className="text-sm text-gray-600">
        Status: {isPlaying ? "Playing" : "Stopped"}
      </div>
    </div>
  )
}