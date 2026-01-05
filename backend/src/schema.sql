PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS sessions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  created_at TEXT NOT NULL,
  bankroll_start REAL NOT NULL,
  big_blind REAL NOT NULL,
  risk_cap_hand_pct REAL NOT NULL,
  stop_loss_bi REAL NOT NULL,
  stop_win_bi REAL NOT NULL
);

CREATE TABLE IF NOT EXISTS hands (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  session_id INTEGER NOT NULL,
  created_at TEXT NOT NULL,

  hand_no INTEGER NOT NULL,
  position TEXT NOT NULL,
  hero_cards TEXT NOT NULL,
  board_cards TEXT NOT NULL,

  pot REAL NOT NULL,
  to_call REAL NOT NULL,
  raise_total REAL NOT NULL,          -- total que arriesgas tú si subes (no el incremento)
  fold_equity REAL NOT NULL,          -- 0..1
  equity REAL NOT NULL,               -- 0..1

  action TEXT NOT NULL,               -- FOLD/CALL/RAISE
  bet_suggested REAL NOT NULL,

  ev_fold REAL NOT NULL,
  ev_call REAL NOT NULL,
  ev_raise REAL NOT NULL,

  result_net REAL DEFAULT 0,          -- lo rellenas al cerrar la mano
  bankroll_after REAL DEFAULT 0,

  FOREIGN KEY(session_id) REFERENCES sessions(id) ON DELETE CASCADE
);
