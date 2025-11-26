"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/components/auth-context"
import { db } from "@/lib/firebase"
import { collection, addDoc, doc, updateDoc } from "firebase/firestore"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import type { Plant } from "@/lib/types"

interface PlantFormProps {
  plant?: Plant
  isEditing?: boolean
}

const PLANT_SPECIES = [
  "Pothos",
  "Snake Plant",
  "Monstera",
  "Spider Plant",
  "Peace Lily",
  "Rubber Plant",
  "Succulent",
  "Fern",
  "Philodendron",
  "African Violet",
  "Orchid",
  "Cactus",
  "Aloe Vera",
  "Dracaena",
  "Bamboo Palm",
  "Other",
]

export function PlantForm({ plant, isEditing = false }: PlantFormProps) {
  const router = useRouter()
  const { user } = useAuth()

  const [formData, setFormData] = useState({
    name: plant?.name || "",
    species: plant?.species || "",
    waterFrequency: plant?.waterFrequency || 7,
    location: plant?.location || "",
    notes: plant?.notes || "",
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: name === "waterFrequency" ? Number.parseInt(value) : value,
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!user) return

    setError("")
    setLoading(true)

    try {
      const plantData = {
        name: formData.name,
        species: formData.species,
        waterFrequency: formData.waterFrequency,
        location: formData.location,
        notes: formData.notes,
        ...(isEditing
          ? {}
          : {
              lastWatered: Date.now(),
              nextWaterDate: Date.now() + formData.waterFrequency * 24 * 60 * 60 * 1000,
              healthStatus: "healthy",
              userId: user.uid,
              createdAt: Date.now(),
            }),
      }

      if (isEditing && plant) {
        await updateDoc(doc(db, "plants", plant.id), plantData)
      } else {
        await addDoc(collection(db, "plants"), plantData)
      }

      router.push("/plants")
    } catch (err: any) {
      setError(err.message || "Failed to save plant")
    } finally {
      setLoading(false)
    }
  }

  return (
    <Card className="w-full border-2 border-secondary/30 bg-gradient-to-br from-card to-secondary/5 shadow-lg">
      <CardHeader>
        <CardTitle className="text-2xl text-primary">{isEditing ? "Edit Plant" : "Add New Plant"}</CardTitle>
        <CardDescription>{isEditing ? "Update your plant details" : "Tell us about your plant"}</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid gap-6 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="name" className="text-foreground">
                Plant Name
              </Label>
              <Input
                id="name"
                name="name"
                placeholder="e.g., My Monstera"
                value={formData.name}
                onChange={handleChange}
                className="border-secondary/30 bg-secondary/20 focus:border-primary"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="species" className="text-foreground">
                Species
              </Label>
              <select
                id="species"
                name="species"
                value={formData.species}
                onChange={handleChange}
                className="w-full rounded-lg border border-secondary/30 bg-secondary/20 px-3 py-2 text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                required
              >
                <option value="">Select a species</option>
                {PLANT_SPECIES.map((species) => (
                  <option key={species} value={species}>
                    {species}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="waterFrequency" className="text-foreground">
                Watering Frequency (days)
              </Label>
              <Input
                id="waterFrequency"
                name="waterFrequency"
                type="number"
                min="1"
                max="30"
                value={formData.waterFrequency || ""}
                onChange={handleChange}
                className="border-secondary/30 bg-secondary/20 focus:border-primary"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="location" className="text-foreground">
                Location
              </Label>
              <Input
                id="location"
                name="location"
                placeholder="e.g., Living room window"
                value={formData.location}
                onChange={handleChange}
                className="border-secondary/30 bg-secondary/20 focus:border-primary"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="notes" className="text-foreground">
              Notes
            </Label>
            <textarea
              id="notes"
              name="notes"
              placeholder="Any special care instructions or notes..."
              value={formData.notes}
              onChange={handleChange}
              className="w-full rounded-lg border border-secondary/30 bg-secondary/20 px-3 py-2 text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              rows={4}
            />
          </div>

          {error && <div className="rounded-lg bg-destructive/15 p-3 text-sm text-destructive">{error}</div>}

          <div className="flex gap-3">
            <Button
              type="submit"
              disabled={loading}
              className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground"
            >
              {loading ? "Saving..." : isEditing ? "Update Plant" : "Add Plant"}
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={() => router.back()}
              className="border-secondary/30 hover:bg-secondary/10"
            >
              Cancel
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
