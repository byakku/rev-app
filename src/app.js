import { isValidDateOfBirth, isValidUsername } from "./validation.js";
import { calculateDaysUntilBirthday, isTodayBirthday } from "./birthday.js";
import express from "express";

// const express = require("express");
const app = express();
const port = process.env.APP_PORT || "3000";

// needed for express to parse json
app.use(express.json());

// using map for sake of simplicity.
// can use SQLite or other database, if needed to scale can use managed
// solutions like AWS RDS.
const userDatabase = new Map();

// PUT /hello/<username> - type string
app.put("/hello/:username", (req, res) => {
  const { username } = req.params;
  const { dateOfBirth } = req.body;

  // validate username and date of birth
  if (!isValidUsername(username)) {
    return res.status(400).json({
      error: "Username has to contain only letters",
    });
  }
  if (!dateOfBirth || !isValidDateOfBirth(dateOfBirth)) {
    return res.status(400).json({
      error: "dateOfBirth must be in YYYY-MM-DD format and before today's date",
    });
  }

  // put object in map
  userDatabase.set(username, { dateOfBirth });

  res.status(200).json({
    message: `User ${username} saved successfully`,
  });
});

// GET /hello/<username> - fetch hello birthday message
app.get("/hello/:username", (req, res) => {
  const { username } = req.params;

  // validate username
  if (!isValidUsername(username)) {
    return res.status(400).json({
      error: "Username must contain only letters",
    });
  }

  // check if user exists
  const userData = userDatabase.get(username);
  if (!userData) {
    return res.status(404).json({
      error: "User not found",
    });
  }

  // check for birthday
  if (isTodayBirthday(userData.dateOfBirth)) {
    return res.status(200).json({
      message: `Hello, ${username}! Happy birthday!`,
    });
  }

  // calculate days until birthday
  const daysUntilBirthday = calculateDaysUntilBirthday(userData.dateOfBirth);

  return res.status(200).json({
    message: `Hello, ${username}! Your birthday is in ${daysUntilBirthday} day(s)`,
  });
});

// basic error handling
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    error: "Something went wrong!",
  });
});

app.use((req, res) => {
  res.status(404).json({
    error: "Route not found",
  });
});

// Start the server, explicitly on 0.0.0.0
app.listen(port, "0.0.0.0", () => {
  console.log(`Revolut Birthday app running at http://localhost:${port} :)`);
  console.log("Available endpoints:");
  console.log(`  PUT /hello/<username> - save user in database`);
  console.log(`  GET /hello/<username> - get user's birthday message`);
});
