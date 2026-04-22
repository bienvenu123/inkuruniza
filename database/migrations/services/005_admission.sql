BEGIN;

DO $$
BEGIN
  CREATE TYPE ward_type AS ENUM ('general', 'private', 'icu', 'recovery');
EXCEPTION
  WHEN duplicate_object THEN NULL;
END$$;

DO $$
BEGIN
  CREATE TYPE admission_status AS ENUM ('pending', 'approved', 'admitted', 'discharged', 'cancelled');
EXCEPTION
  WHEN duplicate_object THEN NULL;
END$$;

CREATE TABLE IF NOT EXISTS wards (
  ward_id BIGSERIAL PRIMARY KEY,
  ward_name VARCHAR(50) NOT NULL,
  ward_type ward_type NOT NULL,
  total_beds INTEGER NOT NULL CHECK (total_beds >= 0),
  available_beds INTEGER NOT NULL CHECK (available_beds >= 0),
  floor_number INTEGER,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  CONSTRAINT chk_beds_capacity CHECK (available_beds <= total_beds)
);

CREATE TABLE IF NOT EXISTS admissions (
  admission_id BIGSERIAL PRIMARY KEY,
  appointment_id BIGINT NOT NULL UNIQUE,
  patient_id BIGINT NOT NULL,
  doctor_id BIGINT NOT NULL,
  ward_id BIGINT REFERENCES wards(ward_id) ON DELETE SET NULL,
  bed_number VARCHAR(10),
  admission_date DATE NOT NULL,
  expected_discharge_date DATE,
  actual_discharge_date DATE,
  admission_reason TEXT,
  status admission_status NOT NULL DEFAULT 'pending',
  total_cost NUMERIC(10, 2) CHECK (total_cost >= 0),
  approved_by BIGINT,
  approved_at TIMESTAMPTZ,
  CONSTRAINT chk_discharge_dates CHECK (
    (expected_discharge_date IS NULL OR expected_discharge_date >= admission_date) AND
    (actual_discharge_date IS NULL OR actual_discharge_date >= admission_date)
  )
);

COMMIT;
