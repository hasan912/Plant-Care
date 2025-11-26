"use client"

import type { Plant, Reminder } from "@/lib/types"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts"

interface StatsDashboardProps {
  plants: Plant[]
  reminders: Reminder[]
}

export function StatsDashboard({ plants, reminders }: StatsDashboardProps) {
  // Calculate health distribution
  const healthStats = {
    healthy: plants.filter((p) => p.healthStatus === "healthy").length,
    fair: plants.filter((p) => p.healthStatus === "fair").length,
    needsCare: plants.filter((p) => p.healthStatus === "needs-care").length,
  }

  // Calculate watering trends (last 7 days)
  const today = new Date()
  const wateringTrend = Array.from({ length: 7 }, (_, i) => {
    const date = new Date(today)
    date.setDate(date.getDate() - (6 - i))
    const dateStr = date.toLocaleDateString()
    const count = reminders.filter((r) => {
      const rDate = new Date(r.createdAt)
      return rDate.toLocaleDateString() === dateStr && r.type === "water"
    }).length
    return { date: date.toLocaleDateString("en-US", { month: "short", day: "numeric" }), reminders: count }
  })

  // Calculate average watering interval
  const avgWaterInterval =
    plants.length > 0 ? Math.round(plants.reduce((sum, p) => sum + p.waterFrequency, 0) / plants.length) : 0

  // Calculate plant health percentage
  const healthPercentage = plants.length > 0 ? Math.round((healthStats.healthy / plants.length) * 100) : 0

  // Get top reminders type
  const reminderTypes = {
    water: reminders.filter((r) => r.type === "water").length,
    fertilize: reminders.filter((r) => r.type === "fertilize").length,
    mist: reminders.filter((r) => r.type === "mist").length,
    prune: reminders.filter((r) => r.type === "prune").length,
  }

  const healthDistribution = [
    { name: "Healthy", value: healthStats.healthy, color: "oklch(0.65 0.12 135)" },
    { name: "Fair", value: healthStats.fair, color: "oklch(0.72 0.15 75)" },
    { name: "Needs Care", value: healthStats.needsCare, color: "oklch(0.65 0.18 25)" },
  ]

  const smartSuggestions = []
  if (healthStats.needsCare > 0) {
    smartSuggestions.push(
      `${healthStats.needsCare} plant${healthStats.needsCare > 1 ? "s" : ""} need${healthStats.needsCare === 1 ? "s" : ""} immediate care`,
    )
  }
  if (avgWaterInterval > 7) {
    smartSuggestions.push("Consider plants that need less frequent watering for easier maintenance")
  }
  if (healthPercentage < 70) {
    smartSuggestions.push("Increase watering frequency for struggling plants")
  }
  if (healthPercentage === 100) {
    smartSuggestions.push("Excellent work! All plants are thriving")
  }

  return (
    <div className="space-y-6">
      {/* Key Metrics */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card className="border-2 border-secondary/30 bg-gradient-to-br from-card to-secondary/5 shadow-lg">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Plants</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-primary">{plants.length}</div>
          </CardContent>
        </Card>

        <Card className="border-2 border-secondary/30 bg-gradient-to-br from-card to-secondary/5 shadow-lg">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Healthy Plants</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-green-600">{healthStats.healthy}</div>
            <p className="text-xs text-muted-foreground mt-1">{healthPercentage}% of collection</p>
          </CardContent>
        </Card>

        <Card className="border-2 border-secondary/30 bg-gradient-to-br from-card to-secondary/5 shadow-lg">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Avg Water Interval</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-primary">{avgWaterInterval}</div>
            <p className="text-xs text-muted-foreground mt-1">days between watering</p>
          </CardContent>
        </Card>

        <Card className="border-2 border-secondary/30 bg-gradient-to-br from-card to-secondary/5 shadow-lg">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Reminders</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-accent">{reminders.length}</div>
            <p className="text-xs text-muted-foreground mt-1">automated triggers</p>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="border-2 border-secondary/30 bg-gradient-to-br from-card to-secondary/5 shadow-lg">
          <CardHeader>
            <CardTitle>Watering Reminders (7 Days)</CardTitle>
            <CardDescription>Trend of reminders triggered</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={wateringTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                <XAxis dataKey="date" stroke="var(--color-muted-foreground)" />
                <YAxis stroke="var(--color-muted-foreground)" />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="reminders"
                  stroke="var(--color-primary)"
                  strokeWidth={2}
                  dot={{ fill: "var(--color-primary)" }}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="border-2 border-secondary/30 bg-gradient-to-br from-card to-secondary/5 shadow-lg">
          <CardHeader>
            <CardTitle>Plant Health Distribution</CardTitle>
            <CardDescription>Status of your plants</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={healthDistribution}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={2}
                  dataKey="value"
                >
                  {healthDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="mt-4 flex justify-center gap-4 flex-wrap text-sm">
              {healthDistribution.map((item) => (
                <div key={item.name} className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="text-muted-foreground">
                    {item.name}: {item.value}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Reminder Breakdown */}
      <Card className="border-2 border-secondary/30 bg-gradient-to-br from-card to-secondary/5 shadow-lg">
        <CardHeader>
          <CardTitle>Reminder Activity</CardTitle>
          <CardDescription>Breakdown by reminder type</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 sm:grid-cols-4">
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">Water</p>
              <p className="text-2xl font-bold text-primary">{reminderTypes.water}</p>
            </div>
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">Fertilize</p>
              <p className="text-2xl font-bold text-secondary">{reminderTypes.fertilize}</p>
            </div>
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">Mist</p>
              <p className="text-2xl font-bold text-accent">{reminderTypes.mist}</p>
            </div>
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">Prune</p>
              <p className="text-2xl font-bold text-foreground">{reminderTypes.prune}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Smart Suggestions */}
      {smartSuggestions.length > 0 && (
        <Card className="border-2 border-accent/30 bg-gradient-to-br from-accent/10 to-secondary/5 shadow-lg">
          <CardHeader>
            <CardTitle className="text-accent">Smart Suggestions</CardTitle>
            <CardDescription>AI-powered recommendations based on your plant data</CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2">
              {smartSuggestions.map((suggestion, index) => (
                <li key={index} className="flex items-start gap-3">
                  <span className="text-accent text-lg">•</span>
                  <span className="text-foreground">{suggestion}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
