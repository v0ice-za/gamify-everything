interface LevelBarProps {
  level: number
  xpIntoLevel: number
  xpForLevel: number
  totalXp: number
}

export function LevelBar({ level, xpIntoLevel, xpForLevel, totalXp }: LevelBarProps) {
  const pct = (xpIntoLevel / xpForLevel) * 100

  return (
    <div className="level-bar">
      <div className="level-meta">
        <span className="level-badge">LVL {level}</span>
        <span className="level-xp-label">{xpIntoLevel} / {xpForLevel} XP</span>
        <span className="level-total-xp">{totalXp} total</span>
      </div>
      <div className="level-track">
        <div className="level-fill" style={{ width: `${pct}%` }} />
      </div>
    </div>
  )
}
