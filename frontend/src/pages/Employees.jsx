import React,{useEffect,useState} from "react";
import { saveAs } from "file-saver";
import "./Employees.css";

import {
getEmployees,
createEmployee,
updateEmployee,
deleteEmployee
}
from "../services/employeeService";

const Employees=()=>{

const [employees,setEmployees]=useState([]);
const [search,setSearch]=useState("");
const [editId,setEditId]=useState(null);
const [selectedEmployee,setSelectedEmployee]=useState(null);
const [formData,setFormData]=useState({

name:"",
email:"",
phone:"",
department:"",
designation:"",
salary:"",
joiningDate:""

});

const filteredEmployees=employees.filter(
(emp)=>

emp.name
?.toLowerCase()
.includes(
search.toLowerCase()
)

);

useEffect(()=>{

fetchEmployees();

},[]);

const fetchEmployees=async()=>{

const data=await getEmployees();

setEmployees(data);

};

const handleChange=(e)=>{

setFormData({

...formData,
[e.target.name]:e.target.value

});

};

const handleSubmit=async(e)=>{

e.preventDefault();

try{

const employeeData={

...formData,
salary:Number(formData.salary)

};

if(editId){

await updateEmployee(
editId,
employeeData
);
console.log(employeeData);

alert("Employee Updated");

setEditId(null);

}else{

await createEmployee(
employeeData
);

alert("Employee Added");

}

fetchEmployees();

setFormData({

name:"",
email:"",
phone:"",
department:"",
designation:"",
salary:"",
joiningDate:""

});

}catch(error){

console.log(error);
alert(

error?.response?.data?.message ||

"Operation Failed"

);

}

};

const handleEdit=(employee)=>{

setEditId(employee._id);

setFormData({

name:employee.name || "",
email:employee.email || "",
phone:employee.phone || "",
department:employee.department || "",
designation:employee.designation || "",
salary:employee.salary || "",
joiningDate:
employee.joiningDate?.split("T")[0] || ""

});

};

const handleDelete=async(id)=>{

const confirmDelete=

window.confirm(
"Are you sure you want to delete this employee?"
);

if(!confirmDelete){

return;

}

try{

await deleteEmployee(id);

fetchEmployees();

alert("Employee Deleted");

}catch(error){

console.log(error);

}

};

const exportCSV=()=>{

const csvData=[

[
"Name",
"Email",
"Department",
"Designation"
],

...employees.map((emp)=>([

emp.name,
emp.email,
emp.department,
emp.designation

]))

];

const csvContent=

csvData
.map((row)=>row.join(","))
.join("\n");

const blob=

new Blob(

[csvContent],

{

type:"text/csv;charset=utf-8;"

}

);

saveAs(
blob,
"employees-report.csv"
);

};
return(

<div className="employee-container">

<h1 className="employee-title">
Employee Management
</h1>
<button
onClick={exportCSV}
style={{

padding:"10px",
marginBottom:"20px"

}}
>

Export Employees CSV

</button>
<input

type="text"
placeholder="Search employee..."

value={search}

onChange={(e)=>
setSearch(
e.target.value
)
}

/>

<br/><br/>

<form
className="employee-form"
onSubmit={handleSubmit}
>

<input
name="name"
placeholder="Name"
value={formData.name}
onChange={handleChange}
/>

<input
name="email"
placeholder="Email"
value={formData.email}
onChange={handleChange}
/>

<input
name="phone"
placeholder="Phone"
value={formData.phone}
onChange={handleChange}
/>

<input
name="department"
placeholder="Department"
value={formData.department}
onChange={handleChange}
/>

<input
name="designation"
placeholder="Designation"
value={formData.designation}
onChange={handleChange}
/>

<input
name="salary"
placeholder="Salary"
value={formData.salary}
onChange={handleChange}
/>

<input
type="date"
name="joiningDate"
value={formData.joiningDate}
onChange={handleChange}
/>

<button
className="employee-btn"
type="submit"
>

{editId ? "Update Employee" : "Add Employee"}

</button>

</form>

<table className="employee-table">

<thead>

<tr>

<th>Name</th>
<th>Email</th>
<th>Department</th>
<th>Designation</th>
<th>Actions</th>

</tr>

</thead>

<tbody>

{filteredEmployees.map((employee)=>(

<tr
key={employee._id}

onClick={()=>
setSelectedEmployee(employee)
}

style={{
cursor:"pointer"
}}
>

<td>{employee.name}</td>
<td>{employee.email}</td>
<td>{employee.department}</td>
<td>{employee.designation}</td>

<td>

<button
onClick={()=>handleEdit(employee)}
>
Edit
</button>

<button
onClick={()=>
handleDelete(employee._id)
}
>
Delete
</button>

</td>

</tr>

))}

</tbody>

</table>
{

selectedEmployee && (

<div
style={{

position:"fixed",
top:"50%",
left:"50%",
transform:"translate(-50%,-50%)",
background:"white",
padding:"25px",
borderRadius:"10px",
boxShadow:"0 0 10px gray"

}}
>

<h2>
Employee Details
</h2>

<p>
Name: {selectedEmployee.name}
</p>

<p>
Email: {selectedEmployee.email}
</p>

<p>
Phone: {selectedEmployee.phone}
</p>

<p>
Department: {selectedEmployee.department}
</p>

<p>
Designation: {selectedEmployee.designation}
</p>

<p>
Salary: ₹ {selectedEmployee.salary}
</p>

<button
onClick={()=>
setSelectedEmployee(null)
}
>

Close

</button>

</div>

)

}
</div>

);

};

export default Employees;