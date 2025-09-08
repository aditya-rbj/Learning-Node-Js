const http = require("http");
const fs = require("fs");

const myServer = http.createServer((req, res) => {
  const log = `${Date.now()} : This is the log logged.\n`;

  fs.appendFile("log.txt", log, (err, data) => {
    if (err) throw err;
    console.log("File created successfully");
  });

  console.log("A request has been hit on the server");
  res.end("Hello from server");
});

myServer.listen(8000, () => console.log("Server has started"));
