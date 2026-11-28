import { nanoid } from "nanoid"

export function createDie() {
  return {
    value: Math.ceil(Math.random() * 6),
    isHeld: false,
    id: nanoid(),
  }
}

export function createAllDice(count = 10) {
  return Array.from({ length: count }, createDie)
}
