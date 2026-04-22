const fs = require("fs");
const path = require("path");
const { Client } = require("pg");

const migrationPlan = [
  { file: "001_auth.sql", db: "hms_auth_db" },
  { file: "002_patient.sql", db: "hms_patient_db" },
  { file: "003_appointment.sql", db: "hms_appointment_db" },
  { file: "004_schedule.sql", db: "hms_schedule_db" },
  { file: "005_admission.sql", db: "hms_admission_db" },
  { file: "006_clinical.sql", db: "hms_clinical_db" },
  { file: "007_payment.sql", db: "hms_payment_db" },
  { file: "008_notification.sql", db: "hms_notification_db" },
  { file: "009_catalog.sql", db: "hms_service_db" },
  { file: "010_admin.sql", db: "hms_admin_db" }
];

async function run() {
  for (const step of migrationPlan) {
    const sqlPath = path.join(process.cwd(), "database", "migrations", "services", step.file);
    const sql = fs.readFileSync(sqlPath, "utf8");

    const client = new Client({
      host: "localhost",
      port: 5432,
      user: "postgres",
      password: "123",
      database: step.db
    });

    try {
      await client.connect();
      await client.query(sql);
      console.log(`${step.file} -> ${step.db}: OK`);
    } catch (error) {
      console.error(`${step.file} -> ${step.db}: FAIL - ${error.message}`);
      process.exitCode = 1;
    } finally {
      await client.end();
    }
  }
}

run();
