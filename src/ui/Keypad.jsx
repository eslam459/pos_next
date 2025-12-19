import React, { useState } from 'react'
import clsx from 'clsx'

/**
 * NumericKeypad - لوحة أرقام كبيرة مناسبة للمس
 * يستخدم في إدخال المبالغ والكميات
 */
function Keypad({ value = '', onChange, maxValue, allowDecimal = true, className }) {
  const handleKeyPress = (key) => {
    if (key === 'backspace') {
      onChange(value.slice(0, -1))
    } else if (key === 'clear') {
      onChange('')
    } else if (key === '.' && allowDecimal) {
      if (!value.includes('.')) {
        onChange(value + '.')
      }
    } else if (key === '00') {
      onChange(value + '00')
    } else {
      const newValue = value + key
      if (maxValue && parseFloat(newValue) > maxValue) {
        return
      }
      onChange(newValue)
    }
  }

  // Quick amount buttons
  const quickAmounts = [5, 10, 20, 50, 100, 200, 500]

  return (
    <div className={clsx('space-y-3', className)}>
      {/* Display */}
      <div className="bg-[rgb(var(--bg-secondary))] rounded-2xl p-4 border-2 border-[rgb(var(--border-color))]">
        <input
          type="text"
          value={value}
          readOnly
          placeholder="0.00"
          className="w-full text-left text-4xl font-bold bg-transparent text-contrast-high outline-none"
        />
      </div>

      {/* Quick Amount Buttons */}
      <div className="grid grid-cols-4 gap-2">
        {quickAmounts.slice(0, 4).map(amount => (
          <button
            key={amount}
            onClick={() => onChange(amount.toString())}
            className="btn-secondary h-12 text-base font-semibold"
          >
            {amount}
          </button>
        ))}
      </div>

      {/* Number Pad */}
      <div className="grid grid-cols-3 gap-3">
        {['7', '8', '9'].map(num => (
          <KeyButton key={num} value={num} onClick={handleKeyPress} />
        ))}
        {['4', '5', '6'].map(num => (
          <KeyButton key={num} value={num} onClick={handleKeyPress} />
        ))}
        {['1', '2', '3'].map(num => (
          <KeyButton key={num} value={num} onClick={handleKeyPress} />
        ))}
        
        {allowDecimal ? (
          <KeyButton value="." onClick={handleKeyPress} />
        ) : (
          <KeyButton value="00" onClick={handleKeyPress} />
        )}
        
        <KeyButton value="0" onClick={handleKeyPress} />
        
        <button
          onClick={() => handleKeyPress('backspace')}
          className="btn-secondary touch-ideal text-xl font-bold flex items-center justify-center"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2M3 12l6.414 6.414a2 2 0 001.414.586H19a2 2 0 002-2V7a2 2 0 00-2-2h-8.172a2 2 0 00-1.414.586L3 12z" />
          </svg>
        </button>
      </div>

      {/* Clear Button */}
      <button
        onClick={() => handleKeyPress('clear')}
        className="btn-secondary w-full h-14 text-lg font-semibold"
      >
        مسح الكل
      </button>
    </div>
  )
}

function KeyButton({ value, onClick }) {
  return (
    <button
      onClick={() => onClick(value)}
      className="btn-secondary touch-ideal text-2xl font-bold hover:bg-[rgb(var(--bg-tertiary))]"
    >
      {value}
    </button>
  )
}

export default Keypad

