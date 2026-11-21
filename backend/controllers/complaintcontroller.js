import Complaint from "../models/complaint.js";
import Room from "../models/room.js";

export async function getComplaints(req, res) {
  try {
    const filter = req.user.role === "student"
      ? { student: req.user.id }
      : {};

    const complaints = await Complaint.find(filter)
      .populate("student", "name email")
      .populate("room", "block roomNumber")
      .sort({ createdAt: -1 });

    return res.json(complaints);
  } catch (error) {
    return res.status(500).json({ message: "Could not load complaints" });
  }
}

export async function createComplaint(req, res) {
  try {
    const { room, category, title, description, priority } = req.body;

    if (!room || !category || !title || !description) {
      return res.status(400).json({
        message: "Room, category, title, and description are required"
      });
    }

    const assignedRoom = await Room.findOne({
      _id: room,
      occupants: req.user.id
    });

    if (!assignedRoom) {
      return res.status(403).json({
        message: "You can report an issue only for your assigned room"
      });
    }

    const complaint = await Complaint.create({
      student: req.user.id,
      room,
      category,
      title,
      description,
      priority
    });

    return res.status(201).json(complaint);
  } catch (error) {
    return res.status(400).json({ message: "Could not submit complaint" });
  }
}

export async function updateComplaintStatus(req, res) {
  try {
    const allowedStatuses = ["open", "in-progress", "resolved"];

    if (!allowedStatuses.includes(req.body.status)) {
      return res.status(400).json({ message: "Invalid complaint status" });
    }

    const complaint = await Complaint.findByIdAndUpdate(
      req.params.complaintId,
      { status: req.body.status },
      { new: true, runValidators: true }
    );

    if (!complaint) {
      return res.status(404).json({ message: "Complaint not found" });
    }

    return res.json(complaint);
  } catch (error) {
    return res.status(400).json({ message: "Could not update complaint" });
  }
}