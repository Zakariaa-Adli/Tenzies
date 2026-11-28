import Die from "./Die"

export default function DiceGrid({ dice, isRolling, rollDuration, onHoldDie }) {
  return (
    <div className="dice-grid" role="group" aria-label="Dice">
      {dice.map((die) => (
        <Die
          key={die.id}
          value={die.value}
          isHeld={die.isHeld}
          isRolling={isRolling}
          rollDuration={rollDuration}
          hold={() => onHoldDie(die.id)}
        />
      ))}
    </div>
  )
}
