const express = require("express");

const app = express();

app.use(express.json()); // middleware

app.get("/", (req, res) => {
  res.send("hello world");
});

app.get("/about", (req, res) => {
  res.send("About page");
});

app.get("/contact", (req, res) => {
  res.json("Contact Page");
});

app.post("/create_user", (req, res) => {
  console.log("body", req.body);
  res.json(req.body);
});

app.listen(3000, () => {
  console.log("Server started listening on port: 3000");
});
