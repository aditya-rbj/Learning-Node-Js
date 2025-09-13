const express = require("express");
const Pool = require("pg").Pool;

const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "User",
  password: "password",
  port: 5432,
});

const app = express();

// Parse JSON bodies
app.use(express.json());

// Parse URL-encoded form bodies (like form submissions)
app.use(express.urlencoded({ extended: true }));

app.get("/", (request, response) => {
  pool.query("SELECT * FROM userdata ORDER BY id ASC", (error, results) => {
    if (error) {
      throw error;
    }
    response.status(200).json(results.rows);
  });
});

app.post("/user", (request, response) => {
  const { first_name, last_name, email, gender } = request.body;

  const query = `
    INSERT INTO userdata (first_name, last_name, email, gender)
    VALUES ($1, $2, $3, $4)
    RETURNING *;
  `;

  const values = [first_name, last_name, email, gender];

  pool.query(query, values, (error, results) => {
    if (error) {
      console.error("Error inserting data:", error);
      response.status(500).json({ error: "Database insert failed" });
      return;
    }

    response.status(201).json({
      message: "User added successfully",
      user: results.rows[0],
    });
  });
});

app.listen(8000, () => {
  console.log("server started successfully");
});
