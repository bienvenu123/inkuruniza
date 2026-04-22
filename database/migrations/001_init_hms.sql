BEGIN;

-- =========================================================
-- ENUM TYPES
-- =========================================================
CREATE TYPE user_role AS ENUM ('doctor', 'receptionist', 'administrator', 'system_admin');
CREATE TYPE gender_type AS ENUM ('Male', 'Female', 'Other');
CREATE TYPE service_type AS ENUM ('consultation', 'surgery', 'physiotherapy', 'diagnostic', 'other');
CREATE TYPE relationship_to_patient_type AS ENUM ('self', 'spouse', 'parent', 'child', 'other');
CREATE TYPE day_of_week_type AS ENUM ('Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday');
CREATE TYPE booking_type AS ENUM ('consultation', 'admission', 'follow_up', 'physiotherapy');
CREATE TYPE appointment_status AS ENUM ('pending', 'approved', 'rejected', 'cancelled', 'completed', 'no_show');
CREATE TYPE appointment_priority AS ENUM ('normal', 'urgent', 'emergency');
CREATE TYPE booking_source AS ENUM ('online', 'walk_in', 'phone', 'receptionist');
CREATE TYPE document_type AS ENUM ('medical_record', 'lab_result', 'xray', 'ct_scan', 'mri', 'transfer_letter', 'prescription', 'discharge_summary', 'other');
CREATE TYPE upload_source AS ENUM ('patient', 'doctor', 'receptionist', 'system');
CREATE TYPE ward_type AS ENUM ('general', 'private', 'icu', 'recovery');
CREATE TYPE admission_status AS ENUM ('pending', 'approved', 'admitted', 'discharged', 'cancelled');
CREATE TYPE session_status AS ENUM ('scheduled', 'completed', 'cancelled', 'no_show');
CREATE TYPE payment_type AS ENUM ('consultation', 'admission', 'physiotherapy', 'service', 'other');
CREATE TYPE payment_method AS ENUM ('cash', 'mobile_money', 'card', 'insurance', 'other');
CREATE TYPE payment_status AS ENUM ('pending', 'completed', 'failed', 'refunded');
CREATE TYPE insurance_claim_status AS ENUM ('not_applicable', 'submitted', 'approved', 'rejected', 'paid');
CREATE TYPE notification_type AS ENUM ('booking_created', 'booking_approved', 'booking_rejected', 'booking_rescheduled', 'booking_cancelled', 'admission_approved', 'follow_up_scheduled', 'appointment_reminder', 'payment_confirmation');
CREATE TYPE delivery_status AS ENUM ('pending', 'sent', 'delivered', 'failed');
CREATE TYPE verification_purpose AS ENUM ('new_booking', 'view_appointment', 'cancel_appointment');

-- =========================================================
-- 1) USER MANAGEMENT
-- =========================================================
CREATE TABLE users (
  user_id BIGSERIAL PRIMARY KEY,
  username VARCHAR(50) NOT NULL UNIQUE,
  email VARCHAR(100) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  phone_number VARCHAR(20),
  role user_role NOT NULL,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  last_login TIMESTAMPTZ
);

CREATE TABLE patients (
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
  registered_by BIGINT REFERENCES users(user_id) ON DELETE SET NULL
);

CREATE TABLE doctors (
  doctor_id BIGSERIAL PRIMARY KEY,
  user_id BIGINT NOT NULL UNIQUE REFERENCES users(user_id) ON DELETE CASCADE,
  first_name VARCHAR(50) NOT NULL,
  last_name VARCHAR(50) NOT NULL,
  specialization VARCHAR(100),
  license_number VARCHAR(50) NOT NULL UNIQUE,
  qualification TEXT,
  years_of_experience INTEGER CHECK (years_of_experience >= 0),
  consultation_fee NUMERIC(10, 2) CHECK (consultation_fee >= 0),
  is_available BOOLEAN NOT NULL DEFAULT TRUE,
  hire_date DATE
);

CREATE TABLE physiotherapists (
  physiotherapist_id BIGSERIAL PRIMARY KEY,
  user_id BIGINT NOT NULL UNIQUE REFERENCES users(user_id) ON DELETE CASCADE,
  first_name VARCHAR(50) NOT NULL,
  last_name VARCHAR(50) NOT NULL,
  license_number VARCHAR(50) NOT NULL UNIQUE,
  qualification TEXT,
  session_fee NUMERIC(10, 2) CHECK (session_fee >= 0),
  is_available BOOLEAN NOT NULL DEFAULT TRUE,
  hire_date DATE
);

CREATE TABLE receptionists (
  receptionist_id BIGSERIAL PRIMARY KEY,
  user_id BIGINT NOT NULL UNIQUE REFERENCES users(user_id) ON DELETE CASCADE,
  first_name VARCHAR(50) NOT NULL,
  last_name VARCHAR(50) NOT NULL,
  hire_date DATE
);

-- =========================================================
-- 2) MEDICAL SERVICES & INSURANCE
-- =========================================================
CREATE TABLE services (
  service_id BIGSERIAL PRIMARY KEY,
  service_name VARCHAR(100) NOT NULL,
  service_type service_type NOT NULL,
  description TEXT,
  base_fee NUMERIC(10, 2) CHECK (base_fee >= 0),
  duration_minutes INTEGER CHECK (duration_minutes > 0),
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE insurance_providers (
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

CREATE TABLE patient_insurance (
  patient_insurance_id BIGSERIAL PRIMARY KEY,
  patient_id BIGINT NOT NULL REFERENCES patients(patient_id) ON DELETE CASCADE,
  insurance_id BIGINT NOT NULL REFERENCES insurance_providers(insurance_id) ON DELETE RESTRICT,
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

CREATE TABLE doctor_services (
  doctor_service_id BIGSERIAL PRIMARY KEY,
  doctor_id BIGINT NOT NULL REFERENCES doctors(doctor_id) ON DELETE CASCADE,
  service_id BIGINT NOT NULL REFERENCES services(service_id) ON DELETE CASCADE,
  assigned_date DATE NOT NULL DEFAULT CURRENT_DATE,
  UNIQUE (doctor_id, service_id)
);

-- =========================================================
-- 3) DOCTOR SCHEDULING
-- =========================================================
CREATE TABLE doctor_schedules (
  schedule_id BIGSERIAL PRIMARY KEY,
  doctor_id BIGINT NOT NULL REFERENCES doctors(doctor_id) ON DELETE CASCADE,
  day_of_week day_of_week_type NOT NULL,
  start_time TIME NOT NULL,
  end_time TIME NOT NULL,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  CONSTRAINT chk_schedule_time CHECK (end_time > start_time),
  UNIQUE (doctor_id, day_of_week, start_time, end_time)
);

CREATE TABLE doctor_unavailability (
  unavailability_id BIGSERIAL PRIMARY KEY,
  doctor_id BIGINT NOT NULL REFERENCES doctors(doctor_id) ON DELETE CASCADE,
  unavailable_date DATE NOT NULL,
  start_time TIME,
  end_time TIME,
  reason VARCHAR(255),
  CONSTRAINT chk_unavailability_time CHECK (
    (start_time IS NULL AND end_time IS NULL) OR
    (start_time IS NOT NULL AND end_time IS NOT NULL AND end_time > start_time)
  )
);

-- =========================================================
-- 4) APPOINTMENTS & BOOKINGS
-- =========================================================
CREATE TABLE appointments (
  appointment_id BIGSERIAL PRIMARY KEY,
  patient_id BIGINT NOT NULL REFERENCES patients(patient_id) ON DELETE RESTRICT,
  doctor_id BIGINT REFERENCES doctors(doctor_id) ON DELETE SET NULL,
  physiotherapist_id BIGINT REFERENCES physiotherapists(physiotherapist_id) ON DELETE SET NULL,
  service_id BIGINT REFERENCES services(service_id) ON DELETE SET NULL,
  booking_type booking_type NOT NULL,
  appointment_date DATE NOT NULL,
  appointment_time TIME NOT NULL,
  status appointment_status NOT NULL DEFAULT 'pending',
  priority appointment_priority NOT NULL DEFAULT 'normal',
  patient_name VARCHAR(100) NOT NULL,
  patient_phone VARCHAR(20),
  patient_email VARCHAR(100),
  patient_insurance_id BIGINT REFERENCES patient_insurance(patient_insurance_id) ON DELETE SET NULL,
  use_insurance BOOLEAN NOT NULL DEFAULT FALSE,
  insurance_approval_code VARCHAR(50),
  is_transfer BOOLEAN NOT NULL DEFAULT FALSE,
  transfer_from_hospital VARCHAR(200),
  transfer_reason TEXT,
  notes TEXT,
  booking_source booking_source NOT NULL DEFAULT 'online',
  created_by BIGINT REFERENCES users(user_id) ON DELETE SET NULL,
  approved_by BIGINT REFERENCES users(user_id) ON DELETE SET NULL,
  approved_at TIMESTAMPTZ,
  cancelled_reason VARCHAR(255),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE appointment_documents (
  document_id BIGSERIAL PRIMARY KEY,
  appointment_id BIGINT NOT NULL REFERENCES appointments(appointment_id) ON DELETE CASCADE,
  patient_id BIGINT NOT NULL REFERENCES patients(patient_id) ON DELETE CASCADE,
  document_type document_type NOT NULL,
  document_name VARCHAR(255) NOT NULL,
  file_path VARCHAR(500) NOT NULL,
  file_size BIGINT CHECK (file_size >= 0),
  file_type VARCHAR(50),
  uploaded_by BIGINT REFERENCES users(user_id) ON DELETE SET NULL,
  upload_source upload_source NOT NULL,
  description TEXT,
  uploaded_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE follow_ups (
  follow_up_id BIGSERIAL PRIMARY KEY,
  original_appointment_id BIGINT NOT NULL REFERENCES appointments(appointment_id) ON DELETE CASCADE,
  follow_up_appointment_id BIGINT NOT NULL REFERENCES appointments(appointment_id) ON DELETE CASCADE,
  recommended_by BIGINT NOT NULL REFERENCES doctors(doctor_id) ON DELETE RESTRICT,
  reason TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (follow_up_appointment_id),
  CONSTRAINT chk_follow_up_different_appt CHECK (original_appointment_id <> follow_up_appointment_id)
);

-- =========================================================
-- 5) ADMISSIONS MANAGEMENT
-- =========================================================
CREATE TABLE wards (
  ward_id BIGSERIAL PRIMARY KEY,
  ward_name VARCHAR(50) NOT NULL,
  ward_type ward_type NOT NULL,
  total_beds INTEGER NOT NULL CHECK (total_beds >= 0),
  available_beds INTEGER NOT NULL CHECK (available_beds >= 0),
  floor_number INTEGER,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  CONSTRAINT chk_beds_capacity CHECK (available_beds <= total_beds)
);

CREATE TABLE admissions (
  admission_id BIGSERIAL PRIMARY KEY,
  appointment_id BIGINT NOT NULL UNIQUE REFERENCES appointments(appointment_id) ON DELETE RESTRICT,
  patient_id BIGINT NOT NULL REFERENCES patients(patient_id) ON DELETE RESTRICT,
  doctor_id BIGINT NOT NULL REFERENCES doctors(doctor_id) ON DELETE RESTRICT,
  ward_id BIGINT REFERENCES wards(ward_id) ON DELETE SET NULL,
  bed_number VARCHAR(10),
  admission_date DATE NOT NULL,
  expected_discharge_date DATE,
  actual_discharge_date DATE,
  admission_reason TEXT,
  status admission_status NOT NULL DEFAULT 'pending',
  total_cost NUMERIC(10, 2) CHECK (total_cost >= 0),
  approved_by BIGINT REFERENCES users(user_id) ON DELETE SET NULL,
  approved_at TIMESTAMPTZ,
  CONSTRAINT chk_discharge_dates CHECK (
    (expected_discharge_date IS NULL OR expected_discharge_date >= admission_date) AND
    (actual_discharge_date IS NULL OR actual_discharge_date >= admission_date)
  )
);

-- =========================================================
-- 6) CLINICAL RECORDS
-- =========================================================
CREATE TABLE physiotherapy_sessions (
  session_id BIGSERIAL PRIMARY KEY,
  appointment_id BIGINT NOT NULL REFERENCES appointments(appointment_id) ON DELETE CASCADE,
  patient_id BIGINT NOT NULL REFERENCES patients(patient_id) ON DELETE RESTRICT,
  physiotherapist_id BIGINT NOT NULL REFERENCES physiotherapists(physiotherapist_id) ON DELETE RESTRICT,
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

CREATE TABLE consultation_notes (
  note_id BIGSERIAL PRIMARY KEY,
  appointment_id BIGINT NOT NULL REFERENCES appointments(appointment_id) ON DELETE CASCADE,
  doctor_id BIGINT NOT NULL REFERENCES doctors(doctor_id) ON DELETE RESTRICT,
  patient_id BIGINT NOT NULL REFERENCES patients(patient_id) ON DELETE RESTRICT,
  symptoms TEXT,
  diagnosis TEXT,
  prescription TEXT,
  lab_tests_ordered TEXT,
  follow_up_required BOOLEAN NOT NULL DEFAULT FALSE,
  follow_up_notes TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- =========================================================
-- 7) FINANCIAL MANAGEMENT
-- =========================================================
CREATE TABLE payments (
  payment_id BIGSERIAL PRIMARY KEY,
  patient_id BIGINT NOT NULL REFERENCES patients(patient_id) ON DELETE RESTRICT,
  appointment_id BIGINT REFERENCES appointments(appointment_id) ON DELETE SET NULL,
  admission_id BIGINT REFERENCES admissions(admission_id) ON DELETE SET NULL,
  patient_insurance_id BIGINT REFERENCES patient_insurance(patient_insurance_id) ON DELETE SET NULL,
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
  processed_by BIGINT REFERENCES users(user_id) ON DELETE SET NULL,
  notes TEXT,
  CONSTRAINT chk_payment_split CHECK (
    total_amount = insurance_coverage_amount + patient_pay_amount
  )
);

-- =========================================================
-- 8) COMMUNICATIONS & NOTIFICATIONS
-- =========================================================
CREATE TABLE sms_notifications (
  notification_id BIGSERIAL PRIMARY KEY,
  recipient_phone VARCHAR(20) NOT NULL,
  recipient_name VARCHAR(100),
  patient_id BIGINT REFERENCES patients(patient_id) ON DELETE SET NULL,
  message_content TEXT NOT NULL,
  notification_type notification_type NOT NULL,
  related_appointment_id BIGINT REFERENCES appointments(appointment_id) ON DELETE SET NULL,
  related_admission_id BIGINT REFERENCES admissions(admission_id) ON DELETE SET NULL,
  message_id VARCHAR(100),
  delivery_status delivery_status NOT NULL DEFAULT 'pending',
  sent_at TIMESTAMPTZ,
  delivered_at TIMESTAMPTZ,
  error_message TEXT
);

CREATE TABLE booking_verification (
  verification_id BIGSERIAL PRIMARY KEY,
  phone_number VARCHAR(20) NOT NULL,
  verification_code VARCHAR(6) NOT NULL,
  appointment_id BIGINT REFERENCES appointments(appointment_id) ON DELETE CASCADE,
  purpose verification_purpose NOT NULL,
  is_verified BOOLEAN NOT NULL DEFAULT FALSE,
  expires_at TIMESTAMPTZ NOT NULL,
  verified_at TIMESTAMPTZ
);

-- =========================================================
-- 9) SYSTEM ADMINISTRATION
-- =========================================================
CREATE TABLE activity_logs (
  log_id BIGSERIAL PRIMARY KEY,
  user_id BIGINT REFERENCES users(user_id) ON DELETE SET NULL,
  patient_id BIGINT REFERENCES patients(patient_id) ON DELETE SET NULL,
  action_type VARCHAR(50) NOT NULL,
  table_name VARCHAR(50),
  record_id BIGINT,
  description TEXT,
  ip_address VARCHAR(45),
  user_agent TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE system_settings (
  setting_id BIGSERIAL PRIMARY KEY,
  setting_key VARCHAR(100) NOT NULL UNIQUE,
  setting_value TEXT,
  setting_type VARCHAR(50),
  description TEXT,
  updated_by BIGINT REFERENCES users(user_id) ON DELETE SET NULL,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- =========================================================
-- INDEXES
-- =========================================================
CREATE INDEX idx_users_role ON users(role);
CREATE INDEX idx_patients_name ON patients(last_name, first_name);
CREATE INDEX idx_patients_phone ON patients(phone_number);
CREATE INDEX idx_doctors_specialization ON doctors(specialization);
CREATE INDEX idx_patient_insurance_patient ON patient_insurance(patient_id, is_active);
CREATE INDEX idx_doctor_schedules_doctor_day ON doctor_schedules(doctor_id, day_of_week);
CREATE INDEX idx_doctor_unavailability_doctor_date ON doctor_unavailability(doctor_id, unavailable_date);
CREATE INDEX idx_appointments_patient_date ON appointments(patient_id, appointment_date);
CREATE INDEX idx_appointments_doctor_date_time ON appointments(doctor_id, appointment_date, appointment_time);
CREATE INDEX idx_appointments_status ON appointments(status);
CREATE INDEX idx_admissions_patient_status ON admissions(patient_id, status);
CREATE INDEX idx_physiotherapy_sessions_patient_date ON physiotherapy_sessions(patient_id, session_date);
CREATE INDEX idx_consultation_notes_patient ON consultation_notes(patient_id);
CREATE INDEX idx_payments_patient_date ON payments(patient_id, payment_date);
CREATE INDEX idx_payments_claim_status ON payments(insurance_claim_status);
CREATE INDEX idx_sms_notifications_phone_status ON sms_notifications(recipient_phone, delivery_status);
CREATE INDEX idx_booking_verification_phone_expires ON booking_verification(phone_number, expires_at);
CREATE INDEX idx_activity_logs_user_time ON activity_logs(user_id, created_at);
CREATE INDEX idx_activity_logs_table_record ON activity_logs(table_name, record_id);

COMMIT;
