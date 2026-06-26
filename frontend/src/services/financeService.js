import api from "./api";

export const getTransactions=async()=>{

try{

const response=
await api.get(
"http://localhost:5000/finance/transactions"
);

return response.data.data || [];

}catch(error){

console.log(error);

return [];

}

};

export const createTransaction=async(data)=>{

const response=
await api.post(
"http://localhost:5000/finance/transactions",
data
);

return response.data;

};