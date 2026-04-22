BEGIN;

DO $$
BEGIN
  CREATE TYPE gender_type AS ENUM ('Male', 'Female', 'Other');
EXCEPTION
  WHEN duplicate_object THEN NULL;
END$$;

DO $$
BEGIN
  CREATE TYPE relationship_to_patient_type AS ENUM ('self', 'spouse', 'parent', 'child', 'other');
EXCEPTION
  WHEN duplicate_object THEN NULL;
END$$;

CREATE TABLE IF NOT EXISTS patients (
  patient_id BIGSERIAL PRIMARY KEY,
  patient_number VARCHAR(20) NOT NULL UNIQUE,
  first_name VARCHAR(50) NOT NULL,
  last_name VARCHAR(50) NOT NULL,
  date_of_birth DATE NOT NULL,
  gender gender_type NOT NULL,
  phone_number VARCHAR(20),
  email VARCHAR(100),
  address TEXT,
  emergency_contact_name VARCHAR(100),
  emergency_contact_phone VARCHAR(20),
  blood_group VARCHAR(5),
  allergies TEXT,
  medical_history TEXT,
  registration_date TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  registered_by BIGINT
);

CREATE TABLE IF NOT EXISTS patient_insurance (
  patient_insurance_id BIGSERIAL PRIMARY KEY,
  patient_id BIGINT NOT NULL REFERENCES patients(patient_id) ON DELETE CASCADE,
  insurance_id BIGINT NOT NULL,
  policy_number VARCHAR(50) NOT NULL,
  policy_holder_name VARCHAR(100) NOT NULL,
  relationship_to_patient relationship_to_patient_type NOT NULL,
  valid_from DATE NOT NULL,
  valid_until DATE NOT NULL,
  is_primary BOOLEAN NOT NULL DEFAULT FALSE,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  CONSTRAINT chk_policy_dates CHECK (valid_until >= valid_from),
  UNIQUE (insurance_id, policy_number)
);

COMMIT;
