import React, { useState } from 'react'
import PaymentDialog from './components/PaymentDialog'

/**
 * CheckoutBar - الشريط السفلي الثابت
 * يحتوي على زر الدفع الرئيسي وطرق الدفع السريعة
 */
function CheckoutBar({ cart = [], onCheckout }) {
  const [showPaymentDialog, setShowPaymentDialog] = useState(false)

  // Calculate total
  const total = cart.reduce((sum, item) => {
    const price = item.discount
      ? item.price * (1 - item.discount / 100)
      : item.price
    return sum + (price * item.quantity)
  }, 0)

  const tax = total * 0.15
  const grandTotal = total + tax

  const isEmpty = cart.length === 0

  const handlePayment = (method) => {
    if (isEmpty) return
    
    if (method === 'custom') {
      setShowPaymentDialog(true)
    } else {
      // Handle quick payment methods
      onCheckout({ method, amount: grandTotal })
    }
  }

  return (
    <>
      <div className="flex-shrink-0 bg-[rgb(var(--bg-base))] border-t border-[rgb(var(--border-color))] safe-area-bottom">
        <div className="flex gap-3 p-4">
          {/* Quick Payment Methods */}
          <div className="flex gap-2">
            {/* Cash */}
            <button
              onClick={() => handlePayment('cash')}
              disabled={isEmpty}
              className="btn-secondary btn-lg w-16 flex-col gap-1 p-2"
              title="نقدي"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              <span className="text-xs">نقدي</span>
            </button>

            {/* Card */}
            <button
              onClick={() => handlePayment('card')}
              disabled={isEmpty}
              className="btn-secondary btn-lg w-16 flex-col gap-1 p-2"
              title="بطاقة"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
              </svg>
              <span className="text-xs">بطاقة</span>
            </button>

            {/* Split Payment */}
            <button
              onClick={() => handlePayment('custom')}
              disabled={isEmpty}
              className="btn-secondary btn-lg w-16 flex-col gap-1 p-2"
              title="دفع مقسّم"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
              </svg>
              <span className="text-xs">مقسّم</span>
            </button>
          </div>

          {/* Main Checkout Button */}
          <button
            onClick={() => handlePayment('custom')}
            disabled={isEmpty}
            className="btn-primary btn-xl flex-1 flex items-center justify-between px-8"
          >
            <div className="flex items-center gap-3">
              <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span className="text-xl font-bold">إتمام الدفع</span>
            </div>
            <div className="text-left">
              <div className="text-2xl font-bold">
                {grandTotal.toFixed(2)}
              </div>
              <div className="text-sm opacity-90">ر.س</div>
            </div>
          </button>

          {/* Save Draft */}
          <button
            onClick={() => alert('حفظ كمسودة')}
            disabled={isEmpty}
            className="btn-secondary btn-lg w-16 flex-col gap-1 p-2"
            title="حفظ"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4" />
            </svg>
            <span className="text-xs">حفظ</span>
          </button>
        </div>
      </div>

      {/* Payment Dialog */}
      {showPaymentDialog && (
        <PaymentDialog
          total={grandTotal}
          onClose={() => setShowPaymentDialog(false)}
          onConfirm={(paymentData) => {
            onCheckout(paymentData)
            setShowPaymentDialog(false)
          }}
        />
      )}
    </>
  )
}

export default CheckoutBar

