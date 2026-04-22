BEGIN;

DO $$
BEGIN
  CREATE TYPE booking_type AS ENUM ('consultation', 'admission', 'follow_up', 'physiotherapy');
EXCEPTION
  WHEN duplicate_object THEN NULL;
END$$;

DO $$
BEGIN
  CREATE TYPE appointment_status AS ENUM ('pending', 'approved', 'rejected', 'cancelled', 'completed', 'no_show');
EXCEPTION
  WHEN duplicate_object THEN NULL;
END$$;

DO $$
BEGIN
  CREATE TYPE appointment_priority AS ENUM ('normal', 'urgent', 'emergency');
EXCEPTION
  WHEN duplicate_object THEN NULL;
END$$;

DO $$
BEGIN
  CREATE TYPE booking_source AS ENUM ('online', 'walk_in', 'phone', 'receptionist');
EXCEPTION
  WHEN duplicate_object THEN NULL;
END$$;

DO $$
BEGIN
  CREATE TYPE document_type AS ENUM ('medical_record', 'lab_result', 'xray', 'ct_scan', 'mri', 'transfer_letter', 'prescription', 'discharge_summary', 'other');
EXCEPTION
  WHEN duplicate_object THEN NULL;
END$$;

DO $$
BEGIN
  CREATE TYPE upload_source AS ENUM ('patient', 'doctor', 'receptionist', 'system');
EXCEPTION
  WHEN duplicate_object THEN NULL;
END$$;

CREATE TABLE IF NOT EXISTS appointments (
  appointment_id BIGSERIAL PRIMARY KEY,
  patient_id BIGINT NOT NULL,
  doctor_id BIGINT,
  physiotherapist_id BIGINT,
  service_id BIGINT,
  booking_type booking_type NOT NULL,
  appointment_date DATE NOT NULL,
  appointment_time TIME NOT NULL,
  status appointment_status NOT NULL DEFAULT 'pending',
  priority appointment_priority NOT NULL DEFAULT 'normal',
  patient_name VARCHAR(100) NOT NULL,
  patient_phone VARCHAR(20),
  patient_email VARCHAR(100),
  patient_insurance_id BIGINT,
  use_insurance BOOLEAN NOT NULL DEFAULT FALSE,
  insurance_approval_code VARCHAR(50),
  is_transfer BOOLEAN NOT NULL DEFAULT FALSE,
  transfer_from_hospital VARCHAR(200),
  transfer_reason TEXT,
  notes TEXT,
  booking_source booking_source NOT NULL DEFAULT 'online',
  created_by BIGINT,
  approved_by BIGINT,
  approved_at TIMESTAMPTZ,
  cancelled_reason VARCHAR(255),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS appointment_documents (
  document_id BIGSERIAL PRIMARY KEY,
  appointment_id BIGINT NOT NULL REFERENCES appointments(appointment_id) ON DELETE CASCADE,
  patient_id BIGINT NOT NULL,
  document_type document_type NOT NULL,
  document_name VARCHAR(255) NOT NULL,
  file_path VARCHAR(500) NOT NULL,
  file_size BIGINT CHECK (file_size >= 0),
  file_type VARCHAR(50),
  uploaded_by BIGINT,
  upload_source upload_source NOT NULL,
  description TEXT,
  uploaded_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS follow_ups (
  follow_up_id BIGSERIAL PRIMARY KEY,
  original_appointment_id BIGINT NOT NULL REFERENCES appointments(appointment_id) ON DELETE CASCADE,
  follow_up_appointment_id BIGINT NOT NULL REFERENCES appointments(appointment_id) ON DELETE CASCADE,
  recommended_by BIGINT NOT NULL,
  reason TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (follow_up_appointment_id),
  CONSTRAINT chk_follow_up_different_appt CHECK (original_appointment_id <> follow_up_appointment_id)
);

COMMIT;
