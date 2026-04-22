BEGIN;

DO $$
BEGIN
  CREATE TYPE service_type AS ENUM ('consultation', 'surgery', 'physiotherapy', 'diagnostic', 'other');
EXCEPTION
  WHEN duplicate_object THEN NULL;
END$$;

CREATE TABLE IF NOT EXISTS services (
  service_id BIGSERIAL PRIMARY KEY,
  service_name VARCHAR(100) NOT NULL,
  service_type service_type NOT NULL,
  description TEXT,
  base_fee NUMERIC(10, 2) CHECK (base_fee >= 0),
  duration_minutes INTEGER CHECK (duration_minutes > 0),
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS doctor_services (
  doctor_service_id BIGSERIAL PRIMARY KEY,
  doctor_id BIGINT NOT NULL,
  service_id BIGINT NOT NULL REFERENCES services(service_id) ON DELETE CASCADE,
  assigned_date DATE NOT NULL DEFAULT CURRENT_DATE,
  UNIQUE (doctor_id, service_id)
);

COMMIT;
