"use client"

import { useEffect, useState } from "react"

export function HeroSection() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <section className="min-h-screen flex items-center justify-center relative">
      <div
        className={`text-center transition-all duration-2000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
      >
        <div className="mb-8">
          <h2 className="text-6xl font-serif font-bold text-primary drop-shadow-lg bounce-in mb-4">
            Happy Birthday, Alfa! 🎉
          </h2>
        </div>

        <div className="mb-12 relative">
          <h1 className="text-8xl font-serif font-bold text-primary drop-shadow-lg bounce-in">Alfa</h1>
          <div className="absolute -inset-4 bg-primary/10 rounded-full blur-xl romantic-glow" />
        </div>

        <div className="mb-8">
          <p className="text-2xl font-sans text-muted-foreground max-w-2xl mx-auto">
            A spectacular birthday celebration just for you
          </p>
        </div>

        <div className="flex justify-center space-x-8 mb-12">
          {[...Array(3)].map((_, i) => (
            <div
              key={i}
              className="w-16 h-16 bg-primary border-2 border-accent rounded-full flex items-center justify-center text-primary-foreground text-2xl bounce-in shadow-lg"
              style={{ animationDelay: `${i * 0.3}s` }}
            >
              💖
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
