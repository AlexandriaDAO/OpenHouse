import type { Principal } from '@dfinity/principal';
import type { ActorMethod } from '@dfinity/agent';
import type { IDL } from '@dfinity/candid';

export interface AbandonedEntry {
  'user' : Principal,
  'timestamp' : bigint,
  'amount' : bigint,
}
export interface ApyInfo {
  'days_calculated' : number,
  'total_volume' : bigint,
  'expected_apy_percent' : number,
  'actual_apy_percent' : number,
  'total_profit' : bigint,
}
export interface AuditEntry { 'event' : AuditEvent, 'timestamp' : bigint }
export type AuditEvent = {
    'BalanceCredited' : {
      'user' : Principal,
      'new_balance' : bigint,
      'amount' : bigint,
    }
  } |
  { 'WithdrawalInitiated' : { 'user' : Principal, 'amount' : bigint } } |
  {
    'SlippageProtectionTriggered' : {
      'deposit_amount' : bigint,
      'user' : Principal,
      'actual_shares' : bigint,
      'expected_min_shares' : bigint,
    }
  } |
  { 'BalanceRestored' : { 'user' : Principal, 'amount' : bigint } } |
  { 'WithdrawalCompleted' : { 'user' : Principal, 'amount' : bigint } } |
  { 'ParentFeeCredited' : { 'amount' : bigint } } |
  { 'SystemError' : { 'error' : string } } |
  { 'WithdrawalAbandoned' : { 'user' : Principal, 'amount' : bigint } } |
  { 'WithdrawalExpired' : { 'user' : Principal, 'amount' : bigint } } |
  { 'ParentFeeFallback' : { 'amount' : bigint, 'reason' : string } } |
  { 'WithdrawalFailed' : { 'user' : Principal, 'amount' : bigint } } |
  { 'LPRestored' : { 'user' : Principal, 'amount' : bigint } } |
  { 'SystemInfo' : { 'message' : string } } |
  {
    'SystemRefundCredited' : {
      'user' : Principal,
      'new_balance' : bigint,
      'amount' : bigint,
    }
  };
export interface CashoutResult {
  'bet_amount' : bigint,
  'server_seed' : string,
  'final_multiplier' : number,
  'revealed_count' : number,
  'game_id' : bigint,
  'win_amount' : bigint,
  'mine_positions' : Uint8Array | number[],
}
export interface ClickResult {
  'is_mine' : boolean,
  'server_seed' : [] | [string],
  'potential_win' : bigint,
  'revealed_count' : number,
  'game_id' : bigint,
  'game_status' : GameStatus,
  'new_multiplier' : number,
  'mine_positions' : [] | [Uint8Array | number[]],
  'tile_index' : number,
}
export interface DailySnapshot {
  'day_timestamp' : bigint,
  'daily_volume' : bigint,
  'share_price' : bigint,
  'pool_reserve_end' : bigint,
  'daily_pool_profit' : bigint,
}
export interface GameConfig {
  'bet_amount' : bigint,
  'client_seed' : string,
  'mine_count' : number,
}
export type GameStatus = { 'Won' : null } |
  { 'Lost' : null } |
  { 'Active' : null };
export interface GameSummary {
  'id' : bigint,
  'multiplier' : number,
  'bet_amount' : bigint,
  'status' : GameStatus,
  'revealed_count' : number,
  'created_at' : bigint,
  'mine_count' : number,
  'ended_at' : [] | [bigint],
  'payout' : bigint,
}
export interface GameView {
  'id' : bigint,
  'bet_amount' : bigint,
  'status' : GameStatus,
  'server_seed' : [] | [string],
  'tiles' : Array<TileView>,
  'potential_win' : bigint,
  'player' : Principal,
  'revealed_count' : number,
  'current_multiplier' : number,
  'created_at' : bigint,
  'server_seed_hash' : string,
  'mine_count' : number,
  'mine_positions' : [] | [Uint8Array | number[]],
  'ended_at' : [] | [bigint],
}
export interface HealthCheck {
  'stable_memory_pages' : bigint,
  'total_deposits' : bigint,
  'is_healthy' : boolean,
  'calculated_total' : bigint,
  'heap_memory_bytes' : bigint,
  'is_solvent' : boolean,
  'total_abandoned_amount' : bigint,
  'health_status' : string,
  'unique_lps' : bigint,
  'unique_users' : bigint,
  'pool_reserve' : bigint,
  'timestamp' : bigint,
  'excess' : bigint,
  'excess_usdt' : number,
  'pending_withdrawals_count' : bigint,
  'canister_balance' : bigint,
  'pending_withdrawals_total_amount' : bigint,
}
export interface LPPosition {
  'shares' : bigint,
  'pool_ownership_percent' : number,
  'redeemable_usdt' : bigint,
}
export interface LPPositionInfo { 'shares' : bigint, 'user' : Principal }
export interface MultiplierEntry { 'multiplier' : number, 'clicks' : number }
export interface OrphanedFundsReport {
  'abandoned_count' : bigint,
  'total_abandoned_amount' : bigint,
  'recent_abandonments' : Array<AbandonedEntry>,
}
export interface PendingWithdrawal {
  'created_at' : bigint,
  'withdrawal_type' : WithdrawalType,
}
export interface PendingWithdrawalInfo {
  'user' : Principal,
  'created_at' : bigint,
  'amount' : bigint,
  'withdrawal_type' : string,
}
export interface PoolStats {
  'total_shares' : bigint,
  'share_price' : bigint,
  'pool_reserve' : bigint,
  'total_liquidity_providers' : bigint,
  'is_initialized' : boolean,
  'minimum_liquidity_burned' : bigint,
}
export type Result = { 'Ok' : bigint } |
  { 'Err' : string };
export type Result_1 = { 'Ok' : Array<UserBalance> } |
  { 'Err' : string };
export type Result_10 = { 'Ok' : StartGameResponse } |
  { 'Err' : string };
export type Result_11 = { 'Ok' : boolean } |
  { 'Err' : string };
export type Result_2 = { 'Ok' : Array<LPPositionInfo> } |
  { 'Err' : string };
export type Result_3 = { 'Ok' : Array<PendingWithdrawalInfo> } |
  { 'Err' : string };
export type Result_4 = { 'Ok' : Array<AuditEntry> } |
  { 'Err' : string };
export type Result_5 = { 'Ok' : OrphanedFundsReport } |
  { 'Err' : string };
export type Result_6 = { 'Ok' : HealthCheck } |
  { 'Err' : string };
export type Result_7 = { 'Ok' : bigint } |
  { 'Err' : string };
export type Result_8 = { 'Ok' : CashoutResult } |
  { 'Err' : string };
export type Result_9 = { 'Ok' : ClickResult } |
  { 'Err' : string };
export interface StartGameResponse {
  'bet_amount' : bigint,
  'server_seed_hash' : string,
  'game_id' : bigint,
  'mine_count' : number,
}
export type TileState = { 'Mine' : null } |
  { 'Revealed' : null } |
  { 'Hidden' : null };
export interface TileView { 'state' : TileState }
export interface UserBalance { 'balance' : bigint, 'user' : Principal }
export type WithdrawalType = {
    'LP' : {
      'fee' : bigint,
      'shares' : bigint,
      'reserve' : bigint,
      'amount' : bigint,
    }
  } |
  { 'User' : { 'amount' : bigint } };
export interface _SERVICE {
  'abandon_withdrawal' : ActorMethod<[], Result>,
  'admin_get_all_balances' : ActorMethod<[bigint, bigint], Result_1>,
  'admin_get_all_balances_complete' : ActorMethod<[], Result_1>,
  'admin_get_all_lp_positions' : ActorMethod<[bigint, bigint], Result_2>,
  'admin_get_all_lp_positions_complete' : ActorMethod<[], Result_2>,
  'admin_get_all_pending_withdrawals' : ActorMethod<[], Result_3>,
  'admin_get_audit_log' : ActorMethod<[bigint, bigint], Result_4>,
  'admin_get_audit_log_count' : ActorMethod<[], Result>,
  'admin_get_orphaned_funds_report' : ActorMethod<[[] | [bigint]], Result_5>,
  'admin_get_orphaned_funds_report_full' : ActorMethod<[], Result_5>,
  'admin_health_check' : ActorMethod<[], Result_6>,
  'calculate_multiplier_preview' : ActorMethod<[number, number], number>,
  'calculate_shares_preview' : ActorMethod<[bigint], Result_7>,
  'can_accept_bets' : ActorMethod<[], boolean>,
  'cash_out' : ActorMethod<[bigint], Result_8>,
  'click_tile' : ActorMethod<[bigint, number], Result_9>,
  'deposit' : ActorMethod<[bigint], Result>,
  'deposit_liquidity' : ActorMethod<[bigint, [] | [bigint]], Result_7>,
  'get_active_game' : ActorMethod<[], [] | [GameView]>,
  'get_balance' : ActorMethod<[Principal], bigint>,
  'get_daily_stats' : ActorMethod<[number], Array<DailySnapshot>>,
  'get_game' : ActorMethod<[bigint], [] | [GameView]>,
  'get_game_history' : ActorMethod<[number, number], Array<GameSummary>>,
  'get_house_balance' : ActorMethod<[], bigint>,
  'get_house_mode' : ActorMethod<[], string>,
  'get_lp_position' : ActorMethod<[Principal], LPPosition>,
  'get_max_allowed_payout' : ActorMethod<[], bigint>,
  'get_max_bet' : ActorMethod<[number], Result>,
  'get_multiplier_table' : ActorMethod<[number], Array<MultiplierEntry>>,
  'get_my_balance' : ActorMethod<[], bigint>,
  'get_my_lp_position' : ActorMethod<[], LPPosition>,
  'get_my_withdrawal_status' : ActorMethod<[], [] | [PendingWithdrawal]>,
  'get_pool_apy' : ActorMethod<[[] | [number]], ApyInfo>,
  'get_pool_stats' : ActorMethod<[], PoolStats>,
  'get_stats_count' : ActorMethod<[], bigint>,
  'get_stats_range' : ActorMethod<[bigint, bigint], Array<DailySnapshot>>,
  'greet' : ActorMethod<[string], string>,
  'retry_withdrawal' : ActorMethod<[], Result>,
  'start_game' : ActorMethod<[GameConfig], Result_10>,
  'verify_mine_positions' : ActorMethod<
    [string, string, number, Uint8Array | number[]],
    Result_11
  >,
  'withdraw_all' : ActorMethod<[], Result>,
  'withdraw_all_liquidity' : ActorMethod<[], Result>,
}
export declare const idlFactory: IDL.InterfaceFactory;
export declare const init: (args: { IDL: typeof IDL }) => IDL.Type[];
