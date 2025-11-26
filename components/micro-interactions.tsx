"use client"

import { useEffect, useState } from "react"

interface FloatingPlantProps {
  delay?: number
}

export function FloatingPlant({ delay = 0 }: FloatingPlantProps) {
  return (
    <div className="inline-block animate-bounce" style={{ animationDelay: `${delay}ms` }}>
      🌿
    </div>
  )
}

export function PulseWaterDroplet() {
  return <div className="inline-block animate-pulse">💧</div>
}

export function GrowthAnimation() {
  const [scale, setScale] = useState(0.8)

  useEffect(() => {
    const timer = setTimeout(() => setScale(1), 100)
    return () => clearTimeout(timer)
  }, [])

  return (
    <div className="transition-transform duration-500 ease-out" style={{ transform: `scale(${scale})` }}>
      🌱
    </div>
  )
}
