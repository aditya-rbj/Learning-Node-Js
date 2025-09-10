const express = require("express");
const user = require("./MOCK_DATA.json");
const fs = require("fs");

const app = express();
const Port = 8000;

// ✅ Middleware to parse application/x-www-form-urlencoded form data (e.g., HTML form submissions)
app.use(express.urlencoded({ extended: true }));

// ✅ GLOBAL MIDDLEWARE: Log incoming request headers
app.use((req, res, next) => {
  console.log("🔹 Incoming Request Headers:", req.headers); // Log all headers from the client
  next();
});

app.get("/", (req, res) => {
  res.send("Home Page !");
});

app.get("/user", (req, res) => {
  // ✅ Set a custom response header
  // - res.set() is an Express helper method (wraps res.setHeader from Node.js)
  // - Can be used to set one or multiple headers
  // - Preferred in Express apps
  res.set("x-name", "Aditya"); // Sends: x-name: Aditya
  res.json(user); // Respond with JSON user data
});

app.get("/userlist", (req, res) => {
  // ✅ Return HTML list of users
  const data = `
    <ul>
      ${user
        .map((item) => {
          return `<li>${item.first_name} ${item.last_name}</li>`;
        })
        .join("")}
    </ul>
  `;
  res.send(data);
});

app.get("/user/:id", (req, res) => {
  // ✅ Get user by ID using route parameter
  const userId = Number(req.params.id);
  const data = user.find((item) => item.id === userId);

  if (data) {
    res.json(data);
    return;
  }

  res.json({ res: `No User Found for id ${userId}` });
  return;
});

app.post("/user", (req, res) => {
  // ✅ Handle form submission (x-www-form-urlencoded)
  const data = req.body;
  console.log("🔸 Request Body:", data);

  // Clone existing user array and add the new user
  const userData = [...user];
  userData.push({ ...data, id: userData.length + 1 });

  // ✅ Save updated user data to MOCK_DATA.json
  fs.writeFile("MOCK_DATA.json", JSON.stringify(userData, null, 2), (err) => {
    if (err) {
      res.json({ error: "Something went wrong" });
      return;
    }

    res.json({ data: "Data created successfully." });
    return;
  });
});

app.listen(Port, () => {
  console.log("✅ Server started on port", Port);
});

// ─────────────────────────────────────────────
// ✅ HEADERS IN EXPRESS — QUICK REFERENCE
// ─────────────────────────────────────────────

// ✅ Set a single response header
res.set("x-name", "Aditya");

// ✅ Set multiple headers using an object
res.set({
  "x-name": "Aditya",
  "x-role": "admin",
});

// ✅ Alternative: Use native Node.js method (not preferred in Express)
res.setHeader("x-powered-by", "Node.js");

// ✅ Read all incoming request headers
console.log(req.headers); // returns an object with all headers

// ✅ Read a specific header (case-insensitive) — Express helper
const userAgent = req.get("User-Agent");
console.log("User-Agent:", userAgent);

// ✅ Read a specific header — Node.js style
const contentType = req.headers["content-type"];
console.log("Content-Type:", contentType);

// ✅ Example of middleware that checks headers
app.use((req, res, next) => {
  const apiKey = req.get("x-api-key");
  if (!apiKey || apiKey !== "secret123") {
    return res.status(401).send("Unauthorized");
  }
  next();
});
