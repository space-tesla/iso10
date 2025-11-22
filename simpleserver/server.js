const http = require("http");

const server = http.createServer((req, res) => {
  res.write("Welcome to Node.js simple server!");
  res.end();
});

server.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});




// HOW TO RUN THIS PROGRAM:

// REQUIRED SETUP (Run these once if not already done):
// npm init -y
// npm install express
// npm install

// HOW TO RUN THIS APPLICATION:
// Step 1: Open terminal inside this folder
// Step 2: Run → node server.js
// Step 3: Open browser → http://localhost:3000
