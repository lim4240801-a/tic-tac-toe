export const LINES = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
]

export function emptyBoard() {
  return Array(9).fill(null)
}

export function calculateWinner(squares) {
  for (const line of LINES) {
    const [a, b, c] = line
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return { winner: squares[a], line }
    }
  }
  return null
}

export function isDraw(squares) {
  return squares.every(Boolean) && !calculateWinner(squares)
}

export function nextPlayer(squares) {
  const xCount = squares.filter((square) => square === 'X').length
  const oCount = squares.filter((square) => square === 'O').length
  return xCount === oCount ? 'X' : 'O'
}

export function statusText({ winner, draw, player }) {
  if (winner) return `${winner} wins`
  if (draw) return 'Draw'
  return `${player}'s turn`
}
