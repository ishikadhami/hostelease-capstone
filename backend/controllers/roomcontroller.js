import Room from "../models/room.js";
import User from "../models/user.js";

export async function getRooms(req, res) {
  try {
    const rooms = await Room.find()
      .populate("occupants", "name email")
      .sort({ block: 1, roomNumber: 1 });

    return res.json(rooms);
  } catch (error) {
    return res.status(500).json({ message: "Could not load rooms" });
  }
}

export async function createRoom(req, res) {
  try {
    const { block, roomNumber, capacity } = req.body;

    if (!block || !roomNumber || !capacity) {
      return res.status(400).json({
        message: "Block, room number, and capacity are required"
      });
    }

    const room = await Room.create({ block, roomNumber, capacity });
    return res.status(201).json(room);
  } catch (error) {
    return res.status(400).json({ message: "Could not create room" });
  }
}

export async function assignStudent(req, res) {
  try {
    const { studentId } = req.body;
    const room = await Room.findById(req.params.roomId);
    const student = await User.findById(studentId);

    if (!room) {
      return res.status(404).json({ message: "Room not found" });
    }

    if (!student || student.role !== "student") {
      return res.status(404).json({ message: "Student not found" });
    }

    if (room.occupants.length >= room.capacity) {
      return res.status(400).json({ message: "This room is full" });
    }

    await Room.updateMany(
      { occupants: studentId },
      { $pull: { occupants: studentId } }
    );

    room.occupants.push(studentId);

    if (room.occupants.length >= room.capacity) {
      room.status = "full";
    }

    await room.save();

    return res.json(
      await room.populate("occupants", "name email")
    );
  } catch (error) {
    return res.status(400).json({ message: "Could not assign student" });
  }
}


export async function getStudents(req, res) {
  try {
    const students = await User.find({ role: "student" })
      .select("name email")
      .sort({ name: 1 });

    return res.json(students);
  } catch (error) {
    return res.status(500).json({ message: "Could not load students" });
  }
}