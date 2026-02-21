import React, { useState, useEffect, useCallback, useRef, useMemo } from 'react';
import { GameLayout } from '../../components/game-ui/GameLayout';
import { BettingRail } from '../../components/betting/BettingRail';
import { MinesGrid } from '../../components/game-specific/mines/MinesGrid';
import { MinesControls } from '../../components/game-specific/mines/MinesControls';
import { type TileStatus } from '../../components/game-specific/mines/MinesTile';
import { useGameBalance } from '../../providers/GameBalanceProvider';
import useMinesActor from '../../hooks/actors/useMinesActor';
import useLedgerActor from '../../hooks/actors/useLedgerActor';
import { GAME_REGISTRY } from '../../config/gameRegistry';
import { formatUSDT, DECIMALS_PER_CKUSDT } from '../../types/balance';

type GamePhase = 'IDLE' | 'STARTING' | 'PLAYING' | 'CASHING_OUT' | 'ENDED';

// ---------------------------------------------------------------------------
// Inline helper: copyable field with label
// ---------------------------------------------------------------------------
const CopyableField: React.FC<{ label: string; value: string; tooltip?: string }> = ({ label, value, tooltip }) => {
  const [copied, setCopied] = React.useState(false);
  const copy = async () => {
    await navigator.clipboard.writeText(value);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <div className="bg-gray-800/50 rounded-lg p-3">
      <div className="flex items-center justify-between mb-1">
        <span className="text-xs text-gray-500" title={tooltip}>{label}</span>
        <button onClick={copy} className="text-xs text-gray-500 hover:text-gray-300 transition-colors">
          {copied ? 'Copied!' : 'Copy'}
        </button>
      </div>
      <div className="text-xs text-gray-400 font-mono break-all leading-relaxed">{value}</div>
    </div>
  );
};

// ---------------------------------------------------------------------------
// Inline helper: single seed field row inside provably fair section
// ---------------------------------------------------------------------------
const SeedField: React.FC<{ label: string; sublabel: string; value: string; copyable?: boolean }> = ({ label, sublabel, value, copyable }) => {
  const [copied, setCopied] = React.useState(false);
  const copy = async () => {
    await navigator.clipboard.writeText(value);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <div className="p-2 bg-gray-900/50 rounded-lg">
      <div className="flex items-center justify-between mb-1">
        <span className="text-gray-500">{label} <span className="text-gray-600">({sublabel})</span></span>
        {copyable && (
          <button onClick={copy} className="text-gray-500 hover:text-gray-300 transition-colors text-[10px]">
            {copied ? 'Copied!' : 'Copy'}
          </button>
        )}
      </div>
      <div className="font-mono text-gray-400 break-all leading-relaxed">{value}</div>
    </div>
  );
};

// ---------------------------------------------------------------------------
// Inline helper: provably fair verification section (shown after game ends)
// ---------------------------------------------------------------------------
const ProvablyFairSection: React.FC<{
  serverSeed: string;
  serverSeedHash: string;
  clientSeed: string;
  minePositions: number[];
}> = ({ serverSeed, serverSeedHash, clientSeed, minePositions }) => {
  const [expanded, setExpanded] = React.useState(false);
  const [verified, setVerified] = React.useState<boolean | null>(null);

  const handleVerify = async () => {
    try {
      // Server seed is hex-encoded. Backend hashes the RAW BYTES, not the hex string.
      // Decode hex → Uint8Array before hashing.
      const bytes = new Uint8Array(
        serverSeed.match(/.{1,2}/g)!.map(byte => parseInt(byte, 16))
      );
      const hashBuffer = await crypto.subtle.digest('SHA-256', bytes);
      const hashArray = Array.from(new Uint8Array(hashBuffer));
      const computedHash = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
      setVerified(computedHash === serverSeedHash);
    } catch {
      setVerified(false);
    }
  };

  if (!serverSeed) return null;

  return (
    <div className="rounded-xl border border-gray-700/50 bg-gray-800/50 overflow-hidden">
      {/* Collapsible header */}
      <button
        onClick={() => setExpanded(e => !e)}
        className="w-full flex items-center justify-between p-3 text-xs hover:bg-gray-700/30 transition-colors"
      >
        <div className="flex items-center gap-2">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-3.5 h-3.5 text-blue-400">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          </svg>
          <span className="text-gray-300 font-medium">Provably Fair</span>
        </div>
        <svg
          viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
          className={`w-4 h-4 text-gray-500 transition-transform ${expanded ? 'rotate-180' : ''}`}
        >
          <path d="M6 9l6 6 6-6" />
        </svg>
      </button>

      {expanded && (
        <div className="px-3 pb-3 space-y-2 text-xs border-t border-gray-700/30 pt-2">
          <SeedField label="Server Seed Hash" sublabel="committed before game" value={serverSeedHash} />
          <SeedField label="Server Seed" sublabel="revealed after game" value={serverSeed} copyable />
          {clientSeed && <SeedField label="Client Seed" sublabel="your input" value={clientSeed} copyable />}

          <div className="p-2 bg-gray-900/50 rounded-lg">
            <div className="text-gray-500 mb-1">Mine Positions</div>
            <div className="font-mono text-gray-400">
              [{minePositions.join(', ')}]
            </div>
          </div>

          {/* Verify button */}
          <button
            onClick={handleVerify}
            className={`w-full py-2 rounded-lg text-xs font-medium transition-all ${
              verified === true
                ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                : verified === false
                  ? 'bg-red-500/20 text-red-400 border border-red-500/30'
                  : 'bg-blue-500/10 text-blue-300 hover:bg-blue-500/20 border border-blue-500/20'
            }`}
          >
            {verified === true
              ? 'Verified — SHA-256(server seed) matches hash'
              : verified === false
                ? 'Verification failed — hash mismatch'
                : 'Verify: SHA-256(server seed) = seed hash?'}
          </button>

          <p className="text-gray-600 text-[10px] leading-tight">
            The server seed hash was committed before the game started. Click verify to confirm SHA-256(server seed) matches the hash, proving mine positions were predetermined and not manipulated.
          </p>
        </div>
      )}
    </div>
  );
};

const GRID_SIZE = 25;
const minesConfig = GAME_REGISTRY.mines;

export const MinesGame: React.FC = () => {
  const { actor: minesActor } = useMinesActor();
  const { actor: ledgerActor } = useLedgerActor();
  const { balance, refresh, isLoading: balanceLoading, isInitialized } = useGameBalance('mines');

  // Game state
  const [phase, setPhase] = useState<GamePhase>('IDLE');
  const [gameId, setGameId] = useState<number | null>(null);
  const [tiles, setTiles] = useState<TileStatus[]>(Array(GRID_SIZE).fill('hidden'));
  const [mineCount, setMineCount] = useState(3);
  const [betAmount, setBetAmount] = useState(0);
  const [currentMultiplier, setCurrentMultiplier] = useState(1.0);
  const [potentialWin, setPotentialWin] = useState(BigInt(0));
  const [revealedCount, setRevealedCount] = useState(0);
  const [serverSeedHash, setServerSeedHash] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [clickingTileIndex, setClickingTileIndex] = useState<number | null>(null);
  const [clientSeed, setClientSeed] = useState('');
  const [lastResult, setLastResult] = useState<{
    won: boolean;
    multiplier: number;
    payout: bigint;
    serverSeed: string;
    minePositions: number[];
  } | null>(null);

  // Refs for race condition prevention and timeout cleanup
  const isProcessingRef = useRef(false);
  const mineRevealTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Cleanup timeout on unmount
  useEffect(() => () => {
    if (mineRevealTimeoutRef.current) clearTimeout(mineRevealTimeoutRef.current);
  }, []);

  // Check for active game on mount (recovery after refresh)
  useEffect(() => {
    if (!minesActor) return;
    (async () => {
      try {
        const activeGame = await (minesActor as any).get_active_game();
        if (activeGame && activeGame.length > 0) {
          const game = activeGame[0];
          setGameId(Number(game.id));
          setMineCount(game.mine_count);
          setBetAmount(Number(game.bet_amount) / DECIMALS_PER_CKUSDT);
          setCurrentMultiplier(game.current_multiplier);
          setPotentialWin(BigInt(game.potential_win));
          setRevealedCount(game.revealed_count);
          setServerSeedHash(game.server_seed_hash);

          // Restore client seed from localStorage
          const savedSeed = localStorage.getItem(`mines_client_seed_${Number(game.id)}`);
          if (savedSeed) setClientSeed(savedSeed);

          // Restore tile states
          const restoredTiles: TileStatus[] = game.tiles.map((t: any) => {
            if ('Revealed' in t.state) return 'revealed';
            if ('Mine' in t.state) return 'mine';
            return 'hidden';
          });
          setTiles(restoredTiles);
          setPhase('PLAYING');
        }
      } catch (e) {
        console.warn('Failed to check active game:', e);
      }
    })();
  }, [minesActor]);

  // Start a new game
  const handleStartGame = useCallback(async () => {
    if (!minesActor || betAmount <= 0) return;

    setError(null);
    setPhase('STARTING');
    setLastResult(null);

    try {
      const betInDecimals = BigInt(Math.round(betAmount * DECIMALS_PER_CKUSDT));
      const newClientSeed = crypto.randomUUID();

      const result = await (minesActor as any).start_game({
        bet_amount: betInDecimals,
        mine_count: mineCount,
        client_seed: newClientSeed,
      });

      if ('Ok' in result) {
        const game = result.Ok;
        const newGameId = Number(game.game_id);
        setGameId(newGameId);
        setClientSeed(newClientSeed);
        localStorage.setItem(`mines_client_seed_${newGameId}`, newClientSeed);
        setServerSeedHash(game.server_seed_hash);
        setTiles(Array(GRID_SIZE).fill('hidden'));
        setRevealedCount(0);
        setCurrentMultiplier(1.0);
        setPotentialWin(betInDecimals);
        setPhase('PLAYING');
        refresh();
      } else {
        setError(result.Err);
        setPhase('IDLE');
      }
    } catch (e: any) {
      setError(e.message || 'Failed to start game');
      setPhase('IDLE');
    }
  }, [minesActor, betAmount, mineCount, refresh]);

  // Click a tile
  const handleTileClick = useCallback(async (index: number) => {
    if (isProcessingRef.current) return; // prevent concurrent clicks
    if (!minesActor || gameId === null || phase !== 'PLAYING') return;

    isProcessingRef.current = true;
    setError(null);
    setClickingTileIndex(index);
    try {
      const result = await (minesActor as any).click_tile(BigInt(gameId), index);

      if ('Ok' in result) {
        const click = result.Ok;

        if (click.is_mine) {
          // Unwrap opt blob: mine_positions is [] | [Uint8Array]
          const rawPositions = click.mine_positions?.[0];
          const minePositionsList: number[] = rawPositions ? Array.from(rawPositions) : [];

          // Step 1: Show only the clicked mine, disable further clicks
          setTiles(prev => {
            const updated = [...prev];
            updated[index] = 'mine';
            return updated;
          });
          setCurrentMultiplier(click.new_multiplier);
          setPotentialWin(BigInt(click.potential_win));
          setRevealedCount(click.revealed_count);
          setPhase('ENDED');

          // Step 2: After 1s delay, reveal the full board + show result
          mineRevealTimeoutRef.current = setTimeout(() => {
            setTiles(prev => {
              const revealed = [...prev];
              for (const pos of minePositionsList) {
                revealed[pos] = 'mine';
              }
              for (let i = 0; i < revealed.length; i++) {
                if (revealed[i] === 'hidden') {
                  revealed[i] = 'revealed';
                }
              }
              return revealed;
            });
            setLastResult({
              won: false,
              multiplier: click.new_multiplier,
              payout: BigInt(0),
              serverSeed: click.server_seed?.[0] || '',
              minePositions: minePositionsList,
            });
            refresh();
          }, 1000);
        } else {
          // Safe tile — use functional update to avoid stale closure
          setTiles(prev => {
            const updated = [...prev];
            updated[index] = 'revealed';
            return updated;
          });
          setCurrentMultiplier(click.new_multiplier);
          setPotentialWin(BigInt(click.potential_win));
          setRevealedCount(click.revealed_count);
        }
      } else {
        setError(result.Err);
      }
    } catch (e: any) {
      setError(e.message || 'Failed to click tile');
    } finally {
      setClickingTileIndex(null);
      isProcessingRef.current = false;
    }
  }, [minesActor, gameId, phase, refresh]);

  // Cash out
  const handleCashOut = useCallback(async () => {
    if (!minesActor || gameId === null) return;

    setError(null);
    setPhase('CASHING_OUT');

    try {
      const result = await (minesActor as any).cash_out(BigInt(gameId));

      if ('Ok' in result) {
        const cashout = result.Ok;
        setPhase('ENDED');
        setLastResult({
          won: true,
          multiplier: cashout.final_multiplier,
          payout: BigInt(cashout.win_amount),
          serverSeed: cashout.server_seed,
          minePositions: cashout.mine_positions,
        });

        // Reveal all tiles: mines as bombs, remaining hidden as safe gems
        const minePositionsList: number[] = Array.from(cashout.mine_positions);
        setTiles(prev => {
          const updated = [...prev];
          for (const pos of minePositionsList) {
            if (updated[pos] === 'hidden') {
              updated[pos] = 'mine';
            }
          }
          for (let i = 0; i < updated.length; i++) {
            if (updated[i] === 'hidden') {
              updated[i] = 'revealed';
            }
          }
          return updated;
        });
        refresh();
      } else {
        setError(result.Err);
        setPhase('PLAYING');
      }
    } catch (e: any) {
      setError(e.message || 'Failed to cash out');
      setPhase('PLAYING');
    }
  }, [minesActor, gameId, refresh]);

  // Reset to play again
  const handlePlayAgain = () => {
    // Clear pending mine reveal timeout to prevent stale state corruption
    if (mineRevealTimeoutRef.current) {
      clearTimeout(mineRevealTimeoutRef.current);
      mineRevealTimeoutRef.current = null;
    }
    // Clean up localStorage for this game's client seed
    if (gameId) localStorage.removeItem(`mines_client_seed_${gameId}`);
    setPhase('IDLE');
    setGameId(null);
    setTiles(Array(GRID_SIZE).fill('hidden'));
    setRevealedCount(0);
    setCurrentMultiplier(1.0);
    setPotentialWin(BigInt(0));
    setError(null);
    setLastResult(null);
    setServerSeedHash('');
    setClientSeed('');
  };

  const isInteractive = phase === 'PLAYING';
  const canCashOut = isInteractive && revealedCount > 0;
  const maxBet = Math.min(
    Number(balance.game) / DECIMALS_PER_CKUSDT,
    100
  );

  // Bet amount in raw decimals (for display components)
  const betAmountRaw = BigInt(Math.round(betAmount * DECIMALS_PER_CKUSDT));

  // Calculate the next-tile multiplier (what you'd get if you reveal one more safely)
  const nextMultiplier = useMemo(() => {
    const safeTiles = GRID_SIZE - mineCount;
    const nextRevealed = revealedCount + 1;
    if (nextRevealed > safeTiles) return currentMultiplier;
    let prob = 1.0;
    for (let i = 0; i < nextRevealed; i++) {
      prob *= (safeTiles - i) / (GRID_SIZE - i);
    }
    return Math.round((1 / prob) * 0.99 * 10000) / 10000;
  }, [mineCount, revealedCount, currentMultiplier]);

  return (
    <GameLayout hideFooter noScroll>
      <div className="flex flex-col lg:flex-row gap-6 h-full pb-40 md:pb-24">
        {/* Left: Grid — pinned to top so right-panel expansion doesn't shift it */}
        <div className="flex-1 flex items-start justify-center pt-4 lg:pt-8">
          <div className="w-full max-w-[560px]">
            <MinesGrid
              tiles={tiles}
              disabled={!isInteractive}
              loadingTileIndex={clickingTileIndex}
              onTileClick={handleTileClick}
            />
          </div>
        </div>

        {/* Right: Controls — scrollable independently so grid stays pinned */}
        <div className="lg:w-72 space-y-4 lg:overflow-y-auto lg:max-h-full lg:pr-1">
          {/* Server Seed Hash (fairness) — shown during and after game */}
          {serverSeedHash && phase !== 'IDLE' && (
            <CopyableField
              label="Server Seed Hash"
              value={serverSeedHash}
              tooltip="Committed before game started. After game ends, verify SHA-256(server seed) matches this hash."
            />
          )}

          <MinesControls
            mineCount={mineCount}
            onMineCountChange={setMineCount}
            currentMultiplier={currentMultiplier}
            nextMultiplier={nextMultiplier}
            potentialWin={potentialWin}
            betAmount={betAmount}
            betAmountRaw={betAmountRaw}
            revealedCount={revealedCount}
            isPlaying={phase === 'PLAYING' || phase === 'CASHING_OUT'}
            canCashOut={canCashOut}
            onCashOut={handleCashOut}
            isCashingOut={phase === 'CASHING_OUT'}
          />

          {/* Error Display */}
          {error && (
            <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-3 text-sm text-red-400">
              {error}
            </div>
          )}

          {/* Result Display */}
          {lastResult && phase === 'ENDED' && (
            <div className={`
              rounded-xl p-5 text-center border
              ${lastResult.won
                ? 'bg-emerald-500/10 border-emerald-500/30'
                : 'bg-red-500/10 border-red-500/30'
              }
            `}>
              {/* Icon */}
              <div className="flex justify-center mb-3">
                {lastResult.won ? (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-12 h-12 text-amber-400">
                    <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5C7 4 9 7 12 7s5-3 7.5-3a2.5 2.5 0 0 1 0 5H18" />
                    <path d="M18 9v6a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V9" />
                    <path d="M12 7v10" />
                  </svg>
                ) : (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-12 h-12 text-red-400">
                    <circle cx="11" cy="13" r="9" />
                    <path d="M14.35 4.65L16.3 2.7a1 1 0 0 1 1.4 0l1.6 1.6a1 1 0 0 1 0 1.4l-1.95 1.95" />
                    <path d="M22 2l-1.5 1.5" />
                  </svg>
                )}
              </div>

              <div className={`text-2xl font-bold mb-2 ${lastResult.won ? 'text-emerald-400' : 'text-red-400'}`}>
                {lastResult.won ? 'You Won!' : 'Game Over'}
              </div>

              {/* Stats */}
              <div className="space-y-1 mb-3 text-sm">
                <div className="flex justify-between text-gray-400">
                  <span>Bet:</span>
                  <span className="font-mono text-white">{betAmount.toFixed(2)} USDT</span>
                </div>
                {lastResult.won && (
                  <>
                    <div className="flex justify-between text-gray-400">
                      <span>Multiplier:</span>
                      <span className="font-mono text-white">{lastResult.multiplier.toFixed(2)}×</span>
                    </div>
                    <div className="flex justify-between text-emerald-400 font-bold">
                      <span>Won:</span>
                      <span className="font-mono">{formatUSDT(lastResult.payout)}</span>
                    </div>
                    <div className="flex justify-between text-emerald-400/70">
                      <span>Profit:</span>
                      <span className="font-mono">+{formatUSDT(lastResult.payout - betAmountRaw)}</span>
                    </div>
                  </>
                )}
                <div className="flex justify-between text-gray-400">
                  <span>Tiles Revealed:</span>
                  <span className="font-mono text-white">{revealedCount}</span>
                </div>
              </div>

              <button
                onClick={handlePlayAgain}
                className={`
                  w-full py-3 rounded-xl font-bold text-lg transition-all active:scale-[0.98]
                  ${lastResult.won
                    ? 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-lg shadow-emerald-600/20'
                    : 'bg-red-600 hover:bg-red-500 text-white shadow-lg shadow-red-600/20'
                  }
                `}
              >
                Play Again
              </button>
            </div>
          )}

          {/* Provably Fair — separate card so expanding doesn't bloat the result card */}
          {lastResult && phase === 'ENDED' && (
            <ProvablyFairSection
              serverSeed={lastResult.serverSeed}
              serverSeedHash={serverSeedHash}
              clientSeed={clientSeed}
              minePositions={lastResult.minePositions}
            />
          )}

          {/* Start Game Button (only in IDLE) */}
          {phase === 'IDLE' && (
            <button
              onClick={handleStartGame}
              disabled={!minesActor || betAmount <= 0}
              className={`
                w-full py-3.5 rounded-xl font-bold text-lg transition-all
                ${minesActor && betAmount > 0
                  ? 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-lg shadow-emerald-600/20 active:scale-[0.98]'
                  : 'bg-gray-700 text-gray-500 cursor-not-allowed'
                }
              `}
            >
              {betAmount > 0 ? `Start Game (${betAmount.toFixed(2)} USDT)` : 'Start Game'}
            </button>
          )}

          {phase === 'STARTING' && (
            <div className="w-full py-3.5 rounded-xl font-bold text-lg text-center bg-gray-700/80 text-gray-300 animate-pulse">
              Starting...
            </div>
          )}
        </div>
      </div>

      {/* Betting Rail */}
      {phase === 'IDLE' && (
        <BettingRail
          betAmount={betAmount}
          onBetChange={setBetAmount}
          maxBet={maxBet}
          gameBalance={balance.game}
          walletBalance={balance.wallet}
          houseBalance={balance.house}
          ledgerActor={ledgerActor}
          gameActor={minesActor}
          onBalanceRefresh={refresh}
          disabled={phase !== 'IDLE'}
          multiplier={1}
          canisterId={minesConfig?.canisterId || ''}
          isBalanceLoading={balanceLoading}
          isBalanceInitialized={isInitialized}
        />
      )}
    </GameLayout>
  );
};
