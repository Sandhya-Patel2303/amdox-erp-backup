import api from "./api";

export const getProducts=async()=>{

try{

const response=
await api.get(
"http://localhost:5000/inventory/products"
);

return response.data.data || [];

}catch(error){

console.log(error);

return [];

}

};

export const createProduct=async(productData)=>{

const response=
await api.post(
"http://localhost:5000/inventory/products",
productData
);

return response.data;

};

export const updateProduct=async(id,data)=>{

const response=
await api.patch(
`http://localhost:5000/inventory/products/${id}`,
data
);

return response.data;

};

export const deleteProduct=async(id)=>{

const response=
await api.delete(
`http://localhost:5000/inventory/products/${id}`
);

return response.data;

};