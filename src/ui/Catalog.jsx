import React, { useMemo } from 'react'
import CategoryChips from './components/CategoryChips'
import ProductCard from './components/ProductCard'

/**
 * Catalog - شبكة المنتجات مع الفلاتر
 */
function Catalog({
  products = [],
  selectedCategory,
  searchQuery,
  onCategoryChange,
  onProductClick,
}) {
  // استخراج الفئات من المنتجات
  const categories = useMemo(() => {
    const categorySet = new Set()
    products.forEach(product => {
      if (product.category) {
        categorySet.add(product.category)
      }
    })
    return Array.from(categorySet)
  }, [products])

  // تصفية المنتجات
  const filteredProducts = useMemo(() => {
    let filtered = products

    // Filter by category
    if (selectedCategory) {
      filtered = filtered.filter(p => p.category === selectedCategory)
    }

    // Filter by search
    if (searchQuery) {
      const query = searchQuery.toLowerCase()
      filtered = filtered.filter(p =>
        p.name.toLowerCase().includes(query) ||
        (p.name_en && p.name_en.toLowerCase().includes(query))
      )
    }

    return filtered
  }, [products, selectedCategory, searchQuery])

  return (
    <div className="h-full flex flex-col bg-[rgb(var(--bg-base))] rounded-2xl border border-[rgb(var(--border-color))]">
      {/* Category Filters */}
      <div className="flex-shrink-0 p-4 border-b border-[rgb(var(--border-color))]">
        <CategoryChips
          categories={categories}
          selectedCategory={selectedCategory}
          onCategoryChange={onCategoryChange}
        />
      </div>

      {/* Products Grid */}
      <div className="flex-1 overflow-y-auto custom-scrollbar p-4">
        {filteredProducts.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-contrast-low">
            <svg className="w-24 h-24 mb-4 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
            </svg>
            <p className="text-lg font-medium">لا توجد منتجات</p>
            <p className="text-sm mt-1">جرّب تغيير الفلتر أو البحث</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-4">
            {filteredProducts.map(product => (
              <ProductCard
                key={product.id}
                product={product}
                onClick={() => onProductClick(product)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default Catalog

