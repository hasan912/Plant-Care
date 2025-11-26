import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import Link from "next/link"

export default function NotFound() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-background via-secondary/10 to-accent/5 p-4">
      <Card className="w-full max-w-md border-2 border-secondary/30 bg-gradient-to-br from-card to-secondary/5 shadow-lg p-6 text-center">
        <div className="mb-4 text-5xl">🌍</div>
        <h1 className="mb-2 text-2xl font-bold text-primary">Page Not Found</h1>
        <p className="mb-6 text-muted-foreground">The page you're looking for doesn't exist or has been moved.</p>
        <Link href="/dashboard">
          <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">Back to Dashboard</Button>
        </Link>
      </Card>
    </div>
  )
}
