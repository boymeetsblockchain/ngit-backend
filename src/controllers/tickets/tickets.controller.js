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

const getTicket = async (req, res) => {
  const ticketId = req.params.id;

  if (!ticketId) {
    return res.status(400).json({ message: "Ticket ID is required" });
  }

  try {
    const ticket = await Ticket.findById(ticketId);

    if (!ticket) {
      return res.status(404).json({ message: "Ticket not found" });
    }

    if (ticket.assignedTo.toString() !== req.user._id.toString()) {
      return res
        .status(403)
        .json({ message: "You are not authorized to view this ticket" });
    }

    return res.status(200).json(ticket);
  } catch (error) {
    console.error("Error fetching ticket:", error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};

const deleteTicket = async (req, res) => {
  const ticketId = req.params.id;

  if (!ticketId) {
    return res.status(400).json({ message: "Ticket ID is required" });
  }

  try {
    const ticket = await Ticket.findById(ticketId);

    if (!ticket) {
      return res.status(404).json({ message: "Ticket not found" });
    }

    if (ticket.assignedTo.toString() !== req.user._id.toString()) {
      return res
        .status(403)
        .json({ message: "You are not authorized to delete this ticket" });
    }

    await Ticket.findByIdAndDelete(ticketId);

    return res.status(200).json({ message: "Ticket deleted successfully" });
  } catch (error) {
    console.error("Error deleting ticket:", error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};

const updateTicket = async (req, res) => {
  const ticketId = req.params.id;
  const { content } = req.body;

  if (!ticketId) {
    return res.status(400).json({ message: "Ticket ID is required" });
  }

  if (!content) {
    return res.status(400).json({ message: "Content is required" });
  }

  try {
    const ticket = await Ticket.findById(ticketId);

    if (!ticket) {
      return res.status(404).json({ message: "Ticket not found" });
    }

    if (ticket.assignedTo.toString() !== req.user._id.toString()) {
      return res
        .status(403)
        .json({ message: "You are not authorized to update this ticket" });
    }

    const updatedTicket = await Ticket.findByIdAndUpdate(
      ticketId,
      { content },
      { new: true },
    );

    return res
      .status(200)
      .json({ message: "Ticket updated successfully", ticket: updatedTicket });
  } catch (error) {
    console.error("Error updating ticket:", error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};

module.exports = {
  createTicket,
  getTicket,
  deleteTicket,
  updateTicket,
};
