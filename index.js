const express = require("express");

const app = express();

app.get("/", (req, res) => {
  res.json({ message: "Every thing is ok" });
});

app.get("/about", (req, res) => {
  res.send("This is about page " + req.query.name);
});

app.listen(8000, () => {
  console.log("server started");
});
