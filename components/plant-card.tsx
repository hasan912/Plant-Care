"use client"

import { useState } from "react"
import Link from "next/link"
import type { Plant } from "@/lib/types"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { format } from "date-fns"

interface PlantCardProps {
  plant: Plant
  onWater?: (plantId: string) => void
  onDelete?: (plantId: string) => void
}

export function PlantCard({ plant, onWater, onDelete }: PlantCardProps) {
  const [isWatering, setIsWatering] = useState(false)
  const nextWaterDate = new Date(plant.nextWaterDate)
  const daysUntilWater = Math.ceil((plant.nextWaterDate - Date.now()) / (1000 * 60 * 60 * 24))

  const healthConfig = {
    healthy: {
      color: "bg-green-100 text-green-700 border-green-300 dark:bg-green-950 dark:text-green-400",
      emoji: "💚",
      label: "Healthy"
    },
    fair: {
      color: "bg-yellow-100 text-yellow-700 border-yellow-300 dark:bg-yellow-950 dark:text-yellow-400",
      emoji: "💛",
      label: "Fair"
    },
    "needs-care": {
      color: "bg-red-100 text-red-700 border-red-300 dark:bg-red-950 dark:text-red-400",
      emoji: "❤️",
      label: "Needs Care"
    },
  }

  const config = healthConfig[plant.healthStatus as keyof typeof healthConfig]

  return (
    <Card className="group relative overflow-hidden border-2 border-primary/10 bg-card hover:border-primary/30 shadow-md hover:shadow-xl transition-all duration-300 h-full flex flex-col">
      {/* Status Badge */}
      <div className="absolute top-4 right-4 z-10">
        <Badge className={`${config.color} border font-medium`}>
          {config.emoji} {config.label}
        </Badge>
      </div>

      <CardHeader className="pb-3">
        <div className="flex items-start justify-between pr-24">
          <div className="flex-1">
            <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">
              {plant.name}
            </h3>
            <p className="text-sm text-muted-foreground italic">{plant.species}</p>
          </div>
        </div>
      </CardHeader>

      <CardContent className="flex-1 space-y-4">
        {/* Plant Info Grid */}
        <div className="space-y-3 text-sm bg-secondary/20 rounded-lg p-4">
          <div className="flex items-center justify-between">
            <span className="text-muted-foreground flex items-center gap-2">
              <span>💧</span>
              <span>Frequency:</span>
            </span>
            <span className="font-semibold text-foreground">{plant.waterFrequency} days</span>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-muted-foreground flex items-center gap-2">
              <span>📅</span>
              <span>Last Watered:</span>
            </span>
            <span className="font-semibold text-foreground">{format(new Date(plant.lastWatered), "MMM dd, yyyy")}</span>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-muted-foreground flex items-center gap-2">
              <span>⏰</span>
              <span>Next Water:</span>
            </span>
            <span className={`font-bold ${daysUntilWater <= 1 ? "text-orange-600 dark:text-orange-400 animate-pulse" : "text-foreground"}`}>
              {daysUntilWater <= 0 ? "Today! 🚨" : `In ${daysUntilWater} days`}
            </span>
          </div>

          {plant.location && (
            <div className="flex items-center justify-between border-t border-secondary/30 pt-3">
              <span className="text-muted-foreground flex items-center gap-2">
                <span>📍</span>
                <span>Location:</span>
              </span>
              <span className="font-medium text-foreground">{plant.location}</span>
            </div>
          )}
        </div>

        {/* Action Buttons */}
        <div className="border-t border-secondary/20 pt-4 flex flex-col gap-2">
          {onWater && (
            <Button
              size="sm"
              onClick={async () => {
                setIsWatering(true)
                await onWater(plant.id)
                setIsWatering(false)
              }}
              disabled={isWatering}
              className="w-full bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white shadow-md hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isWatering ? "💧 Watering..." : "💧 Water Now"}
            </Button>
          )}
          <div className="flex gap-2">
            <Link href={`/plants/${plant.id}/edit`} className="flex-1">
              <Button
                size="sm"
                variant="outline"
                className="w-full border-primary/30 hover:bg-primary/10 hover:border-primary/50"
              >
                ✏️ Edit
              </Button>
            </Link>
            <Link href={`/plants/${plant.id}/reminders`} className="flex-1">
              <Button
                size="sm"
                variant="outline"
                className="w-full border-accent/30 hover:bg-accent/10 hover:border-accent/50"
              >
                🔔 Reminders
              </Button>
            </Link>
          </div>
          {onDelete && (
            <Button
              size="sm"
              onClick={() => onDelete(plant.id)}
              variant="outline"
              className="w-full border-destructive/30 hover:bg-destructive/10 hover:border-destructive/50 text-destructive"
            >
              🗑️ Delete
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
