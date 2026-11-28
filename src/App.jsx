import { useState, useRef, useEffect } from "react"
import Die from "./components/Die"
import { nanoid } from "nanoid"
import Confetti from "react-confetti"

export default function App() {
  const rollSound = useRef(null)
  const winSound = useRef(null)
  const winHandled = useRef(false)
  const [dice, setDice] = useState(() => generateAllNewDice())
  const [seconds, setSeconds] = useState(0)
  const [gameStarted, setGamestarted] = useState(false)
  const [rollCount, setRollCount] = useState(0)
  const [bestTime, setBestTime] = useState(() => {
    const savedTime = localStorage.getItem("tenzies-best-time")
    return savedTime === null ? null : Number(savedTime)
  })
  const buttonRef = useRef(null)

  const gameWon = dice.every(die => die.isHeld) &&
    dice.every(die => die.value === dice[0].value)

  useEffect(() => {
    rollSound.current = new Audio("/sounds/roll.mp3")
    winSound.current = new Audio("/sounds/win.mp3")
  }, [])

  useEffect(() => {
    if (!gameStarted || gameWon) return

    const intervalId = setInterval(() => {
      setSeconds(oldSeconds => oldSeconds + 1)
    }, 1000)

    return () => clearInterval(intervalId)
  }, [gameStarted, gameWon])


  useEffect(() => {
    if (gameWon) {
      buttonRef.current?.focus()
    }
  }, [gameWon])

  useEffect(() => {
    if (!gameWon) {
      winHandled.current = false
      return
    }
    if (winHandled.current) return
    winHandled.current = true

    if (winSound.current) {
      winSound.current.currentTime = 0
      winSound.current.play().catch(() => {})
    }

    if (bestTime === null || seconds < bestTime) {
      setBestTime(seconds)
      localStorage.setItem("tenzies-best-time", String(seconds))
    }
  }, [gameWon, bestTime, seconds])

  function generateAllNewDice() {
    return new Array(10)
      .fill(0)
      .map(() => ({
        value: Math.ceil(Math.random() * 6),
        isHeld: false,
        id: nanoid()
      }))
  }

  function rollDice() {
    if (rollSound.current) {
      rollSound.current.currentTime = 0
      rollSound.current.play().catch(() => {})
    }

    if (gameWon) {
      setDice(generateAllNewDice())
      setRollCount(0)
      setSeconds(0)
      setGamestarted(false)
      return
    }

    setGamestarted(true)
    setRollCount(oldCount => oldCount + 1)

    setDice(oldDice => oldDice.map(die =>
      die.isHeld
        ? die
        : { ...die, value: Math.ceil(Math.random() * 6) }
    ))
  }

  function hold(id) {
    if (gameWon) return
    setGamestarted(true)

    setDice(oldDice => oldDice.map(die =>
      die.id === id ?
        { ...die, isHeld: !die.isHeld } :
        die
    ))
  }

  const diceElements = dice.map(dieObj => (
    <Die
      key={dieObj.id}
      value={dieObj.value}
      isHeld={dieObj.isHeld}
      hold={() => hold(dieObj.id)}
    />
  ))

  return (
    <main>
      {gameWon && <Confetti />}

      <div aria-live="polite">
        {gameWon &&( 
             <p>
               You won in {seconds} seconds and {rollCount} rolls!
              </p>
             )}
      </div>

      <p>Best Time: {bestTime ===null ? "--" : `${bestTime}`}</p>
      <p>Rolls: {rollCount}</p>
      <p> Time : {seconds}s </p>
      <h1 className="title">Tenzies</h1>
      <p className="instructions">Roll until all dice are the same. Click each die to freeze it at its current value between rolls.</p>
      <div className="dice-container">
        {diceElements}
      </div>
      <button ref={buttonRef} className="roll-dice" onClick={rollDice}>
        {gameWon ? "New Game" : "Roll"}
      </button>
    </main>
  )
}