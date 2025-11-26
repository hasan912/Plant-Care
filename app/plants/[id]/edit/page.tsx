"use client"

import { use, useEffect, useState } from "react"
import { useAuth } from "@/components/auth-context"
import { Navbar } from "@/components/navbar"
import { PlantForm } from "@/components/plant-form"
import { db } from "@/lib/firebase"
import { doc, getDoc } from "firebase/firestore"
import type { Plant } from "@/lib/types"
import { useRouter } from "next/navigation"

export default function EditPlantPage({ params }: { params: Promise<{ id: string }> }) {
  const { user, loading } = useAuth()
  const router = useRouter()
  const { id: plantId } = use(params)
  const [plant, setPlant] = useState<Plant | null>(null)
  const [loadingPlant, setLoadingPlant] = useState(true)

  useEffect(() => {
    if (!loading && !user) {
      router.push("/login")
      return
    }

    if (!loading && user) {
      fetchPlant()
    }
  }, [user, loading, router])

  const fetchPlant = async () => {
    try {
      const docSnap = await getDoc(doc(db, "plants", plantId))
      if (docSnap.exists()) {
        setPlant({ id: docSnap.id, ...docSnap.data() } as Plant)
      }
    } catch (err) {
      console.error("Failed to load plant")
    } finally {
      setLoadingPlant(false)
    }
  }

  if (loading || loadingPlant) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-center">
          <div className="mb-4 animate-pulse text-4xl">🌿</div>
          <p className="text-muted-foreground">Loading plant details...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-linear-to-br from-background via-secondary/10 to-accent/5">
      <Navbar />

      <main className="mx-auto max-w-2xl px-4 py-8 sm:px-6 lg:px-8">
        {plant ? <PlantForm plant={plant} isEditing /> : <p>Plant not found</p>}
      </main>
    </div>
  )
}
