import React from 'react'
import CartItem from './CartItem'

/**
 * CartList - قائمة عناصر السلة
 */
function CartList({ items, onUpdateQuantity, onRemoveItem }) {
  return (
    <div className="divide-y divide-[rgb(var(--border-color))]">
      {items.map(item => (
        <CartItem
          key={item.id}
          item={item}
          onUpdateQuantity={onUpdateQuantity}
          onRemove={onRemoveItem}
        />
      ))}
    </div>
  )
}

export default CartList

