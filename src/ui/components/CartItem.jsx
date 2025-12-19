import React, { useState, useRef } from 'react'

/**
 * CartItem - عنصر واحد في السلة
 * Touch-friendly مع أزرار +/- كبيرة ودعم السحب للحذف
 */
function CartItem({ item, onUpdateQuantity, onRemove }) {
  const [touchStartX, setTouchStartX] = useState(0)
  const [touchCurrentX, setTouchCurrentX] = useState(0)
  const [isSwiping, setIsSwiping] = useState(false)
  const itemRef = useRef(null)

  const displayPrice = item.discount
    ? item.price * (1 - item.discount / 100)
    : item.price

  const totalPrice = displayPrice * item.quantity

  const handleTouchStart = (e) => {
    setTouchStartX(e.touches[0].clientX)
    setIsSwiping(true)
  }

  const handleTouchMove = (e) => {
    if (isSwiping) {
      setTouchCurrentX(e.touches[0].clientX)
    }
  }

  const handleTouchEnd = () => {
    const swipeDistance = touchStartX - touchCurrentX
    // Swipe left (RTL: swipe to right) to delete
    if (Math.abs(swipeDistance) > 100) {
      if (swipeDistance > 0) { // Swiped left in LTR / right in RTL
        onRemove(item.id)
      }
    }
    setIsSwiping(false)
    setTouchStartX(0)
    setTouchCurrentX(0)
  }

  const swipeOffset = isSwiping ? touchStartX - touchCurrentX : 0

  return (
    <div
      ref={itemRef}
      className="relative overflow-hidden"
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      {/* Delete Background (shows on swipe) */}
      <div className="absolute inset-0 bg-red-500 flex items-center justify-end px-6">
        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
        </svg>
      </div>

      {/* Item Content */}
      <div
        className="bg-[rgb(var(--bg-base))] p-3 transition-transform duration-200"
        style={{ transform: `translateX(${-swipeOffset}px)` }}
      >
        <div className="flex gap-3">
          {/* Item Image */}
          <div className="w-16 h-16 bg-[rgb(var(--bg-secondary))] rounded-xl overflow-hidden flex-shrink-0">
            <img
              src={item.image}
              alt={item.name}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Item Details */}
          <div className="flex-1 min-w-0">
            <h4 className="font-medium text-sm text-contrast-high truncate">
              {item.name}
            </h4>
            <div className="flex items-baseline gap-1 mt-0.5">
              <span className="text-sm font-semibold text-primary-600">
                {displayPrice.toFixed(2)}
              </span>
              <span className="text-xs text-contrast-low">ر.س</span>
              {item.discount && (
                <span className="text-xs text-contrast-low line-through mr-1">
                  {item.price.toFixed(2)}
                </span>
              )}
            </div>

            {/* Quantity Controls */}
            <div className="flex items-center gap-2 mt-2">
              <button
                onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                className="w-12 h-12 rounded-xl bg-[rgb(var(--bg-secondary))] hover:bg-[rgb(var(--bg-tertiary))] flex items-center justify-center transition-colors touch-target"
                aria-label="إنقاص الكمية"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
                </svg>
              </button>
              
              <span className="min-w-[3rem] text-center font-semibold text-lg text-contrast-high">
                {item.quantity}
              </span>
              
              <button
                onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                className="w-12 h-12 rounded-xl bg-primary-600 hover:bg-primary-700 text-white flex items-center justify-center transition-colors touch-target"
                aria-label="زيادة الكمية"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                </svg>
              </button>
            </div>
          </div>

          {/* Total Price & Delete */}
          <div className="flex flex-col items-end justify-between">
            <button
              onClick={() => onRemove(item.id)}
              className="w-8 h-8 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 text-red-600 flex items-center justify-center transition-colors"
              aria-label="حذف"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
            
            <div className="text-left">
              <div className="text-base font-bold text-contrast-high">
                {totalPrice.toFixed(2)}
              </div>
              <div className="text-xs text-contrast-low">ر.س</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CartItem

