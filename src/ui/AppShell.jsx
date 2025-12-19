import React from 'react'
import Header from './components/Header'
import Catalog from './Catalog'
import Cart from './Cart'
import CheckoutBar from './CheckoutBar'

/**
 * AppShell - الهيكل الرئيسي للتطبيق
 * يحتوي على التخطيط الكامل: Header + Content (Catalog & Cart) + CheckoutBar
 */
function AppShell({
  cart = [],
  products = [],
  selectedCategory,
  searchQuery,
  onAddToCart,
  onUpdateQuantity,
  onRemoveFromCart,
  onClearCart,
  onCheckout,
  onCategoryChange,
  onSearchChange,
}) {
  return (
    <div className="h-screen flex flex-col overflow-hidden bg-[rgb(var(--bg-secondary))]">
      {/* Header - ثابت في الأعلى */}
      <Header
        searchQuery={searchQuery}
        onSearchChange={onSearchChange}
      />

      {/* Main Content Area - قابل للتمرير */}
      <main className="flex-1 flex gap-4 p-4 overflow-hidden">
        {/* Catalog - يشغل المساحة المتبقية */}
        <div className="flex-1 overflow-hidden">
          <Catalog
            products={products}
            selectedCategory={selectedCategory}
            searchQuery={searchQuery}
            onCategoryChange={onCategoryChange}
            onProductClick={onAddToCart}
          />
        </div>

        {/* Cart - عمود ثابت على اليمين (في RTL) */}
        <div className="w-96 flex-shrink-0">
          <Cart
            items={cart}
            onUpdateQuantity={onUpdateQuantity}
            onRemoveItem={onRemoveFromCart}
            onClearCart={onClearCart}
          />
        </div>
      </main>

      {/* Checkout Bar - ثابت في الأسفل */}
      <CheckoutBar
        cart={cart}
        onCheckout={onCheckout}
      />
    </div>
  )
}

export default AppShell

