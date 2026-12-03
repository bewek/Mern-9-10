const express = require("express");

const router = express.Router();

router.get("/", (req, res) => {
  res.send("hello world");
});

router.get("/about", (req, res) => {
  res.send("About page");
});

router.get("/contact", (req, res) => {
  res.json("Contact Page");
});

router.post("/create_user", (req, res) => {
  console.log("body", req.body);
  res.json(req.body);
});

module.exports = router;
