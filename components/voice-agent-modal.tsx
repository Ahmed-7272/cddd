"use client"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  Mic,
  MicOff,
  Volume2,
  VolumeX,
  Phone,
  PhoneOff,
  Bot,
  Loader2,
  Sparkles,
} from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
interface VoiceAgentModalProps {
  agentType: "inbound" | "outbound" | "support"
  children: React.ReactNode
}

interface Message {
  role: "user" | "assistant"
  content: string
  timestamp: Date
}

export function VoiceAgentModal({ agentType, children }: VoiceAgentModalProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [isListening, setIsListening] = useState(false)
  const [isSpeaking, setIsSpeaking] = useState(false)
  const [isConnected, setIsConnected] = useState(false)
  const [messages, setMessages] = useState<Message[]>([])
  const [currentTranscript, setCurrentTranscript] = useState("")
  const [isProcessing, setIsProcessing] = useState(false)
  
  const recognitionRef = useRef<SpeechRecognition | null>(null)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const [voicesLoaded, setVoicesLoaded] = useState(false)

  // Agent configurations
  const agentConfig = {
    inbound: {
      name: "Inbound AI Agent",
      description: "Handling incoming customer queries with superhuman intelligence",
      color: "from-green-500 to-emerald-600",
      icon: Phone,
      greeting: "Hello! I'm your Inbound AI Agent. I'm here to help with any questions or concerns you may have. How can I assist you today?"
    },
    outbound: {
      name: "Outbound AI Agent", 
      description: "Supercharging sales with intelligent outreach",
      color: "from-blue-500 to-cyan-600",
      icon: Phone,
      greeting: "Hi there! I'm your Outbound AI Agent. I specialize in sales outreach and lead qualification. What would you like to know about our services?"
    },
    support: {
      name: "Support AI Agent",
      description: "Delivering exceptional 24/7 customer support",
      color: "from-purple-500 to-violet-600",
      icon: Phone,
      greeting: "Welcome! I'm your Support AI Agent. I'm here to provide you with exceptional customer support. How can I help resolve your issue today?"
    }
  }

  const config = agentConfig[agentType]

  // Initialize speech recognition
  useEffect(() => {
    if (typeof window !== 'undefined') {
      // Initialize speech recognition
      if ('webkitSpeechRecognition' in window) {
        const SpeechRecognition = window.webkitSpeechRecognition || window.SpeechRecognition
        recognitionRef.current = new SpeechRecognition()
        
        if (recognitionRef.current) {
          recognitionRef.current.continuous = true
          recognitionRef.current.interimResults = true
          recognitionRef.current.lang = 'en-US'
          
          recognitionRef.current.onresult = (event) => {
            let finalTranscript = ''
            let interimTranscript = ''
            
            for (let i = event.resultIndex; i < event.results.length; i++) {
              const transcript = event.results[i][0].transcript
              if (event.results[i].isFinal) {
                finalTranscript += transcript
              } else {
                interimTranscript += transcript
              }
            }
            
            if (finalTranscript) {
              handleUserMessage(finalTranscript)
              setCurrentTranscript('')
            } else {
              setCurrentTranscript(interimTranscript)
            }
          }
          
          recognitionRef.current.onerror = (event) => {
            console.error('Speech recognition error:', event.error)
            setIsListening(false)
          }
          
          recognitionRef.current.onend = () => {
            setIsListening(false)
          }
        }
      }
    }
  }, [])

  // Load voices for speech synthesis
  useEffect(() => {
    const loadVoices = () => {
      if ('speechSynthesis' in window) {
        const voices = window.speechSynthesis.getVoices()
        if (voices.length > 0) {
          setVoicesLoaded(true)
        }
      }
    }

    // Load voices immediately
    loadVoices()

    // Some browsers load voices asynchronously
    if ('speechSynthesis' in window) {
      window.speechSynthesis.onvoiceschanged = loadVoices
    }

    return () => {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.onvoiceschanged = null
      }
    }
  }, [])

  // Scroll to bottom when messages change
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages])

  // Initialize conversation when modal opens
  useEffect(() => {
    if (isOpen && messages.length === 0) {
      const greeting: Message = {
        role: "assistant",
        content: config.greeting,
        timestamp: new Date()
      }
      setMessages([greeting])
      speakMessage(config.greeting)
    }
  }, [isOpen, config.greeting, messages.length])

  const handleUserMessage = async (transcript: string) => {
    if (!transcript.trim()) return
    
    const userMessage: Message = {
      role: "user",
      content: transcript,
      timestamp: new Date()
    }
    
    setMessages(prev => [...prev, userMessage])
    setIsProcessing(true)
    
    try {
      // Call the chat API with agent context
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            messages: [...messages, userMessage].map(m => ({
              role: m.role,
              content: m.content
            })),
            agentType: agentType,
            voiceMode: true
          }),
      })
      
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({ error: 'Unknown error' }))
        throw new Error(errorData.error || `HTTP ${response.status}: ${response.statusText}`)
      }
      
      const data = await response.json()
      
      if (!data.message) {
        throw new Error('No response message received from API')
      }
      
      // Don't display response on screen - voice-only mode
      // const assistantMessage: Message = {
      //   role: 'assistant',
      //   content: data.message,
      //   timestamp: new Date(),
      // }
      // 
      // setMessages(prev => [...prev, assistantMessage])
      await speakMessage(data.message)
    } catch (error) {
      console.error('Error getting AI response:', error)
      
      // Handle different error types
      let errorMessage = "I apologize, but I'm experiencing some technical difficulties. Please try again in a moment."
      
      if (error instanceof Error) {
        if (error.message.includes('insufficient_quota') || error.message.includes('quota')) {
          errorMessage = "I'm currently experiencing high demand. Please try again in a few minutes or contact our support team."
        } else if (error.message.includes('rate_limited') || error.message.includes('rate limit')) {
          errorMessage = "I'm receiving too many requests right now. Please wait a moment and try again."
        } else if (error.message.includes('401') || error.message.includes('unauthorized')) {
          errorMessage = "I'm having authentication issues. Please contact our support team for assistance."
        } else if (error.message.includes('500') || error.message.includes('Internal Server Error')) {
          errorMessage = "Our servers are experiencing issues. Please try again in a few minutes."
        } else if (error.message.includes('network') || error.message.includes('fetch')) {
          errorMessage = "I'm having trouble connecting. Please check your internet connection and try again."
        }
      }
      
      // Don't display error on screen - voice-only mode
      await speakMessage(errorMessage)
    } finally {
      setIsProcessing(false)
    }
  }

  const speakMessage = async (text: string) => {
    setIsSpeaking(true)
    
    try {
      if ('speechSynthesis' in window) {
        // Stop any current speech
        window.speechSynthesis.cancel()
        
        const utterance = new SpeechSynthesisUtterance(text)
        
        // Agent-specific voice settings
        const voiceSettings = {
          inbound: {
            rate: 0.9,
            pitch: 1.1,
            volume: 0.8,
            voicePreference: ['Google US English', 'Microsoft Zira', 'Samantha', 'female']
          },
          outbound: {
            rate: 0.95,
            pitch: 1.0,
            volume: 0.85,
            voicePreference: ['Google UK English Female', 'Microsoft Hazel', 'Karen', 'female']
          },
          support: {
            rate: 0.85,
            pitch: 1.05,
            volume: 0.8,
            voicePreference: ['Google US English', 'Microsoft Zira', 'Allison', 'female']
          }
        }
        
        const settings = voiceSettings[agentType] || voiceSettings.support
        utterance.rate = settings.rate
        utterance.pitch = settings.pitch
        utterance.volume = settings.volume
        
        // Enhanced voice selection
        const voices = window.speechSynthesis.getVoices()
        let selectedVoice = null
        
        // Try to find preferred voices in order
        for (const preference of settings.voicePreference) {
          selectedVoice = voices.find(voice => 
            voice.name.toLowerCase().includes(preference.toLowerCase()) ||
            voice.lang.includes('en-US') && voice.name.toLowerCase().includes(preference.toLowerCase())
          )
          if (selectedVoice) break
        }
        
        // Fallback to best available English voice
        if (!selectedVoice) {
          selectedVoice = voices.find(voice => 
            voice.lang.includes('en-US') && voice.name.toLowerCase().includes('female')
          ) || voices.find(voice => 
            voice.lang.includes('en-US')
          ) || voices.find(voice => 
            voice.lang.includes('en')
          )
        }
        
        if (selectedVoice) {
          utterance.voice = selectedVoice
        }
        
        utterance.onstart = () => setIsSpeaking(true)
        utterance.onend = () => setIsSpeaking(false)
        utterance.onerror = (event) => {
          console.error('Speech synthesis error:', {
            error: event.error || 'Unknown speech synthesis error',
            type: event.type,
            message: event.error || 'Speech synthesis failed'
          })
          setIsSpeaking(false)
          // Don't throw error, just log it silently
        }
        
        window.speechSynthesis.speak(utterance)
      } else {
        console.warn('Speech synthesis not supported in this browser')
        setIsSpeaking(false)
      }
    } catch (error) {
      console.error('Speech synthesis error:', {
        message: error instanceof Error ? error.message : 'Unknown error',
        error: error
      })
      setIsSpeaking(false)
      // Don't re-throw the error, handle it gracefully
    }
  }


  const toggleListening = () => {
    if (isListening) {
      recognitionRef.current?.stop()
      setIsListening(false)
    } else {
      if (recognitionRef.current) {
        recognitionRef.current.start()
        setIsListening(true)
      }
    }
  }

  const toggleSpeaking = () => {
    if (isSpeaking) {
      if (window.speechSynthesis) {
        window.speechSynthesis.cancel()
      }
      
      setIsSpeaking(false)
    }
  }

  const connectCall = () => {
    setIsConnected(true)
    // Auto-start listening when connected
    setTimeout(() => {
      if (recognitionRef.current && !isListening) {
        recognitionRef.current.start()
        setIsListening(true)
      }
    }, 1000)
  }

  const disconnectCall = () => {
    setIsConnected(false)
    setIsListening(false)
    setIsSpeaking(false)
    recognitionRef.current?.stop()
    window.speechSynthesis.cancel()
  }

  const resetConversation = () => {
    setMessages([])
    setCurrentTranscript('')
    setIsProcessing(false)
    disconnectCall()
  }

  return (
    <Dialog open={isOpen} onOpenChange={(open) => {
      setIsOpen(open)
      if (!open) {
        resetConversation()
      }
    }}>
      <DialogTrigger asChild>
        {children}
      </DialogTrigger>
      <DialogContent className="max-w-4xl h-[80vh] flex flex-col">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-3">
            <div className={`w-10 h-10 rounded-full bg-gradient-to-r ${config.color} flex items-center justify-center`}>
              <config.icon className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="text-xl font-bold">{config.name}</h3>
              <p className="text-sm text-gray-600 font-normal">{config.description}</p>
            </div>
          </DialogTitle>
        </DialogHeader>
        
        <div className="flex-1 flex flex-col gap-4">
          {/* Connection Status */}
          <Card className={`border-2 ${isConnected ? 'border-green-500 bg-green-50' : 'border-gray-300'}`}>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className={`w-3 h-3 rounded-full ${isConnected ? 'bg-green-500 animate-pulse' : 'bg-gray-400'}`} />
                  <span className="font-medium">
                    {isConnected ? 'Connected to AI Agent' : 'Ready to Connect'}
                  </span>
                </div>
                <Button
                  onClick={isConnected ? disconnectCall : connectCall}
                  variant={isConnected ? "destructive" : "default"}
                  className={isConnected ? "" : `bg-gradient-to-r ${config.color} hover:opacity-90`}
                >
                  {isConnected ? (
                    <><PhoneOff className="w-4 h-4 mr-2" /> Disconnect</>
                  ) : (
                    <><Phone className="w-4 h-4 mr-2" /> Connect</>
                  )}
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Voice-only mode - no chat display */}
          <Card className="flex-1 flex flex-col">
            <CardContent className="p-4 flex-1 flex flex-col">
              <div className="flex-1 flex items-center justify-center p-8">
                <div className="text-center space-y-4">
                  <div className={`w-24 h-24 mx-auto bg-gradient-to-br ${config.color} rounded-full flex items-center justify-center`}>
                    <Bot className="w-12 h-12 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900">Voice Mode Active</h3>
                  <p className="text-sm text-gray-600 max-w-xs">
                    Speak to interact with the {config.name}. Responses will be spoken aloud.
                  </p>
                  {isListening && (
                    <div className="flex items-center justify-center space-x-2 text-blue-600">
                      <div className="w-2 h-2 bg-blue-600 rounded-full animate-pulse"></div>
                      <span className="text-sm">Listening...</span>
                    </div>
                  )}
                  {isProcessing && (
                    <div className="flex items-center justify-center space-x-2 text-purple-600">
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span className="text-sm">Processing...</span>
                    </div>
                  )}
                  {isSpeaking && (
                    <div className="flex items-center justify-center space-x-2 text-green-600">
                      <Volume2 className="w-4 h-4" />
                      <span className="text-sm">Speaking...</span>
                    </div>
                  )}
                </div>
              </div>
              
              {/* Voice Controls */}
              {isConnected && (
                <div className="flex items-center justify-center gap-4 p-4 bg-gray-50 rounded-lg">
                  <Button
                    onClick={toggleListening}
                    variant={isListening ? "destructive" : "default"}
                    className={isListening ? "" : `bg-gradient-to-r ${config.color} hover:opacity-90`}
                    size="lg"
                  >
                    {isListening ? (
                      <><MicOff className="w-5 h-5 mr-2" /> Stop Listening</>
                    ) : (
                      <><Mic className="w-5 h-5 mr-2" /> Start Speaking</>
                    )}
                  </Button>
                  
                  <Button
                    onClick={toggleSpeaking}
                    variant={isSpeaking ? "destructive" : "outline"}
                    size="lg"
                    disabled={!isSpeaking}
                  >
                    {isSpeaking ? (
                      <><VolumeX className="w-5 h-5 mr-2" /> Mute</>
                    ) : (
                      <><Volume2 className="w-5 h-5 mr-2" /> Unmuted</>
                    )}
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </DialogContent>
    </Dialog>
  )
}

// Extend Window interface for speech recognition
declare global {
  interface Window {
    webkitSpeechRecognition: any
    SpeechRecognition: any
  }
}