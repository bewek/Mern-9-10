const express = require("express");

const router = express.Router();

router.post("/login", (req, res) => {
  res.json("Login api");
});

router.get("/login", (req, res) => {
  res.json("Login get api");
});

router.post("/register", (req, res) => {
  res.json("Register API");
});

module.exports = router;
