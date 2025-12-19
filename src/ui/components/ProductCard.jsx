import React, { useState } from 'react'
import clsx from 'clsx'

/**
 * ProductCard - كارت المنتج
 * Touch-friendly مع دعم الضغط العادي والطويل
 */
function ProductCard({ product, onClick, onLongPress }) {
  const [isPressed, setIsPressed] = useState(false)
  const pressTimer = React.useRef(null)

  const handleTouchStart = () => {
    setIsPressed(true)
    if (onLongPress) {
      pressTimer.current = setTimeout(() => {
        onLongPress(product)
      }, 500) // Long press after 500ms
    }
  }

  const handleTouchEnd = () => {
    setIsPressed(false)
    if (pressTimer.current) {
      clearTimeout(pressTimer.current)
    }
  }

  const handleClick = () => {
    if (product.inStock) {
      onClick(product)
    }
  }

  const displayPrice = product.discount
    ? product.price * (1 - product.discount / 100)
    : product.price

  return (
    <button
      onClick={handleClick}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      onMouseDown={handleTouchStart}
      onMouseUp={handleTouchEnd}
      onMouseLeave={handleTouchEnd}
      disabled={!product.inStock}
      className={clsx(
        'card card-hover p-3 space-y-2 transition-all duration-200 touch-none',
        isPressed && 'scale-95',
        !product.inStock && 'opacity-50 cursor-not-allowed'
      )}
    >
      {/* Product Image */}
      <div className="relative aspect-square bg-[rgb(var(--bg-secondary))] rounded-xl overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover"
          loading="lazy"
        />

        {/* Badges */}
        <div className="absolute top-2 right-2 flex flex-col gap-1">
          {product.discount && (
            <span className="badge-danger shadow">
              {product.discount}% خصم
            </span>
          )}
          {!product.inStock && (
            <span className="badge-danger shadow">
              نفذت الكمية
            </span>
          )}
        </div>
      </div>

      {/* Product Info */}
      <div className="space-y-1 text-right">
        <h3 className="font-medium text-contrast-high line-clamp-2 text-sm leading-tight">
          {product.name}
        </h3>
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-baseline gap-1">
            <span className="text-price text-primary-600">
              {displayPrice.toFixed(2)}
            </span>
            <span className="text-xs text-contrast-low">ر.س</span>
          </div>
          {product.discount && (
            <span className="text-xs text-contrast-low line-through">
              {product.price.toFixed(2)}
            </span>
          )}
        </div>
      </div>

      {/* Add to Cart Icon */}
      {product.inStock && (
        <div className="absolute bottom-3 left-3 w-9 h-9 bg-primary-600 rounded-full flex items-center justify-center text-white shadow-md">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
          </svg>
        </div>
      )}
    </button>
  )
}

export default ProductCard

