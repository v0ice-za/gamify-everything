import './App.css'
import { useActivities } from './hooks/useActivities'
import { useGameState } from './hooks/useGameState'
import { useSound } from './hooks/useSound'
import { AddActivityForm } from './components/AddActivityForm'
import { ActivityList } from './components/ActivityList'
import { LevelBar } from './components/LevelBar'

function notify(name: string) {
  if (!('Notification' in window)) return
  const fire = () => new Notification('Activity complete!', { body: `${name} is done. Nice work.` })
  if (Notification.permission === 'granted') {
    fire()
  } else if (Notification.permission !== 'denied') {
    void Notification.requestPermission().then(p => { if (p === 'granted') fire() })
  }
}

function App() {
  const { activities, isLoading, addActivity, incrementActivity, deleteActivity } = useActivities()
  const { totalXp, level, xpIntoLevel, xpForLevel, addXp } = useGameState()
  const { volume, setVolume, playPop, playMilestone } = useSound()

  if (isLoading) return <div className="loading">Loading...</div>

  return (
    <div className="page">
      <div className="page-form">
        <div className="app-header">
          <h1 className="app-title">Gamify Everything</h1>
          <div className="volume-control">
            <span className="volume-icon">{volume === 0 ? '🔇' : '🔊'}</span>
            <input
              type="range"
              className="volume-slider"
              min={0}
              max={1}
              step={0.05}
              value={volume}
              onChange={e => setVolume(Number(e.target.value))}
              aria-label="Sound volume"
            />
          </div>
        </div>
        <LevelBar level={level} xpIntoLevel={xpIntoLevel} xpForLevel={xpForLevel} totalXp={totalXp} />
        <AddActivityForm onAdd={addActivity} />
      </div>
      <main className="page-list">
        <ActivityList
          activities={activities}
          onIncrement={incrementActivity}
          onDelete={deleteActivity}
          onXpEarned={addXp}
          onComplete={notify}
          playPop={playPop}
          playMilestone={playMilestone}
        />
      </main>
    </div>
  )
}

export default App
