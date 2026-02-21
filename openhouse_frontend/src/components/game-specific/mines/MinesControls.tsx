import React from 'react';
import { formatUSDT } from '../../../types/balance';

interface MinesControlsProps {
  mineCount: number;
  onMineCountChange: (count: number) => void;
  currentMultiplier: number;
  nextMultiplier: number;
  potentialWin: bigint;
  betAmount: number;
  betAmountRaw: bigint;
  revealedCount: number;
  isPlaying: boolean;
  canCashOut: boolean;
  onCashOut: () => void;
  isCashingOut: boolean;
}

const getRiskLevel = (mines: number) => {
  if (mines <= 3) return { label: 'Low', color: 'text-emerald-400' };
  if (mines <= 8) return { label: 'Medium', color: 'text-yellow-400' };
  if (mines <= 16) return { label: 'High', color: 'text-orange-400' };
  return { label: 'Extreme', color: 'text-red-400' };
};

export const MinesControls: React.FC<MinesControlsProps> = ({
  mineCount,
  onMineCountChange,
  currentMultiplier,
  nextMultiplier,
  potentialWin,
  betAmount,
  betAmountRaw,
  revealedCount,
  isPlaying,
  canCashOut,
  onCashOut,
  isCashingOut,
}) => {
  const risk = getRiskLevel(mineCount);
  const safeTiles = 25 - mineCount;
  const profit = potentialWin - betAmountRaw;

  return (
    <div className="space-y-3">
      {/* Mine Count Selector */}
      {!isPlaying && (
        <div className="bg-gray-800/50 rounded-xl p-4 border border-gray-700/50">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4 text-red-400">
                <circle cx="11" cy="13" r="9" />
                <path d="M14.35 4.65L16.3 2.7a1 1 0 0 1 1.4 0l1.6 1.6a1 1 0 0 1 0 1.4l-1.95 1.95" />
              </svg>
              <span className="text-sm font-medium text-gray-300">Mines</span>
            </div>
            <div className="flex items-baseline gap-1">
              <span className="text-2xl font-bold text-white font-mono">{mineCount}</span>
              <span className="text-xs text-gray-500">/ 24</span>
            </div>
          </div>

          {/* Slider */}
          <input
            type="range"
            min={1}
            max={24}
            value={mineCount}
            onChange={(e) => onMineCountChange(Number(e.target.value))}
            className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-emerald-500"
          />

          <div className="flex justify-between mt-2 text-xs">
            <span className="text-emerald-400">Low Risk</span>
            <span className="text-red-400">High Risk</span>
          </div>

          {/* Risk Info */}
          <div className="mt-3 p-2.5 bg-gray-900/50 rounded-lg border border-gray-700/30">
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Risk:</span>
              <span className={`font-medium ${risk.color}`}>{risk.label}</span>
            </div>
            <div className="flex justify-between text-sm mt-1">
              <span className="text-gray-500">Safe Tiles:</span>
              <span className="text-white font-mono">{safeTiles}</span>
            </div>
          </div>
        </div>
      )}

      {/* Active Game Info */}
      {isPlaying && (
        <div className="bg-gray-800/50 rounded-xl p-4 border border-gray-700/50 space-y-3">
          {/* Bet Amount */}
          <div className="flex justify-between text-sm">
            <span className="text-gray-500">Bet:</span>
            <span className="text-white font-mono">{betAmount.toFixed(2)} USDT</span>
          </div>

          {/* Multiplier */}
          <div className="text-center">
            <div className="text-xs text-gray-500 mb-1">Current Multiplier</div>
            <div className="text-3xl font-bold text-emerald-400 tracking-tight font-mono">
              {currentMultiplier.toFixed(2)}×
            </div>
            {revealedCount < safeTiles && (
              <div className="text-xs text-gray-500 mt-0.5">
                Next: <span className="text-emerald-300 font-mono">{nextMultiplier.toFixed(2)}×</span>
              </div>
            )}
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-2 text-sm">
            <div className="bg-gray-900/50 rounded-lg p-2 text-center">
              <div className="text-xs text-gray-500">Revealed</div>
              <div className="text-white font-mono font-bold">{revealedCount}/{safeTiles}</div>
            </div>
            <div className="bg-gray-900/50 rounded-lg p-2 text-center">
              <div className="text-xs text-gray-500">Mines</div>
              <div className="text-red-400 font-mono font-bold">{mineCount}</div>
            </div>
            <div className="bg-gray-900/50 rounded-lg p-2 text-center">
              <div className="text-xs text-gray-500">Left</div>
              <div className="text-amber-400 font-mono font-bold">{safeTiles - revealedCount}</div>
            </div>
          </div>

          {/* Potential Win + Profit */}
          <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-lg p-3 text-center">
            <div className="text-xs text-emerald-400/70 mb-0.5">Potential Win</div>
            <div className="text-xl font-bold text-emerald-400 font-mono">
              {formatUSDT(potentialWin)}
            </div>
            {profit > BigInt(0) && (
              <div className="text-xs text-emerald-400/60 font-mono mt-0.5">
                Profit: +{formatUSDT(profit)}
              </div>
            )}
          </div>

          {/* Cash Out Button */}
          <button
            onClick={onCashOut}
            disabled={!canCashOut || isCashingOut}
            className={`
              w-full py-3.5 rounded-xl font-bold text-lg transition-all
              ${canCashOut && !isCashingOut
                ? 'bg-amber-500 hover:bg-amber-400 text-white shadow-lg shadow-amber-500/20 active:scale-[0.98]'
                : 'bg-gray-700 text-gray-500 cursor-not-allowed'
              }
            `}
          >
            {isCashingOut
              ? 'Cashing out...'
              : canCashOut
                ? `Cash Out (${currentMultiplier.toFixed(2)}×)`
                : 'Reveal a tile first'
            }
          </button>
        </div>
      )}
    </div>
  );
};
