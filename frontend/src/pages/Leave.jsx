import {useEffect,useState} from "react";
import axios from "axios";
import "./Leave.css";

function Leave(){

const [formData,setFormData]=useState({

leaveType:"",
fromDate:"",
toDate:"",
reason:""

});

const [leaveList,setLeaveList]=useState([]);

const token=
localStorage.getItem("token");


const fetchLeaves=async()=>{

try{

const res=
await axios.get(

"http://localhost:5000/api/v1/leave",

{
headers:{
Authorization:
`Bearer ${token}`
}
}

);

setLeaveList(
res.data
);

}

catch(error){

console.log(error);

}

};


useEffect(()=>{

fetchLeaves();

},[]);


const handleChange=(e)=>{

setFormData({

...formData,
[e.target.name]:
e.target.value

});

};


const handleSubmit=
async(e)=>{

e.preventDefault();

try{

await axios.post(

"http://localhost:5000/api/v1/leave",

formData,

{
headers:{
Authorization:
`Bearer ${token}`
}
}

);

fetchLeaves();

setFormData({

leaveType:"",
fromDate:"",
toDate:"",
reason:""

});

alert(
"Leave Request Submitted"
);

}

catch(error){

console.log(error);

}

};


return(

<div className="leave-container">

<h1>
Leave Requests
</h1>

<form
className="leave-form"
onSubmit={handleSubmit}
>

<select
name="leaveType"
value={formData.leaveType}
onChange={handleChange}
required
>

<option value="">
Select Leave
</option>

<option value="Sick">
Sick Leave
</option>

<option value="Casual">
Casual Leave
</option>

<option value="Vacation">
Vacation
</option>

</select>

<input
type="date"
name="fromDate"
value={formData.fromDate}
onChange={handleChange}
required
/>

<input
type="date"
name="toDate"
value={formData.toDate}
onChange={handleChange}
required
/>

<textarea
name="reason"
placeholder="Reason"
value={formData.reason}
onChange={handleChange}
/>

<button type="submit">
Apply Leave
</button>

</form>

<div className="leave-history">

<h2>
Leave History
</h2>

{leaveList.map((leave,index)=>(

<div
className="leave-card"
key={index}
>

<h3>
{leave.leaveType}
</h3>

<p>

{leave.fromDate}
{" - "}
{leave.toDate}

</p>

<p>
{leave.reason}
</p>

<p>

Status:
{leave.status}

</p>

</div>

))}

</div>

</div>

)

}

export default Leave;