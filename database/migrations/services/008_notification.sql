BEGIN;

DO $$
BEGIN
  CREATE TYPE notification_type AS ENUM ('booking_created', 'booking_approved', 'booking_rejected', 'booking_rescheduled', 'booking_cancelled', 'admission_approved', 'follow_up_scheduled', 'appointment_reminder', 'payment_confirmation');
EXCEPTION
  WHEN duplicate_object THEN NULL;
END$$;

DO $$
BEGIN
  CREATE TYPE delivery_status AS ENUM ('pending', 'sent', 'delivered', 'failed');
EXCEPTION
  WHEN duplicate_object THEN NULL;
END$$;

DO $$
BEGIN
  CREATE TYPE verification_purpose AS ENUM ('new_booking', 'view_appointment', 'cancel_appointment');
EXCEPTION
  WHEN duplicate_object THEN NULL;
END$$;

CREATE TABLE IF NOT EXISTS sms_notifications (
  notification_id BIGSERIAL PRIMARY KEY,
  recipient_phone VARCHAR(20) NOT NULL,
  recipient_name VARCHAR(100),
  patient_id BIGINT,
  message_content TEXT NOT NULL,
  notification_type notification_type NOT NULL,
  related_appointment_id BIGINT,
  related_admission_id BIGINT,
  message_id VARCHAR(100),
  delivery_status delivery_status NOT NULL DEFAULT 'pending',
  sent_at TIMESTAMPTZ,
  delivered_at TIMESTAMPTZ,
  error_message TEXT
);

CREATE TABLE IF NOT EXISTS booking_verification (
  verification_id BIGSERIAL PRIMARY KEY,
  phone_number VARCHAR(20) NOT NULL,
  verification_code VARCHAR(6) NOT NULL,
  appointment_id BIGINT,
  purpose verification_purpose NOT NULL,
  is_verified BOOLEAN NOT NULL DEFAULT FALSE,
  expires_at TIMESTAMPTZ NOT NULL,
  verified_at TIMESTAMPTZ
);

COMMIT;
