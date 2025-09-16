"use client"

import { useEffect, useState } from "react"

interface TrailHeart {
  id: number
  x: number
  y: number
  timestamp: number
}

export function CursorTrail() {
  const [hearts, setHearts] = useState<TrailHeart[]>([])

  useEffect(() => {
    let heartId = 0

    const handleMouseMove = (e: MouseEvent) => {
      const newHeart: TrailHeart = {
        id: heartId++,
        x: e.clientX,
        y: e.clientY,
        timestamp: Date.now(),
      }

      setHearts((prev) => [...prev, newHeart].slice(-10)) // Keep only last 10 hearts
    }

    // Clean up old hearts
    const cleanup = setInterval(() => {
      const now = Date.now()
      setHearts((prev) => prev.filter((heart) => now - heart.timestamp < 2000))
    }, 100)

    document.addEventListener("mousemove", handleMouseMove)

    return () => {
      document.removeEventListener("mousemove", handleMouseMove)
      clearInterval(cleanup)
    }
  }, [])

  return (
    <>
      {hearts.map((heart) => (
        <div
          key={heart.id}
          className="heart-trail"
          style={{
            left: heart.x - 10,
            top: heart.y - 10,
          }}
        >
          ❤️
        </div>
      ))}
    </>
  )
}
