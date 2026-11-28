import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import RoomAllocation from "./roomallocation.jsx";

const API_URL = "https://hostelease-capstone.onrender.com/api";

function Dashboard() {
  const { token, user, logout } = useAuth();
  const [rooms, setRooms] = useState([]);
  const [complaints, setComplaints] = useState([]);
  const [summary, setSummary] = useState(null);
  const [error, setError] = useState("");

  async function apiRequest(path, options = {}) {
    const response = await fetch(`${API_URL}${path}`, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
        ...options.headers
      }
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Request failed");
    }

    return data;
  }

  async function loadData() {
    try {
      const [roomData, complaintData] = await Promise.all([
        apiRequest("/rooms"),
        apiRequest("/complaints")
      ]);

      setRooms(roomData);
      setComplaints(complaintData);

      if (user.role === "warden" || user.role === "admin") {
        const dashboardData = await apiRequest("/dashboard");
        setSummary(dashboardData);
      }

      setError("");
    } catch (err) {
      setError(err.message);
    }
  }

  useEffect(() => {
    loadData();
  }, []);

  async function handleComplaint(event) {
    event.preventDefault();
    const form = event.target;

    try {
      await apiRequest("/complaints", {
        method: "POST",
        body: JSON.stringify({
          room: form.room.value,
          category: form.category.value,
          title: form.title.value,
          description: form.description.value,
          priority: form.priority.value
        })
      });

      form.reset();
      loadData();
    } catch (err) {
      setError(err.message);
    }
  }

  async function changeStatus(complaintId, status) {
    try {
      await apiRequest(`/complaints/${complaintId}/status`, {
        method: "PATCH",
        body: JSON.stringify({ status })
      });

      loadData();
    } catch (err) {
      setError(err.message);
    }
  }

  const isStudent = user?.role === "student";

  const myRooms = rooms.filter((room) =>
    room.occupants.some((occupant) => occupant._id === user.id)
  );

  return (
    <main>
      <header>
        <h1>HostelEase Dashboard</h1>
        <p>
          Welcome, {user?.name} ({user?.role})
        </p>
        <button onClick={logout}>Sign out</button>
      </header>

      {error && <p style={{ color: "crimson" }}>{error}</p>}

      {summary && (
        <section>
          <h2>Hostel summary</h2>
          <p>Total rooms: {summary.totalRooms}</p>
          <p>Total complaints: {summary.totalComplaints}</p>
          <p>Occupied beds: {summary.occupiedBeds}</p>
          <p>Occupancy: {summary.occupancyPercentage}%</p>
        </section>
      )}

      {(user.role === "warden" || user.role === "admin") && (
        <RoomAllocation />
      )}

      <section>
        <h2>{isStudent ? "My room" : "Hostel rooms"}</h2>

        {(isStudent ? myRooms : rooms).map((room) => (
          <article key={room._id}>
            <h3>
              Block {room.block}, Room {room.roomNumber}
            </h3>
            <p>
              Beds occupied: {room.occupants.length} / {room.capacity}
            </p>
            <p>Status: {room.status}</p>
          </article>
        ))}

        {isStudent && myRooms.length === 0 && (
          <p>You do not have a room assigned yet.</p>
        )}
      </section>

      {isStudent && (
        <section>
          <h2>Report a room issue</h2>

          <form onSubmit={handleComplaint}>
            <label>
              Room
              <select name="room" required>
                {myRooms.map((room) => (
                  <option key={room._id} value={room._id}>
                    Block {room.block}, Room {room.roomNumber}
                  </option>
                ))}
              </select>
            </label>

            <label>
              Category
              <select name="category">
                <option>Plumbing</option>
                <option>Electrical</option>
                <option>Cleaning</option>
                <option>Furniture</option>
                <option>Internet</option>
                <option>Other</option>
              </select>
            </label>

            <label>
              Title
              <input name="title" required />
            </label>

            <label>
              Description
              <textarea name="description" required />
            </label>

            <label>
              Priority
              <select name="priority">
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </label>

            <button type="submit">Submit complaint</button>
          </form>
        </section>
      )}

      <section>
        <h2>{isStudent ? "My complaints" : "All complaints"}</h2>

        {complaints.map((complaint) => (
          <article key={complaint._id}>
            <h3>{complaint.title}</h3>
            <p>
              {complaint.category} — {complaint.priority} priority
            </p>
            <p>{complaint.description}</p>
            <p>
              Room: {complaint.room?.block}-{complaint.room?.roomNumber}
            </p>
            <p>Status: {complaint.status}</p>

            {!isStudent && (
              <select
                value={complaint.status}
                onChange={(event) =>
                  changeStatus(complaint._id, event.target.value)
                }
              >
                <option value="open">Open</option>
                <option value="in-progress">In progress</option>
                <option value="resolved">Resolved</option>
              </select>
            )}
          </article>
        ))}
      </section>
    </main>
  );
}

export default Dashboard;