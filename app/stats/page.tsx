"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/components/auth-context"
import { Navbar } from "@/components/navbar"
import { db } from "@/lib/firebase"
import { collection, query, where, getDocs } from "firebase/firestore"
import type { Plant, Reminder } from "@/lib/types"
import { StatsDashboard } from "@/components/stats-dashboard"

export default function StatsPage() {
  const router = useRouter()
  const { user, loading } = useAuth()
  const [plants, setPlants] = useState<Plant[]>([])
  const [reminders, setReminders] = useState<Reminder[]>([])
  const [loadingData, setLoadingData] = useState(true)

  useEffect(() => {
    if (!loading && !user) {
      router.push("/login")
      return
    }

    if (!loading && user) {
      fetchData()
    }
  }, [user, loading, router])

  const fetchData = async () => {
    if (!user) return

    try {
      // Fetch plants
      const plantsSnap = await getDocs(query(collection(db, "plants"), where("userId", "==", user.uid)))
      setPlants(plantsSnap.docs.map((doc) => ({ id: doc.id, ...doc.data() }) as Plant))

      // Fetch reminders
      const remindersSnap = await getDocs(query(collection(db, "reminders"), where("userId", "==", user.uid)))
      setReminders(remindersSnap.docs.map((doc) => ({ id: doc.id, ...doc.data() }) as Reminder))
    } catch (err) {
      console.error("Failed to load stats:", err)
    } finally {
      setLoadingData(false)
    }
  }

  if (loading || loadingData) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-center">
          <div className="mb-4 animate-pulse text-4xl">📊</div>
          <p className="text-muted-foreground">Loading statistics...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-secondary/10 to-accent/5">
      <Navbar />

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h2 className="text-4xl font-bold text-foreground">Plant Care Analytics</h2>
          <p className="mt-2 text-muted-foreground">
            Track watering history, health progress, and get smart suggestions
          </p>
        </div>

        <StatsDashboard plants={plants} reminders={reminders} />
      </main>
    </div>
  )
}
