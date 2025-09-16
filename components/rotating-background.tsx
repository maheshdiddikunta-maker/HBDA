"use client"

import { useState, useEffect } from "react"

export function RotatingBackground() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0)

  const backgroundImages = [
    "/images/couple-purple.jpg",
    "/images/couple-outdoor.jpg",
    "/images/couple-train.jpg",
    "/images/couple-indoor.jpg",
    "/images/couple-close.jpg",
    "/images/couple-mirror.jpg",
    "/images/couple-balance.jpg",
    "/images/couple-teal.jpg",
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % backgroundImages.length)
    }, 2000) // Change every 2 seconds

    return () => clearInterval(interval)
  }, [backgroundImages.length])

  return (
    <div className="fixed inset-0 z-0">
      {backgroundImages.map((image, index) => (
        <div
          key={image}
          className={`absolute inset-0 bg-cover bg-center bg-no-repeat transition-opacity duration-1000 ${
            index === currentImageIndex ? "opacity-100" : "opacity-0"
          }`}
          style={{
            backgroundImage: `url(${image})`,
            filter: "blur(2px) brightness(0.7) contrast(1.1)",
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-pink-500/30 via-purple-500/20 to-pink-600/25" />
        </div>
      ))}
    </div>
  )
}
