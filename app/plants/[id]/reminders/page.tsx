"use client"

import { use, useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/components/auth-context"
import { Navbar } from "@/components/navbar"
import { db } from "@/lib/firebase"
import { collection, query, where, getDocs, addDoc, doc, updateDoc } from "firebase/firestore"
import type { Plant, Reminder, ConditionRule } from "@/lib/types"
import { ConditionBuilder } from "@/components/condition-builder"
import { ReminderLog } from "@/components/reminder-log"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function PlantRemindersPage({ params }: { params: Promise<{ id: string }> }) {
  const router = useRouter()
  const { user, loading } = useAuth()
  const { id: plantId } = use(params)

  const [plant, setPlant] = useState<Plant | null>(null)
  const [reminders, setReminders] = useState<Reminder[]>([])
  const [rules, setRules] = useState<ConditionRule[]>([])
  const [loadingData, setLoadingData] = useState(true)
  const [savingRule, setSavingRule] = useState(false)

  useEffect(() => {
    if (!loading && !user) {
      router.push("/login")
      return
    }

    if (!loading && user) {
      fetchData()
    }
  }, [user, loading, router, plantId])

  const fetchData = async () => {
    if (!user) return

    try {
      // Fetch plant
      const plantDoc = await getDocs(query(collection(db, "plants"), where("id", "==", plantId)))
      if (!plantDoc.empty) {
        setPlant({ id: plantDoc.docs[0].id, ...plantDoc.docs[0].data() } as Plant)
      }

      // Fetch reminders
      const remindersSnap = await getDocs(query(collection(db, "reminders"), where("plantId", "==", plantId)))
      setReminders(remindersSnap.docs.map((doc) => ({ id: doc.id, ...doc.data() }) as Reminder))

      // Fetch rules
      const rulesSnap = await getDocs(query(collection(db, "conditionRules"), where("plantId", "==", plantId)))
      setRules(rulesSnap.docs.map((doc) => ({ id: doc.id, ...doc.data() }) as ConditionRule))
    } catch (err) {
      console.error("Failed to load data:", err)
    } finally {
      setLoadingData(false)
    }
  }

  const handleSaveRule = async (ruleData: any) => {
    setSavingRule(true)
    try {
      const docRef = await addDoc(collection(db, "conditionRules"), {
        ...ruleData,
        userId: user?.uid,
      })
      setRules([...rules, { id: docRef.id, ...ruleData, userId: user?.uid }])
    } finally {
      setSavingRule(false)
    }
  }

  const handleMarkRemindersAsRead = async (reminderId: string) => {
    try {
      await updateDoc(doc(db, "reminders", reminderId), { read: true })
      setReminders((prev) => prev.map((r) => (r.id === reminderId ? { ...r, read: true } : r)))
    } catch (err) {
      console.error("Failed to mark reminder as read")
    }
  }

  if (loading || loadingData) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-center">
          <div className="mb-4 animate-pulse text-4xl">🌿</div>
          <p className="text-muted-foreground">Loading reminders...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50/40 via-emerald-50/20 to-teal-50/30 dark:from-background dark:via-secondary/5 dark:to-accent/5">
      <Navbar />

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-6">
          <Link href="/plants">
            <Button variant="ghost" className="gap-2 text-muted-foreground hover:text-foreground hover:bg-secondary/20">
              <span>←</span>
              <span>Back to Plants</span>
            </Button>
          </Link>
        </div>

        {/* Header Section */}
        <div className="mb-10">
          <div className="flex items-start gap-4 mb-4">
            <div className="p-3 rounded-2xl bg-gradient-to-br from-green-500 to-emerald-600 shadow-lg">
              <span className="text-4xl">🌿</span>
            </div>
            <div className="flex-1">
              <h2 className="text-4xl font-bold bg-gradient-to-r from-green-700 to-emerald-600 bg-clip-text text-transparent">
                {plant?.name || "Plant"} Reminders
              </h2>
              <p className="mt-2 text-lg text-muted-foreground">
                Automated care system with smart conditions
              </p>
            </div>
          </div>
          
          {/* Info Banner */}
          <div className="p-5 bg-gradient-to-r from-blue-50 to-cyan-50 dark:from-blue-950/30 dark:to-cyan-950/20 rounded-2xl border-2 border-blue-200 dark:border-blue-800 shadow-md">
            <div className="flex items-start gap-4">
              <div className="p-2 rounded-lg bg-blue-500 text-white">
                <span className="text-2xl">🤖</span>
              </div>
              <div className="flex-1 space-y-2">
                <p className="font-bold text-foreground text-lg">Automatic Reminder System</p>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  <strong className="text-blue-600 dark:text-blue-400">Firebase Cloud Functions</strong> automatically check your rules every hour. 
                  Jab conditions match hoti hain, system apne aap reminder create kar deta hai - aapko kuch nahi karna! ✨
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Masonry Layout */}
        {/* Full Width - Condition Builder */}
        <div className="mb-8">
          <ConditionBuilder plantId={plantId} onSave={handleSaveRule} loading={savingRule} />
        </div>

        {/* Masonry Grid for Other Cards */}
        <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
          {/* Active Rules Card */}
          {rules.length > 0 && (
            <div className="break-inside-avoid">
              <div className="p-6 rounded-2xl border-2 border-green-200 dark:border-green-800 bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-950/30 dark:to-emerald-950/20 shadow-lg hover:shadow-xl transition-all">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 rounded-lg bg-green-600 text-white">
                    <span className="text-xl">✅</span>
                  </div>
                  <h3 className="text-xl font-bold text-foreground">
                    Active Rules ({rules.length})
                  </h3>
                </div>
                <div className="space-y-3">
                  {rules.map((rule, index) => (
                    <div key={rule.id} className="p-4 rounded-xl bg-white/60 dark:bg-background/40 border-2 border-green-300 dark:border-green-700 hover:border-green-500 dark:hover:border-green-500 transition-all hover:shadow-md">
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex items-start gap-2">
                          <span className="text-lg mt-0.5">
                            {rule.reminderType === "water" ? "💧" : rule.reminderType === "fertilize" ? "🌿" : rule.reminderType === "mist" ? "💦" : "✂️"}
                          </span>
                          <p className="font-bold text-foreground">{rule.name}</p>
                        </div>
                        <span className="px-3 py-1 rounded-full bg-gradient-to-r from-green-600 to-emerald-600 text-white text-xs font-bold shadow-sm">
                          {rule.enabled ? "ACTIVE ✓" : "OFF"}
                        </span>
                      </div>
                      <div className="space-y-2">
                        <div className="flex items-center gap-2 text-xs">
                          <span className="px-2 py-1 rounded-md bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 font-semibold">
                            {rule.reminderType.toUpperCase()}
                          </span>
                          <span className="px-2 py-1 rounded-md bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 font-semibold">
                            {rule.conditionLogic === "OR" ? "ANY" : "ALL"} match
                          </span>
                        </div>
                        <p className="text-xs text-muted-foreground">
                          <strong>{rule.conditions.length}</strong> condition{rule.conditions.length !== 1 ? "s" : ""} • ⏰ Checked hourly
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Reminder Log Card */}
          <div className="break-inside-avoid">
            <ReminderLog
              reminders={reminders.sort((a, b) => b.createdAt - a.createdAt)}
              onMarkAsRead={handleMarkRemindersAsRead}
            />
          </div>

          {/* Stats Card */}
          <div className="break-inside-avoid">
            <div className="p-6 rounded-2xl border-2 border-purple-200 dark:border-purple-800 bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-950/30 dark:to-pink-950/20 shadow-lg">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 rounded-lg bg-purple-600 text-white">
                  <span className="text-xl">📊</span>
                </div>
                <h3 className="text-xl font-bold text-foreground">Quick Stats</h3>
              </div>
              <div className="space-y-3">
                <div className="p-3 rounded-lg bg-white/60 dark:bg-background/40 border border-purple-200 dark:border-purple-800">
                  <p className="text-xs text-muted-foreground mb-1">Total Reminders</p>
                  <p className="text-3xl font-bold text-purple-600 dark:text-purple-400">{reminders.length}</p>
                </div>
                <div className="p-3 rounded-lg bg-white/60 dark:bg-background/40 border border-purple-200 dark:border-purple-800">
                  <p className="text-xs text-muted-foreground mb-1">Active Rules</p>
                  <p className="text-3xl font-bold text-green-600 dark:text-green-400">{rules.filter(r => r.enabled).length}</p>
                </div>
                <div className="p-3 rounded-lg bg-white/60 dark:bg-background/40 border border-purple-200 dark:border-purple-800">
                  <p className="text-xs text-muted-foreground mb-1">Unread</p>
                  <p className="text-3xl font-bold text-orange-600 dark:text-orange-400">{reminders.filter(r => !r.read).length}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Tips Card */}
          <div className="break-inside-avoid">
            <div className="p-6 rounded-2xl border-2 border-amber-200 dark:border-amber-800 bg-gradient-to-br from-amber-50 to-yellow-50 dark:from-amber-950/30 dark:to-yellow-950/20 shadow-lg">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 rounded-lg bg-amber-500 text-white">
                  <span className="text-xl">💡</span>
                </div>
                <h3 className="text-xl font-bold text-foreground">Pro Tips</h3>
              </div>
              <ul className="space-y-3 text-sm text-muted-foreground">
                <li className="flex items-start gap-2">
                  <span className="text-amber-600 dark:text-amber-400 mt-0.5">•</span>
                  <span>Use <strong>OR</strong> logic for flexible reminders (any condition triggers)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-amber-600 dark:text-amber-400 mt-0.5">•</span>
                  <span>Use <strong>AND</strong> logic for strict rules (all conditions must match)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-amber-600 dark:text-amber-400 mt-0.5">•</span>
                  <span>Combine health status with frequency for smart alerts</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-amber-600 dark:text-amber-400 mt-0.5">•</span>
                  <span>Rules are checked every hour by Firebase</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Plant Info Card */}
          {plant && (
            <div className="break-inside-avoid">
              <div className="p-6 rounded-2xl border-2 border-teal-200 dark:border-teal-800 bg-gradient-to-br from-teal-50 to-cyan-50 dark:from-teal-950/30 dark:to-cyan-950/20 shadow-lg">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 rounded-lg bg-teal-600 text-white">
                    <span className="text-xl">🌱</span>
                  </div>
                  <h3 className="text-xl font-bold text-foreground">Plant Info</h3>
                </div>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Species:</span>
                    <span className="font-semibold text-foreground">{plant.species}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Health:</span>
                    <span className={`px-2 py-1 rounded-full text-xs font-bold ${
                      plant.healthStatus === "healthy" ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400" :
                      plant.healthStatus === "fair" ? "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400" :
                      "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400"
                    }`}>
                      {plant.healthStatus.toUpperCase()}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Water Frequency:</span>
                    <span className="font-semibold text-foreground">{plant.waterFrequency} days</span>
                  </div>
                  {plant.location && (
                    <div className="flex justify-between items-center">
                      <span className="text-muted-foreground">Location:</span>
                      <span className="font-semibold text-foreground">{plant.location}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
