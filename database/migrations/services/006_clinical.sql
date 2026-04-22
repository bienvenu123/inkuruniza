BEGIN;

DO $$
BEGIN
  CREATE TYPE session_status AS ENUM ('scheduled', 'completed', 'cancelled', 'no_show');
EXCEPTION
  WHEN duplicate_object THEN NULL;
END$$;

CREATE TABLE IF NOT EXISTS consultation_notes (
  note_id BIGSERIAL PRIMARY KEY,
  appointment_id BIGINT NOT NULL,
  doctor_id BIGINT NOT NULL,
  patient_id BIGINT NOT NULL,
  symptoms TEXT,
  diagnosis TEXT,
  prescription TEXT,
  lab_tests_ordered TEXT,
  follow_up_required BOOLEAN NOT NULL DEFAULT FALSE,
  follow_up_notes TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS physiotherapy_sessions (
  session_id BIGSERIAL PRIMARY KEY,
  appointment_id BIGINT NOT NULL,
  patient_id BIGINT NOT NULL,
  physiotherapist_id BIGINT NOT NULL,
  session_number INTEGER NOT NULL CHECK (session_number > 0),
  session_date DATE NOT NULL,
  session_time TIME NOT NULL,
  duration_minutes INTEGER NOT NULL DEFAULT 60 CHECK (duration_minutes > 0),
  status session_status NOT NULL DEFAULT 'scheduled',
  notes TEXT,
  treatment_plan TEXT,
  progress_notes TEXT,
  UNIQUE (appointment_id, session_number)
);

COMMIT;
