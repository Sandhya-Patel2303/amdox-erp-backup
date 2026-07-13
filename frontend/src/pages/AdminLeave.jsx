import React, { useEffect, useState } from "react";
import axios from "axios";
import "./AdminLeave.css";

function AdminLeave() {
  const [leaves, setLeaves] = useState([]);

  const token = localStorage.getItem("token");

  const fetchLeaves = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/v1/leave/all",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setLeaves(res.data);
    } catch (error) {
      console.error(error);
      alert("Failed to load leave requests");
    }
  };

const updateStatus = async (id, status) => {
  try {
    await axios.put(
      `http://localhost:5000/api/v1/leave/${id}`,
      { status },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    fetchLeaves();
  } catch (error) {
    console.error(error);
    alert("Failed to update leave status");
  }
};

  useEffect(() => {
    fetchLeaves();
  }, []);

  return (
    <div className="admin-leave-container">
      <h1>Leave Management</h1>

      <table className="leave-table">
        <thead>
          <tr>
            <th>Employee</th>
            <th>Leave Type</th>
            <th>From</th>
            <th>To</th>
            <th>Reason</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {leaves.map((leave) => (
            <tr key={leave._id}>
              <td>{leave.user?.name}</td>
              <td>{leave.leaveType}</td>
              <td>{leave.fromDate?.substring(0, 10)}</td>
              <td>{leave.toDate?.substring(0, 10)}</td>
              <td>{leave.reason}</td>
              <td>{leave.status}</td>

<td>
  <button
    onClick={() => updateStatus(leave._id, "Approved")}
  >
    Approve
  </button>

  <button
    onClick={() => updateStatus(leave._id, "Rejected")}
    style={{ marginLeft: "10px" }}
  >
    Reject
  </button>
</td>
              
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default AdminLeave;