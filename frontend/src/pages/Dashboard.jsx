import React,{useEffect,useState} from "react";
import {useNavigate} from "react-router-dom";
import api from "../services/api";
import "./Dashboard.css";

const Dashboard=()=>{

const navigate=useNavigate();

const [stats,setStats]=useState({

employeeCount:0,
products:0,
revenue:0,
totalExpense:0,
netProfit:0

});

useEffect(()=>{

fetchDashboardData();

},[]);

const fetchDashboardData=async()=>{

try{

const response=await api.get(
"http://localhost:5000/dashboard/stats"
);

setStats(response.data);

}catch(error){

console.log(error);

}

};

return(

<div className="dashboard">

<div className="sidebar">

<h2 className="logo">
AMDOX ERP
</h2>

<ul>

<li onClick={()=>navigate("/dashboard")}>
Dashboard
</li>

<li onClick={()=>navigate("/employees")}>
Employees
</li>

<li onClick={()=>navigate("/inventory")}>
Inventory
</li>

<li onClick={()=>navigate("/finance")}>
Finance
</li>

<li onClick={()=>navigate("/reports")}>
Reports
</li>

<li
onClick={()=>{
localStorage.removeItem("token");
navigate("/");
}}
>
Logout
</li>

</ul>

</div>

<div className="main-content">

<div className="welcome-box">

<h1>
Welcome to Amdox ERP
</h1>

<p>
Manage your business in one place
</p>

</div>

<div className="dashboard-cards">

<div className="card" onClick={()=>navigate("/employees")}>
<h3>Employees</h3>
<p>{stats.employeeCount}</p>
</div>

<div className="card" onClick={()=>navigate("/inventory")}>
<h3>Products</h3>
<p>{stats.products}</p>
</div>

<div className="card" onClick={()=>navigate("/finance")}>
<h3>Revenue</h3>
<p>₹ {stats.revenue}</p>
</div>

<div className="card">
<h3>Expenses</h3>
<p>₹ {stats.totalExpense}</p>
</div>

<div className="card">
<h3>Net Profit</h3>
<p>₹ {stats.netProfit}</p>
</div>

<div className="card">
<h3>Summary</h3>
<p>
Employees: {stats.employeeCount}
<br/>
Products: {stats.products}
</p>
</div>

</div>

</div>

</div>

);

};

export default Dashboard;