-- FraudBench 90 天可撤回只读风控策略简报表及查询索引
CREATE TABLE IF NOT EXISTS fraudbench_shares (
  id TEXT PRIMARY KEY,
  owner_hash TEXT NOT NULL,
  token_hash TEXT NOT NULL UNIQUE,
  title TEXT NOT NULL,
  team_label TEXT NOT NULL,
  payload_json TEXT NOT NULL,
  created_at INTEGER NOT NULL,
  expires_at INTEGER NOT NULL,
  revoked_at INTEGER
);

CREATE INDEX IF NOT EXISTS idx_fraudbench_shares_owner_created ON fraudbench_shares (owner_hash, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_fraudbench_shares_id_owner ON fraudbench_shares (id, owner_hash);
