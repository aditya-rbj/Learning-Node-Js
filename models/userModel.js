const pool = require("../db");

const getAllUsers = async () => {
  const result = await pool.query("SELECT * FROM userdata ORDER BY id ASC");
  return result.rows;
};

module.exports = { getAllUsers };
