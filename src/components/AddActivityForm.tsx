import { useState } from 'react'

interface AddActivityFormProps {
  onAdd: (name: string, max: number | null, dailyReset: boolean) => void
}

export function AddActivityForm({ onAdd }: AddActivityFormProps) {
  const [name, setName] = useState('')
  const [isOpenEnded, setIsOpenEnded] = useState(false)
  const [maxInput, setMaxInput] = useState('')
  const [dailyReset, setDailyReset] = useState(false)

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const trimmed = name.trim()
    if (!trimmed) return
    const max = isOpenEnded ? null : parseInt(maxInput, 10)
    if (!isOpenEnded && (isNaN(max as number) || (max as number) < 1)) return
    onAdd(trimmed, max, dailyReset)
    setName('')
    setMaxInput('')
    setIsOpenEnded(false)
    setDailyReset(false)
  }

  return (
    <form className="add-form" onSubmit={handleSubmit}>
      <div className="add-form-row">
        <input
          type="text"
          className="input"
          placeholder="Activity name"
          value={name}
          onChange={e => setName(e.target.value)}
        />
        {!isOpenEnded && (
          <input
            type="number"
            className="input input--narrow"
            placeholder="Goal"
            min={1}
            value={maxInput}
            onChange={e => setMaxInput(e.target.value)}
          />
        )}
        <button type="submit" className="btn btn--primary">Add</button>
      </div>
      <div className="add-form-checks">
        <label className="checkbox-label">
          <input
            type="checkbox"
            checked={isOpenEnded}
            onChange={e => setIsOpenEnded(e.target.checked)}
          />
          Open-ended (no goal)
        </label>
        <label className="checkbox-label">
          <input
            type="checkbox"
            checked={dailyReset}
            onChange={e => setDailyReset(e.target.checked)}
          />
          Resets daily
        </label>
      </div>
    </form>
  )
}
