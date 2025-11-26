"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/components/auth-context"
import { Navbar } from "@/components/navbar"
import { db } from "@/lib/firebase"
import { collection, query, where, getDocs } from "firebase/firestore"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import type { Plant, Reminder } from "@/lib/types"
import Link from "next/link"
import { format } from "date-fns"

export default function DashboardPage() {
  const router = useRouter()
  const { user, loading } = useAuth()
  const [plants, setPlants] = useState<Plant[]>([])
  const [reminders, setReminders] = useState<Reminder[]>([])
  const [loadingPlants, setLoadingPlants] = useState(true)

  useEffect(() => {
    if (!loading && !user) {
      router.push("/login")
    }
  }, [user, loading, router])

  useEffect(() => {
    if (user) {
      fetchData()
    }
  }, [user])

  const fetchData = async () => {
    if (!user) return
    try {
      // Fetch plants
      const plantsQuery = query(collection(db, "plants"), where("userId", "==", user.uid))
      const plantsSnapshot = await getDocs(plantsQuery)
      const plantsData: Plant[] = plantsSnapshot.docs.map(
        (doc) =>
          ({
            id: doc.id,
            ...doc.data(),
          }) as Plant,
      )
      setPlants(plantsData)

      // Fetch reminders
      const remindersQuery = query(collection(db, "reminders"), where("userId", "==", user.uid))
      const remindersSnapshot = await getDocs(remindersQuery)
      const remindersData: Reminder[] = remindersSnapshot.docs.map(
        (doc) =>
          ({
            id: doc.id,
            ...doc.data(),
          }) as Reminder,
      )
      setReminders(remindersData)
    } catch (err) {
      console.error("Failed to load data")
    } finally {
      setLoadingPlants(false)
    }
  }

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-center">
          <div className="mb-4 animate-pulse text-4xl">🌿</div>
          <p className="text-muted-foreground">Loading dashboard...</p>
        </div>
      </div>
    )
  }

  // Calculate stats
  const healthyPlants = plants.filter((p) => p.healthStatus === "healthy").length
  const needsCarePlants = plants.filter((p) => p.healthStatus === "needs-care").length
  const plantsNeedingWater = plants.filter((p) => p.nextWaterDate <= Date.now()).length
  const upcomingWatering = plants.filter(
    (p) => p.nextWaterDate > Date.now() && p.nextWaterDate <= Date.now() + 2 * 24 * 60 * 60 * 1000,
  )
  const unreadReminders = reminders.filter((r) => !r.read).length

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50/60 via-emerald-50/40 to-teal-50/60 dark:from-slate-900 dark:via-slate-900/95 dark:to-slate-900/90">
      <Navbar />

      <main className="container mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        {/* Welcome Section */}
        <div className="mb-10">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-green-600 to-emerald-500 bg-clip-text text-transparent">
            Welcome back! 👋
          </h1>
          <p className="mt-3 text-lg text-muted-foreground">Here's what's happening with your plants today</p>
        </div>

        {/* Stats Cards */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-8">
          <Card className="h-full flex flex-col border border-green-200/80 bg-white/70 dark:bg-slate-800/50 backdrop-blur-sm hover:shadow-md transition-all hover:border-green-300 dark:border-slate-700 dark:hover:border-green-800">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                  <span className="text-2xl">🌱</span>
                  Total Plants
                </CardTitle>
                <div className="h-10 w-10 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
                  <span className="text-green-600 dark:text-green-400">{plants.length}</span>
                </div>
              </div>
            </CardHeader>
            <CardContent className="flex-1 flex flex-col">
              <div className="flex-1 flex flex-col justify-between">
                <div className="text-3xl font-bold text-green-700 dark:text-green-400 mb-2">{plants.length}</div>
                <p className="text-sm text-muted-foreground">in your collection</p>
              </div>
            </CardContent>
          </Card>

          <Card className="h-full flex flex-col border border-emerald-200/80 bg-white/70 dark:bg-slate-800/50 backdrop-blur-sm hover:shadow-md transition-all hover:border-emerald-300 dark:border-slate-700 dark:hover:border-emerald-800">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                  <span className="text-2xl">💚</span>
                  Healthy Plants
                </CardTitle>
                <div className="h-10 w-10 rounded-full bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center">
                  <span className="text-emerald-600 dark:text-emerald-400">{healthyPlants}</span>
                </div>
              </div>
            </CardHeader>
            <CardContent className="flex-1 flex flex-col">
              <div className="flex-1 flex flex-col justify-between">
                <div className="text-3xl font-bold text-emerald-600 dark:text-emerald-400 mb-2">{healthyPlants}</div>
                <div>
                  <div className="w-full bg-gray-200 rounded-full h-2 dark:bg-gray-700 mb-1">
                    <div 
                      className="bg-emerald-500 h-2 rounded-full transition-all duration-500 ease-in-out" 
                      style={{ width: `${plants.length > 0 ? Math.max(5, Math.round((healthyPlants / plants.length) * 100)) : 0}%` }}
                    ></div>
                  </div>
                  <p className="text-sm text-muted-foreground text-right">
                    {plants.length > 0 ? Math.round((healthyPlants / plants.length) * 100) : 0}% of collection
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="h-full flex flex-col border border-blue-200/80 bg-white/70 dark:bg-slate-800/50 backdrop-blur-sm hover:shadow-md transition-all hover:border-blue-300 dark:border-slate-700 dark:hover:border-blue-800">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                  <span className="text-2xl">💧</span>
                  Need Watering
                </CardTitle>
                <div className="h-10 w-10 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
                  <span className="text-blue-600 dark:text-blue-400">{plantsNeedingWater}</span>
                </div>
              </div>
            </CardHeader>
            <CardContent className="flex-1 flex flex-col">
              <div className="flex-1 flex flex-col justify-between">
                <div className="text-3xl font-bold text-blue-600 dark:text-blue-400 mb-2">{plantsNeedingWater}</div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">
                    {plantsNeedingWater === 0 ? 'All caught up!' : 'Need attention today'}
                  </p>
                  {plantsNeedingWater > 0 && (
                    <div className="w-full bg-gray-200 rounded-full h-2 dark:bg-gray-700">
                      <div 
                        className="bg-blue-500 h-2 rounded-full transition-all duration-500 ease-in-out" 
                        style={{ width: `${Math.min(100, (plantsNeedingWater / Math.max(1, plants.length)) * 200)}%` }}
                      ></div>
                    </div>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="h-full flex flex-col border border-amber-200/80 bg-white/70 dark:bg-slate-800/50 backdrop-blur-sm hover:shadow-md transition-all hover:border-amber-300 dark:border-slate-700 dark:hover:border-amber-800">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                  <span className="text-2xl">🔔</span>
                  Reminders
                </CardTitle>
                <div className="h-10 w-10 rounded-full bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center">
                  <span className="text-amber-600 dark:text-amber-400">{unreadReminders}</span>
                </div>
              </div>
            </CardHeader>
            <CardContent className="flex-1 flex flex-col">
              <div className="flex-1 flex flex-col justify-between">
                <div className="text-3xl font-bold text-amber-600 dark:text-amber-400 mb-2">{unreadReminders}</div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">
                    {unreadReminders === 0 ? 'No new notifications' : 'unread notifications'}
                  </p>
                  {unreadReminders > 0 && (
                    <div className="w-full bg-gray-200 rounded-full h-2 dark:bg-gray-700">
                      <div 
                        className="bg-amber-500 h-2 rounded-full transition-all duration-500 ease-in-out" 
                        style={{ width: `${Math.min(100, unreadReminders * 20)}%` }}
                      ></div>
                    </div>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Grid */}
          {/* Right Column - Quick Actions */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Quick Actions */}
            <Card className="border-2 w-full border-primary/20 bg-gradient-to-br from-primary/5 to-accent/5 hover:shadow-lg transition-all">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                  <span className="text-2xl">⚡</span>
                  Quick Actions
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <Link href="/plants/new" className="block">
                  <Button className="w-full justify-start gap-3 h-12 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white">
                    <span className="text-xl">➕</span>
                    <span>Add New Plant</span>
                  </Button>
                </Link>
                <Link href="/plants" className="block">
                  <Button variant="outline" className="w-full justify-start gap-3 h-12 border-2">
                    <span className="text-xl">🌱</span>
                    <span>View All Plants</span>
                  </Button>
                </Link>
                <Link href="/stats" className="block">
                  <Button variant="outline" className="w-full justify-start gap-3 h-12 border-2">
                    <span className="text-xl">📊</span>
                    <span>View Statistics</span>
                  </Button>
                </Link>
              </CardContent>
            </Card>

            {/* Health Summary */}
            <Card className="h-full w-full flex flex-col border-2 border-purple-200 dark:border-purple-800 bg-white/80 dark:bg-slate-800/70 backdrop-blur-sm">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                  <span className="text-2xl">💚</span>
                  Health Summary
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-5">
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Healthy</span>
                    <span className="font-semibold text-green-600 dark:text-green-400">{healthyPlants}</span>
                  </div>
                  <div className="w-full bg-secondary/20 rounded-full h-2">
                    <div
                      className="bg-gradient-to-r from-green-500 to-green-600 h-2 rounded-full transition-all"
                      style={{ width: `${plants.length > 0 ? (healthyPlants / plants.length) * 100 : 0}%` }}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Fair</span>
                    <span className="font-semibold text-yellow-600 dark:text-yellow-400">
                      {plants.filter((p) => p.healthStatus === "fair").length}
                    </span>
                  </div>
                  <div className="w-full bg-secondary/20 rounded-full h-2">
                    <div
                      className="bg-gradient-to-r from-yellow-500 to-yellow-600 h-2 rounded-full transition-all"
                      style={{
                        width: `${plants.length > 0 ? (plants.filter((p) => p.healthStatus === "fair").length / plants.length) * 100 : 0}%`,
                      }}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Needs Care</span>
                    <span className="font-semibold text-red-600 dark:text-red-400">{needsCarePlants}</span>
                  </div>
                  <div className="w-full bg-secondary/20 rounded-full h-2">
                    <div
                      className="bg-gradient-to-r from-red-500 to-red-600 h-2 rounded-full transition-all"
                      style={{ width: `${plants.length > 0 ? (needsCarePlants / plants.length) * 100 : 0}%` }}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Tips */}
            {plants.length === 0 ? (
              <Card className="border-2 w-full border-accent/30 bg-gradient-to-br from-accent/10 to-primary/5 p-6">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <span className="text-2xl">🌱</span>
                    Get Started
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex-1 flex flex-col">
                  <p className="text-sm text-muted-foreground mb-4">
                    Start your plant care journey by adding your first plant!
                  </p>
                  <Link href="/plants/new">
                    <Button className="w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white">
                      Add Your First Plant
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ) : (
              <Card className="border-2 w-full border-accent/30 bg-gradient-to-br from-accent/10 to-primary/5 p-6">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <span className="text-2xl">💡</span>
                    Pro Tips
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-2 text-sm">
                  <p className="text-muted-foreground">• Water plants early morning for best results</p>
                  <p className="text-muted-foreground">• Check soil moisture before watering</p>
                  <p className="text-muted-foreground">• Rotate plants weekly for even growth</p>
                </CardContent>
              </Card>
            )}
          </div>
      </main>
    </div>
  )
}
