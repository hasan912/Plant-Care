"use client"

import type React from "react"

import { useState } from "react"
import { createUserWithEmailAndPassword } from "firebase/auth"
import { auth } from "@/lib/firebase"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export function SignupForm() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")

    if (password !== confirmPassword) {
      setError("Passwords do not match")
      return
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters")
      return
    }

    setLoading(true)

    try {
      await createUserWithEmailAndPassword(auth, email, password)
      router.push("/dashboard")
    } catch (err: any) {
      setError(err.message || "Failed to create account")
    } finally {
      setLoading(false)
    }
  }

  return (
    <Card className="w-full max-w-md border-2 border-green-200 dark:border-green-800 bg-white/80 dark:bg-slate-900/80 backdrop-blur-lg shadow-2xl hover:shadow-green-200/50 dark:hover:shadow-green-900/50 transition-all duration-300 animate-in fade-in-50 slide-in-from-bottom-8 zoom-in-95">
      <CardHeader className="space-y-4 text-center pb-8">
        <div className="flex justify-center items-center gap-3">
          <div className="relative">
            <span className="text-5xl animate-bounce inline-block">🌱</span>
            <div className="absolute -inset-2 bg-green-400/20 dark:bg-green-600/20 rounded-full blur-xl animate-pulse"></div>
          </div>
          <CardTitle className="text-4xl font-bold bg-gradient-to-r from-green-600 via-emerald-600 to-teal-600 bg-clip-text text-transparent animate-in fade-in slide-in-from-left-4 duration-700">
            GreenThumb
          </CardTitle>
        </div>
        <CardDescription className="text-base text-muted-foreground animate-in fade-in slide-in-from-bottom-2 duration-500 delay-200">
          🌿 Begin your plant care adventure today!
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSignup} className="space-y-5">
          <div className="space-y-2">
            <Label htmlFor="email" className="text-foreground font-semibold flex items-center gap-2">
              <span>📧</span> Email
            </Label>
            <Input
              id="email"
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="border-2 border-green-200 dark:border-green-800 bg-green-50/50 dark:bg-green-950/20 focus:border-green-500 dark:focus:border-green-600 focus:ring-2 focus:ring-green-200 dark:focus:ring-green-900 transition-all"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="password" className="text-foreground font-semibold flex items-center gap-2">
              <span>🔒</span> Password
            </Label>
            <Input
              id="password"
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="border-2 border-green-200 dark:border-green-800 bg-green-50/50 dark:bg-green-950/20 focus:border-green-500 dark:focus:border-green-600 focus:ring-2 focus:ring-green-200 dark:focus:ring-green-900 transition-all"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="confirmPassword" className="text-foreground font-semibold flex items-center gap-2">
              <span>✅</span> Confirm Password
            </Label>
            <Input
              id="confirmPassword"
              type="password"
              placeholder="••••••••"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="border-2 border-green-200 dark:border-green-800 bg-green-50/50 dark:bg-green-950/20 focus:border-green-500 dark:focus:border-green-600 focus:ring-2 focus:ring-green-200 dark:focus:ring-green-900 transition-all"
              required
            />
          </div>

          {error && (
            <div className="rounded-lg bg-red-50 dark:bg-red-950/30 border-2 border-red-200 dark:border-red-800 p-3 text-sm text-red-600 dark:text-red-400 animate-in fade-in slide-in-from-top-2">
              <span className="font-semibold">⚠️ Error:</span> {error}
            </div>
          )}

          <Button
            type="submit"
            disabled={loading}
            className="w-full h-12 bg-gradient-to-r from-green-600 via-emerald-600 to-teal-600 hover:from-green-700 hover:via-emerald-700 hover:to-teal-700 text-white font-semibold shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? (
              <span className="flex items-center gap-2">
                <span className="animate-spin">🌿</span> Creating account...
              </span>
            ) : (
              <span className="flex items-center gap-2">
                <span>🚀</span> Create Account
              </span>
            )}
          </Button>
        </form>

        <div className="mt-6 border-t-2 border-green-100 dark:border-green-900 pt-6">
          <p className="text-center text-sm text-muted-foreground">
            Already have an account?{" "}
            <Link href="/login" className="font-semibold text-green-600 dark:text-green-400 hover:text-green-700 dark:hover:text-green-300 hover:underline transition-colors">
              Sign in →
            </Link>
          </p>
        </div>
      </CardContent>
    </Card>
  )
}
