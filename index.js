const http = require("http");
const fs = require("fs");
const url = require("url");

const server = http.createServer((req, res) => {
  const myURL = url.parse(req.url, true);
  const queryParams = myURL.query;
  let formattedParams = "";
  for (const key in queryParams) {
    formattedParams += `${key}: ${queryParams[key]}, `;
  }
  formattedParams = formattedParams.slice(0, -2); // Remove trailing comma and space

  if (req.url === "/favicon.ico") return res.end();
  let logData = "";
  if (formattedParams === "") {
    logData = `Timestamp - ${new Date().toISOString()}, URL - ${req.url} \n`;
  } else {
    logData = `Timestamp - ${new Date().toISOString()}, URL - ${
      req.url
    }, Query parameters - ${formattedParams} \n`;
  }

  fs.appendFile("log.txt", logData, (err) => {
    if (err) console.log(err);
    switch (myURL.pathname) {
      case "/home":
        res.end("Welcome to the Home Page\n");
        break;
      case "/profile":
        res.end("Profile Page\n");
        break;
      case "/search":
        res.end("Search Page\n");
        break;
      default:
        res.end("Unknown Page\n");
    }
    // res.end("Logged\n");
  });
});

server.listen(3000, () => {
  console.log("Server listening on port 3000");
});
