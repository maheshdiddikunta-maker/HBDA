"use client"

import { useEffect, useState, useRef } from "react"
import { Card } from "@/components/ui/card"

export function MessageSection() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLDivElement>(null)

  const fullMessage = `Wishing u a many more happy birthday my best friend, girl friend,asshole,sexy and more most glorious queen Alfa my favorite asshole🫂may these birthday will give more happiness in your life. 

The day when I meet you in coffee shop in university on that day I feel more comfortable and happy also, after few days I understand that u are very big asshole but I like you because u are kind person later we both went lot of places together🥹 

After few days u blocked me in WhatsApp and calls I feel soo sad for that and it's my mistake also making calls all the time after few I realised that. But that's to wrong blocking but it's ok,the day when u are going back to India I still remember I feel emotional 😭 because u only frd here from the day when I meet in university I decided to not make new friends because I can't show the love later so did to not make few friends.

I want to say thanks to your parents because with out their hard work doing the night Times u can't see the world I mean the sex😂between them give the one of the most sexy beautiful lady came out. MOST BEAUTIFUL 🤩 HARD SEXY GIRL with good body structure land with kind heart 💓 


Hope that u will not me Alfa because I'm very addicted to you🫂🫶 bro if you leave me I will cry a lot Alfa🥹

And listen, asshole — when I call you, just pick up. Don't show attitude. Sometimes I just need to talk, and texting doesn't give the same emotional connection.

Be brave, Alfa. Everyone has problems in life. But from now on, don't you dare cry in front of me it makes me sad too. 😢 You're stronger than that. Honestly, you're the only person who has ever made me cry like that… and I'll never forget it.I will help always until I'm in the uk.

Hoping that u will never me I don't bro I just addicted u daily I'm texting you I know that I'm distributing but I can't my self


ONE SMALL REQUEST FROM MY SIDE ON YOUR BIRTHDAY IM ASKING AT LEAST NOW ON WORDS SPEND TIME WITH ME, U NEVER SPEND TIME WITH ME😭😭 by writing these im my eyes water is coming im not lying please bro please spend more time with me 


Happy birthday again, Alfa. I love you, you crazy, beautiful, emotional, sexy, kind-hearted, legendary asshole. 😂🫶`

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.3 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} className="py-20 px-4 max-w-4xl mx-auto">
      <Card
        className={`p-8 bg-card/95 backdrop-blur-sm shadow-2xl border-border transition-all duration-1000 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}
      >
        <div className="prose prose-lg max-w-none">
          <div className="text-lg font-sans leading-relaxed text-card-foreground whitespace-pre-line">
            {fullMessage}
          </div>
        </div>
      </Card>
    </section>
  )
}
