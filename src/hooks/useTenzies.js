import { useCallback, useEffect, useRef, useState } from "react"
import { createAllDice, createDie } from "../utils/dice"
import { loadBestTime, saveBestTime } from "../utils/storage"

const ROLL_DURATION_MS = 650

export function useTenzies() {
  const [dice, setDice] = useState(() => createAllDice())
  const [seconds, setSeconds] = useState(0)
  const [gameStarted, setGameStarted] = useState(false)
  const [rollCount, setRollCount] = useState(0)
  const [isRolling, setIsRolling] = useState(false)
  const [bestTime, setBestTime] = useState(() => loadBestTime())

  const rollButtonRef = useRef(null)
  const rollSoundRef = useRef(null)
  const winSoundRef = useRef(null)
  const winHandledRef = useRef(false)
  const rollTimeoutRef = useRef(null)

  const gameWon =
    dice.length > 0 &&
    dice.every((die) => die.isHeld) &&
    dice.every((die) => die.value === dice[0].value)

  useEffect(() => {
    rollSoundRef.current = new Audio("/sounds/roll.mp3")
    winSoundRef.current = new Audio("/sounds/win.mp3")

    return () => {
      if (rollTimeoutRef.current) clearTimeout(rollTimeoutRef.current)
    }
  }, [])

  useEffect(() => {
    if (!gameStarted || gameWon) return

    const intervalId = setInterval(() => {
      setSeconds((oldSeconds) => oldSeconds + 1)
    }, 1000)

    return () => clearInterval(intervalId)
  }, [gameStarted, gameWon])

  useEffect(() => {
    if (gameWon) {
      rollButtonRef.current?.focus()
    }
  }, [gameWon])

  useEffect(() => {
    if (!gameWon) {
      winHandledRef.current = false
      return
    }
    if (winHandledRef.current) return
    winHandledRef.current = true

    if (winSoundRef.current) {
      winSoundRef.current.currentTime = 0
      winSoundRef.current.play().catch(() => {})
    }

    if (bestTime === null || seconds < bestTime) {
      setBestTime(seconds)
      saveBestTime(seconds)
    }
  }, [gameWon, bestTime, seconds])

  const playRollSound = useCallback(() => {
    if (!rollSoundRef.current) return
    rollSoundRef.current.currentTime = 0
    rollSoundRef.current.play().catch(() => {})
  }, [])

  const resetGame = useCallback(() => {
    if (rollTimeoutRef.current) {
      clearTimeout(rollTimeoutRef.current)
      rollTimeoutRef.current = null
    }
    setDice(createAllDice())
    setRollCount(0)
    setSeconds(0)
    setGameStarted(false)
    setIsRolling(false)
    winHandledRef.current = false
  }, [])

  const rollDice = useCallback(() => {
    if (isRolling) return

    if (gameWon) {
      resetGame()
      return
    }

    playRollSound()
    setGameStarted(true)
    setRollCount((oldCount) => oldCount + 1)
    setIsRolling(true)

    rollTimeoutRef.current = setTimeout(() => {
      setDice((oldDice) =>
        oldDice.map((die) => (die.isHeld ? die : { ...createDie(), id: die.id }))
      )
      setIsRolling(false)
      rollTimeoutRef.current = null
    }, ROLL_DURATION_MS)
  }, [gameWon, isRolling, playRollSound, resetGame])

  const holdDie = useCallback(
    (id) => {
      if (gameWon || isRolling) return
      setGameStarted(true)
      setDice((oldDice) =>
        oldDice.map((die) =>
          die.id === id ? { ...die, isHeld: !die.isHeld } : die
        )
      )
    },
    [gameWon, isRolling]
  )

  return {
    dice,
    seconds,
    rollCount,
    bestTime,
    gameWon,
    isRolling,
    rollDuration: ROLL_DURATION_MS,
    rollButtonRef,
    rollDice,
    holdDie,
  }
}
