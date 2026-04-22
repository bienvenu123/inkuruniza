# Ortho HMS Microservice Contracts

## Gateway
- **Port 3000**: API Gateway
- **Responsibilities**: routing, JWT verification, request validation, rate limiting, correlation IDs, unified error envelope.
- **Auth headers**: `Authorization: Bearer <token>`, `X-Request-Id`.

## Auth Service (3001)
- **Owns tables**: `users`, `doctors`, `physiotherapists`, `receptionists`
- **Core endpoints**
  - `POST /auth/login`
  - `POST /auth/refresh`
  - `POST /auth/logout`
  - `POST /users`
  - `GET /users/:userId`
  - `PATCH /users/:userId`
  - `PATCH /users/:userId/activate`
  - `PATCH /users/:userId/deactivate`
- **Events produced**
  - `user.created`
  - `user.updated`
  - `user.logged_in`
  - `staff.profile.updated`

## Patient Service (3002)
- **Owns tables**: `patients`, `patient_insurance`
- **Core endpoints**
  - `POST /patients`
  - `GET /patients/:patientId`
  - `GET /patients/by-number/:patientNumber`
  - `PATCH /patients/:patientId`
  - `GET /patients/:patientId/insurance`
  - `POST /patients/:patientId/insurance`
  - `PATCH /patients/:patientId/insurance/:patientInsuranceId`
- **Events produced**
  - `patient.created`
  - `patient.updated`
  - `patient.insurance.added`
  - `patient.insurance.updated`

## Appointment Service (3003)
- **Owns tables**: `appointments`, `follow_ups`, `appointment_documents`
- **Core endpoints**
  - `POST /appointments`
  - `GET /appointments/:appointmentId`
  - `GET /appointments`
  - `PATCH /appointments/:appointmentId`
  - `POST /appointments/:appointmentId/approve`
  - `POST /appointments/:appointmentId/reject`
  - `POST /appointments/:appointmentId/cancel`
  - `POST /appointments/:appointmentId/documents`
  - `POST /appointments/:appointmentId/follow-up`
- **Events produced**
  - `appointment.created`
  - `appointment.approved`
  - `appointment.rejected`
  - `appointment.cancelled`
  - `appointment.completed`
  - `appointment.follow_up.created`
  - `appointment.document.uploaded`

## Schedule Service (3004)
- **Owns tables**: `doctor_schedules`, `doctor_unavailability`
- **Core endpoints**
  - `POST /doctors/:doctorId/schedules`
  - `GET /doctors/:doctorId/schedules`
  - `PATCH /schedules/:scheduleId`
  - `DELETE /schedules/:scheduleId`
  - `POST /doctors/:doctorId/unavailability`
  - `GET /doctors/:doctorId/unavailability`
  - `DELETE /unavailability/:unavailabilityId`
- **Events produced**
  - `doctor.schedule.updated`
  - `doctor.unavailability.created`
  - `doctor.unavailability.removed`

## Admission Service (3005)
- **Owns tables**: `admissions`, `wards`
- **Core endpoints**
  - `POST /wards`
  - `GET /wards`
  - `PATCH /wards/:wardId`
  - `POST /admissions`
  - `GET /admissions/:admissionId`
  - `PATCH /admissions/:admissionId`
  - `POST /admissions/:admissionId/approve`
  - `POST /admissions/:admissionId/discharge`
- **Events produced**
  - `admission.created`
  - `admission.approved`
  - `admission.admitted`
  - `admission.discharged`
  - `ward.updated`

## Clinical Service (3006)
- **Owns tables**: `consultation_notes`, `physiotherapy_sessions`
- **Core endpoints**
  - `POST /consultations`
  - `GET /consultations/:noteId`
  - `GET /appointments/:appointmentId/consultations`
  - `POST /physiotherapy-sessions`
  - `GET /physiotherapy-sessions/:sessionId`
  - `PATCH /physiotherapy-sessions/:sessionId`
- **Events produced**
  - `consultation.note.created`
  - `physiotherapy.session.scheduled`
  - `physiotherapy.session.completed`

## Payment Service (3007)
- **Owns tables**: `payments`, `insurance_providers`
- **Core endpoints**
  - `POST /insurance-providers`
  - `GET /insurance-providers`
  - `PATCH /insurance-providers/:insuranceId`
  - `POST /payments`
  - `GET /payments/:paymentId`
  - `GET /payments`
  - `POST /payments/:paymentId/submit-claim`
  - `POST /payments/:paymentId/mark-completed`
  - `POST /payments/:paymentId/refund`
- **Events produced**
  - `payment.created`
  - `payment.completed`
  - `payment.failed`
  - `payment.refunded`
  - `insurance.claim.submitted`
  - `insurance.claim.updated`

## Notification Service (3008)
- **Owns tables**: `sms_notifications`, `booking_verification`
- **Core endpoints**
  - `POST /notifications/sms`
  - `GET /notifications/sms/:notificationId`
  - `POST /verification/send`
  - `POST /verification/confirm`
- **Events produced**
  - `notification.sms.sent`
  - `notification.sms.delivered`
  - `notification.sms.failed`
  - `verification.code.sent`
  - `verification.code.confirmed`

## Catalog Service (3009)
- **Owns tables**: `services`, `doctor_services`
- **Core endpoints**
  - `POST /services`
  - `GET /services`
  - `GET /services/:serviceId`
  - `PATCH /services/:serviceId`
  - `POST /doctors/:doctorId/services/:serviceId`
  - `DELETE /doctors/:doctorId/services/:serviceId`
- **Events produced**
  - `catalog.service.created`
  - `catalog.service.updated`
  - `catalog.doctor_service.assigned`
  - `catalog.doctor_service.removed`

## Admin Service (3010)
- **Owns tables**: `activity_logs`, `system_settings`
- **Core endpoints**
  - `GET /activity-logs`
  - `GET /activity-logs/:logId`
  - `GET /system-settings`
  - `PUT /system-settings/:settingKey`
- **Events produced**
  - `admin.setting.updated`
  - `admin.audit.logged`

## Shared API Conventions
- **Error envelope**
  - `{"error":{"code":"string","message":"string","details":{}}}`
- **Success envelope**
  - `{"data":{...},"meta":{"requestId":"uuid"}}`
- **Pagination query**
  - `?page=1&limit=20&sort=created_at&order=desc`
- **Health endpoints**
  - Each service exposes `GET /health` and `GET /ready`.
