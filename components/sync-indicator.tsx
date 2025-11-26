"use client"

import { useEffect, useState } from "react"

export function SyncIndicator() {
  const [isOnline, setIsOnline] = useState(true)
  const [isSyncing, setIsSyncing] = useState(false)

  useEffect(() => {
    const handleOnline = () => setIsOnline(true)
    const handleOffline = () => setIsOnline(false)

    window.addEventListener("online", handleOnline)
    window.addEventListener("offline", handleOffline)

    return () => {
      window.removeEventListener("online", handleOnline)
      window.removeEventListener("offline", handleOffline)
    }
  }, [])

  return (
    <div className={`flex items-center gap-2 text-xs font-medium ${isOnline ? "text-green-600" : "text-destructive"}`}>
      <div
        className={`w-2 h-2 rounded-full ${isOnline ? "bg-green-600" : "bg-destructive"} ${isSyncing ? "animate-pulse" : ""}`}
      />
      <span>{isOnline ? "Synced" : "Offline"}</span>
    </div>
  )
}
