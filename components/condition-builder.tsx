"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import type { ConditionRule } from "@/lib/types"

interface ConditionBuilderProps {
  plantId: string
  onSave: (rule: Omit<ConditionRule, "id" | "userId">) => Promise<void>
  loading?: boolean
}

export function ConditionBuilder({ plantId, onSave, loading = false }: ConditionBuilderProps) {
  const [ruleName, setRuleName] = useState("")
  const [reminderType, setReminderType] = useState<"water" | "fertilize" | "mist" | "prune">("water")
  const [conditionLogic, setConditionLogic] = useState<"OR" | "AND">("OR")
  const [conditions, setConditions] = useState([
    { type: "frequency", operator: "greaterThan", value: 3 },
    { type: "healthStatus", operator: "equals", value: "fair" },
  ])
  const [error, setError] = useState("")

  const handleAddCondition = () => {
    setConditions([...conditions, { type: "frequency", operator: "greaterThan", value: 3 }])
  }

  const handleRemoveCondition = (index: number) => {
    setConditions(conditions.filter((_, i) => i !== index))
  }

  const handleUpdateCondition = (index: number, field: string, value: any) => {
    const updated = [...conditions]
    updated[index] = { ...updated[index], [field]: value }
    setConditions(updated)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")

    if (!ruleName.trim()) {
      setError("Please enter a rule name")
      return
    }

    if (conditions.length === 0) {
      setError("Please add at least one condition")
      return
    }

    try {
      await onSave({
        plantId,
        name: ruleName,
        enabled: true,
        conditions: conditions.map((c) => ({
          type: c.type as "frequency" | "healthStatus",
          operator: c.operator as "greaterThan" | "lessThan" | "equals",
          value: c.value,
        })),
        conditionLogic,
        reminderType,
        createdAt: Date.now(),
      })
      setRuleName("")
      setConditions([{ type: "frequency", operator: "greaterThan", value: 3 }])
    } catch (err: any) {
      setError(err.message || "Failed to save rule")
    }
  }

  return (
    <div className="space-y-6">
      {/* Explanation Section */}
      <Card className="border-2 border-blue-200 dark:border-blue-800 bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-950/30 dark:to-cyan-950/20">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-blue-700 dark:text-blue-400">
            <span className="text-2xl">💡</span>
            How Reminders Work
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 text-sm">
          <div className="space-y-2">
            <p className="font-semibold text-foreground">📋 What are Reminder Rules?</p>
            <p className="text-muted-foreground pl-4">
              Reminder rules automatically create notifications when certain conditions are met. For example, "Remind me to water when it's been 3+ days OR plant health is fair."
            </p>
          </div>
          
          <div className="space-y-2">
            <p className="font-semibold text-foreground">🔄 How it works:</p>
            <ul className="text-muted-foreground pl-4 space-y-1 list-disc list-inside">
              <li><strong>Firebase Cloud Functions</strong> check your rules every hour</li>
              <li>When conditions match, a reminder is automatically created</li>
              <li>You'll see the reminder in your dashboard and reminder log</li>
            </ul>
          </div>

          <div className="space-y-2">
            <p className="font-semibold text-foreground">🎯 Example Rules:</p>
            <ul className="text-muted-foreground pl-4 space-y-1 list-disc list-inside">
              <li>"Water when <strong>3+ days passed OR health is fair</strong>" (ANY condition)</li>
              <li>"Fertilize when <strong>7+ days passed AND health is healthy</strong>" (ALL conditions)</li>
            </ul>
          </div>
        </CardContent>
      </Card>

      <Card className="border-2 border-secondary/30 bg-gradient-to-br from-card to-secondary/5 shadow-lg">
        <CardHeader>
          <CardTitle className="text-xl text-primary">Create Reminder Rule</CardTitle>
          <CardDescription>Set conditions to automatically trigger reminders</CardDescription>
        </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid gap-6 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="ruleName" className="text-foreground">
                Rule Name
              </Label>
              <Input
                id="ruleName"
                placeholder="e.g., Water if dry or unhealthy"
                value={ruleName}
                onChange={(e) => setRuleName(e.target.value)}
                className="border-secondary/30 bg-secondary/20 focus:border-primary"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="reminderType" className="text-foreground">
                Reminder Type
              </Label>
              <select
                id="reminderType"
                value={reminderType}
                onChange={(e) => setReminderType(e.target.value as any)}
                className="w-full rounded-lg border border-secondary/30 bg-secondary/20 px-3 py-2 text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              >
                <option value="water">Water</option>
                <option value="fertilize">Fertilize</option>
                <option value="mist">Mist</option>
                <option value="prune">Prune</option>
              </select>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <Label className="text-foreground font-semibold">Conditions</Label>
              <div className="flex items-center gap-2">
                <span className="text-sm text-muted-foreground">Trigger when:</span>
                <select
                  value={conditionLogic}
                  onChange={(e) => setConditionLogic(e.target.value as "OR" | "AND")}
                  className="rounded-lg border border-secondary/30 bg-secondary/20 px-3 py-1 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary font-semibold text-accent"
                >
                  <option value="OR" className="font-bold">
                    ANY (OR) - Any one matches
                  </option>
                  <option value="AND" className="font-bold">
                    ALL (AND) - All must match
                  </option>
                </select>
              </div>
            </div>
            <div className="text-xs text-muted-foreground bg-secondary/10 p-2 rounded">
              💡 <strong>ANY (OR):</strong> If any one condition is true, reminder will be created
              <br />
              💡 <strong>ALL (AND):</strong> All conditions must be true
            </div>

            <div className="space-y-3 rounded-lg border border-secondary/20 bg-secondary/10 p-4">
              {conditions.map((condition, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <span className="font-semibold">Condition {index + 1}:</span>
                    {index > 0 && (
                      <span className="px-2 py-0.5 rounded bg-accent/20 text-accent font-bold">
                        {conditionLogic}
                      </span>
                    )}
                  </div>
                  <div className="flex gap-2 items-end">
                    <div className="flex-1 grid grid-cols-3 gap-2">
                      <select
                        value={condition.type}
                        onChange={(e) => handleUpdateCondition(index, "type", e.target.value)}
                        className="rounded-lg border border-secondary/30 bg-card px-2 py-1 text-sm text-foreground focus:border-primary focus:outline-none"
                      >
                        <option value="frequency">📅 Days since last action</option>
                        <option value="healthStatus">💚 Plant health</option>
                      </select>

                      <select
                        value={condition.operator}
                        onChange={(e) => handleUpdateCondition(index, "operator", e.target.value)}
                        className="rounded-lg border border-secondary/30 bg-card px-2 py-1 text-sm text-foreground focus:border-primary focus:outline-none"
                      >
                        <option value="greaterThan">Greater than (&gt;)</option>
                        <option value="lessThan">Less than (&lt;)</option>
                        <option value="equals">Equals (=)</option>
                      </select>

                    {condition.type === "frequency" ? (
                      <Input
                        type="number"
                        min="0"
                        value={condition.value}
                        onChange={(e) => handleUpdateCondition(index, "value", Number.parseInt(e.target.value))}
                        placeholder="Days"
                        className="border-secondary/30 bg-card text-sm h-8"
                      />
                    ) : (
                      <select
                        value={condition.value}
                        onChange={(e) => handleUpdateCondition(index, "value", e.target.value)}
                        className="rounded-lg border border-secondary/30 bg-card px-2 py-1 text-sm text-foreground focus:border-primary focus:outline-none"
                      >
                        <option value="healthy">Healthy</option>
                        <option value="fair">Fair</option>
                        <option value="needs-care">Needs Care</option>
                      </select>
                    )}
                  </div>

                  <Button
                    type="button"
                    onClick={() => handleRemoveCondition(index)}
                    variant="outline"
                    size="sm"
                    className="border-destructive/30 text-destructive hover:bg-destructive/10"
                  >
                    Remove
                  </Button>
                </div>
              </div>
              ))
            }

              <Button
                type="button"
                onClick={handleAddCondition}
                variant="outline"
                className="w-full border-secondary/30 hover:bg-secondary/10 text-secondary bg-transparent"
              >
                Add Condition
              </Button>
            </div>

            <div className="space-y-2">
              <div className="rounded-lg bg-accent/10 p-3 text-sm">
                <p className="font-semibold text-foreground mb-1">📝 Current Rule Summary:</p>
                <p className="text-muted-foreground">
                  <strong className="text-accent">{reminderType.toUpperCase()}</strong> reminder will be created when {" "}
                  <strong className="text-accent">
                    {conditionLogic === "OR" ? "ANY ONE" : "ALL"}
                  </strong>
                  {" "} condition(s) match
                </p>
              </div>
              <div className="text-xs text-muted-foreground bg-blue-50 dark:bg-blue-950/20 p-2 rounded border border-blue-200 dark:border-blue-800">
                <strong>Example:</strong> If you set "3+ days" OR "health is fair", whenever either one becomes true, a reminder will be automatically created.
              </div>
            </div>
          </div>

          {error && <div className="rounded-lg bg-destructive/15 p-3 text-sm text-destructive">{error}</div>}

          <div className="flex gap-3">
            <Button
              type="submit"
              disabled={loading}
              className="flex-1 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white shadow-md"
            >
              {loading ? "Saving..." : "✅ Create Rule"}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
    </div>
  )
}
