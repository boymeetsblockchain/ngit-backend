const express = require("express");
const {
  createTicket,
  getTicket,
  deleteTicket,
  updateTicket,
} = require("../../controllers/tickets/tickets.controller");

const auth = require("../../middlewares/auth.middleware");
const router = express.Router();

router.post("/", auth, createTicket);
router.get("/:id", auth, getTicket);
router.delete("/:id", auth, deleteTicket);
router.put("/:id", auth, updateTicket);

module.exports = router;
