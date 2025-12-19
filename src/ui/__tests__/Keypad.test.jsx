import React from 'react'
import { render, screen, fireEvent } from '@testing-library/react'
import '@testing-library/jest-dom'
import Keypad from '../Keypad'

describe('Keypad', () => {
  const mockOnChange = jest.fn()

  beforeEach(() => {
    jest.clearAllMocks()
  })

  test('renders keypad with all number buttons', () => {
    render(<Keypad value="" onChange={mockOnChange} />)

    // Check for all number buttons
    for (let i = 0; i <= 9; i++) {
      expect(screen.getByText(i.toString())).toBeInTheDocument()
    }
  })

  test('appends digits when number buttons are clicked', () => {
    const { rerender } = render(<Keypad value="" onChange={mockOnChange} />)

    fireEvent.click(screen.getByText('5'))
    expect(mockOnChange).toHaveBeenCalledWith('5')

    rerender(<Keypad value="5" onChange={mockOnChange} />)
    
    fireEvent.click(screen.getByText('0'))
    expect(mockOnChange).toHaveBeenCalledWith('50')
  })

  test('handles decimal point correctly', () => {
    const { rerender } = render(<Keypad value="15" onChange={mockOnChange} allowDecimal={true} />)

    fireEvent.click(screen.getByText('.'))
    expect(mockOnChange).toHaveBeenCalledWith('15.')

    // Should not add second decimal point
    rerender(<Keypad value="15." onChange={mockOnChange} allowDecimal={true} />)
    fireEvent.click(screen.getByText('.'))
    expect(mockOnChange).toHaveBeenCalledTimes(1)
  })

  test('clears last digit on backspace', () => {
    render(<Keypad value="123" onChange={mockOnChange} />)

    const backspaceButton = screen.getByRole('button', { name: /backspace/i })
    fireEvent.click(backspaceButton)

    expect(mockOnChange).toHaveBeenCalledWith('12')
  })

  test('clears all input on clear button', () => {
    render(<Keypad value="123.45" onChange={mockOnChange} />)

    const clearButton = screen.getByText('مسح الكل')
    fireEvent.click(clearButton)

    expect(mockOnChange).toHaveBeenCalledWith('')
  })

  test('respects maxValue constraint', () => {
    render(<Keypad value="99" onChange={mockOnChange} maxValue={100} />)

    // Should not allow value > maxValue
    fireEvent.click(screen.getByText('9'))
    expect(mockOnChange).not.toHaveBeenCalled()
  })

  test('quick amount buttons work correctly', () => {
    render(<Keypad value="" onChange={mockOnChange} />)

    const quickButton = screen.getByText('50')
    fireEvent.click(quickButton)

    expect(mockOnChange).toHaveBeenCalledWith('50')
  })
})

