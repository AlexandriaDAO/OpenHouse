import React from 'react';
import { MinesTile, type TileStatus } from './MinesTile';

interface MinesGridProps {
  tiles: TileStatus[];
  disabled: boolean;
  loadingTileIndex?: number | null;
  onTileClick: (index: number) => void;
}

export const MinesGrid: React.FC<MinesGridProps> = ({ tiles, disabled, loadingTileIndex, onTileClick }) => {
  return (
    <div className="grid grid-cols-5 gap-2 sm:gap-3 p-4 sm:p-5 bg-gray-800/40 border border-gray-700/50 rounded-2xl w-full max-w-[560px] mx-auto">
      {tiles.map((status, index) => (
        <MinesTile
          key={index}
          index={index}
          status={status}
          disabled={disabled}
          isLoading={loadingTileIndex === index}
          onClick={onTileClick}
        />
      ))}
    </div>
  );
};
