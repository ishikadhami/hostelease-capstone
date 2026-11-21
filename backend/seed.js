import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import dotenv from "dotenv";
import User from "./models/user.js";
import Room from "./models/room.js";

dotenv.config();

async function createDemoData() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);

    const hashedPassword = await bcrypt.hash("Hostel@123", 12);

    const warden = await User.findOneAndUpdate(
      { email: "warden@hostelease.demo" },
      {
        name: "Demo Warden",
        email: "warden@hostelease.demo",
        password: hashedPassword,
        role: "warden"
      },
      { upsert: true, new: true }
    );

    const student = await User.findOneAndUpdate(
      { email: "aarav@hostelease.demo" },
      {
        name: "Aarav Student",
        email: "aarav@hostelease.demo",
        password: hashedPassword,
        role: "student"
      },
      { upsert: true, new: true }
    );

    const room = await Room.findOneAndUpdate(
      { block: "A", roomNumber: "101" },
      {
        block: "A",
        roomNumber: "101",
        capacity: 2,
        status: "available"
      },
      { upsert: true, new: true }
    );

    await Room.updateOne(
      { _id: room._id },
      { $addToSet: { occupants: student._id } }
    );

    await Room.findOneAndUpdate(
      { block: "A", roomNumber: "102" },
      {
        block: "A",
        roomNumber: "102",
        capacity: 3,
        status: "available"
      },
      { upsert: true, new: true }
    );

    console.log("Demo data created.");
    console.log("Warden: warden@hostelease.demo");
    console.log("Student: aarav@hostelease.demo");
    console.log("Password for both: Hostel@123");

    await mongoose.disconnect();
  } catch (error) {
    console.error("Could not create demo data:", error.message);
    process.exit(1);
  }
}

createDemoData();