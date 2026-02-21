import React from 'react';
import { motion } from 'framer-motion';

export type TileStatus = 'hidden' | 'revealed' | 'mine';

interface MinesTileProps {
  index: number;
  status: TileStatus;
  disabled: boolean;
  isLoading?: boolean;
  onClick: (index: number) => void;
}

// Inline SVG icons for crisp rendering
const GemIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-10 h-10 sm:w-12 sm:h-12 text-emerald-400 drop-shadow-[0_0_8px_rgba(52,211,153,0.6)]">
    <path d="M6 3h12l4 6-10 13L2 9z" />
    <path d="M11 3l1 10" />
    <path d="M2 9h20" />
    <path d="M7 3l-1.5 6" />
    <path d="M17 3l1.5 6" />
  </svg>
);

const BombIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-10 h-10 sm:w-12 sm:h-12 text-red-500 drop-shadow-[0_0_8px_rgba(239,68,68,0.6)]">
    <circle cx="11" cy="13" r="9" />
    <path d="M14.35 4.65L16.3 2.7a1 1 0 0 1 1.4 0l1.6 1.6a1 1 0 0 1 0 1.4l-1.95 1.95" />
    <path d="M22 2l-1.5 1.5" />
  </svg>
);

export const MinesTile: React.FC<MinesTileProps> = ({ index, status, disabled, isLoading = false, onClick }) => {
  const handleClick = () => {
    if (status === 'hidden' && !disabled && !isLoading) {
      onClick(index);
    }
  };

  const bgClass = (() => {
    if (isLoading) return 'border-emerald-500/50 bg-emerald-500/10';
    if (status === 'revealed') return 'bg-emerald-500/15 border-emerald-500/50 shadow-[0_0_15px_rgba(52,211,153,0.15)]';
    if (status === 'mine') return 'bg-red-500/15 border-red-500/50 shadow-[0_0_15px_rgba(239,68,68,0.2)]';
    if (disabled) return 'bg-gray-700/40 border-gray-600/20 cursor-not-allowed';
    return 'bg-gray-700/60 border-gray-500/30 hover:bg-gray-600/70 hover:border-emerald-500/40 cursor-pointer';
  })();

  return (
    <motion.button
      onClick={handleClick}
      disabled={disabled || status !== 'hidden' || isLoading}
      className={`
        aspect-square rounded-xl border-2 flex items-center justify-center
        transition-colors duration-200 select-none overflow-hidden
        focus:outline-none focus:ring-2 focus:ring-emerald-500/30
        ${bgClass}
      `}
      whileTap={status === 'hidden' && !disabled && !isLoading ? { scale: 0.92 } : undefined}
      initial={false}
      animate={
        status === 'revealed'
          ? { scale: [1, 1.08, 1], transition: { duration: 0.3 } }
          : status === 'mine'
            ? { scale: [1, 1.12, 1], transition: { duration: 0.4 } }
            : undefined
      }
    >
      {isLoading && (
        <div className="flex items-center gap-1">
          <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-bounce" style={{ animationDelay: '0ms' }} />
          <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-bounce" style={{ animationDelay: '150ms' }} />
          <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-bounce" style={{ animationDelay: '300ms' }} />
        </div>
      )}
      {!isLoading && status === 'hidden' && (
        <span className="text-gray-500 text-lg font-medium">?</span>
      )}
      {!isLoading && status === 'revealed' && (
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: 'spring', stiffness: 300, damping: 15 }}
        >
          <GemIcon />
        </motion.div>
      )}
      {!isLoading && status === 'mine' && (
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 400, damping: 10 }}
        >
          <BombIcon />
        </motion.div>
      )}
    </motion.button>
  );
};
