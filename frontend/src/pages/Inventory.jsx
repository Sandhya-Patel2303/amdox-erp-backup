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
const [search,setSearch]=useState("");

const filteredProducts=

products.filter((item)=>

item.name
?.toLowerCase()
.includes(
search.toLowerCase()
)

);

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

const confirmDelete=

window.confirm(
"Are you sure you want to delete this product?"
);

if(!confirmDelete){

return;

}

await deleteProduct(id);

fetchProducts();

};

return(

<div className="inventory-container">

<h1 className="inventory-title">
Inventory Management
</h1>
{

products
.filter(
(item)=>item.quantity<5
)
.map((item)=>(

<div

key={item._id}

style={{

background:"#fff3cd",
padding:"10px",
marginBottom:"10px",
borderRadius:"8px"

}}

>

⚠ Low Stock:
{item.name}

({item.quantity} remaining)

</div>

))

}

<input

type="text"
placeholder="Search product..."

value={search}

onChange={(e)=>
setSearch(
e.target.value
)
}

/>

<br/><br/>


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
<th>Status</th>
<th>Actions</th>

</tr>

</thead>

<tbody>

{filteredProducts.map((product)=>(
<tr key={product._id}>

<td>{product.name}</td>
<td>{product.category}</td>
<td>₹ {product.price}</td>
<td>{product.quantity}</td>
<td>

{

product.quantity===0

?

"❌ Out of Stock"

:

product.quantity<5
?
"⚠ Low Stock"
:
"✅ In Stock"
}

</td>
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