"use client"

import type React from "react"

interface EmptyStateProps {
  icon: string
  title: string
  description: string
  action?: React.ReactNode
}

export function EmptyState({ icon, title, description, action }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-12 text-center">
      <div className="mb-4 text-5xl">{icon}</div>
      <h3 className="mb-2 text-2xl font-bold text-primary">{title}</h3>
      <p className="mb-6 text-muted-foreground max-w-md">{description}</p>
      {action}
    </div>
  )
}
