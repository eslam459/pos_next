import React, { useState } from 'react'
import Dialog from './Dialog'
import Keypad from '../Keypad'

/**
 * PaymentDialog - مودال الدفع
 * يحتوي على لوحة الأرقام وطرق الدفع المختلفة
 */
function PaymentDialog({ total, onClose, onConfirm }) {
  const [paymentMethod, setPaymentMethod] = useState('cash')
  const [amountPaid, setAmountPaid] = useState('')
  const [splitPayments, setSplitPayments] = useState([])

  const paidAmount = parseFloat(amountPaid) || 0
  const change = paidAmount - total

  const handleQuickPay = () => {
    setAmountPaid(total.toFixed(2))
  }

  const handleConfirm = () => {
    if (paidAmount >= total) {
      onConfirm({
        method: paymentMethod,
        amount: paidAmount,
        change: change > 0 ? change : 0,
        splitPayments: splitPayments.length > 0 ? splitPayments : undefined,
      })
    }
  }

  return (
    <Dialog
      isOpen={true}
      onClose={onClose}
      title="إتمام الدفع"
      size="lg"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Left Side: Payment Method & Info */}
        <div className="space-y-4">
          {/* Total Display */}
          <div className="bg-primary-50 dark:bg-primary-900/20 rounded-2xl p-4">
            <p className="text-sm text-primary-700 dark:text-primary-400 mb-1">المبلغ المطلوب</p>
            <p className="text-3xl font-bold text-primary-600">
              {total.toFixed(2)} <span className="text-lg">ر.س</span>
            </p>
          </div>

          {/* Payment Method Selection */}
          <div>
            <label className="block text-sm font-medium text-contrast-high mb-2">
              طريقة الدفع
            </label>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => setPaymentMethod('cash')}
                className={`p-4 rounded-xl border-2 transition-all ${
                  paymentMethod === 'cash'
                    ? 'border-primary-600 bg-primary-50 dark:bg-primary-900/20'
                    : 'border-[rgb(var(--border-color))] hover:bg-[rgb(var(--bg-secondary))]'
                }`}
              >
                <svg className="w-8 h-8 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
                <p className="text-sm font-medium">نقدي</p>
              </button>
              
              <button
                onClick={() => setPaymentMethod('card')}
                className={`p-4 rounded-xl border-2 transition-all ${
                  paymentMethod === 'card'
                    ? 'border-primary-600 bg-primary-50 dark:bg-primary-900/20'
                    : 'border-[rgb(var(--border-color))] hover:bg-[rgb(var(--bg-secondary))]'
                }`}
              >
                <svg className="w-8 h-8 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                </svg>
                <p className="text-sm font-medium">بطاقة</p>
              </button>
            </div>
          </div>

          {/* Amount Info */}
          {amountPaid && (
            <div className="space-y-2 p-4 bg-[rgb(var(--bg-secondary))] rounded-xl">
              <div className="flex justify-between text-sm">
                <span className="text-contrast-medium">المبلغ المدفوع</span>
                <span className="font-semibold text-contrast-high">{paidAmount.toFixed(2)} ر.س</span>
              </div>
              {change > 0 && (
                <div className="flex justify-between text-sm">
                  <span className="text-contrast-medium">الباقي</span>
                  <span className="font-semibold text-green-600">{change.toFixed(2)} ر.س</span>
                </div>
              )}
              {change < 0 && (
                <div className="flex justify-between text-sm">
                  <span className="text-contrast-medium">المتبقي</span>
                  <span className="font-semibold text-red-600">{Math.abs(change).toFixed(2)} ر.س</span>
                </div>
              )}
            </div>
          )}

          {/* Quick Pay Button */}
          <button
            onClick={handleQuickPay}
            className="btn-secondary w-full h-12"
          >
            دفع المبلغ الكامل
          </button>
        </div>

        {/* Right Side: Keypad */}
        <div>
          <Keypad
            value={amountPaid}
            onChange={setAmountPaid}
            allowDecimal={true}
          />
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-3 mt-6">
        <button
          onClick={onClose}
          className="btn-secondary flex-1 h-14 text-lg"
        >
          إلغاء
        </button>
        <button
          onClick={handleConfirm}
          disabled={paidAmount < total}
          className="btn-success flex-1 h-14 text-lg"
        >
          تأكيد الدفع
        </button>
      </div>
    </Dialog>
  )
}

export default PaymentDialog

