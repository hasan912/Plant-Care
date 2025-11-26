"use client"

import { useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import Link from "next/link"

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-background via-secondary/10 to-accent/5 p-4">
      <Card className="w-full max-w-md border-2 border-destructive/30 bg-gradient-to-br from-card to-destructive/5 shadow-lg p-6 text-center">
        <div className="mb-4 text-5xl">⚠️</div>
        <h1 className="mb-2 text-2xl font-bold text-destructive">Something went wrong</h1>
        <p className="mb-6 text-muted-foreground">We encountered an error. Please try again or go back home.</p>
        <div className="flex gap-3">
          <Button onClick={reset} className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground">
            Try Again
          </Button>
          <Link href="/dashboard" className="flex-1">
            <Button variant="outline" className="w-full border-secondary/30 hover:bg-secondary/10 bg-transparent">
              Go Home
            </Button>
          </Link>
        </div>
      </Card>
    </div>
  )
}
