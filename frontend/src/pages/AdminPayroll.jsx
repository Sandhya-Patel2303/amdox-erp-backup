import React, { useEffect, useState } from "react";
import axios from "axios";
import "./AdminPayroll.css";

function AdminPayroll() {
  const [salaries, setSalaries] = useState([]);
  const [selectedSalary, setSelectedSalary] = useState(null);
  const [formData, setFormData] = useState({
  basicSalary: "",
  bonus: "",
  deduction: "",
});

  const token = localStorage.getItem("token");

  const fetchSalaries = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/v1/salary/all",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setSalaries(res.data);
    } catch (error) {
      console.error(error);
      alert("Failed to load salary records");
    }
  };

const editSalary = (salary) => {
  setSelectedSalary(salary);

  setFormData({
    basicSalary: salary.basicSalary,
    bonus: salary.bonus,
    deduction: salary.deduction,
  });
};
const handleChange = (e) => {
  setFormData({
    ...formData,
    [e.target.name]: e.target.value,
  });
};

const updateSalary = async () => {
  try {
    await axios.put(
      `http://localhost:5000/api/v1/salary/${selectedSalary._id}`,
      {
        basicSalary: Number(formData.basicSalary),
        bonus: Number(formData.bonus),
        deduction: Number(formData.deduction),
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    alert("Salary updated successfully.");

    setSelectedSalary(null);

    fetchSalaries();

  } catch (error) {
    console.error(error);
    alert("Failed to update salary.");
  }
};

  useEffect(() => {
    fetchSalaries();
  }, []);

  return (
    <div className="admin-payroll-container">
      <h1>Payroll Management</h1>

      <table className="payroll-table">
        <thead>
          <tr>
            <th>Employee</th>
            <th>Basic Salary</th>
            <th>Bonus</th>
            <th>Deduction</th>
            <th>Net Salary</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {salaries.map((salary) => (
            <tr key={salary._id}>
              <td>{salary.user?.name}</td>
              <td>₹ {salary.basicSalary}</td>
              <td>₹ {salary.bonus}</td>
              <td>₹ {salary.deduction}</td>
              <td>
                ₹{" "}
                {salary.basicSalary +
                  salary.bonus -
                  salary.deduction}
              </td>
<td>
  <button
    onClick={() => editSalary(salary)}
  >
    Edit
  </button>
</td>
              
            </tr>
          ))}
        </tbody>
      </table>
{selectedSalary && (

<div
style={{
marginTop:"30px",
padding:"20px",
border:"1px solid #ccc",
borderRadius:"10px",
background:"#f9f9f9"
}}
>

<h2>Edit Salary</h2>

<input
type="number"
name="basicSalary"
value={formData.basicSalary}
onChange={handleChange}
placeholder="Basic Salary"
/>

<br/><br/>

<input
type="number"
name="bonus"
value={formData.bonus}
onChange={handleChange}
placeholder="Bonus"
/>

<br/><br/>

<input
type="number"
name="deduction"
value={formData.deduction}
onChange={handleChange}
placeholder="Deduction"
/>

<br/><br/>

<button onClick={updateSalary}>
Save
</button>

<button
style={{marginLeft:"10px"}}
onClick={()=>{
setSelectedSalary(null);
}}
>
Cancel
</button>

</div>

)}

    </div>
  );
}

export default AdminPayroll;