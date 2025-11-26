"use client"

import { Card } from "@/components/ui/card"

export function PlantCardSkeleton() {
  return (
    <Card className="border-2 border-secondary/30 bg-gradient-to-br from-card to-secondary/5 shadow-lg p-6 space-y-4">
      <div className="flex justify-between items-start">
        <div className="flex-1 space-y-2">
          <div className="h-5 bg-muted rounded w-2/3 animate-pulse" />
          <div className="h-4 bg-muted rounded w-1/2 animate-pulse" />
        </div>
        <div className="h-8 w-8 bg-muted rounded animate-pulse" />
      </div>
      <div className="space-y-3">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="flex justify-between">
            <div className="h-3 bg-muted rounded w-1/3 animate-pulse" />
            <div className="h-3 bg-muted rounded w-1/4 animate-pulse" />
          </div>
        ))}
      </div>
      <div className="flex gap-2 pt-4">
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="h-8 bg-muted rounded flex-1 animate-pulse" />
        ))}
      </div>
    </Card>
  )
}
