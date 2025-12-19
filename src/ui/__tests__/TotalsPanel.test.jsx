import React from 'react'
import { render, screen } from '@testing-library/react'
import '@testing-library/jest-dom'
import TotalsPanel from '../components/TotalsPanel'

describe('TotalsPanel', () => {
  test('renders all totals correctly', () => {
    render(
      <TotalsPanel
        subtotal={100}
        discount={10}
        tax={15}
        total={105}
      />
    )

    expect(screen.getByText('100.00 ر.س')).toBeInTheDocument()
    expect(screen.getByText('- 10.00 ر.س')).toBeInTheDocument()
    expect(screen.getByText('15.00 ر.س')).toBeInTheDocument()
    expect(screen.getByText('105.00')).toBeInTheDocument()
  })

  test('does not show discount row when discount is 0', () => {
    render(
      <TotalsPanel
        subtotal={100}
        discount={0}
        tax={15}
        total={115}
      />
    )

    expect(screen.queryByText('الخصم')).not.toBeInTheDocument()
  })

  test('calculates totals correctly', () => {
    const subtotal = 200
    const discount = 20
    const tax = subtotal * 0.15 // 30
    const total = subtotal - discount + tax // 210

    render(
      <TotalsPanel
        subtotal={subtotal}
        discount={discount}
        tax={tax}
        total={total}
      />
    )

    expect(screen.getByText('200.00 ر.س')).toBeInTheDocument()
    expect(screen.getByText('- 20.00 ر.س')).toBeInTheDocument()
    expect(screen.getByText('30.00 ر.س')).toBeInTheDocument()
    expect(screen.getByText('210.00')).toBeInTheDocument()
  })

  test('displays all required labels', () => {
    render(
      <TotalsPanel
        subtotal={100}
        discount={0}
        tax={15}
        total={115}
      />
    )

    expect(screen.getByText('الإجمالي الفرعي')).toBeInTheDocument()
    expect(screen.getByText('ضريبة القيمة المضافة (15%)')).toBeInTheDocument()
    expect(screen.getByText('الإجمالي')).toBeInTheDocument()
  })
})

