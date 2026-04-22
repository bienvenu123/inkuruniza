const path = require("path");
require("dotenv").config({ path: path.join(__dirname, "..", ".env") });
const app = require("./app");
const { pool } = require("./config/db");
const port = process.env.PORT || 3004;
app.listen(port, () => {
  console.log(`schedule-service listening on ${port}`);
  pool
    .query("SELECT 1")
    .then(() => console.log("schedule-service DB connected"))
    .catch((error) => console.error("schedule-service DB connection failed:", error.message));
});
