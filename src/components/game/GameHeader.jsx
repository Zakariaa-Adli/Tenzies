export default function GameHeader() {
  return (
    <header className="game-header">
      <p className="game-header__eyebrow">Dice Game</p>
      <h1 className="game-header__title">Tenzies</h1>
      <p className="game-header__instructions">
        Roll until every die matches. Click or press Enter/Space on a die to hold
        its value between rolls.
      </p>
    </header>
  )
}
