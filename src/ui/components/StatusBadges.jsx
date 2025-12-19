import React from 'react'
import clsx from 'clsx'

/**
 * StatusBadges - مؤشرات الحالة
 * تعرض حالة الاتصال والمزامنة والطابعة
 */
function StatusBadges({ isOnline, isSyncing, printerConnected = true }) {
  return (
    <div className="flex items-center gap-2">
      {/* Online/Offline Status */}
      <div
        className={clsx(
          'flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium',
          isOnline
            ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400'
            : 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400'
        )}
        title={isOnline ? 'متصل' : 'غير متصل'}
      >
        <span className={clsx('w-2 h-2 rounded-full', isOnline ? 'bg-green-500' : 'bg-red-500')} />
        <span className="hidden md:inline">
          {isOnline ? 'متصل' : 'أوفلاين'}
        </span>
      </div>

      {/* Syncing Status */}
      {isSyncing && (
        <div
          className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400"
          title="جاري المزامنة"
        >
          <svg className="w-3 h-3 animate-spin" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
          </svg>
          <span className="hidden md:inline">مزامنة</span>
        </div>
      )}

      {/* Printer Status */}
      {!printerConnected && (
        <div
          className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400"
          title="الطابعة غير متصلة"
        >
          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
          </svg>
          <span className="hidden md:inline">طابعة</span>
        </div>
      )}
    </div>
  )
}

export default StatusBadges

