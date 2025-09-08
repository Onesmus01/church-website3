"use client"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Play, Volume2, VolumeX, Heart, ArrowRight, Sparkles } from "lucide-react"
import { useState, useRef, useEffect } from "react"

export function VideoHero() {
  const [isPlaying, setIsPlaying] = useState(true)
  const [isMuted, setIsMuted] = useState(true)
  const videoRef = useRef(null)

  useEffect(() => {
    const playVideo = async () => {
      if (videoRef.current) {
        try {
          videoRef.current.currentTime = 0
          videoRef.current.muted = true
          setIsMuted(true)
          await videoRef.current.play()
          setIsPlaying(true)
        } catch (error) {
          console.log("Video autoplay failed:", error)
          setIsPlaying(false)
        }
      }
    }

    const timer = setTimeout(playVideo, 100)
    return () => {
      clearTimeout(timer)
      if (videoRef.current) {
        videoRef.current.pause()
      }
    }
  }, [])

  const togglePlay = async () => {
    if (videoRef.current) {
      try {
        if (isPlaying) {
          videoRef.current.pause()
          setIsPlaying(false)
        } else {
          await videoRef.current.play()
          setIsPlaying(true)
        }
      } catch (error) {
        console.log("Video play/pause failed:", error)
        setIsPlaying(false)
      }
    }
  }

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted
      setIsMuted(!isMuted)
    }
  }

  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Enhanced Video Background */}
      <div className="absolute inset-0 z-0">
        <video
          ref={videoRef}
          className="w-full h-full object-cover scale-105"
          muted
          loop
          playsInline
          onError={(e) => {
            console.log("Video error:", e)
            setIsPlaying(false)
          }}
        >
          <source src="/church-worship-video.mp4" type="video/mp4" />
        </video>
        {/* Enhanced Fallback background */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: "url('/church-interior-warm-lighting.png')",
          }}
        />
        {/* Enhanced Overlays */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/80" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-black/50" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/20 to-transparent" />
      </div>

      {/* Enhanced Video Controls */}
      <div className="absolute top-16 sm:top-20 md:top-24 right-3 sm:right-4 md:right-6 z-30 flex space-x-1 sm:space-x-2">
        <Button
          variant="outline"
          size="sm"
          onClick={togglePlay}
          className="bg-white/10 border-white/20 text-white hover:bg-white/20 backdrop-blur-sm h-8 w-8 sm:h-9 sm:w-9 p-0 hover:scale-110 transition-all duration-300"
        >
          <Play className="h-3 w-3 sm:h-4 sm:w-4" />
        </Button>
        <Button
          variant="outline"
          size="sm"
          onClick={toggleMute}
          className="bg-white/10 border-white/20 text-white hover:bg-white/20 backdrop-blur-sm h-8 w-8 sm:h-9 sm:w-9 p-0 hover:scale-110 transition-all duration-300"
        >
          {isMuted ? <VolumeX className="h-3 w-3 sm:h-4 sm:w-4" /> : <Volume2 className="h-3 w-3 sm:h-4 sm:w-4" />}
        </Button>
      </div>

      {/* Ultra-Enhanced Content */}
      <div className="relative z-20 text-center text-white max-w-6xl mx-auto px-3 sm:px-4 md:px-6">
        <div className="space-y-4 sm:space-y-6 md:space-y-8">
          <Badge
            variant="outline"
            className="bg-white/10 border-white/20 text-white backdrop-blur-sm text-xs sm:text-sm md:text-base px-3 sm:px-4 py-1.5 sm:py-2 hover:scale-105 transition-transform duration-300"
          >
            <Heart className="h-3 w-3 sm:h-4 sm:w-4 mr-1 sm:mr-2" />
            Welcome to Faith Community
          </Badge>

          <div className="space-y-3 sm:space-y-4 md:space-y-6">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl 2xl:text-8xl font-bold leading-tight">
              <span className="block animate-fade-in-up">Experience</span>
              <span className="block bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent animate-fade-in-up delay-300">
                God's Love
              </span>
              <span className="block animate-fade-in-up delay-600">Like Never Before</span>
            </h1>

            <div className="h-1 w-20 sm:w-24 md:w-32 lg:w-40 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 mx-auto rounded-full animate-pulse" />
          </div>

          <p className="text-base sm:text-lg md:text-xl lg:text-2xl xl:text-3xl text-gray-200 max-w-4xl mx-auto leading-relaxed animate-fade-in-up delay-900">
            Join our vibrant community where faith comes alive, relationships flourish, and lives are transformed
            through the incredible love of Jesus Christ.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 md:gap-6 justify-center items-center pt-4 sm:pt-6 md:pt-8 animate-fade-in-up delay-1200">
            <Button
              size="lg"
              className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-base sm:text-lg md:text-xl px-6 sm:px-8 md:px-10 py-3 sm:py-4 h-auto shadow-2xl hover:scale-105 transition-all duration-300 w-full sm:w-auto"
            >
              Plan Your Visit
              <ArrowRight className="ml-2 sm:ml-3 h-4 w-4 sm:h-5 sm:w-5 md:h-6 md:w-6" />
            </Button>

            <Button
              variant="outline"
              size="lg"
              className="bg-white/10 border-white/30 text-white hover:bg-white/20 backdrop-blur-sm text-base sm:text-lg md:text-xl px-6 sm:px-8 md:px-10 py-3 sm:py-4 h-auto hover:scale-105 transition-all duration-300 w-full sm:w-auto"
            >
              <Play className="mr-2 sm:mr-3 h-4 w-4 sm:h-5 sm:w-5 md:h-6 md:w-6" />
              Watch Live Stream
            </Button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 md:gap-8 pt-8 sm:pt-12 md:pt-16 max-w-5xl mx-auto animate-fade-in-up delay-1500">
            <div className="text-center group hover:scale-105 transition-transform duration-300">
              <div className="text-2xl sm:text-3xl md:text-4xl font-bold mb-1 sm:mb-2 group-hover:text-blue-400 transition-colors">
                Sunday 10:30 AM
              </div>
              <p className="text-gray-300 text-sm sm:text-base">Main Service</p>
            </div>
            <div className="text-center group hover:scale-105 transition-transform duration-300">
              <div className="text-2xl sm:text-3xl md:text-4xl font-bold mb-1 sm:mb-2 group-hover:text-purple-400 transition-colors">
                Live Online
              </div>
              <p className="text-gray-300 text-sm sm:text-base">Stream Available</p>
            </div>
            <div className="text-center group hover:scale-105 transition-transform duration-300">
              <div className="text-2xl sm:text-3xl md:text-4xl font-bold mb-1 sm:mb-2 group-hover:text-pink-400 transition-colors">
                All Welcome
              </div>
              <p className="text-gray-300 text-sm sm:text-base">Come As You Are</p>
            </div>
          </div>
        </div>
      </div>

      {/* Enhanced Scroll Indicator */}
      <div className="absolute bottom-4 sm:bottom-6 md:bottom-8 left-1/2 transform -translate-x-1/2 z-20">
        <div className="animate-bounce">
          <div className="w-5 h-8 sm:w-6 sm:h-10 border-2 border-white/50 rounded-full flex justify-center hover:border-white/80 transition-colors cursor-pointer">
            <div className="w-1 h-2 sm:h-3 bg-white/70 rounded-full mt-2 animate-pulse"></div>
          </div>
        </div>
      </div>

      {/* Floating Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-10">
        <Sparkles className="absolute top-1/4 left-1/4 h-4 w-4 sm:h-6 sm:w-6 text-white/30 animate-pulse" />
        <Sparkles className="absolute top-3/4 right-1/4 h-3 w-3 sm:h-5 sm:w-5 text-white/20 animate-pulse delay-1000" />
        <Sparkles className="absolute bottom-1/4 left-1/3 h-5 w-5 sm:h-7 sm:w-7 text-white/25 animate-pulse delay-2000" />
      </div>
    </section>
  )
}
