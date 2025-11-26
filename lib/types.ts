export interface Plant {
  id: string
  userId: string
  name: string
  species: string
  waterFrequency: number // days between watering
  lastWatered: number // timestamp
  nextWaterDate: number // calculated timestamp
  healthStatus: "healthy" | "fair" | "needs-care"
  imageUrl?: string
  location?: string
  notes?: string
  createdAt: number
}

export interface Reminder {
  id: string
  plantId: string
  userId: string
  type: "water" | "fertilize" | "mist"
  condition: "frequency" | "health" // based on OR conditions
  triggeredAt: number
  read: boolean
  createdAt: number
}

export interface ConditionRule {
  id: string
  userId: string
  plantId: string
  name: string
  enabled: boolean
  conditions: {
    type: "frequency" | "healthStatus"
    operator: "greaterThan" | "lessThan" | "equals"
    value: number | string
  }[]
  conditionLogic: "OR" | "AND"
  reminderType: "water" | "fertilize" | "mist" | "prune"
  createdAt: number
}
