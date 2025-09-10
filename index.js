// Import required modules
const express = require("express"); // Web framework
const user = require("./MOCK_DATA.json"); // Static mock user data (JSON file)
const fs = require("fs"); // File system module for reading/writing files

const app = express(); // Create express app instance
const Port = 8000; // Define server port

// Middleware to parse application/x-www-form-urlencoded form data
app.use(express.urlencoded({ extended: true }));

app.use((req, res, next) => {
  console.log("hello from middleware 1");
  next();
});

app.use((req, res, next) => {
  console.log("hello from middleware 2");
  req.name = "Aditya";
  next();
});

app.use((req, res, next) => {
  console.log("hello from middleware 3", req.name);
  next();
});

// ✅ Root route
app.get("/", (req, res) => {
  res.send("Home Page !");
});

// ✅ Get all users as JSON
app.get("/user", (req, res) => {
  res.json(user); // Send the entire user array as JSON
});

// ✅ Get users as an HTML list
app.get("/userlist", (req, res) => {
  const data = `
    <ul>
      ${user
        .map((item) => {
          return `<li>${item.first_name} ${item.last_name}</li>`;
        })
        .join("")}
    </ul>
  `;
  res.send(data); // Send generated HTML as response
});

// ✅ Get a specific user by ID using URL parameter
app.get("/user/:id", (req, res) => {
  const userId = Number(req.params.id); // Get ID from URL and convert to number
  const data = user.find((item) => item.id === userId); // Find user by ID

  if (data) {
    res.json(data); // If user found, send it
    return;
  }

  // If no user found
  res.json({ res: `No User Found for id ${userId}` });
  return;
});

// ✅ POST route to add a new user
app.post("/user", (req, res) => {
  const data = req.body; // Extract form data from request body
  console.log("body", data); // Log received data

  // Clone existing users and add new user with next ID
  const userData = [...user];
  userData.push({ ...data, id: userData.length + 1 });

  // Overwrite the MOCK_DATA.json file with the new array
  fs.writeFile("MOCK_DATA.json", JSON.stringify(userData, null, 2), (err) => {
    if (err) {
      // Handle write error
      res.json({ error: "Something went wrong" });
      return;
    }

    // Respond with success
    res.json({ data: "Data created successfully." });
    return;
  });
});

// ✅ Start the server
app.listen(Port, () => {
  console.log("server has started");
});
