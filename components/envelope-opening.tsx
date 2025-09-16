"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"

interface EnvelopeOpeningProps {
  onComplete: () => void
}

export function EnvelopeOpening({ onComplete }: EnvelopeOpeningProps) {
  const [isOpening, setIsOpening] = useState(false)
  const [showCard, setShowCard] = useState(false)

  const handleOpenEnvelope = () => {
    setIsOpening(true)

    setTimeout(() => {
      setShowCard(true)
    }, 1000)

    setTimeout(() => {
      onComplete()
    }, 4000)
  }

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-gradient-to-br from-primary/10 to-secondary/10 z-50">
      <div className="relative">
        {/* Envelope */}
        <div className={`relative w-80 h-56 ${isOpening ? "envelope-open" : ""}`}>
          {/* Envelope Body */}
          <div className="absolute inset-0 bg-gradient-to-br from-secondary to-accent rounded-lg shadow-2xl pulse-glow" />

          {/* Envelope Flap */}
          <div
            className={`absolute top-0 left-0 w-full h-32 bg-gradient-to-br from-primary to-secondary rounded-t-lg origin-bottom transition-transform duration-2000 ${
              isOpening ? "rotate-x-180" : ""
            }`}
            style={{
              clipPath: "polygon(0 0, 100% 0, 50% 100%)",
              transformStyle: "preserve-3d",
            }}
          />

          {/* Sparkles around envelope */}
          {[...Array(8)].map((_, i) => (
            <div
              key={i}
              className="absolute w-2 h-2 bg-accent rounded-full sparkle"
              style={{
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
                animationDelay: `${i * 0.3}s`,
              }}
            />
          ))}
        </div>

        {/* Birthday Card */}
        {showCard && (
          <div className="absolute top-8 left-8 w-64 h-40 bg-white rounded-lg shadow-xl card-slide-out">
            <div className="p-6 text-center">
              <h3 className="text-2xl font-playfair text-primary mb-2">Happy Birthday!</h3>
              <p className="text-sm text-muted-foreground">Click to continue...</p>
            </div>
          </div>
        )}

        {/* Open Button */}
        {!isOpening && (
          <Button
            onClick={handleOpenEnvelope}
            className="absolute -bottom-16 left-1/2 transform -translate-x-1/2 bg-primary hover:bg-primary/90 text-white px-8 py-3 rounded-full shadow-lg bounce-in"
          >
            Open Your Surprise
          </Button>
        )}
      </div>
    </div>
  )
}
