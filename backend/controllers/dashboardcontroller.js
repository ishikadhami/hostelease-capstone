import Room from "../models/room.js";
import Complaint from "../models/complaint.js";

export async function getDashboardSummary(req, res) {
  try {
    const [totalRooms, totalComplaints, complaintsByStatus, occupancyData] =
      await Promise.all([
        Room.countDocuments(),

        Complaint.countDocuments(),

        Complaint.aggregate([
          {
            $group: {
              _id: "$status",
              count: { $sum: 1 }
            }
          }
        ]),

        Room.aggregate([
          {
            $group: {
              _id: null,
              totalBeds: { $sum: "$capacity" },
              occupiedBeds: { $sum: { $size: "$occupants" } }
            }
          }
        ])
      ]);

    const occupancy = occupancyData[0] || {
      totalBeds: 0,
      occupiedBeds: 0
    };

    const occupancyPercentage = occupancy.totalBeds
      ? Math.round((occupancy.occupiedBeds / occupancy.totalBeds) * 100)
      : 0;

    return res.json({
      totalRooms,
      totalComplaints,
      complaintsByStatus,
      totalBeds: occupancy.totalBeds,
      occupiedBeds: occupancy.occupiedBeds,
      occupancyPercentage
    });
  } catch (error) {
    return res.status(500).json({
      message: "Could not load dashboard summary"
    });
  }
}