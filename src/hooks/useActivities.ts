import { useState, useEffect, useRef } from 'react'
import { invoke } from '@tauri-apps/api/core'
import { type Activity, type IncrementEvent, createActivity, progressPercent } from '../types'

const MILESTONES = [25, 50, 75, 100]

function todayStr() { return new Date().toDateString() }
function yesterdayStr() { return new Date(Date.now() - 86_400_000).toDateString() }

function applyDailyLogic(activities: Activity[]): { activities: Activity[]; changed: boolean } {
  const today = todayStr()
  const yesterday = yesterdayStr()
  let changed = false

  const result = activities.map(a => {
    const lastDay = a.lastIncrementedAt ? new Date(a.lastIncrementedAt).toDateString() : null
    let updated = a

    // break streak if not hit today or yesterday
    if (a.streak > 0 && lastDay !== today && lastDay !== yesterday) {
      updated = { ...updated, streak: 0 }
      changed = true
    }

    // reset daily activities
    if (a.dailyReset && lastDay !== today && a.current > 0) {
      updated = { ...updated, current: 0, celebratedMilestones: [] }
      changed = true
    }

    return updated
  })

  return { activities: result, changed }
}

export function useActivities() {
  const [activities, setActivities] = useState<Activity[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const ref = useRef<Activity[]>([])
  ref.current = activities

  useEffect(() => {
    invoke<string>('load_activities')
      .then(json => {
        const loaded = JSON.parse(json) as Activity[]
        const { activities: processed, changed } = applyDailyLogic(loaded)
        setActivities(processed)
        if (changed) {
          invoke('save_activities', { data: JSON.stringify(processed) }).catch(console.error)
        }
      })
      .catch(() => setActivities([]))
      .finally(() => setIsLoading(false))
  }, [])

  function save(next: Activity[]) {
    setActivities(next)
    invoke('save_activities', { data: JSON.stringify(next) }).catch(console.error)
  }

  function addActivity(name: string, max: number | null, dailyReset = false) {
    save([...ref.current, createActivity(name, max, dailyReset)])
  }

  function incrementActivity(id: string, step = 1): IncrementEvent {
    const current = ref.current
    const activity = current.find(a => a.id === id)
    if (!activity) return { xpEarned: 0, milestoneHit: null }

    const now = new Date()
    const today = now.toDateString()
    const yesterday = yesterdayStr()
    const lastDay = activity.lastIncrementedAt ? new Date(activity.lastIncrementedAt).toDateString() : null

    let newStreak = activity.streak
    if (lastDay !== today) {
      newStreak = lastDay === yesterday ? activity.streak + 1 : 1
    }

    const newCurrent = Math.max(0, activity.current + step)

    let milestoneHit: number | null = null
    if (!activity.isOpenEnded && activity.max !== null && step > 0) {
      const oldPct = progressPercent(activity)
      const newPct = Math.min(100, (newCurrent / activity.max) * 100)
      for (const m of MILESTONES) {
        if (oldPct < m && newPct >= m && !activity.celebratedMilestones.includes(m)) {
          milestoneHit = m
          break
        }
      }
    }

    const updatedActivity: Activity = {
      ...activity,
      current: newCurrent,
      lastIncrementedAt: now.toISOString(),
      streak: newStreak,
      celebratedMilestones: milestoneHit
        ? [...activity.celebratedMilestones, milestoneHit]
        : activity.celebratedMilestones,
    }

    save(current.map(a => a.id === id ? updatedActivity : a))
    return { xpEarned: step > 0 ? Math.max(1, step) : 0, milestoneHit }
  }

  function deleteActivity(id: string) {
    save(ref.current.filter(a => a.id !== id))
  }

  return { activities, isLoading, addActivity, incrementActivity, deleteActivity }
}
