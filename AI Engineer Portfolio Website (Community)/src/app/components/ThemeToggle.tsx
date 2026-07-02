import React from 'react';
import { motion } from 'motion/react';
import { Moon, Sun } from 'lucide-react';
import { useTheme } from './ThemeContext';

export function ThemeToggle() {
  const { isDark, toggleTheme } = useTheme();

  const spring = { type: 'spring' as const, stiffness: 250, damping: 20 };

  return (
    <button
      onClick={toggleTheme}
      aria-label="Toggle dark mode"
      className="relative flex items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B451FB] focus-visible:ring-offset-2 rounded-full"
      style={{ focusRingOffset: isDark ? '#0B0B12' : '#FFFFFF' } as React.CSSProperties}
    >
      {/* Pill track */}
      <motion.div
        animate={{
          background: isDark
            ? 'rgba(180,81,251,0.18)'
            : 'rgba(180,81,251,0.10)',
          borderColor: isDark
            ? 'rgba(180,81,251,0.40)'
            : 'rgba(180,81,251,0.30)',
        }}
        transition={{ duration: 0.3 }}
        className="relative flex items-center rounded-full"
        style={{
          width: 54,
          height: 28,
          border: '1px solid rgba(180,81,251,0.35)',
          padding: '3px',
        }}
      >
        {/* Labels: moon left, sun right in track */}
        <div className="absolute inset-0 flex items-center justify-between px-2 pointer-events-none">
          <motion.div
            animate={{ opacity: isDark ? 0 : 0.6 }}
            transition={{ duration: 0.2 }}
          >
            <Moon size={11} style={{ color: '#B451FB' }} />
          </motion.div>
          <motion.div
            animate={{ opacity: isDark ? 0.6 : 0 }}
            transition={{ duration: 0.2 }}
          >
            <Sun size={11} style={{ color: '#B451FB' }} />
          </motion.div>
        </div>

        {/* Sliding thumb */}
        <motion.div
          layout
          animate={{ x: isDark ? 26 : 0 }}
          transition={spring}
          className="relative z-10 flex items-center justify-center rounded-full"
          style={{
            width: 20,
            height: 20,
            background: isDark
              ? 'linear-gradient(135deg, #B451FB, #871DCD)'
              : 'linear-gradient(135deg, #DDB2FF, #B451FB)',
            boxShadow: isDark
              ? '0 0 10px rgba(180,81,251,0.50)'
              : '0 0 8px rgba(180,81,251,0.30)',
            flexShrink: 0,
          }}
        >
          <motion.div
            key={isDark ? 'moon' : 'sun'}
            initial={{ opacity: 0, rotate: isDark ? -30 : 30, scale: 0.7 }}
            animate={{ opacity: 1, rotate: 0, scale: 1 }}
            exit={{ opacity: 0, rotate: isDark ? 30 : -30, scale: 0.7 }}
            transition={{ duration: 0.2 }}
          >
            {isDark ? (
              <Moon size={11} color="#ffffff" />
            ) : (
              <Sun size={11} color="#ffffff" />
            )}
          </motion.div>
        </motion.div>
      </motion.div>
    </button>
  );
}
