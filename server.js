const express = require("express");
const mysql = require("mysql2");
const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());
app.use(express.static("frontend"));

// MySQL Connection
const db = mysql.createConnection({
  host: "localhost",
  user: "root",      // your MySQL username
  password: "",      // your MySQL password
  database: "community_db"
});

// Connect DB
db.connect(err => {
  if (err) {
    console.log("Database connection failed");
  } else {
    console.log("Connected to MySQL Database");
  }
});

// Add issue
app.post("/report", (req, res) => {
  const { name, issue, location } = req.body;
  const sql = "INSERT INTO issues (name, issue, location) VALUES (?, ?, ?)";
  db.query(sql, [name, issue, location], (err) => {
    if (err) throw err;
    res.send("Issue reported successfully");
  });
});

// Get all issues
app.get("/issues", (req, res) => {
  db.query("SELECT * FROM issues", (err, results) => {
    if (err) throw err;
    res.json(results);
  });
});

// Delete issue
app.delete("/resolve/:id", (req, res) => {
  const sql = "DELETE FROM issues WHERE id = ?";
  db.query(sql, [req.params.id], (err) => {
    if (err) throw err;
    res.send("Issue resolved");
  });
});

// Start server
app.listen(PORT, () => {
  console.log(Server running at http://localhost:${PORT});
});