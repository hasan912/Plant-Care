import { Suspense } from "react"
import { SignupForm } from "@/components/signup-form"

export default function SignupPage() {
  return (
    <div className="relative flex min-h-screen items-center justify-center bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 dark:from-slate-900 dark:via-emerald-950/20 dark:to-teal-950/20 p-4 overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-10 right-10 text-9xl opacity-10 dark:opacity-5 animate-pulse">🌿</div>
        <div className="absolute bottom-20 left-20 text-9xl opacity-10 dark:opacity-5 animate-pulse delay-1000">🌱</div>
        <div className="absolute top-1/3 left-1/4 text-7xl opacity-10 dark:opacity-5 animate-bounce">🌻</div>
        <div className="absolute bottom-1/3 right-1/4 text-7xl opacity-10 dark:opacity-5 animate-bounce delay-500">🌺</div>
      </div>
      
      <Suspense fallback={
        <div className="text-center">
          <div className="text-4xl mb-4 animate-spin">🌿</div>
          <p className="text-muted-foreground">Loading...</p>
        </div>
      }>
        <SignupForm />
      </Suspense>
    </div>
  )
}
