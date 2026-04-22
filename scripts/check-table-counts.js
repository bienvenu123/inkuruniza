const { Client } = require("pg");

const dbs = [
  "hms_auth_db",
  "hms_patient_db",
  "hms_appointment_db",
  "hms_schedule_db",
  "hms_admission_db",
  "hms_clinical_db",
  "hms_payment_db",
  "hms_notification_db",
  "hms_service_db",
  "hms_admin_db"
];

async function run() {
  for (const database of dbs) {
    const client = new Client({
      host: "localhost",
      port: 5432,
      user: "postgres",
      password: "123",
      database
    });

    try {
      await client.connect();
      const result = await client.query(
        "SELECT COUNT(*)::int AS n FROM information_schema.tables WHERE table_schema = 'public'"
      );
      console.log(`${database}: ${result.rows[0].n} tables`);
    } catch (error) {
      console.log(`${database}: ERROR - ${error.message}`);
    } finally {
      try {
        await client.end();
      } catch (_error) {
        // ignore close errors
      }
    }
  }
}

run();
