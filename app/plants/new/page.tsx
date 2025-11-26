"use client"

import { useAuth } from "@/components/auth-context"
import { Navbar } from "@/components/navbar"
import { PlantForm } from "@/components/plant-form"
import { useRouter } from "next/navigation"

export default function NewPlantPage() {
  const { user, loading } = useAuth()
  const router = useRouter()

  if (!loading && !user) {
    router.push("/login")
    return null
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-secondary/10 to-accent/5">
      <Navbar />

      <main className="mx-auto max-w-2xl px-4 py-8 sm:px-6 lg:px-8">
        <PlantForm />
      </main>
    </div>
  )
}
