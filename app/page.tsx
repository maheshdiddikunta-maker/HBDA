"use client"

import { useState, useEffect } from "react"
import { LoadingScreen } from "@/components/loading-screen"
import { EnvelopeOpening } from "@/components/envelope-opening"
import { HeroSection } from "@/components/hero-section"
import { MessageSection } from "@/components/message-section"
import { PhotoGallery } from "@/components/photo-gallery"
import { FloatingHearts } from "@/components/floating-hearts"
import { ParticleSystem } from "@/components/particle-system"
import { CursorTrail } from "@/components/cursor-trail"
import { RotatingBackground } from "@/components/rotating-background"

export default function Home() {
  const [currentStage, setCurrentStage] = useState<"loading" | "envelope" | "main">("loading")
  const [audioStarted, setAudioStarted] = useState(false)

  useEffect(() => {
    // Loading stage
    const loadingTimer = setTimeout(() => {
      setCurrentStage("envelope")
    }, 3000)

    return () => clearTimeout(loadingTimer)
  }, [])

  const handleEnvelopeComplete = () => {
    setCurrentStage("main")
  }

  useEffect(() => {
    if (currentStage === "main" && !audioStarted) {
      // Create and play audio
      let audioElem = document.getElementById("birthday-audio") as HTMLAudioElement | null
      if (!audioElem) {
        audioElem = document.createElement("audio")
        audioElem.id = "birthday-audio"
        audioElem.src = "/AUDIO.mp3"
        audioElem.loop = true
        audioElem.autoplay = true
        audioElem.style.display = "none"
        document.getElementById("global-audio-root")?.appendChild(audioElem)
      }
      audioElem.play().catch(() => {})
      setAudioStarted(true)
    }
    // Stop audio if leaving main (optional)
    if (currentStage !== "main") {
      const audioElem = document.getElementById("birthday-audio") as HTMLAudioElement | null
      if (audioElem) {
        audioElem.pause()
        audioElem.currentTime = 0
      }
      setAudioStarted(false)
    }
  }, [currentStage, audioStarted])

  return (
    <main className="min-h-screen relative overflow-hidden">
      <RotatingBackground />
      <CursorTrail />
      <ParticleSystem />
      <FloatingHearts />

      {currentStage === "loading" && <LoadingScreen />}

      {currentStage === "envelope" && <EnvelopeOpening onComplete={handleEnvelopeComplete} />}

      {currentStage === "main" && (
        <div className="relative z-10">
          <HeroSection />
          <MessageSection />
          <PhotoGallery />
        </div>
      )}
    </main>
  )
}
