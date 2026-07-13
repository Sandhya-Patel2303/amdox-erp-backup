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
const currentDate=

new Date()
.toLocaleString();
const activities=[

"Employee added",
"Inventory item added",
"Revenue transaction added",
"Expense transaction added"

];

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

<li onClick={()=>navigate("/admin-leave")}>
Leave Management
</li>
<li onClick={()=>navigate("/admin-attendance")}>
Attendance Management
</li>
<li onClick={()=>navigate("/admin-payroll")}>
Payroll Management
</li>
<li
onClick={()=>navigate("/admin-profiles")}
>
Employee Profiles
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

<div
className="card"
onClick={()=>navigate("/admin-leave")}
>
<h3>Leave Management</h3>
<p>View Requests</p>
</div>

<div
className="card"
onClick={()=>navigate("/admin-attendance")}
>
<h3>Attendance</h3>
<p>View Records</p>
</div>

<div
className="card"
onClick={()=>navigate("/admin-payroll")}
>
<h3>Payroll</h3>
<p>Manage Salary</p>
</div>

<div
className="card"
onClick={()=>navigate("/admin-profiles")}
>

<h3>
Employee Profiles
</h3>

<p>
View Details
</p>

</div>

</div>

<div
className="welcome-box"
style={{
marginTop:"30px"
}}
>

<div
style={{
display:"flex",
gap:"15px",
marginBottom:"30px",
flexWrap:"wrap"
}}
>

<button
onClick={()=>navigate("/employees")}
>

Add Employee

</button>

<button
onClick={()=>navigate("/inventory")}
>

Add Product

</button>

<button
onClick={()=>navigate("/finance")}
>

Add Transaction

</button>

<button
onClick={()=>navigate("/admin-leave")}
>
Leave Requests
</button>
<button
onClick={()=>navigate("/admin-attendance")}
>
Attendance
</button>
<button
onClick={()=>navigate("/admin-payroll")}
>
Payroll
</button>

<button
onClick={()=>navigate("/admin-profiles")}
>
Employee Profiles
</button>

</div>

<div
style={{
marginBottom:"25px",
padding:"15px",
borderRadius:"10px",
background:"#f3f4f6"
}}
>

<h2>
Notifications
</h2>

<p>
🔔 Employees : {stats.employeeCount}
</p>

<p>
🔔 Products : {stats.products}
</p>

<p>
🔔 Revenue : ₹ {stats.revenue}
</p>

</div>
<div

style={{

marginBottom:"20px",
fontWeight:"bold"

}}

>

📅 {new Date().toLocaleString()}

</div>
<h2>
Recent Activity
</h2>

<br/>

{

activities.map((item,index)=>(

<div

key={index}

onClick={()=>{

if(item.includes("Employee"))
navigate("/employees");

else if(item.includes("Inventory"))
navigate("/inventory");

else
navigate("/finance");

}}

style={{

marginBottom:"15px",
padding:"12px",
background:"#f3f4f6",
borderRadius:"10px",
cursor:"pointer"

}}

>

✓ {item}

</div>

))

}


</div>

</div>

</div>

);


};

export default Dashboard;