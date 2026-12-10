'use client';

import React from 'react';
import { useTheme } from '@/context/ThemeContext';
import { Sun, Moon } from 'lucide-react';

export default function ThemeToggle({ className = '', showLabel = false }) {
  const { theme, toggleTheme, mounted } = useTheme();

  if (!mounted) {
    return (
      <button
        type="button"
        className={`w-10 h-10 rounded-full flex items-center justify-center bg-surface-2 border border-borderSubtle text-muted opacity-60 ${className}`}
        aria-label="Toggle theme"
      >
        <span className="w-4 h-4 rounded-full bg-muted/40 animate-pulse" />
      </button>
    );
  }

  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className={`relative inline-flex items-center gap-2 p-2 sm:px-3 sm:py-1.5 rounded-full bg-surface-2 hover:bg-surface-3 border border-borderSubtle hover:border-accent/40 text-light transition-all duration-300 group shadow-sm ${className}`}
      title={isDark ? 'Switch to Light Theme' : 'Switch to Dark Theme'}
      aria-label={isDark ? 'Switch to Light Theme' : 'Switch to Dark Theme'}
    >
      <div className="relative w-5 h-5 flex items-center justify-center">
        {isDark ? (
          <Sun 
            size={18} 
            className="text-amber-300 transition-transform duration-500 rotate-0 hover:rotate-90 group-hover:scale-110" 
          />
        ) : (
          <Moon 
            size={18} 
            className="text-indigo-600 transition-transform duration-500 rotate-0 hover:-rotate-12 group-hover:scale-110" 
          />
        )}
      </div>

      {showLabel && (
        <span className="font-mono text-xs font-semibold text-light-dim group-hover:text-light">
          {isDark ? 'Light Mode' : 'Dark Mode'}
        </span>
      )}
    </button>
  );
}
