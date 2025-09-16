"use client"

import { useEffect, useState } from "react"

export function LoadingScreen() {
  const [dots, setDots] = useState("")

  useEffect(() => {
    const interval = setInterval(() => {
      setDots((prev) => (prev.length >= 3 ? "" : prev + "."))
    }, 500)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-gradient-to-br from-primary/20 to-secondary/20 backdrop-blur-sm z-50">
      <div className="text-center">
        <div className="mb-8">
          {[...Array(5)].map((_, i) => (
            <div
              key={i}
              className="inline-block w-4 h-4 mx-1 bg-primary rounded-full float-heart"
              style={{ animationDelay: `${i * 0.2}s` }}
            />
          ))}
        </div>
        <h2
          className="text-2xl font-playfair text-purple-900 mb-4"
          style={{
            textShadow: "0 0 2px rgba(255,255,255,0.8), 0 0 4px rgba(255,255,255,0.4)",
          }}
        >
          Preparing something magical{dots}
        </h2>
        <div className="w-64 h-2 bg-white/30 rounded-full mx-auto overflow-hidden">
          <div className="h-full bg-gradient-to-r from-primary to-secondary rounded-full animate-pulse" />
        </div>
      </div>
    </div>
  )
}
