import Confetti from "react-confetti"
import DiceGrid from "./components/dice/DiceGrid"
import GameControls from "./components/game/GameControls"
import GameHeader from "./components/game/GameHeader"
import GameStats from "./components/game/GameStats"
import GameStatus from "./components/game/GameStatus"
import { useTenzies } from "./hooks/useTenzies"
import { useWindowSize } from "./hooks/useWindowSize"

export default function App() {
  const {
    dice,
    seconds,
    rollCount,
    bestTime,
    gameWon,
    isRolling,
    rollDuration,
    rollButtonRef,
    rollDice,
    holdDie,
  } = useTenzies()
  const { width, height } = useWindowSize()

  return (
    <main className="game">
      {gameWon && <Confetti width={width} height={height} recycle={false} numberOfPieces={350} />}

      <GameHeader />
      <GameStats seconds={seconds} rollCount={rollCount} bestTime={bestTime} />
      <GameStatus gameWon={gameWon} seconds={seconds} rollCount={rollCount} />
      <DiceGrid
        dice={dice}
        isRolling={isRolling}
        rollDuration={rollDuration}
        onHoldDie={holdDie}
      />
      <GameControls
        gameWon={gameWon}
        isRolling={isRolling}
        onRoll={rollDice}
        buttonRef={rollButtonRef}
      />
    </main>
  )
}
