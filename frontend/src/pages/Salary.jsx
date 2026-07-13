import { useEffect, useState } from "react";
import axios from "axios";
import "./Salary.css";

function Salary() {

  const token = localStorage.getItem("token");

  const [salaryData, setSalaryData] = useState({

    basicSalary: 0,

    bonus: 0,

    deduction: 0,

    netSalary: 0

  });

  useEffect(() => {

    fetchSalary();

  }, []);

  const fetchSalary = async () => {

    try {

      const res = await axios.get(

        "http://localhost:5000/api/v1/salary",

        {

          headers: {

            Authorization: `Bearer ${token}`

          }

        }

      );

      setSalaryData(res.data);

    }

    catch (error) {

      console.log(error);

    }

  };

  return (

    <div className="salary-container">

      <h1>Salary Details</h1>

      <div className="salary-grid">

        <div className="salary-card">

          <h3>Basic Salary</h3>

          <h2>₹{salaryData.basicSalary}</h2>

        </div>

        <div className="salary-card">

          <h3>Bonus</h3>

          <h2>₹{salaryData.bonus}</h2>

        </div>

        <div className="salary-card">

          <h3>Deduction</h3>

          <h2>₹{salaryData.deduction}</h2>

        </div>

        <div className="salary-card">

          <h3>Net Salary</h3>

          <h2>₹{salaryData.netSalary}</h2>

        </div>

      </div>

    </div>

  );

}

export default Salary;