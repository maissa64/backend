
// Il définit les routes que Postman peut appeler.
const express = require("express");
const {
  createTask,
  getTasks,
} = require("../controllers/taskController");

const router = express.Router();

router.post("/items", createTask);
router.get("/items", getTasks);

module.exports = router;
