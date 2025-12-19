import React, { useState } from 'react'
import StatusBadges from './StatusBadges'
import SearchBar from './SearchBar'
import UserMenu from './UserMenu'

/**
 * Header - الشريط العلوي للتطبيق
 * يحتوي على: البحث + حالة الاتصال + قائمة المستخدم
 */
function Header({ searchQuery, onSearchChange }) {
  const [isOnline, setIsOnline] = useState(true)
  const [isSyncing, setIsSyncing] = useState(false)
  const [theme, setTheme] = useState('light')
  const [direction, setDirection] = useState('rtl')

  // Toggle theme
  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light'
    setTheme(newTheme)
    document.documentElement.setAttribute('data-theme', newTheme)
  }

  // Toggle direction
  const toggleDirection = () => {
    const newDir = direction === 'rtl' ? 'ltr' : 'rtl'
    setDirection(newDir)
    document.documentElement.setAttribute('dir', newDir)
    document.documentElement.setAttribute('lang', newDir === 'rtl' ? 'ar' : 'en')
  }

  return (
    <header className="bg-[rgb(var(--bg-base))] border-b border-[rgb(var(--border-color))] safe-area-top">
      <div className="flex items-center gap-4 px-4 py-3">
        {/* Logo & Title */}
        <div className="flex items-center gap-3 flex-shrink-0">
          <div className="w-10 h-10 bg-primary-600 rounded-xl flex items-center justify-center text-white font-bold text-lg">
            POS
          </div>
          <h1 className="text-xl font-bold text-contrast-high hidden sm:block">
            {direction === 'rtl' ? 'نقطة البيع' : 'Point of Sale'}
          </h1>
        </div>

        {/* Search Bar - يأخذ المساحة المتبقية */}
        <div className="flex-1 max-w-2xl">
          <SearchBar
            value={searchQuery}
            onChange={onSearchChange}
            placeholder={direction === 'rtl' ? 'ابحث عن منتج...' : 'Search for a product...'}
          />
        </div>

        {/* Status & Actions */}
        <div className="flex items-center gap-3 flex-shrink-0">
          {/* Status Badges */}
          <StatusBadges
            isOnline={isOnline}
            isSyncing={isSyncing}
          />

          {/* Direction Toggle */}
          <button
            onClick={toggleDirection}
            className="btn-secondary h-10 min-w-0 px-3"
            title={direction === 'rtl' ? 'Switch to LTR' : 'التبديل إلى RTL'}
          >
            <span className="text-sm font-semibold">
              {direction === 'rtl' ? 'EN' : 'عربي'}
            </span>
          </button>

          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="btn-secondary h-10 w-10 p-0"
            title={theme === 'light' ? 'Dark Mode' : 'Light Mode'}
          >
            {theme === 'light' ? (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
              </svg>
            ) : (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
            )}
          </button>

          {/* User Menu */}
          <UserMenu />
        </div>
      </div>
    </header>
  )
}

export default Header

