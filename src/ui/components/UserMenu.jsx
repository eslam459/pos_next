import React, { useState, useRef, useEffect } from 'react'

/**
 * UserMenu - قائمة المستخدم والفرع
 */
function UserMenu() {
  const [isOpen, setIsOpen] = useState(false)
  const menuRef = useRef(null)

  // Mock user data
  const user = {
    name: 'أحمد محمد',
    branch: 'الفرع الرئيسي',
    avatar: null,
  }

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setIsOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  return (
    <div className="relative" ref={menuRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 btn-secondary h-10 px-3"
      >
        {/* Avatar */}
        <div className="w-7 h-7 bg-primary-600 rounded-full flex items-center justify-center text-white text-sm font-medium">
          {user.name.charAt(0)}
        </div>
        {/* User Info */}
        <div className="hidden lg:flex flex-col items-start">
          <span className="text-sm font-medium text-contrast-high">{user.name}</span>
          <span className="text-xs text-contrast-low">{user.branch}</span>
        </div>
        {/* Chevron */}
        <svg
          className={`w-4 h-4 text-contrast-low transition-transform ${isOpen ? 'rotate-180' : ''}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {/* Dropdown Menu */}
      {isOpen && (
        <div className="absolute top-full left-0 mt-2 w-56 bg-[rgb(var(--bg-base))] border border-[rgb(var(--border-color))] rounded-xl shadow-lg overflow-hidden animate-fade-in z-50">
          <div className="p-3 border-b border-[rgb(var(--border-color))]">
            <p className="text-sm font-medium text-contrast-high">{user.name}</p>
            <p className="text-xs text-contrast-low">{user.branch}</p>
          </div>
          <div className="py-1">
            <button className="w-full text-right px-4 py-2 text-sm text-contrast-high hover:bg-[rgb(var(--bg-secondary))] flex items-center gap-2">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              الإعدادات
            </button>
            <button className="w-full text-right px-4 py-2 text-sm text-contrast-high hover:bg-[rgb(var(--bg-secondary))] flex items-center gap-2">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
              </svg>
              تغيير الفرع
            </button>
            <button className="w-full text-right px-4 py-2 text-sm text-contrast-high hover:bg-[rgb(var(--bg-secondary))] flex items-center gap-2">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              إغلاق الوردية
            </button>
            <hr className="my-1 border-[rgb(var(--border-color))]" />
            <button className="w-full text-right px-4 py-2 text-sm text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 flex items-center gap-2">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
              </svg>
              تسجيل الخروج
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default UserMenu

