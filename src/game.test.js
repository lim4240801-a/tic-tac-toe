import { describe, expect, it } from 'vitest'
import {
  calculateWinner,
  emptyBoard,
  isDraw,
  nextPlayer,
  statusText,
} from './game'

describe('tic-tac-toe rules', () => {
  it('starts with an empty board and X to move', () => {
    const board = emptyBoard()
    expect(board).toHaveLength(9)
    expect(board.every((square) => square === null)).toBe(true)
    expect(nextPlayer(board)).toBe('X')
  })

  it('alternates turns', () => {
    const board = emptyBoard()
    board[0] = 'X'
    expect(nextPlayer(board)).toBe('O')
    board[1] = 'O'
    expect(nextPlayer(board)).toBe('X')
  })

  it('detects a row, column, and diagonal win', () => {
    expect(calculateWinner(['X', 'X', 'X', null, null, null, null, null, null])).toEqual({
      winner: 'X',
      line: [0, 1, 2],
    })
    expect(calculateWinner(['O', null, null, 'O', null, null, 'O', null, null])).toEqual({
      winner: 'O',
      line: [0, 3, 6],
    })
    expect(calculateWinner(['X', null, null, null, 'X', null, null, null, 'X'])).toEqual({
      winner: 'X',
      line: [0, 4, 8],
    })
  })

  it('returns null when nobody has won', () => {
    expect(calculateWinner(emptyBoard())).toBeNull()
    expect(
      calculateWinner(['X', 'O', 'X', 'X', 'O', 'O', 'O', 'X', null]),
    ).toBeNull()
  })

  it('detects a draw only when the board is full and there is no winner', () => {
    expect(
      isDraw(['X', 'O', 'X', 'X', 'O', 'O', 'O', 'X', 'X']),
    ).toBe(true)
    expect(isDraw(['X', 'X', 'X', 'O', 'O', null, null, null, null])).toBe(false)
    expect(isDraw(emptyBoard())).toBe(false)
  })

  it('describes the current status', () => {
    expect(statusText({ winner: null, draw: false, player: 'X' })).toBe("X's turn")
    expect(statusText({ winner: 'O', draw: false, player: 'X' })).toBe('O wins')
    expect(statusText({ winner: null, draw: true, player: 'X' })).toBe('Draw')
  })
})
