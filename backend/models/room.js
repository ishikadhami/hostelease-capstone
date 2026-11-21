import mongoose from "mongoose";

const roomSchema = new mongoose.Schema(
  {
    block: {
      type: String,
      required: true,
      trim: true
    },
    roomNumber: {
      type: String,
      required: true,
      trim: true
    },
    capacity: {
      type: Number,
      required: true,
      min: 1
    },
    occupants: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
      }
    ],
    status: {
      type: String,
      enum: ["available", "full", "maintenance"],
      default: "available"
    }
  },
  { timestamps: true }
);

roomSchema.index({ block: 1, roomNumber: 1 }, { unique: true });

const Room = mongoose.model("Room", roomSchema);

export default Room;