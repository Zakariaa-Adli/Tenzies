const BEST_TIME_KEY = "tenzies-best-time"

export function loadBestTime() {
  const savedTime = localStorage.getItem(BEST_TIME_KEY)
  if (savedTime === null) return null
  const parsed = Number(savedTime)
  return Number.isFinite(parsed) ? parsed : null
}

export function saveBestTime(seconds) {
  localStorage.setItem(BEST_TIME_KEY, String(seconds))
}
