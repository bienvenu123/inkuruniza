BEGIN;

CREATE TABLE IF NOT EXISTS activity_logs (
  log_id BIGSERIAL PRIMARY KEY,
  user_id BIGINT,
  patient_id BIGINT,
  action_type VARCHAR(50) NOT NULL,
  table_name VARCHAR(50),
  record_id BIGINT,
  description TEXT,
  ip_address VARCHAR(45),
  user_agent TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS system_settings (
  setting_id BIGSERIAL PRIMARY KEY,
  setting_key VARCHAR(100) NOT NULL UNIQUE,
  setting_value TEXT,
  setting_type VARCHAR(50),
  description TEXT,
  updated_by BIGINT,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

COMMIT;
