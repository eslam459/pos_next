import React, { useState, useEffect } from 'react'
import AppShell from './AppShell'

function App() {
  const [cart, setCart] = useState([])
  const [products, setProducts] = useState([])
  const [selectedCategory, setSelectedCategory] = useState(null)
  const [searchQuery, setSearchQuery] = useState('')

  // Mock data - في الإنتاج، سيتم جلب هذه البيانات من API
  useEffect(() => {
    // Simulate loading products
    const mockProducts = [
      {
        id: '1',
        name: 'قهوة أمريكانو',
        name_en: 'Americano',
        price: 15.00,
        image: 'https://via.placeholder.com/200',
        category: 'مشروبات',
        inStock: true,
      },
      {
        id: '2',
        name: 'كابتشينو',
        name_en: 'Cappuccino',
        price: 18.00,
        image: 'https://via.placeholder.com/200',
        category: 'مشروبات',
        inStock: true,
      },
      {
        id: '3',
        name: 'كرواسون',
        name_en: 'Croissant',
        price: 12.00,
        image: 'https://via.placeholder.com/200',
        category: 'مخبوزات',
        inStock: true,
      },
      {
        id: '4',
        name: 'سندويش تونة',
        name_en: 'Tuna Sandwich',
        price: 25.00,
        image: 'https://via.placeholder.com/200',
        category: 'طعام',
        inStock: true,
      },
      {
        id: '5',
        name: 'عصير برتقال',
        name_en: 'Orange Juice',
        price: 10.00,
        image: 'https://via.placeholder.com/200',
        category: 'مشروبات',
        discount: 10,
        inStock: true,
      },
      {
        id: '6',
        name: 'شوكولاتة كيك',
        name_en: 'Chocolate Cake',
        price: 20.00,
        image: 'https://via.placeholder.com/200',
        category: 'حلويات',
        inStock: false,
      },
    ]
    setProducts(mockProducts)
  }, [])

  const handleAddToCart = (product) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.id === product.id)
      if (existingItem) {
        return prevCart.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      } else {
        return [...prevCart, { ...product, quantity: 1 }]
      }
    })
  }

  const handleUpdateQuantity = (productId, newQuantity) => {
    if (newQuantity <= 0) {
      handleRemoveFromCart(productId)
    } else {
      setCart(prevCart =>
        prevCart.map(item =>
          item.id === productId ? { ...item, quantity: newQuantity } : item
        )
      )
    }
  }

  const handleRemoveFromCart = (productId) => {
    setCart(prevCart => prevCart.filter(item => item.id !== productId))
  }

  const handleClearCart = () => {
    setCart([])
  }

  const handleCheckout = () => {
    // سيتم تنفيذ منطق الدفع هنا
    console.log('Checkout:', cart)
    alert('عملية الدفع قيد التنفيذ...')
  }

  return (
    <AppShell
      cart={cart}
      products={products}
      selectedCategory={selectedCategory}
      searchQuery={searchQuery}
      onAddToCart={handleAddToCart}
      onUpdateQuantity={handleUpdateQuantity}
      onRemoveFromCart={handleRemoveFromCart}
      onClearCart={handleClearCart}
      onCheckout={handleCheckout}
      onCategoryChange={setSelectedCategory}
      onSearchChange={setSearchQuery}
    />
  )
}

export default App

