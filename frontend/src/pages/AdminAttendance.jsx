import React, { useEffect, useState } from "react";
import axios from "axios";
import "./AdminAttendance.css";

function AdminAttendance() {
  const [attendance, setAttendance] = useState([]);

  const token = localStorage.getItem("token");

  const fetchAttendance = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/v1/attendance/all",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setAttendance(res.data);
    } catch (error) {
      console.error(error);
      alert("Failed to load attendance.");
    }
  };

  useEffect(() => {
    fetchAttendance();
  }, []);

  return (
    <div className="admin-attendance-container">
      <h1>Attendance Management</h1>

      <table className="attendance-table">
        <thead>
          <tr>
            <th>Employee</th>
            <th>Email</th>
            <th>Date</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {attendance.map((item) => (
            <tr key={item._id}>
              <td>{item.user?.name}</td>
              <td>{item.user?.email}</td>
              <td>{item.date}</td>
              <td>{item.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default AdminAttendance;