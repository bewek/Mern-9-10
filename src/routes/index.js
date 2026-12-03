const express = require("express");

const todoRouter = require("./todo.route");
const authRouter = require("./auth.route");

const router = express.Router();

router.use("/todo", todoRouter);
router.use("/auth", authRouter);

module.exports = router;
