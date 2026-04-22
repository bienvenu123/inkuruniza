BEGIN;

DO $$
BEGIN
  CREATE TYPE payment_type AS ENUM ('consultation', 'admission', 'physiotherapy', 'service', 'other');
EXCEPTION
  WHEN duplicate_object THEN NULL;
END$$;

DO $$
BEGIN
  CREATE TYPE payment_method AS ENUM ('cash', 'mobile_money', 'card', 'insurance', 'other');
EXCEPTION
  WHEN duplicate_object THEN NULL;
END$$;

DO $$
BEGIN
  CREATE TYPE payment_status AS ENUM ('pending', 'completed', 'failed', 'refunded');
EXCEPTION
  WHEN duplicate_object THEN NULL;
END$$;

DO $$
BEGIN
  CREATE TYPE insurance_claim_status AS ENUM ('not_applicable', 'submitted', 'approved', 'rejected', 'paid');
EXCEPTION
  WHEN duplicate_object THEN NULL;
END$$;

CREATE TABLE IF NOT EXISTS insurance_providers (
  insurance_id BIGSERIAL PRIMARY KEY,
  insurance_name VARCHAR(100) NOT NULL,
  insurance_code VARCHAR(20) NOT NULL UNIQUE,
  coverage_percentage NUMERIC(5, 2) CHECK (coverage_percentage >= 0 AND coverage_percentage <= 100),
  description TEXT,
  contact_person VARCHAR(100),
  contact_phone VARCHAR(20),
  contact_email VARCHAR(100),
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS payments (
  payment_id BIGSERIAL PRIMARY KEY,
  patient_id BIGINT NOT NULL,
  appointment_id BIGINT,
  admission_id BIGINT,
  patient_insurance_id BIGINT,
  payment_type payment_type NOT NULL,
  total_amount NUMERIC(10, 2) NOT NULL CHECK (total_amount >= 0),
  insurance_coverage_amount NUMERIC(10, 2) NOT NULL DEFAULT 0 CHECK (insurance_coverage_amount >= 0),
  patient_pay_amount NUMERIC(10, 2) NOT NULL DEFAULT 0 CHECK (patient_pay_amount >= 0),
  insurance_percentage NUMERIC(5, 2) CHECK (insurance_percentage >= 0 AND insurance_percentage <= 100),
  payment_method payment_method NOT NULL,
  transaction_reference VARCHAR(100) UNIQUE,
  payment_status payment_status NOT NULL DEFAULT 'pending',
  insurance_claim_number VARCHAR(50),
  insurance_claim_status insurance_claim_status NOT NULL DEFAULT 'not_applicable',
  insurance_claim_date DATE,
  payment_date TIMESTAMPTZ,
  processed_by BIGINT,
  notes TEXT,
  CONSTRAINT chk_payment_split CHECK (total_amount = insurance_coverage_amount + patient_pay_amount)
);

COMMIT;
