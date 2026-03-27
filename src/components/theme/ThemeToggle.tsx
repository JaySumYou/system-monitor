'use client';

import { Sun, Moon } from 'lucide-react';
import { useTheme } from './ThemeProvider';
import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

export function ThemeToggle() {
  const { theme, toggle } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  if (!mounted) return <div className="w-8 h-8" />;

  return (
    <motion.button
      onClick={toggle}
      className="p-2 rounded-xl hover:bg-monitor-surface-hover transition-all duration-200"
      whileTap={{ scale: 0.88, rotate: 15 }}
      whileHover={{ scale: 1.05 }}
      title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
    >
      <motion.div
        key={theme}
        initial={{ rotate: -30, opacity: 0, scale: 0.8 }}
        animate={{ rotate: 0, opacity: 1, scale: 1 }}
        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      >
        {theme === 'dark' ? (
          <Sun className="w-4 h-4 text-ocean-light" />
        ) : (
          <Moon className="w-4 h-4 text-ocean-deep" />
        )}
      </motion.div>
    </motion.button>
  );
}
