const express = require("express");
const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

let users = [];

app.post("/user", (req, res) => {
  const { name, email } = req.body;

  if (!name || !email) {
    return res.status(400).json({
      status: "error",
      message: "Name and email are required"
    });
  }

  users.push({ name, email });

  res.json({
    status: "success",
    message: "User data saved",
    data: { name, email }
  });
});

app.get("/user", (req, res) => {
  res.json(users);
});

app.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});





// HOW TO RUN THIS PROGRAM:

// REQUIRED SETUP (Run these once if not already done):
// npm init -y
// npm install express
// npm install

// HOW TO RUN THIS APPLICATION:
// Step 1: Open terminal inside this folder
// Step 2: Run → node app.js
// Step 3: Test using curl command below:

// Open New Terminal and go to file using cd filename 
// curl command for testing:
// curl -X POST -H "Content-Type: application/json" -d '{"name":"Vaibhav","email":"vaibhav@gmail.com"}' http://localhost:3000/user
