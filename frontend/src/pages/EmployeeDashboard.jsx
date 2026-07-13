import "./EmployeeDashboard.css";
import { useNavigate, Navigate } from "react-router-dom";

function EmployeeDashboard(){

const navigate=useNavigate();

const userData=localStorage.getItem("user");

const user=userData
? JSON.parse(userData)
: null;

if(!user){
return <Navigate to="/login" replace />;
}

const attendance=JSON.parse(
localStorage.getItem("attendance")
|| "[]"
);

const leaves=JSON.parse(
localStorage.getItem("leaves")
|| "[]"
);

const today=new Date().toLocaleDateString();

const attendanceStatus=

attendance.some(
(item)=>item.date===today
)
?
"Present"
:
"Not Marked";

const handleLogout=()=>{

localStorage.removeItem("token");

localStorage.removeItem("user");

window.location.replace(
"http://localhost:5173/login"
);

};


return(

<div className="employee-dashboard">

<div className="sidebar">

<h2>
Amdox ERP
</h2>

<ul>

<li
onClick={()=>
navigate("/employee-dashboard")
}
>
🏠 Dashboard
</li>

<li
onClick={()=>
navigate("/attendance")
}
>
📅 Attendance
</li>

<li
onClick={()=>
navigate("/leave")
}
>
📝 Leave Requests
</li>

<li
onClick={()=>
navigate("/salary")
}
>
💰 Salary
</li>

<li
onClick={()=>
navigate("/profile")
}
>
👤 Profile
</li>

<li
onClick={handleLogout}
>
🚪 Logout
</li>

</ul>

</div>

<div className="main-content">

<div className="top-section">

<div>

<h1>
Welcome back, {user?.name} 👋
</h1>

<p>
Here's your employee overview
</p>

</div>

</div>

<div className="summary-grid">

<div className="summary-card">
<h3>Present Days</h3>
<h2>{attendance.length}</h2>
<p>This Month</p>
</div>

<div className="summary-card">
<h3>Leave Requests</h3>
<h2>{leaves.length}</h2>
<p>Pending</p>
</div>

<div className="summary-card">
<h3>Salary</h3>
<h2>₹25,000</h2>
<p>This Month</p>
</div>

<div className="summary-card">
<h3>Profile</h3>
<h2>✓</h2>
<p>Updated</p>
</div>

</div>

<div className="quick-access">

<h2>
Quick Access
</h2>

<div className="quick-grid">

<div
className="quick-card"
onClick={()=>
navigate("/attendance")
}
>
<h3>Attendance</h3>
<p>Mark attendance</p>
</div>

<div
className="quick-card"
onClick={()=>
navigate("/leave")
}
>
<h3>Leave</h3>
<p>Apply leave</p>
</div>

<div
className="quick-card"
onClick={()=>
navigate("/salary")
}
>
<h3>Salary</h3>
<p>View salary</p>
</div>

<div
className="quick-card"
onClick={()=>
navigate("/profile")
}
>
<h3>Profile</h3>
<p>View profile</p>
</div>

</div>

</div>

<div className="overview">

<div className="overview-card">

<h3>
Today's Date
</h3>

<p>
{today}
</p>

</div>

<div className="overview-card">

<h3>
Attendance Status
</h3>

<p>
{attendanceStatus}
</p>

</div>

</div>

</div>

</div>

)

}

export default EmployeeDashboard;