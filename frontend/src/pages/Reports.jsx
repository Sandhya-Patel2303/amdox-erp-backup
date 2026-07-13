import React,{useEffect,useState} from "react";
import api from "../services/api";
import "./Reports.css";

import {

Chart as ChartJS,
CategoryScale,
LinearScale,
BarElement,
Title,
Tooltip,
Legend

} from "chart.js";

import {Bar}
from "react-chartjs-2";

ChartJS.register(

CategoryScale,
LinearScale,
BarElement,
Title,
Tooltip,
Legend

);

const Reports=()=>{

const [data,setData]=useState({

employeeCount:0,
products:0,
revenue:0,
totalExpense:0,
netProfit:0

});

const chartData={

labels:[

"Revenue",
"Expenses",
"Profit"

],

datasets:[

{

label:"Business Analytics",

data:[

Number(data.revenue)||0,
Number(data.totalExpense)||0,
Number(data.netProfit)||0

],

backgroundColor:[

"#3B82F6",
"#EF4444",
"#10B981"

],

borderWidth:1

}

]

};

useEffect(()=>{

fetchData();

},[]);

const fetchData=async()=>{

try{

const response=
await api.get(
"http://localhost:5000/dashboard/stats"
);

console.log(response.data);

setData({

employeeCount:
response.data.employeeCount || 0,

products:
response.data.products || 0,

revenue:
response.data.revenue || 0,

totalExpense:
response.data.totalExpense || 0,

netProfit:
response.data.netProfit || 0

});

}catch(error){

console.log(error);

}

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

<div
className="report-card"
style={{
marginTop:"30px"
}}
>

<h2>
Business Analytics
</h2>

<div
style={{
height:"400px",
width:"100%"
}}
>

<Bar

data={chartData}

options={{

responsive:true,

maintainAspectRatio:false,

plugins:{

legend:{
display:true
}

},

scales:{

y:{

beginAtZero:true

}

}

}}

/>


</div>

</div>

</div>

);

};

export default Reports;