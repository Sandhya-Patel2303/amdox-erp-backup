import React,{useEffect,useState} from "react";
import "./Finance.css";

import {
getTransactions,
createTransaction
}
from "../services/financeService";

const Finance=()=>{

const [transactions,setTransactions]=useState([]);

const [formData,setFormData]=useState({

title:"",
amount:"",
type:"income"

});

useEffect(()=>{

fetchTransactions();

},[]);

const fetchTransactions=async()=>{

const data=
await getTransactions();

setTransactions(data);

};

const handleChange=(e)=>{

const {name,value}=e.target;

setFormData({

...formData,
[name]:value

});

};

const handleSubmit=async(e)=>{

e.preventDefault();

try{

await createTransaction({

...formData,
amount:parseFloat(formData.amount)

});

alert("Transaction Added");

fetchTransactions();

setFormData({

title:"",
amount:"",
type:"income"

});

}catch(error){

console.log(error);

}

};

return(

<div className="finance-container">

<h1 className="finance-title">
Finance Management
</h1>

<form
className="finance-form"
onSubmit={handleSubmit}
>

<input
name="title"
placeholder="Title"
value={formData.title}
onChange={handleChange}
/>

<input
type="number"
name="amount"
placeholder="Amount"
value={formData.amount}
onChange={handleChange}
/>

<select
name="type"
value={formData.type}
onChange={handleChange}
>

<option value="income">
Income
</option>

<option value="expense">
Expense
</option>

</select>

<button
className="finance-btn"
type="submit"
>
Add Transaction
</button>

</form>

<table className="finance-table">

<thead>

<tr>

<th>Title</th>
<th>Amount</th>
<th>Type</th>

</tr>

</thead>

<tbody>

{transactions.map((item)=>(

<tr key={item._id}>

<td>{item.title}</td>
<td>₹ {item.amount}</td>
<td>{item.type}</td>

</tr>

))}

</tbody>

</table>

</div>

);

};

export default Finance;