import { useState } from 'react'
import {
  calculateWinner,
  emptyBoard,
  isDraw,
  nextPlayer,
  statusText,
} from './game'
import './App.css'

const INITIAL_SCORES = { X: 0, O: 0, draws: 0 }

function cellLabel(index, value) {
  const row = Math.floor(index / 3) + 1
  const column = (index % 3) + 1
  const mark = value ?? 'empty'
  return `Row ${row}, column ${column}, ${mark}`
}

export default function App() {
  const [squares, setSquares] = useState(emptyBoard)
  const [scores, setScores] = useState(INITIAL_SCORES)

  const outcome = calculateWinner(squares)
  const draw = isDraw(squares)
  const player = nextPlayer(squares)
  const finished = Boolean(outcome) || draw
  const message = statusText({
    winner: outcome?.winner ?? null,
    draw,
    player,
  })

  function handleSquare(index) {
    if (squares[index] || finished) return

    const next = squares.slice()
    next[index] = player
    setSquares(next)

    const nextOutcome = calculateWinner(next)
    if (nextOutcome) {
      setScores((current) => ({
        ...current,
        [nextOutcome.winner]: current[nextOutcome.winner] + 1,
      }))
      return
    }

    if (isDraw(next)) {
      setScores((current) => ({ ...current, draws: current.draws + 1 }))
    }
  }

  function playAgain() {
    setSquares(emptyBoard())
  }

  return (
    <main className="app">
      <header className="header">
        <p className="eyebrow">Two players, one board</p>
        <h1>Tic-Tac-Toe</h1>
      </header>

      <section className="scoreboard" aria-label="Scoreboard">
        <p className="score score--x">
          <span>X</span>
          <strong>{scores.X}</strong>
        </p>
        <p className="score score--draw">
          <span>Draws</span>
          <strong>{scores.draws}</strong>
        </p>
        <p className="score score--o">
          <span>O</span>
          <strong>{scores.O}</strong>
        </p>
      </section>

      <p className="status" role="status" aria-live="polite">
        {message}
      </p>

      <div className="board" aria-label="Tic-tac-toe board">
        {squares.map((value, index) => {
          const winning = outcome?.line.includes(index) ?? false
          return (
            <button
              key={index}
              type="button"
              className={[
                'square',
                value ? `square--${value.toLowerCase()}` : '',
                winning ? 'square--win' : '',
              ]
                .filter(Boolean)
                .join(' ')}
              onClick={() => handleSquare(index)}
              disabled={Boolean(value) || finished}
              aria-label={cellLabel(index, value)}
            >
              {value}
            </button>
          )
        })}
      </div>

      <button type="button" className="play-again" onClick={playAgain}>
        Play again
      </button>
    </main>
  )
}
