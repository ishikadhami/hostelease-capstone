import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";

function RoomAllocation() {
  const { token } = useAuth();
  const [rooms, setRooms] = useState([]);
  const [students, setStudents] = useState([]);
  const [message, setMessage] = useState("");

  useEffect(() => {
    async function loadOptions() {
      try {
        const headers = { Authorization: `Bearer ${token}` };

        const [roomResponse, studentResponse] = await Promise.all([
          fetch("https://hostelease-capstone.onrender.com/api/rooms", { headers }),
          fetch("https://hostelease-capstone.onrender.com/api/rooms/students", { headers })
        ]);

        const roomData = await roomResponse.json();
        const studentData = await studentResponse.json();

        if (!roomResponse.ok || !studentResponse.ok) {
          throw new Error("Could not load rooms or students");
        }

        setRooms(roomData);
        setStudents(studentData);
      } catch (error) {
        setMessage(error.message);
      }
    }

    loadOptions();
  }, [token]);

  async function handleSubmit(event) {
    event.preventDefault();
    setMessage("");

    const form = event.target;

    try {
      const response = await fetch(
        `https://hostelease-capstone.onrender.com/api/rooms/${form.room.value}/assign`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify({ studentId: form.student.value })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Could not assign room");
      }

      setMessage("Student assigned successfully. Refresh the page to see the update.");
      form.reset();
    } catch (error) {
      setMessage(error.message);
    }
  }

  return (
    <section>
      <h2>Assign a room</h2>

      <form onSubmit={handleSubmit}>
        <label>
          Student
          <select name="student" required defaultValue="">
            <option value="" disabled>Select a student</option>
            {students.map((student) => (
              <option key={student._id} value={student._id}>
                {student.name} ({student.email})
              </option>
            ))}
          </select>
        </label>

        <label>
          Room
          <select name="room" required defaultValue="">
            <option value="" disabled>Select a room</option>
            {rooms
              .filter((room) => room.status !== "maintenance")
              .map((room) => (
                <option key={room._id} value={room._id}>
                  Block {room.block}, Room {room.roomNumber}
                  ({room.occupants.length}/{room.capacity})
                </option>
              ))}
          </select>
        </label>

        <button type="submit">Assign room</button>
      </form>

      {message && <p>{message}</p>}
    </section>
  );
}

export default RoomAllocation;