const path = require("path");
require("dotenv").config({ path: path.join(__dirname, "..", ".env") });
const app = require("./app");
const { pool } = require("./config/db");
const port = process.env.PORT || 3008;
app.listen(port, () => {
  console.log(`notification-service listening on ${port}`);
  pool
    .query("SELECT 1")
    .then(() => console.log("notification-service DB connected"))
    .catch((error) => console.error("notification-service DB connection failed:", error.message));
});
