-- Local migration candidate. Apply once through a versioned deployment migration.
-- This file has not been applied to hosted D1.
ALTER TABLE tasks ADD COLUMN metadata_json TEXT;
CREATE TABLE task_attempts (
  attempt_id TEXT PRIMARY KEY,
  task_id TEXT NOT NULL,
  run_id TEXT NOT NULL,
  project_id TEXT NOT NULL,
  status TEXT NOT NULL CHECK(status IN ('succeeded','failed')),
  metadata_json TEXT NOT NULL,
  provider TEXT,
  model TEXT,
  runtime TEXT NOT NULL,
  routing_json TEXT NOT NULL,
  model_attempts_json TEXT NOT NULL,
  checks_json TEXT NOT NULL,
  review_json TEXT NOT NULL,
  result_ref TEXT,
  error TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX task_attempts_task ON task_attempts(task_id, created_at);
CREATE INDEX task_attempts_project ON task_attempts(project_id, created_at);
