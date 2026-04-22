const path = require("path");
require("dotenv").config({ path: path.join(__dirname, "..", ".env") });
const app = require("./app");
const { pool } = require("./config/db");
const port = process.env.PORT || 3010;
app.listen(port, () => {
  console.log(`admin-service listening on ${port}`);
  pool
    .query("SELECT 1")
    .then(() => console.log("admin-service DB connected"))
    .catch((error) => console.error("admin-service DB connection failed:", error.message));
});
