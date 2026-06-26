import React,{useEffect,useState} from "react";
import "./Inventory.css";

import {

getProducts,
createProduct,
updateProduct,
deleteProduct

}
from "../services/inventoryService";

const Inventory=()=>{

const [products,setProducts]=useState([]);
const [editId,setEditId]=useState(null);

const [formData,setFormData]=useState({

name:"",
category:"",
price:"",
quantity:""

});

useEffect(()=>{

fetchProducts();

},[]);

const fetchProducts=async()=>{

const data=
await getProducts();

setProducts(data);

};

const handleChange=(e)=>{

setFormData({

...formData,
[e.target.name]:e.target.value

});

};

const handleSubmit=async(e)=>{

e.preventDefault();

const productData={

...formData,
price:Number(formData.price),
quantity:Number(formData.quantity)

};

if(editId){

await updateProduct(
editId,
productData
);

setEditId(null);

alert("Product Updated");

}else{

await createProduct(
productData
);

alert("Product Added");

}

fetchProducts();

setFormData({

name:"",
category:"",
price:"",
quantity:""

});

};

const handleEdit=(product)=>{

setEditId(product._id);

setFormData(product);

};

const handleDelete=async(id)=>{

await deleteProduct(id);

fetchProducts();

};

return(

<div className="inventory-container">

<h1 className="inventory-title">
Inventory Management
</h1>

<form
className="inventory-form"
onSubmit={handleSubmit}
>

<input
name="name"
placeholder="Product Name"
value={formData.name}
onChange={handleChange}
/>

<input
name="category"
placeholder="Category"
value={formData.category}
onChange={handleChange}
/>

<input
name="price"
placeholder="Price"
value={formData.price}
onChange={handleChange}
/>

<input
name="quantity"
placeholder="Quantity"
value={formData.quantity}
onChange={handleChange}
/>

<button
className="inventory-btn"
type="submit"
>

{editId
? "Update Product"
: "Add Product"}

</button>

</form>

<table className="inventory-table">

<thead>

<tr>

<th>Name</th>
<th>Category</th>
<th>Price</th>
<th>Quantity</th>
<th>Actions</th>

</tr>

</thead>

<tbody>

{products.map((product)=>(

<tr key={product._id}>

<td>{product.name}</td>
<td>{product.category}</td>
<td>₹ {product.price}</td>
<td>{product.quantity}</td>

<td>

<button
className="action-btn edit-btn"
onClick={()=>handleEdit(product)}
>
Edit
</button>

<button
className="action-btn delete-btn"
onClick={()=>
handleDelete(product._id)
}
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

export default Inventory;