export default function GameControls({ gameWon, isRolling, onRoll, buttonRef }) {
  return (
    <div className="game-controls">
      <button
        ref={buttonRef}
        type="button"
        className="roll-button"
        onClick={onRoll}
        disabled={isRolling}
      >
        {gameWon ? "New Game" : isRolling ? "Rolling..." : "Roll Dice"}
      </button>
    </div>
  )
}
