import React, { useRef, useState, useEffect } from 'react'
import clsx from 'clsx'

/**
 * CategoryChips - فلاتر الفئات بشكل Pills قابلة للتمرير
 */
function CategoryChips({ categories = [], selectedCategory, onCategoryChange }) {
  const scrollRef = useRef(null)
  const [canScrollLeft, setCanScrollLeft] = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(false)

  // Check scroll position
  const checkScroll = () => {
    if (scrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current
      setCanScrollLeft(scrollLeft > 0)
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 5)
    }
  }

  useEffect(() => {
    checkScroll()
    window.addEventListener('resize', checkScroll)
    return () => window.removeEventListener('resize', checkScroll)
  }, [categories])

  const scroll = (direction) => {
    if (scrollRef.current) {
      const scrollAmount = 200
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      })
    }
  }

  return (
    <div className="relative">
      {/* Scroll Left Button */}
      {canScrollLeft && (
        <button
          onClick={() => scroll('left')}
          className="absolute left-0 top-1/2 -translate-y-1/2 z-10 w-8 h-8 bg-[rgb(var(--bg-base))] border border-[rgb(var(--border-color))] rounded-full shadow-md flex items-center justify-center hover:bg-[rgb(var(--bg-secondary))]"
        >
          <svg className="w-4 h-4 rtl:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
      )}

      {/* Categories Container */}
      <div
        ref={scrollRef}
        onScroll={checkScroll}
        className="flex gap-2 overflow-x-auto pb-2 hide-scrollbar"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {/* All Categories Button */}
        <button
          onClick={() => onCategoryChange(null)}
          className={clsx(
            'flex-shrink-0 px-5 h-10 rounded-full font-medium transition-all duration-200',
            !selectedCategory
              ? 'bg-primary-600 text-white shadow-md'
              : 'bg-[rgb(var(--bg-secondary))] text-contrast-high hover:bg-[rgb(var(--bg-tertiary))]'
          )}
        >
          الكل
        </button>

        {/* Category Buttons */}
        {categories.map(category => (
          <button
            key={category}
            onClick={() => onCategoryChange(category)}
            className={clsx(
              'flex-shrink-0 px-5 h-10 rounded-full font-medium transition-all duration-200 whitespace-nowrap',
              selectedCategory === category
                ? 'bg-primary-600 text-white shadow-md'
                : 'bg-[rgb(var(--bg-secondary))] text-contrast-high hover:bg-[rgb(var(--bg-tertiary))]'
            )}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Scroll Right Button */}
      {canScrollRight && (
        <button
          onClick={() => scroll('right')}
          className="absolute right-0 top-1/2 -translate-y-1/2 z-10 w-8 h-8 bg-[rgb(var(--bg-base))] border border-[rgb(var(--border-color))] rounded-full shadow-md flex items-center justify-center hover:bg-[rgb(var(--bg-secondary))]"
        >
          <svg className="w-4 h-4 rtl:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      )}

      <style jsx>{`
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </div>
  )
}

export default CategoryChips

