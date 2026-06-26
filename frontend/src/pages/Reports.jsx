import React,{useEffect,useState} from "react";
import api from "../services/api";
import "./Reports.css";

const Reports=()=>{

const [data,setData]=useState({

employeeCount:0,
products:0,
revenue:0,
totalExpense:0,
netProfit:0

});

useEffect(()=>{

fetchData();

},[]);

const fetchData=async()=>{

const response=
await api.get(
"http://localhost:5000/dashboard/stats"
);

setData(response.data);

};

return(

<div className="reports-container">

<h1 className="reports-title">
Business Reports
</h1>

<div className="reports-grid">

<div className="report-card">
<h3>Total Employees</h3>
<p>{data.employeeCount}</p>
</div>

<div className="report-card">
<h3>Total Products</h3>
<p>{data.products}</p>
</div>

<div className="report-card">
<h3>Total Revenue</h3>
<p>₹ {data.revenue}</p>
</div>

<div className="report-card">
<h3>Total Expenses</h3>
<p>₹ {data.totalExpense}</p>
</div>

<div className="report-card">
<h3>Net Profit</h3>
<p>₹ {data.netProfit}</p>
</div>

<div className="report-card">
<h3>Summary</h3>

<p>

Employees: {data.employeeCount}

<br/>

Products: {data.products}

</p>

</div>

</div>

</div>

);

};

export default Reports;