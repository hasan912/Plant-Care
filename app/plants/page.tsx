"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/components/auth-context"
import { Navbar } from "@/components/navbar"
import { db } from "@/lib/firebase"
import { collection, query, where, getDocs, updateDoc, doc, deleteDoc } from "firebase/firestore"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { PlantCard } from "@/components/plant-card"
import type { Plant } from "@/lib/types"
import Link from "next/link"

export default function PlantsPage() {
  const router = useRouter()
  const { user, loading } = useAuth()
  const [plants, setPlants] = useState<Plant[]>([])
  const [loadingPlants, setLoadingPlants] = useState(true)
  const [error, setError] = useState("")
  const [successMessage, setSuccessMessage] = useState("")

  useEffect(() => {
    if (!loading && !user) {
      router.push("/login")
      return
    }

    if (!loading && user) {
      fetchPlants()
    }
  }, [user, loading, router])

  const fetchPlants = async () => {
    if (!user) return

    try {
      const q = query(collection(db, "plants"), where("userId", "==", user.uid))
      const snapshot = await getDocs(q)
      const plantsData: Plant[] = snapshot.docs.map((doc) => {
        const data = doc.data()
        return {
          id: doc.id,
          userId: data.userId,
          name: data.name,
          species: data.species,
          waterFrequency: data.waterFrequency,
          lastWatered: data.lastWatered,
          nextWaterDate: data.nextWaterDate,
          healthStatus: data.healthStatus,
          imageUrl: data.imageUrl,
          location: data.location,
          notes: data.notes,
          createdAt: data.createdAt,
        } as Plant
      })
      console.log("Fetched plants:", plantsData)
      setPlants(plantsData)
    } catch (err: any) {
      console.error("Error fetching plants:", err)
      setError(err.message || "Failed to load plants")
    } finally {
      setLoadingPlants(false)
    }
  }

  const handleWaterPlant = async (plantId: string) => {
    try {
      setError("")
      setSuccessMessage("")
      const plant = plants.find((p) => p.id === plantId)
      if (!plant) return

      const now = Date.now()
      const nextWaterDate = now + plant.waterFrequency * 24 * 60 * 60 * 1000

      await updateDoc(doc(db, "plants", plantId), {
        lastWatered: now,
        nextWaterDate: nextWaterDate,
        healthStatus: "healthy",
      })

      setPlants((prev) =>
        prev.map((p) => (p.id === plantId ? { ...p, lastWatered: now, nextWaterDate, healthStatus: "healthy" } : p)),
      )

      setSuccessMessage(`💧 ${plant.name} watered successfully! Next watering in ${plant.waterFrequency} days.`)
      setTimeout(() => setSuccessMessage(""), 5000)
    } catch (err) {
      setError("Failed to water plant")
    }
  }

  const handleDeletePlant = async (plantId: string) => {
    if (!confirm("Are you sure you want to delete this plant?")) return

    try {
      await deleteDoc(doc(db, "plants", plantId))
      setPlants((prev) => prev.filter((p) => p.id !== plantId))
    } catch (err) {
      setError("Failed to delete plant")
    }
  }

  if (loading || loadingPlants) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-center">
          <div className="mb-4 animate-pulse text-4xl">🌿</div>
          <p className="text-muted-foreground">Loading your plants...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-secondary/10 to-accent/5">
      <Navbar />

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-foreground">My Plants</h2>
          <p className="mt-1 text-muted-foreground">
            Track and care for your {plants.length} {plants.length === 1 ? "plant" : "plants"}
          </p>
        </div>

        {error && (
          <Card className="mb-6 border-destructive/30 bg-destructive/10 p-4 text-sm text-destructive">{error}</Card>
        )}

        {successMessage && (
          <Card className="mb-6 border-green-300 dark:border-green-700 bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-950/30 dark:to-emerald-950/20 p-4 text-sm text-green-700 dark:text-green-400 font-medium shadow-lg animate-in fade-in slide-in-from-top-2 duration-300">
            {successMessage}
          </Card>
        )}

        {plants.length === 0 ? (
          <Card className="border-2 border-secondary/30 bg-gradient-to-br from-card to-secondary/5 p-8 text-center shadow-lg">
            <div className="mb-4 text-5xl">🌱</div>
            <h3 className="mb-2 text-2xl font-bold text-primary">No plants yet</h3>
            <p className="mb-6 text-muted-foreground">
              Start by adding your first plant to begin tracking and getting care reminders.
            </p>
            <Link href="/plants/new">
              <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">Add Your First Plant</Button>
            </Link>
          </Card>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {plants.map((plant) => (
              <PlantCard key={plant.id} plant={plant} onWater={handleWaterPlant} onDelete={handleDeletePlant} />
            ))}
          </div>
        )}
      </main>
    </div>
  )
}
