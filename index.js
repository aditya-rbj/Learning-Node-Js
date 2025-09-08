// Import the required built-in modules
const http = require("http"); // For creating the HTTP server
const fs = require("fs"); // For file system operations (like logging)
const url = require("url"); // For parsing URLs and extracting query parameters

// Create an HTTP server
const server = http.createServer((req, res) => {
  // Ignore browser's automatic favicon request
  if (req.url === "/favicon.ico") {
    return res.end(); // Stop processing and end the response
  }

  // Create a log entry with the current timestamp and requested URL
  const log = `${Date.now()} : ${req.url} New Req Received\n`;

  // Parse the full URL including query parameters
  const myUrl = url.parse(req.url, true);

  // Append the log entry to 'log.txt' file asynchronously
  fs.appendFile("log.txt", log, (err) => {
    if (err) {
      console.log("Some error occurred while logging the request.");
      return res.end("Log failed"); // Respond with error if logging fails
    }
  });

  // Route handling based on pathname
  switch (myUrl.pathname) {
    case "/":
      // Respond to the root path
      res.end("This is the home page");
      break;

    case "/about":
      // Check if query parameter "name" is provided
      if (myUrl.query.name) {
        res.end(`About page with query name : ${myUrl.query.name}`);
      } else {
        res.end("About page");
      }
      break;

    default:
      // Respond with a 404 message for unknown paths
      res.end("404 page");
  }
});

// Start the server and listen on port 8000
server.listen(8000, () => {
  console.log("Server started on port 8000");
});
