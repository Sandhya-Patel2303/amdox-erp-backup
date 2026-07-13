import {useEffect,useState} from "react";
import axios from "axios";
import "./Attendance.css";

function Attendance(){

const [attendance,setAttendance]=useState([]);

const token=
localStorage.getItem("token");


const fetchAttendance=
async()=>{

try{

const res=
await axios.get(

"http://localhost:5000/api/v1/attendance",

{
headers:{
Authorization:
`Bearer ${token}`
}
}

);

setAttendance(
res.data
);

}

catch(error){

console.log(
error
);

}

};


useEffect(()=>{

fetchAttendance();

},[]);



const markAttendance=
async()=>{

try{

await axios.post(

"http://localhost:5000/api/v1/attendance/mark",

{},

{
headers:{
Authorization:
`Bearer ${token}`
}
}

);

fetchAttendance();

}

catch(error){

alert(

error.response.data.message

);

}

};


return(

<div className="attendance-container">

<div className="attendance-header">

<div className="attendance-title">

<h1>
Attendance Dashboard
</h1>

<p>
Track daily attendance activity
</p>

</div>

<button
className="mark-btn"
onClick={markAttendance}
>
Mark Attendance
</button>

</div>

<div className="summary-cards">

<div className="summary-card">
<h3>Total Present</h3>
<p>{attendance.length}</p>
</div>

<div className="summary-card">
<h3>Absent</h3>
<p>0</p>
</div>

<div className="summary-card">
<h3>Attendance %</h3>
<p>100%</p>
</div>

</div>

<div className="table-container">

<h2>
Attendance History
</h2>

<table>

<thead>

<tr>
<th>Date</th>
<th>Status</th>
</tr>

</thead>

<tbody>

{attendance.map((item,index)=>(

<tr key={index}>

<td>{item.date}</td>

<td>

<span className="status">

{item.status}

</span>

</td>

</tr>

))}

</tbody>

</table>

</div>

</div>

)

}

export default Attendance;