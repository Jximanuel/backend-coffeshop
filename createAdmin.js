const mysql = require("mysql2/promise");
const bcrypt = require("bcryptjs");
require("dotenv").config();

(async () => {
  try {
    const pool = mysql.createPool({
      host: "localhost",
      user: "root",
      password: "",
      database: "coffe_db",
    });

    const [rows] = await pool.query("SELECT id FROM users WHERE email = ?", ["admin@gmail.com"]);
    if (rows.length) {
      console.log("Admin sudah ada, id =", rows[0].id);
      return process.exit(0);
    }

    const hashed = bcrypt.hashSync(process.env.Password_admin, 10);

    const [result] = await pool.query(
      "INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)",
      ["Admin", "admin@gmail.com", hashed, "admin"]
    );

    console.log("Admin sudah dibuat, id =", result.insertId);
    process.exit(0);
  } catch (error) {
    console.error("❌ Terjadi kesalahan:", error.message);
    process.exit(1);
  }
})();
