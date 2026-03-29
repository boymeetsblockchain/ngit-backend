const mongoose = require("mongoose");

const ticketSchema = new mongoose.Schema(
  {
    ticketNumber: {
      type: String,
      required: true,
      unique: true,
    },
    issueDate: {
      type: Date,
      default: Date.now,
    },
    content: {
      type: String,
      required: true,
    },
    // Reference to the User model with a unique constraint
    assignedTo: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true, // This enforces the 1:1 relationship
    },
  },
  { timestamps: true },
);

const Ticket = mongoose.model("Ticket", ticketSchema);
module.exports = Ticket;
