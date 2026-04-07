import express from "express";

const app = express();
const port = 3000;

// Set EJS
app.set("view engine", "ejs");

// Route
app.get("/profile", (req, res) => {
  res.render("profile", {
    name: "Aisha Mendonsa",
    branch: "Computer Engineering",
    year: "SE"
  });
});

// Server
app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});