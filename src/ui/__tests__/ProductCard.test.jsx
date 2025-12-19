import React from 'react'
import { render, screen, fireEvent } from '@testing-library/react'
import '@testing-library/jest-dom'
import ProductCard from '../components/ProductCard'

describe('ProductCard', () => {
  const mockProduct = {
    id: '1',
    name: 'قهوة أمريكانو',
    name_en: 'Americano',
    price: 15.00,
    image: 'https://via.placeholder.com/200',
    category: 'مشروبات',
    inStock: true,
  }

  const mockOnClick = jest.fn()

  beforeEach(() => {
    jest.clearAllMocks()
  })

  test('renders product information correctly', () => {
    render(<ProductCard product={mockProduct} onClick={mockOnClick} />)

    expect(screen.getByText('قهوة أمريكانو')).toBeInTheDocument()
    expect(screen.getByText('15.00')).toBeInTheDocument()
    expect(screen.getByAltText('قهوة أمريكانو')).toBeInTheDocument()
  })

  test('calls onClick when product is clicked', () => {
    render(<ProductCard product={mockProduct} onClick={mockOnClick} />)

    const button = screen.getByRole('button')
    fireEvent.click(button)

    expect(mockOnClick).toHaveBeenCalledWith(mockProduct)
  })

  test('shows discount badge when product has discount', () => {
    const discountedProduct = {
      ...mockProduct,
      discount: 20,
    }

    render(<ProductCard product={discountedProduct} onClick={mockOnClick} />)

    expect(screen.getByText('20% خصم')).toBeInTheDocument()
    // Should show discounted price: 15 * 0.8 = 12.00
    expect(screen.getByText('12.00')).toBeInTheDocument()
  })

  test('shows out of stock badge and disables button when not in stock', () => {
    const outOfStockProduct = {
      ...mockProduct,
      inStock: false,
    }

    render(<ProductCard product={outOfStockProduct} onClick={mockOnClick} />)

    expect(screen.getByText('نفذت الكمية')).toBeInTheDocument()
    
    const button = screen.getByRole('button')
    expect(button).toBeDisabled()
    
    fireEvent.click(button)
    expect(mockOnClick).not.toHaveBeenCalled()
  })

  test('displays both original and discounted price when discount exists', () => {
    const discountedProduct = {
      ...mockProduct,
      discount: 10,
    }

    render(<ProductCard product={discountedProduct} onClick={mockOnClick} />)

    // Original price with strikethrough
    expect(screen.getByText('15.00')).toBeInTheDocument()
    // Discounted price: 15 * 0.9 = 13.50
    expect(screen.getByText('13.50')).toBeInTheDocument()
  })
})

