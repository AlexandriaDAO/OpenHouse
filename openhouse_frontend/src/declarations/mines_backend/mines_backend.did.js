export const idlFactory = ({ IDL }) => {
  const Result = IDL.Variant({ 'Ok' : IDL.Nat64, 'Err' : IDL.Text });
  const UserBalance = IDL.Record({
    'balance' : IDL.Nat64,
    'user' : IDL.Principal,
  });
  const Result_1 = IDL.Variant({
    'Ok' : IDL.Vec(UserBalance),
    'Err' : IDL.Text,
  });
  const LPPositionInfo = IDL.Record({
    'shares' : IDL.Nat,
    'user' : IDL.Principal,
  });
  const Result_2 = IDL.Variant({
    'Ok' : IDL.Vec(LPPositionInfo),
    'Err' : IDL.Text,
  });
  const PendingWithdrawalInfo = IDL.Record({
    'user' : IDL.Principal,
    'created_at' : IDL.Nat64,
    'amount' : IDL.Nat64,
    'withdrawal_type' : IDL.Text,
  });
  const Result_3 = IDL.Variant({
    'Ok' : IDL.Vec(PendingWithdrawalInfo),
    'Err' : IDL.Text,
  });
  const AuditEvent = IDL.Variant({
    'BalanceCredited' : IDL.Record({
      'user' : IDL.Principal,
      'new_balance' : IDL.Nat64,
      'amount' : IDL.Nat64,
    }),
    'WithdrawalInitiated' : IDL.Record({
      'user' : IDL.Principal,
      'amount' : IDL.Nat64,
    }),
    'SlippageProtectionTriggered' : IDL.Record({
      'deposit_amount' : IDL.Nat64,
      'user' : IDL.Principal,
      'actual_shares' : IDL.Nat,
      'expected_min_shares' : IDL.Nat,
    }),
    'BalanceRestored' : IDL.Record({
      'user' : IDL.Principal,
      'amount' : IDL.Nat64,
    }),
    'WithdrawalCompleted' : IDL.Record({
      'user' : IDL.Principal,
      'amount' : IDL.Nat64,
    }),
    'ParentFeeCredited' : IDL.Record({ 'amount' : IDL.Nat64 }),
    'SystemError' : IDL.Record({ 'error' : IDL.Text }),
    'WithdrawalAbandoned' : IDL.Record({
      'user' : IDL.Principal,
      'amount' : IDL.Nat64,
    }),
    'WithdrawalExpired' : IDL.Record({
      'user' : IDL.Principal,
      'amount' : IDL.Nat64,
    }),
    'ParentFeeFallback' : IDL.Record({
      'amount' : IDL.Nat64,
      'reason' : IDL.Text,
    }),
    'WithdrawalFailed' : IDL.Record({
      'user' : IDL.Principal,
      'amount' : IDL.Nat64,
    }),
    'LPRestored' : IDL.Record({ 'user' : IDL.Principal, 'amount' : IDL.Nat64 }),
    'SystemInfo' : IDL.Record({ 'message' : IDL.Text }),
    'SystemRefundCredited' : IDL.Record({
      'user' : IDL.Principal,
      'new_balance' : IDL.Nat64,
      'amount' : IDL.Nat64,
    }),
  });
  const AuditEntry = IDL.Record({
    'event' : AuditEvent,
    'timestamp' : IDL.Nat64,
  });
  const Result_4 = IDL.Variant({
    'Ok' : IDL.Vec(AuditEntry),
    'Err' : IDL.Text,
  });
  const AbandonedEntry = IDL.Record({
    'user' : IDL.Principal,
    'timestamp' : IDL.Nat64,
    'amount' : IDL.Nat64,
  });
  const OrphanedFundsReport = IDL.Record({
    'abandoned_count' : IDL.Nat64,
    'total_abandoned_amount' : IDL.Nat64,
    'recent_abandonments' : IDL.Vec(AbandonedEntry),
  });
  const Result_5 = IDL.Variant({
    'Ok' : OrphanedFundsReport,
    'Err' : IDL.Text,
  });
  const HealthCheck = IDL.Record({
    'stable_memory_pages' : IDL.Nat64,
    'total_deposits' : IDL.Nat64,
    'is_healthy' : IDL.Bool,
    'calculated_total' : IDL.Nat64,
    'heap_memory_bytes' : IDL.Nat64,
    'is_solvent' : IDL.Bool,
    'total_abandoned_amount' : IDL.Nat64,
    'health_status' : IDL.Text,
    'unique_lps' : IDL.Nat64,
    'unique_users' : IDL.Nat64,
    'pool_reserve' : IDL.Nat64,
    'timestamp' : IDL.Nat64,
    'excess' : IDL.Int64,
    'excess_usdt' : IDL.Float64,
    'pending_withdrawals_count' : IDL.Nat64,
    'canister_balance' : IDL.Nat64,
    'pending_withdrawals_total_amount' : IDL.Nat64,
  });
  const Result_6 = IDL.Variant({ 'Ok' : HealthCheck, 'Err' : IDL.Text });
  const Result_7 = IDL.Variant({ 'Ok' : IDL.Nat, 'Err' : IDL.Text });
  const CashoutResult = IDL.Record({
    'bet_amount' : IDL.Nat64,
    'server_seed' : IDL.Text,
    'final_multiplier' : IDL.Float64,
    'revealed_count' : IDL.Nat8,
    'game_id' : IDL.Nat64,
    'win_amount' : IDL.Nat64,
    'mine_positions' : IDL.Vec(IDL.Nat8),
  });
  const Result_8 = IDL.Variant({ 'Ok' : CashoutResult, 'Err' : IDL.Text });
  const GameStatus = IDL.Variant({
    'Won' : IDL.Null,
    'Lost' : IDL.Null,
    'Active' : IDL.Null,
  });
  const ClickResult = IDL.Record({
    'is_mine' : IDL.Bool,
    'server_seed' : IDL.Opt(IDL.Text),
    'potential_win' : IDL.Nat64,
    'revealed_count' : IDL.Nat8,
    'game_id' : IDL.Nat64,
    'game_status' : GameStatus,
    'new_multiplier' : IDL.Float64,
    'mine_positions' : IDL.Opt(IDL.Vec(IDL.Nat8)),
    'tile_index' : IDL.Nat8,
  });
  const Result_9 = IDL.Variant({ 'Ok' : ClickResult, 'Err' : IDL.Text });
  const TileState = IDL.Variant({
    'Mine' : IDL.Null,
    'Revealed' : IDL.Null,
    'Hidden' : IDL.Null,
  });
  const TileView = IDL.Record({ 'state' : TileState });
  const GameView = IDL.Record({
    'id' : IDL.Nat64,
    'bet_amount' : IDL.Nat64,
    'status' : GameStatus,
    'server_seed' : IDL.Opt(IDL.Text),
    'tiles' : IDL.Vec(TileView),
    'potential_win' : IDL.Nat64,
    'player' : IDL.Principal,
    'revealed_count' : IDL.Nat8,
    'current_multiplier' : IDL.Float64,
    'created_at' : IDL.Nat64,
    'server_seed_hash' : IDL.Text,
    'mine_count' : IDL.Nat8,
    'mine_positions' : IDL.Opt(IDL.Vec(IDL.Nat8)),
    'ended_at' : IDL.Opt(IDL.Nat64),
  });
  const DailySnapshot = IDL.Record({
    'day_timestamp' : IDL.Nat64,
    'daily_volume' : IDL.Nat64,
    'share_price' : IDL.Nat64,
    'pool_reserve_end' : IDL.Nat64,
    'daily_pool_profit' : IDL.Int64,
  });
  const GameSummary = IDL.Record({
    'id' : IDL.Nat64,
    'multiplier' : IDL.Float64,
    'bet_amount' : IDL.Nat64,
    'status' : GameStatus,
    'revealed_count' : IDL.Nat8,
    'created_at' : IDL.Nat64,
    'mine_count' : IDL.Nat8,
    'ended_at' : IDL.Opt(IDL.Nat64),
    'payout' : IDL.Nat64,
  });
  const LPPosition = IDL.Record({
    'shares' : IDL.Nat,
    'pool_ownership_percent' : IDL.Float64,
    'redeemable_usdt' : IDL.Nat,
  });
  const MultiplierEntry = IDL.Record({
    'multiplier' : IDL.Float64,
    'clicks' : IDL.Nat8,
  });
  const WithdrawalType = IDL.Variant({
    'LP' : IDL.Record({
      'fee' : IDL.Nat64,
      'shares' : IDL.Nat,
      'reserve' : IDL.Nat,
      'amount' : IDL.Nat64,
    }),
    'User' : IDL.Record({ 'amount' : IDL.Nat64 }),
  });
  const PendingWithdrawal = IDL.Record({
    'created_at' : IDL.Nat64,
    'withdrawal_type' : WithdrawalType,
  });
  const ApyInfo = IDL.Record({
    'days_calculated' : IDL.Nat32,
    'total_volume' : IDL.Nat64,
    'expected_apy_percent' : IDL.Float64,
    'actual_apy_percent' : IDL.Float64,
    'total_profit' : IDL.Int64,
  });
  const PoolStats = IDL.Record({
    'total_shares' : IDL.Nat,
    'share_price' : IDL.Nat,
    'pool_reserve' : IDL.Nat,
    'total_liquidity_providers' : IDL.Nat64,
    'is_initialized' : IDL.Bool,
    'minimum_liquidity_burned' : IDL.Nat,
  });
  const GameConfig = IDL.Record({
    'bet_amount' : IDL.Nat64,
    'client_seed' : IDL.Text,
    'mine_count' : IDL.Nat8,
  });
  const StartGameResponse = IDL.Record({
    'bet_amount' : IDL.Nat64,
    'server_seed_hash' : IDL.Text,
    'game_id' : IDL.Nat64,
    'mine_count' : IDL.Nat8,
  });
  const Result_10 = IDL.Variant({ 'Ok' : StartGameResponse, 'Err' : IDL.Text });
  const Result_11 = IDL.Variant({ 'Ok' : IDL.Bool, 'Err' : IDL.Text });
  return IDL.Service({
    'abandon_withdrawal' : IDL.Func([], [Result], []),
    'admin_get_all_balances' : IDL.Func(
        [IDL.Nat64, IDL.Nat64],
        [Result_1],
        ['query'],
      ),
    'admin_get_all_balances_complete' : IDL.Func([], [Result_1], ['query']),
    'admin_get_all_lp_positions' : IDL.Func(
        [IDL.Nat64, IDL.Nat64],
        [Result_2],
        ['query'],
      ),
    'admin_get_all_lp_positions_complete' : IDL.Func([], [Result_2], ['query']),
    'admin_get_all_pending_withdrawals' : IDL.Func([], [Result_3], ['query']),
    'admin_get_audit_log' : IDL.Func(
        [IDL.Nat64, IDL.Nat64],
        [Result_4],
        ['query'],
      ),
    'admin_get_audit_log_count' : IDL.Func([], [Result], ['query']),
    'admin_get_orphaned_funds_report' : IDL.Func(
        [IDL.Opt(IDL.Nat64)],
        [Result_5],
        ['query'],
      ),
    'admin_get_orphaned_funds_report_full' : IDL.Func(
        [],
        [Result_5],
        ['query'],
      ),
    'admin_health_check' : IDL.Func([], [Result_6], []),
    'calculate_multiplier_preview' : IDL.Func(
        [IDL.Nat8, IDL.Nat8],
        [IDL.Float64],
        ['query'],
      ),
    'calculate_shares_preview' : IDL.Func([IDL.Nat64], [Result_7], ['query']),
    'can_accept_bets' : IDL.Func([], [IDL.Bool], ['query']),
    'cash_out' : IDL.Func([IDL.Nat64], [Result_8], []),
    'click_tile' : IDL.Func([IDL.Nat64, IDL.Nat8], [Result_9], []),
    'deposit' : IDL.Func([IDL.Nat64], [Result], []),
    'deposit_liquidity' : IDL.Func(
        [IDL.Nat64, IDL.Opt(IDL.Nat)],
        [Result_7],
        [],
      ),
    'get_active_game' : IDL.Func([], [IDL.Opt(GameView)], ['query']),
    'get_balance' : IDL.Func([IDL.Principal], [IDL.Nat64], ['query']),
    'get_daily_stats' : IDL.Func(
        [IDL.Nat32],
        [IDL.Vec(DailySnapshot)],
        ['query'],
      ),
    'get_game' : IDL.Func([IDL.Nat64], [IDL.Opt(GameView)], ['query']),
    'get_game_history' : IDL.Func(
        [IDL.Nat32, IDL.Nat32],
        [IDL.Vec(GameSummary)],
        ['query'],
      ),
    'get_house_balance' : IDL.Func([], [IDL.Nat64], ['query']),
    'get_house_mode' : IDL.Func([], [IDL.Text], ['query']),
    'get_lp_position' : IDL.Func([IDL.Principal], [LPPosition], ['query']),
    'get_max_allowed_payout' : IDL.Func([], [IDL.Nat64], ['query']),
    'get_max_bet' : IDL.Func([IDL.Nat8], [Result], ['query']),
    'get_multiplier_table' : IDL.Func(
        [IDL.Nat8],
        [IDL.Vec(MultiplierEntry)],
        ['query'],
      ),
    'get_my_balance' : IDL.Func([], [IDL.Nat64], ['query']),
    'get_my_lp_position' : IDL.Func([], [LPPosition], ['query']),
    'get_my_withdrawal_status' : IDL.Func(
        [],
        [IDL.Opt(PendingWithdrawal)],
        ['query'],
      ),
    'get_pool_apy' : IDL.Func([IDL.Opt(IDL.Nat32)], [ApyInfo], ['query']),
    'get_pool_stats' : IDL.Func([], [PoolStats], ['query']),
    'get_stats_count' : IDL.Func([], [IDL.Nat64], ['query']),
    'get_stats_range' : IDL.Func(
        [IDL.Nat64, IDL.Nat64],
        [IDL.Vec(DailySnapshot)],
        ['query'],
      ),
    'greet' : IDL.Func([IDL.Text], [IDL.Text], ['query']),
    'retry_withdrawal' : IDL.Func([], [Result], []),
    'start_game' : IDL.Func([GameConfig], [Result_10], []),
    'verify_mine_positions' : IDL.Func(
        [IDL.Text, IDL.Text, IDL.Nat8, IDL.Vec(IDL.Nat8)],
        [Result_11],
        ['query'],
      ),
    'withdraw_all' : IDL.Func([], [Result], []),
    'withdraw_all_liquidity' : IDL.Func([], [Result], []),
  });
};
export const init = ({ IDL }) => { return []; };
