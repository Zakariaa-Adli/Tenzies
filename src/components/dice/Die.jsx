import { useMemo } from "react"

const PIP_POSITIONS = {
  1: ["center"],
  2: ["top-left", "bottom-right"],
  3: ["top-left", "center", "bottom-right"],
  4: ["top-left", "top-right", "bottom-left", "bottom-right"],
  5: ["top-left", "top-right", "center", "bottom-left", "bottom-right"],
  6: ["top-left", "top-right", "middle-left", "middle-right", "bottom-left", "bottom-right"],
}

function randomBetween(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

export default function Die({ value, isHeld, isRolling, rollDuration, hold }) {
  const rolling = isRolling && !isHeld

  const rollStyle = useMemo(() => {
    if (!rolling) return undefined
    return {
      "--roll-x": `${randomBetween(540, 900)}deg`,
      "--roll-y": `${randomBetween(540, 900)}deg`,
      "--roll-z": `${randomBetween(-45, 45)}deg`,
      "--roll-duration": `${rollDuration}ms`,
      "--roll-delay": `${randomBetween(0, 60)}ms`,
    }
  }, [rolling, rollDuration])

  return (
    <button
      type="button"
      className={`die ${isHeld ? "die--held" : ""} ${rolling ? "die--rolling" : ""}`}
      style={rollStyle}
      onClick={hold}
      aria-pressed={isHeld}
      aria-label={`Die with value ${value}, ${isHeld ? "held" : "not held"}`}
    >
      <span className="die__face" aria-hidden="true">
        {PIP_POSITIONS[value].map((position) => (
          <span key={position} className={`pip pip--${position}`} />
        ))}
      </span>
    </button>
  )
}
