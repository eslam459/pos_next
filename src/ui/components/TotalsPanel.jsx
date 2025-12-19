import React from 'react'

/**
 * TotalsPanel - لوحة الإجماليات
 * تعرض الإجمالي الفرعي، الخصم، الضريبة، الإجمالي النهائي
 */
function TotalsPanel({ subtotal, discount = 0, tax, total }) {
  return (
    <div className="p-4 space-y-2 bg-[rgb(var(--bg-secondary))]">
      {/* Subtotal */}
      <div className="flex items-center justify-between text-sm">
        <span className="text-contrast-medium">الإجمالي الفرعي</span>
        <span className="font-medium text-contrast-high">
          {subtotal.toFixed(2)} ر.س
        </span>
      </div>

      {/* Discount */}
      {discount > 0 && (
        <div className="flex items-center justify-between text-sm">
          <span className="text-contrast-medium">الخصم</span>
          <span className="font-medium text-green-600">
            - {discount.toFixed(2)} ر.س
          </span>
        </div>
      )}

      {/* Tax */}
      <div className="flex items-center justify-between text-sm">
        <span className="text-contrast-medium">ضريبة القيمة المضافة (15%)</span>
        <span className="font-medium text-contrast-high">
          {tax.toFixed(2)} ر.س
        </span>
      </div>

      {/* Divider */}
      <div className="border-t border-[rgb(var(--border-color))] pt-2" />

      {/* Total */}
      <div className="flex items-center justify-between">
        <span className="text-lg font-bold text-contrast-high">الإجمالي</span>
        <div className="text-left">
          <div className="text-2xl font-bold text-primary-600">
            {total.toFixed(2)}
          </div>
          <div className="text-sm text-contrast-low">ر.س</div>
        </div>
      </div>
    </div>
  )
}

export default TotalsPanel

