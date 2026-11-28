export default function GameStatus({ gameWon, seconds, rollCount }) {
  return (
    <div className="game-status" aria-live="polite">
      {gameWon ? (
        <p className="game-status__message">
          You won in {seconds} seconds and {rollCount} rolls! Press New Game to
          play again.
        </p>
      ) : null}
    </div>
  )
}
