"use client"

import type { Reminder } from "@/lib/types"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { format } from "date-fns"
import { Button } from "@/components/ui/button"

interface ReminderLogProps {
  reminders: Reminder[]
  onMarkAsRead?: (reminderId: string) => void
}

export function ReminderLog({ reminders, onMarkAsRead }: ReminderLogProps) {
  const reminderTypeIcons = {
    water: "💧",
    fertilize: "🌾",
    mist: "🌧️",
    prune: "✂️",
  }

  const reminderTypeLabels = {
    water: "Water Plant",
    fertilize: "Fertilize",
    mist: "Mist Leaves",
    prune: "Prune",
  }

  const conditionLabels = {
    frequency: "Frequency-based",
    health: "Health-based",
  }

  if (reminders.length === 0) {
    return (
      <Card className="border-2 border-secondary/30 bg-gradient-to-br from-card to-secondary/5 shadow-lg">
        <CardHeader>
          <CardTitle className="text-xl text-primary">📋 Reminder History</CardTitle>
          <CardDescription>No reminders yet</CardDescription>
        </CardHeader>
        <CardContent className="text-center py-8">
          <div className="text-5xl mb-3">🔔</div>
          <p className="text-muted-foreground text-sm">
            Jab aapke rules ke conditions match honge,<br />
            reminders yahan automatically show honge
          </p>
          <div className="mt-4 p-3 bg-blue-50 dark:bg-blue-950/20 rounded-lg text-xs text-muted-foreground border border-blue-200 dark:border-blue-800">
            💡 <strong>Note:</strong> Firebase Cloud Functions har ghante check karta hai aur conditions match hone par reminder create karta hai
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="p-6 rounded-2xl border-2 border-secondary/30 bg-card shadow-lg">
      <div className="flex items-center gap-3 mb-4">
        <div className="p-2 rounded-lg bg-gradient-to-br from-blue-500 to-cyan-600 text-white">
          <span className="text-xl">📋</span>
        </div>
        <div className="flex-1">
          <h3 className="text-xl font-bold text-foreground">Reminder History</h3>
          <p className="text-xs text-muted-foreground">Automatically created by Firebase Functions</p>
        </div>
        <span className="px-3 py-1 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 text-xs font-bold">
          {reminders.length} total
        </span>
      </div>
      <div className="space-y-3 max-h-[600px] overflow-y-auto pr-2 custom-scrollbar">{reminders.map((reminder) => (
            <div
              key={reminder.id}
              className={`p-4 rounded-xl border-2 transition-all hover:shadow-md ${
                reminder.read 
                  ? "bg-secondary/10 border-secondary/30" 
                  : "bg-gradient-to-br from-orange-50 to-amber-50 dark:from-orange-950/20 dark:to-amber-950/20 border-orange-300 dark:border-orange-700 shadow-sm"
              }`}
            >
              <div className="flex items-start gap-3">
                <div className={`p-2 rounded-lg ${
                  reminder.read 
                    ? "bg-secondary/20" 
                    : "bg-gradient-to-br from-orange-500 to-amber-600 shadow-md"
                }`}>
                  <span className="text-2xl">
                    {reminderTypeIcons[reminder.type as keyof typeof reminderTypeIcons]}
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <p className="font-bold text-foreground">
                      {reminderTypeLabels[reminder.type as keyof typeof reminderTypeLabels]}
                    </p>
                    {!reminder.read && (
                      <span className="px-2 py-1 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 text-white text-xs font-bold shadow-sm whitespace-nowrap">
                        NEW
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-2 mb-2 text-xs">
                    <span className="px-2 py-1 rounded-md bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 font-semibold">
                      {conditionLabels[reminder.condition as keyof typeof conditionLabels]}
                    </span>
                    <span className="text-muted-foreground">
                      {format(new Date(reminder.createdAt), "MMM dd, HH:mm")}
                    </span>
                  </div>
                  {!reminder.read && onMarkAsRead && (
                    <Button
                      size="sm"
                      onClick={() => onMarkAsRead(reminder.id)}
                      className="mt-2 w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white shadow-sm"
                    >
                      ✓ Mark as Read
                    </Button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    )
  }
