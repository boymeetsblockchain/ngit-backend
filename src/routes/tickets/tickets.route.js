const express = require("express");
const {
  createTicket,
} = require("../../controllers/tickets/tickets.controller");

const auth = require("../../middleware/auth.middleware");
const router = express.Router();

router.post("/", auth, createTicket);
router.get("/:id", auth, getTicket);
router.delete("/:id", auth, deleteTicket);
router.put("/:id", auth, updateTicket);

module.exports = router;
