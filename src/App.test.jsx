import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import App from './App'

function cell(row, column) {
  return screen.getByRole('button', {
    name: new RegExp(`Row ${row}, column ${column}`),
  })
}

function play(moves) {
  for (const [row, column] of moves) {
    fireEvent.click(cell(row, column))
  }
}

describe('App', () => {
  it('lets X and O take turns', () => {
    render(<App />)

    expect(screen.getByRole('status')).toHaveTextContent("X's turn")
    play([[1, 1]])
    expect(cell(1, 1)).toHaveTextContent('X')
    expect(screen.getByRole('status')).toHaveTextContent("O's turn")

    play([[1, 2]])
    expect(cell(1, 2)).toHaveTextContent('O')
    expect(screen.getByRole('status')).toHaveTextContent("X's turn")
  })

  it('locks a square after it is filled', () => {
    render(<App />)

    play([[2, 2]])

    expect(cell(2, 2)).toHaveTextContent('X')
    expect(cell(2, 2)).toBeDisabled()
    expect(screen.getByRole('status')).toHaveTextContent("O's turn")
  })

  it('announces a win, scores it, and blocks further moves', () => {
    render(<App />)

    play([
      [1, 1],
      [2, 1],
      [1, 2],
      [2, 2],
      [1, 3],
    ])

    expect(screen.getByRole('status')).toHaveTextContent('X wins')
    expect(screen.getByText('1', { selector: '.score--x strong' })).toBeInTheDocument()
    expect(cell(3, 3)).toBeDisabled()
    expect(cell(3, 3)).toHaveTextContent('')
  })

  it('announces a draw', () => {
    render(<App />)

    play([
      [1, 1],
      [1, 2],
      [1, 3],
      [2, 1],
      [2, 3],
      [2, 2],
      [3, 2],
      [3, 3],
      [3, 1],
    ])

    expect(screen.getByRole('status')).toHaveTextContent('Draw')
    expect(screen.getByText('1', { selector: '.score--draw strong' })).toBeInTheDocument()
  })

  it('clears the board without clearing the score', () => {
    render(<App />)

    play([
      [1, 1],
      [2, 1],
      [1, 2],
      [2, 2],
      [1, 3],
    ])
    fireEvent.click(screen.getByRole('button', { name: 'Play again' }))

    expect(screen.getByRole('status')).toHaveTextContent("X's turn")
    expect(cell(1, 1)).toHaveTextContent('')
    expect(screen.getByText('1', { selector: '.score--x strong' })).toBeInTheDocument()
  })
})
