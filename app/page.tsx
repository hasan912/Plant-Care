"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/components/auth-context"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function Home() {
  const router = useRouter()
  const { user, loading } = useAuth()

  useEffect(() => {
    if (!loading && user) {
      router.push("/dashboard")
    }
  }, [user, loading, router])

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-background via-secondary/10 to-accent/5">
        <div className="text-center">
          <div className="mb-4 animate-pulse text-5xl">🌿</div>
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 dark:from-background dark:via-secondary/10 dark:to-accent/5 px-4">
      <div className="max-w-4xl text-center space-y-8 animate-in fade-in-50 slide-in-from-bottom-4 duration-700">
        {/* Logo and Title */}
        <div className="space-y-4">
          <div className="text-8xl animate-bounce">🌿</div>
          <h1 className="text-6xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
            GreenThumb
          </h1>
          <p className="text-2xl text-muted-foreground font-medium">
            Your Smart Plant Care Companion
          </p>
        </div>

        {/* Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
          <div className="space-y-2 p-6 rounded-lg bg-card/50 backdrop-blur-sm border-2 border-primary/20 hover:border-primary/40 transition-all">
            <div className="text-4xl">💧</div>
            <h3 className="font-semibold text-lg">Smart Watering</h3>
            <p className="text-sm text-muted-foreground">Never forget to water your plants again</p>
          </div>
          <div className="space-y-2 p-6 rounded-lg bg-card/50 backdrop-blur-sm border-2 border-primary/20 hover:border-primary/40 transition-all">
            <div className="text-4xl">📊</div>
            <h3 className="font-semibold text-lg">Track Progress</h3>
            <p className="text-sm text-muted-foreground">Monitor health and growth statistics</p>
          </div>
          <div className="space-y-2 p-6 rounded-lg bg-card/50 backdrop-blur-sm border-2 border-primary/20 hover:border-primary/40 transition-all">
            <div className="text-4xl">🔔</div>
            <h3 className="font-semibold text-lg">Custom Reminders</h3>
            <p className="text-sm text-muted-foreground">Get personalized care notifications</p>
          </div>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mt-12">
          <Link href="/signup">
            <Button size="lg" className="text-lg px-8 py-6 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white shadow-lg hover:shadow-xl transition-all">
              Get Started Free
            </Button>
          </Link>
          <Link href="/login">
            <Button size="lg" variant="outline" className="text-lg px-8 py-6 border-2 border-primary/30 hover:bg-primary/10">
              Sign In
            </Button>
          </Link>
        </div>

        {/* Footer Text */}
        <p className="text-sm text-muted-foreground mt-8">
          Join thousands of plant parents caring for their green friends 🌱
        </p>
      </div>
    </div>
  )
}
