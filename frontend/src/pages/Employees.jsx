import React,{useEffect,useState} from "react";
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

const [editId,setEditId]=useState(null);

const [formData,setFormData]=useState({

name:"",
email:"",
phone:"",
department:"",
designation:"",
salary:"",
joiningDate:""

});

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

try{

await deleteEmployee(id);

fetchEmployees();

alert("Employee Deleted");

}catch(error){

console.log(error);

}

};

return(

<div className="employee-container">

<h1 className="employee-title">

Employee Management

</h1>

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

{employees.map((employee)=>(

<tr key={employee._id}>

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
onClick={()=>handleDelete(employee._id)}
>
Delete
</button>

</td>

</tr>

))}

</tbody>

</table>

</div>

);

};

export default Employees;