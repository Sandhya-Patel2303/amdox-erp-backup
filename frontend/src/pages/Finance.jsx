import React,{useEffect,useState} from "react";
import "./Finance.css";

import {
getTransactions,
createTransaction,
updateTransaction,
deleteTransaction
}
from "../services/financeService";

const Finance=()=>{

const [transactions,setTransactions]=useState([]);
const [editId,setEditId]=useState(null);
const [search,setSearch]=useState("");

const filteredTransactions=

transactions.filter((item)=>

item.type
?.toLowerCase()
.includes(
search.toLowerCase()
)

);
const totalIncome=

transactions
.filter(
(item)=>item.type==="income"
)
.reduce(
(sum,item)=>
sum+item.amount,
0
);

const totalExpense=

transactions
.filter(
(item)=>item.type==="expense"
)
.reduce(
(sum,item)=>
sum+item.amount,
0
);

const netProfit=

totalIncome-totalExpense;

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

if(editId){

await updateTransaction(

editId,

{

...formData,
amount:parseFloat(formData.amount)

}

);

alert("Transaction Updated");

setEditId(null);

}else{

await createTransaction({

...formData,
amount:parseFloat(formData.amount)

});

alert("Transaction Added");

}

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

const handleEdit = (item) => {

setEditId(item._id);

setFormData({

title:item.title,
amount:item.amount,
type:item.type

});

};

const handleDelete = async(id) => {

if(!window.confirm("Delete this transaction?")) return;

try{

await deleteTransaction(id);

alert("Transaction Deleted");

fetchTransactions();

}catch(error){

console.log(error);

}

};

return(

<div className="finance-container">

<h1 className="finance-title">
Finance Management
</h1>
<div

style={{

display:"flex",
gap:"15px",
marginBottom:"20px",
flexWrap:"wrap"

}}

>

<div className="finance-card">

Income: ₹ {totalIncome}

</div>

<div className="finance-card">

Expenses: ₹ {totalExpense}

</div>

<div className="finance-card">

Profit: ₹ {netProfit}

</div>

</div>

<input

type="text"
placeholder="Search transaction type..."

value={search}

onChange={(e)=>
setSearch(
e.target.value
)
}

/>

<br/><br/>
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
{editId ? "Update Transaction" : "Add Transaction"}
</button>

</form>

<table className="finance-table">

<thead>

<tr>

<th>Title</th>
<th>Amount</th>
<th>Type</th>
<th>Action</th>

</tr>

</thead>

<tbody>

{filteredTransactions.map((item)=>(

<tr key={item._id}>

<td>{item.title}</td>
<td>₹ {item.amount}</td>
<td>{item.type}</td>

<td>

<button
onClick={() => handleEdit(item)}
>
Edit
</button>

<button
onClick={() => handleDelete(item._id)}
style={{marginLeft:"10px"}}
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

export default Finance;