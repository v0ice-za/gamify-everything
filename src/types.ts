export interface Activity {
  id: string
  name: string
  current: number
  max: number | null
  isOpenEnded: boolean
  createdAt: string
  lastIncrementedAt: string | null
  streak: number
  dailyReset: boolean
  celebratedMilestones: number[]
}

export interface IncrementEvent {
  xpEarned: number
  milestoneHit: number | null
}

export function createActivity(name: string, max: number | null, dailyReset = false): Activity {
  return {
    id: crypto.randomUUID(),
    name,
    current: 0,
    max,
    isOpenEnded: max === null,
    createdAt: new Date().toISOString(),
    lastIncrementedAt: null,
    streak: 0,
    dailyReset,
    celebratedMilestones: [],
  }
}

export function progressPercent(activity: Activity): number {
  if (activity.isOpenEnded || activity.max === null) return 0
  return Math.min(100, (activity.current / activity.max) * 100)
}

export function getLevelInfo(totalXp: number): { level: number; xpIntoLevel: number; xpForLevel: number } {
  let level = 1
  let required = 100
  let accumulated = 0
  while (accumulated + required <= totalXp) {
    accumulated += required
    level++
    required = level * 100
  }
  return { level, xpIntoLevel: totalXp - accumulated, xpForLevel: required }
}
