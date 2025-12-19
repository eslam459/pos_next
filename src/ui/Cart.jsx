import React from 'react'
import CartList from './components/CartList'
import TotalsPanel from './components/TotalsPanel'

/**
 * Cart - السلة (عمود اليمين)
 * يحتوي على قائمة العناصر والإجماليات والإجراءات
 */
function Cart({ items = [], onUpdateQuantity, onRemoveItem, onClearCart }) {
  // Calculate totals
  const subtotal = items.reduce((sum, item) => {
    const price = item.discount
      ? item.price * (1 - item.discount / 100)
      : item.price
    return sum + (price * item.quantity)
  }, 0)

  const totalDiscount = items.reduce((sum, item) => {
    if (item.discount) {
      return sum + ((item.price * item.discount / 100) * item.quantity)
    }
    return sum
  }, 0)

  const tax = subtotal * 0.15 // 15% VAT
  const total = subtotal + tax

  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <div className="h-full flex flex-col bg-[rgb(var(--bg-base))] rounded-2xl border border-[rgb(var(--border-color))]">
      {/* Header */}
      <div className="flex-shrink-0 flex items-center justify-between p-4 border-b border-[rgb(var(--border-color))]">
        <div className="flex items-center gap-2">
          <h2 className="text-lg font-bold text-contrast-high">سلة المشتريات</h2>
          {itemCount > 0 && (
            <span className="badge bg-primary-100 text-primary-800 dark:bg-primary-900/30 dark:text-primary-400">
              {itemCount}
            </span>
          )}
        </div>
        {items.length > 0 && (
          <button
            onClick={onClearCart}
            className="text-sm text-red-600 hover:text-red-700 font-medium flex items-center gap-1"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
            إفراغ السلة
          </button>
        )}
      </div>

      {/* Cart Items List */}
      <div className="flex-1 overflow-y-auto custom-scrollbar">
        {items.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full p-8 text-contrast-low">
            <svg className="w-20 h-20 mb-4 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
            <p className="text-base font-medium">السلة فارغة</p>
            <p className="text-sm mt-1">أضف منتجات لبدء البيع</p>
          </div>
        ) : (
          <CartList
            items={items}
            onUpdateQuantity={onUpdateQuantity}
            onRemoveItem={onRemoveItem}
          />
        )}
      </div>

      {/* Quick Actions */}
      {items.length > 0 && (
        <div className="flex-shrink-0 p-3 border-t border-[rgb(var(--border-color))] flex gap-2">
          <button
            className="flex-1 btn-secondary h-10 text-sm"
            title="تعليق الطلب"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V8a2 2 0 00-2-2h-5m-4 0V5a2 2 0 114 0v1m-4 0a2 2 0 104 0m-5 8a2 2 0 100-4 2 2 0 000 4zm0 0c1.306 0 2.417.835 2.83 2M9 14a3.001 3.001 0 00-2.83 2M15 11h3m-3 4h2" />
            </svg>
            تعليق
          </button>
          <button
            className="flex-1 btn-secondary h-10 text-sm"
            title="خصم"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
            </svg>
            خصم
          </button>
          <button
            className="flex-1 btn-secondary h-10 text-sm"
            title="ملاحظة"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z" />
            </svg>
            ملاحظة
          </button>
        </div>
      )}

      {/* Totals Panel */}
      {items.length > 0 && (
        <div className="flex-shrink-0 border-t border-[rgb(var(--border-color))]">
          <TotalsPanel
            subtotal={subtotal}
            discount={totalDiscount}
            tax={tax}
            total={total}
          />
        </div>
      )}
    </div>
  )
}

export default Cart

