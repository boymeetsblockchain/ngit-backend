const Ticket = require("../../models/tickets/ticket.model");

const createTicket = async (req, res) => {
  const userId = req.user._id;

  const { content } = req.body;

  if (!content) {
    return res.status(400).json({ message: "Content is required" });
  }

  try {
    const ticketExists = await Ticket.findOne({ assignedTo: userId });

    if (ticketExists) {
      return res
        .status(400)
        .json({ message: "A ticket already exists for this user" });
    }

    const newTicket = new Ticket({
      content,
      assignedTo: userId,
      ticketNumber: `TICKET-${Date.now()}`,
    });
    await newTicket.save();
    return res
      .status(201)
      .json({ message: "Ticket created successfully", ticket: newTicket });
  } catch (error) {
    console.error("Error creating ticket:", error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};

const getTicket = async (req, res) => {};

const deleteTicket = async (req, res) => {};

const updateTicket = async (req, res) => {};

module.exports = {
  createTicket,
  getTicket,
  deleteTicket,
  updateTicket,
};
