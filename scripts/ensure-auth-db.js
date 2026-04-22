const { Client } = require("pg");

async function ensureAuthDb() {
  const client = new Client({
    host: "localhost",
    port: 5432,
    user: "postgres",
    password: "123",
    database: "postgres"
  });

  await client.connect();
  const check = await client.query("SELECT 1 FROM pg_database WHERE datname = $1", ["hms_auth_db"]);

  if (check.rowCount === 0) {
    await client.query("CREATE DATABASE hms_auth_db");
    console.log("hms_auth_db created");
  } else {
    console.log("hms_auth_db already exists");
  }

  await client.end();
}

ensureAuthDb().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
