function StatCard({ label, value }) {
  return (
    <div className="stat-card">
      <span className="stat-card__label">{label}</span>
      <span className="stat-card__value">{value}</span>
    </div>
  )
}

export default function GameStats({ seconds, rollCount, bestTime }) {
  return (
    <div className="game-stats" aria-label="Game statistics">
      <StatCard label="Time" value={`${seconds}s`} />
      <StatCard label="Rolls" value={rollCount} />
      <StatCard
        label="Best"
        value={bestTime === null ? "—" : `${bestTime}s`}
      />
    </div>
  )
}
