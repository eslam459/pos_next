import React from 'react'
import { render, screen, fireEvent } from '@testing-library/react'
import '@testing-library/jest-dom'
import CartItem from '../components/CartItem'

describe('CartItem', () => {
  const mockItem = {
    id: '1',
    name: 'قهوة أمريكانو',
    price: 15.00,
    quantity: 2,
    image: 'https://via.placeholder.com/200',
    discount: 0,
  }

  const mockUpdateQuantity = jest.fn()
  const mockRemove = jest.fn()

  beforeEach(() => {
    jest.clearAllMocks()
  })

  test('renders item correctly', () => {
    render(
      <CartItem
        item={mockItem}
        onUpdateQuantity={mockUpdateQuantity}
        onRemove={mockRemove}
      />
    )

    expect(screen.getByText('قهوة أمريكانو')).toBeInTheDocument()
    expect(screen.getByText('2')).toBeInTheDocument()
    expect(screen.getByText('30.00')).toBeInTheDocument() // 15 * 2
  })

  test('calls onUpdateQuantity when increasing quantity', () => {
    render(
      <CartItem
        item={mockItem}
        onUpdateQuantity={mockUpdateQuantity}
        onRemove={mockRemove}
      />
    )

    const increaseButton = screen.getByLabelText('زيادة الكمية')
    fireEvent.click(increaseButton)

    expect(mockUpdateQuantity).toHaveBeenCalledWith('1', 3)
  })

  test('calls onUpdateQuantity when decreasing quantity', () => {
    render(
      <CartItem
        item={mockItem}
        onUpdateQuantity={mockUpdateQuantity}
        onRemove={mockRemove}
      />
    )

    const decreaseButton = screen.getByLabelText('إنقاص الكمية')
    fireEvent.click(decreaseButton)

    expect(mockUpdateQuantity).toHaveBeenCalledWith('1', 1)
  })

  test('calls onRemove when clicking remove button', () => {
    render(
      <CartItem
        item={mockItem}
        onUpdateQuantity={mockUpdateQuantity}
        onRemove={mockRemove}
      />
    )

    const removeButton = screen.getByLabelText('حذف')
    fireEvent.click(removeButton)

    expect(mockRemove).toHaveBeenCalledWith('1')
  })

  test('displays discounted price correctly', () => {
    const discountedItem = {
      ...mockItem,
      discount: 10, // 10% discount
    }

    render(
      <CartItem
        item={discountedItem}
        onUpdateQuantity={mockUpdateQuantity}
        onRemove={mockRemove}
      />
    )

    // 15 * 0.9 = 13.50 per item, 13.50 * 2 = 27.00
    expect(screen.getByText('27.00')).toBeInTheDocument()
    // Original price should be shown with line-through
    expect(screen.getByText('15.00')).toBeInTheDocument()
  })
})

