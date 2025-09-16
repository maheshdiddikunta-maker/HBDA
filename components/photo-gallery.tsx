"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import { Card } from "@/components/ui/card"

export function PhotoGallery() {
  const [isVisible, setIsVisible] = useState(false)
  const [selectedImage, setSelectedImage] = useState<string | null>(null)

  const photos = [
    {
      src: "/images/couple-purple.jpg",
      alt: "Colorful celebration",
      caption: "Vibrant moments",
    },
    {
      src: "/images/couple-outdoor.jpg",
      alt: "Outdoor adventures",
      caption: "Sunny days together",
    },
    {
      src: "/images/couple-train.jpg",
      alt: "Travel memories",
      caption: "Journey together",
    },
    {
      src: "/images/couple-indoor.jpg",
      alt: "Cozy moments",
      caption: "Home sweet home",
    },
    {
      src: "/images/couple-close.jpg",
      alt: "Intimate moments",
      caption: "Close together",
    },
    {
      src: "/images/couple-mirror.jpg",
      alt: "Mirror selfie",
      caption: "Reflection of love",
    },
    {
      src: "/images/couple-balance.jpg",
      alt: "Sporty vibes",
      caption: "Active lifestyle",
    },
    {
      src: "/images/couple-teal.jpg",
      alt: "Filtered fun",
      caption: "Colorful memories",
    },
  ]

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 500)
    return () => clearTimeout(timer)
  }, [])

  return (
    <section className="py-20 px-4 max-w-6xl mx-auto">
      <div
        className={`text-center mb-12 transition-all duration-1000 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}
      >
        <h2 className="text-4xl font-serif font-bold text-primary mb-4">Precious Memories</h2>
        <p className="text-lg font-sans text-muted-foreground">
          Capturing the beautiful moments that make life special
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {photos.map((photo, index) => (
          <Card
            key={index}
            className={`group cursor-pointer overflow-hidden bg-card shadow-xl hover:shadow-2xl transition-all duration-500 bounce-in relative`}
            style={{ animationDelay: `${index * 0.2}s` }}
            onClick={() => setSelectedImage(photo.src)}
          >
            <div className="absolute inset-0 pointer-events-none z-10">
              <div className="absolute top-2 left-2 text-2xl animate-bounce" style={{ animationDelay: "0s" }}>
                🎂
              </div>
              <div className="absolute top-2 right-2 text-xl animate-bounce" style={{ animationDelay: "0.5s" }}>
                🎉
              </div>
              <div className="absolute bottom-2 left-2 text-xl animate-bounce" style={{ animationDelay: "1s" }}>
                🎈
              </div>
              <div className="absolute bottom-2 right-2 text-2xl animate-bounce" style={{ animationDelay: "1.5s" }}>
                🎁
              </div>
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-3xl opacity-20 group-hover:opacity-40 transition-opacity duration-300">
                🥳
              </div>
            </div>

            <div className="relative aspect-square overflow-hidden">
              <Image
                src={photo.src || "/placeholder.svg"}
                alt={photo.alt}
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute bottom-4 left-4 right-4 text-primary-foreground opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <p className="font-sans font-medium">{photo.caption}</p>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Lightbox */}
      {selectedImage && (
        <div
          className="fixed inset-0 bg-primary/90 flex items-center justify-center z-50 p-4"
          onClick={() => setSelectedImage(null)}
        >
          <div className="relative max-w-4xl max-h-full">
            <Image
              src={selectedImage || "/placeholder.svg"}
              alt="Selected photo"
              width={800}
              height={600}
              className="object-contain max-w-full max-h-full rounded-lg"
            />
            <button
              className="absolute top-4 right-4 text-primary-foreground text-2xl hover:text-accent transition-colors"
              onClick={() => setSelectedImage(null)}
            >
              ✕
            </button>
          </div>
        </div>
      )}
    </section>
  )
}
