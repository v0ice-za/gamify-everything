import { type Activity, type IncrementEvent } from '../types'
import { ActivityCard } from './ActivityCard'

interface ActivityListProps {
  activities: Activity[]
  onIncrement: (id: string, step: number) => IncrementEvent
  onDelete: (id: string) => void
  onXpEarned: (xp: number) => void
  onComplete: (name: string) => void
  playPop: () => void
  playMilestone: () => void
}

export function ActivityList({
  activities,
  onIncrement,
  onDelete,
  onXpEarned,
  onComplete,
  playPop,
  playMilestone,
}: ActivityListProps) {
  if (activities.length === 0) {
    return <p className="empty-state">No activities yet. Add one above.</p>
  }

  return (
    <ul className="activity-list">
      {activities.map(a => (
        <ActivityCard
          key={a.id}
          activity={a}
          onIncrement={onIncrement}
          onDelete={onDelete}
          onXpEarned={onXpEarned}
          onComplete={onComplete}
          playPop={playPop}
          playMilestone={playMilestone}
        />
      ))}
    </ul>
  )
}
