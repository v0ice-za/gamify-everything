import { useState, useEffect } from 'react'
import { getLevelInfo } from '../types'

const STORAGE_KEY = 'gamify_xp'

export function useGameState() {
  const [totalXp, setTotalXp] = useState<number>(() => {
    try { return Number(localStorage.getItem(STORAGE_KEY) ?? 0) } catch { return 0 }
  })

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, String(totalXp))
  }, [totalXp])

  function addXp(amount: number) {
    if (amount > 0) setTotalXp(prev => prev + amount)
  }

  const { level, xpIntoLevel, xpForLevel } = getLevelInfo(totalXp)
  return { totalXp, level, xpIntoLevel, xpForLevel, addXp }
}
