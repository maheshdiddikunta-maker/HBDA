"use client"

import { useEffect, useState } from "react"

export function ParticleSystem() {
  const [particles, setParticles] = useState<Array<{ id: number; x: number; y: number; type: string; delay: number }>>(
    [],
  )

  useEffect(() => {
    const particleArray = Array.from({ length: 25 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      type: ["✨", "⭐", "💫", "🌟", "💕", "💖", "💗", "❤️", "🎂", "🧁"][Math.floor(Math.random() * 10)],
      delay: Math.random() * 3,
    }))
    setParticles(particleArray)
  }, [])

  return (
    <div className="fixed inset-0 pointer-events-none z-0">
      {particles.map((particle) => (
        <div
          key={particle.id}
          className={`absolute text-pink-800 sparkle ${
            particle.type === "🎂" || particle.type === "🧁" ? "text-2xl" : ""
          }`}
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            animationDelay: `${particle.delay}s`,
            textShadow: "0 0 4px rgba(255,255,255,0.8), 0 0 8px rgba(255,255,255,0.6), 0 0 2px rgba(255,255,255,1)",
            filter: "drop-shadow(0 0 3px rgba(255,255,255,0.9))",
          }}
        >
          {particle.type}
        </div>
      ))}
    </div>
  )
}
