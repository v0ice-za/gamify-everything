import { useState, useRef, useEffect } from 'react'
import confetti from 'canvas-confetti'
import { type Activity, type IncrementEvent, progressPercent } from '../types'

interface ActivityCardProps {
  activity: Activity
  onIncrement: (id: string, step: number) => IncrementEvent
  onDelete: (id: string) => void
  onXpEarned: (xp: number) => void
  onComplete: (name: string) => void
  playPop: () => void
  playMilestone: () => void
}

export function ActivityCard({
  activity,
  onIncrement,
  onDelete,
  onXpEarned,
  onComplete,
  playPop,
  playMilestone,
}: ActivityCardProps) {
  const [step, setStep] = useState('1')
  const [feedback, setFeedback] = useState<{ value: number; key: number } | null>(null)
  const [milestoneFlash, setMilestoneFlash] = useState(false)
  const holdTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const holdInterval = useRef<ReturnType<typeof setInterval> | null>(null)

  const isComplete = !activity.isOpenEnded && activity.max !== null && activity.current >= activity.max

  const pct = activity.isOpenEnded
    ? Math.min((activity.current / 50) * 100, 100)
    : progressPercent(activity)

  useEffect(() => {
    return () => {
      if (holdTimer.current !== null) clearTimeout(holdTimer.current)
      if (holdInterval.current !== null) clearInterval(holdInterval.current)
    }
  }, [])

  function handleIncrement(amount: number) {
    const event = onIncrement(activity.id, amount)
    setFeedback(prev => ({ value: amount, key: (prev?.key ?? 0) + 1 }))
    onXpEarned(event.xpEarned)
    playPop()

    if (event.milestoneHit !== null) {
      setMilestoneFlash(true)
      playMilestone()
      if (event.milestoneHit === 100) {
        onComplete(activity.name)
        void confetti({ particleCount: 120, spread: 70, origin: { y: 0.6 } })
      }
    }
  }

  function startHold(amount: number) {
    handleIncrement(amount)
    holdTimer.current = setTimeout(() => {
      holdInterval.current = setInterval(() => handleIncrement(amount), 80)
    }, 450)
  }

  function stopHold() {
    if (holdTimer.current !== null) { clearTimeout(holdTimer.current); holdTimer.current = null }
    if (holdInterval.current !== null) { clearInterval(holdInterval.current); holdInterval.current = null }
  }

  function holdHandlers(amount: number) {
    return {
      onMouseDown: (e: React.MouseEvent) => { e.preventDefault(); startHold(amount) },
      onMouseUp: stopHold,
      onMouseLeave: stopHold,
      onTouchStart: (e: React.TouchEvent) => { e.preventDefault(); startHold(amount) },
      onTouchEnd: stopHold,
    }
  }

  function handleStepSubmit() {
    const parsed = parseInt(step, 10)
    if (!isNaN(parsed) && parsed >= 1) handleIncrement(parsed)
  }

  const cardClass = [
    'activity-card',
    isComplete ? 'is-complete' : '',
    milestoneFlash ? 'milestone-flash' : '',
  ].filter(Boolean).join(' ')

  return (
    <li
      className={cardClass}
      onAnimationEnd={e => {
        if (e.animationName === 'milestone-burst') setMilestoneFlash(false)
      }}
    >
      <div className="activity-card-header">
        <span className="activity-name">{activity.name}</span>
        <div className="card-header-right">
          {activity.streak > 0 && (
            <span className="streak-badge" title={`${activity.streak}-day streak`}>
              🔥 {activity.streak}
            </span>
          )}
          {activity.dailyReset && (
            <span className="daily-badge" title="Resets daily">↺</span>
          )}
          <button
            className="btn btn--danger btn--small"
            onClick={() => onDelete(activity.id)}
            aria-label="Delete activity"
          >
            ×
          </button>
        </div>
      </div>

      <div className="progress-track">
        <div className="progress-fill" style={{ width: `${pct}%` }}>
          {feedback && <span key={feedback.key} className="progress-shimmer" />}
        </div>
      </div>

      <div className="activity-footer">
        <div className="counter-wrap">
          <span key={feedback?.key} className="activity-counter">
            {activity.current}
            {!activity.isOpenEnded && activity.max !== null ? ` / ${activity.max}` : ''}
            {isComplete ? ' ✓' : ''}
          </span>
          {feedback && (
            <span
              key={`fb-${feedback.key}`}
              className={`increment-feedback${feedback.value < 0 ? ' increment-feedback--neg' : ''}`}
            >
              {feedback.value > 0 ? `+${feedback.value}` : feedback.value}
            </span>
          )}
        </div>

        <div className="increment-controls">
          <button className="btn btn--minus" {...holdHandlers(-1)}>−1</button>
          <button className="btn" {...holdHandlers(1)}>+1</button>
          <div className="step-group">
            <input
              type="number"
              className="step-input"
              min={1}
              value={step}
              onChange={e => setStep(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleStepSubmit()}
              aria-label="Custom step amount"
            />
            <button className="step-btn" onClick={handleStepSubmit}>+</button>
          </div>
        </div>
      </div>
    </li>
  )
}
