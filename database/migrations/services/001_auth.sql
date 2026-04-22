BEGIN;

DO $$
BEGIN
  CREATE TYPE user_role AS ENUM ('doctor', 'receptionist', 'administrator', 'system_admin');
EXCEPTION
  WHEN duplicate_object THEN NULL;
END$$;

CREATE TABLE IF NOT EXISTS users (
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

CREATE TABLE IF NOT EXISTS doctors (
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

CREATE TABLE IF NOT EXISTS physiotherapists (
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

CREATE TABLE IF NOT EXISTS receptionists (
  receptionist_id BIGSERIAL PRIMARY KEY,
  user_id BIGINT NOT NULL UNIQUE REFERENCES users(user_id) ON DELETE CASCADE,
  first_name VARCHAR(50) NOT NULL,
  last_name VARCHAR(50) NOT NULL,
  hire_date DATE
);

COMMIT;
